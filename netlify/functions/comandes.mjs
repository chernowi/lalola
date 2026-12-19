// Comandes de calendaris per a la Lola (pàgina /comandes).
// Llegeix els pagaments de Stripe en directe; no guarda res enlloc.
// Adaptat de la llista d'inscrits de la Mitja de Nadal.
//
// Variables d'entorn a Netlify (Project configuration → Environment variables):
//   STRIPE_CLAU_LECTURA    clau restringida de Stripe (rk_live_...) només de lectura
//   COMANDES_CONTRASENYA   contrasenya per entrar a /comandes
//   STRIPE_PAYMENT_LINKS   (opcional) plink_...,plink_... per comptar només aquests enllaços

const STRIPE = 'https://api.stripe.com/v1';

// Comparació de temps constant, per no donar pistes de la contrasenya
function iguals(a, b) {
    const x = new TextEncoder().encode(a), y = new TextEncoder().encode(b);
    let diff = x.length ^ y.length;
    for (let i = 0; i < Math.max(x.length, y.length); i++) diff |= (x[i] ?? 0) ^ (y[i] ?? 0);
    return diff === 0;
}

const resposta = (cos, status = 200) => new Response(JSON.stringify(cos), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
});

async function stripe(ruta, clau) {
    const r = await fetch(STRIPE + ruta, { headers: { authorization: 'Bearer ' + clau } });
    const d = await r.json();
    if (!r.ok) throw new Error(d.error?.message || 'Error de Stripe ' + r.status);
    return d;
}

// Totes les sessions de pagament completades (Stripe en dona 100 per pàgina)
async function sessions(clau) {
    const totes = [];
    let despres = '';
    for (;;) {
        const q = new URLSearchParams({ status: 'complete', limit: '100' });
        if (despres) q.set('starting_after', despres);
        q.append('expand[]', 'data.line_items');
        q.append('expand[]', 'data.payment_intent.latest_charge.balance_transaction');
        const d = await stripe('/checkout/sessions?' + q, clau);
        totes.push(...d.data);
        if (!d.has_more || !d.data.length) return totes;
        despres = d.data[d.data.length - 1].id;
    }
}

function adreca(s) {
    const env = s.collected_information?.shipping_details || s.shipping_details || null;
    const a = env?.address;
    if (!a) return '';
    return [a.line1, a.line2, [a.postal_code, a.city].filter(Boolean).join(' '), a.state, a.country]
        .filter(Boolean).join(', ');
}

function comanda(s) {
    const unitats = (s.line_items?.data || []).reduce((n, l) => n + (l.quantity || 0), 0);
    const enviament = (s.shipping_cost?.amount_total || s.total_details?.amount_shipping || 0) / 100;
    const nota = (s.custom_fields || []).find(c => c.type === 'text')?.text?.value || '';
    const pais = (s.collected_information?.shipping_details || s.shipping_details)?.address?.country || '';
    let tipus = 'Recollida';
    if (enviament > 0 || pais) tipus = pais === 'ES' ? 'Espanya' : 'Europa';
    const carrec = s.payment_intent?.latest_charge;
    const bt = carrec?.balance_transaction;
    return {
        data: s.created,
        nom: s.customer_details?.name || '',
        correu: s.customer_details?.email || '',
        telefon: s.customer_details?.phone || '',
        tipus,
        unitats,
        adreca: adreca(s),
        nota,
        enviament,
        descompte: (s.total_details?.amount_discount || 0) / 100,
        cobrat: (s.amount_total || 0) / 100,
        comissio: typeof bt?.fee === 'number' ? bt.fee / 100 : null,
        net: typeof bt?.net === 'number' ? bt.net / 100 : null,
        retornat: !!(carrec && (carrec.refunded || carrec.amount_refunded > 0)),
        enllac: s.payment_link || '',
    };
}

export default async (req) => {
    if (req.method !== 'POST') return resposta({ error: 'Mètode no permès' }, 405);

    const env = (globalThis.Netlify?.env?.get ? (k) => Netlify.env.get(k) : (k) => process.env[k]);
    const clau = env('STRIPE_CLAU_LECTURA');
    const contrasenya = env('COMANDES_CONTRASENYA');
    if (!clau || !contrasenya) return resposta({ error: 'Falta configurar la clau o la contrasenya a Netlify' }, 500);

    let cos = {};
    try { cos = await req.json(); } catch (e) {}
    if (!iguals(String(cos.contrasenya || ''), contrasenya)) {
        await new Promise(r => setTimeout(r, 800));   // frena els intents a cegues
        return resposta({ error: 'Contrasenya incorrecta' }, 401);
    }

    try {
        const enllacos = (env('STRIPE_PAYMENT_LINKS') || '').split(',').map(x => x.trim()).filter(Boolean);
        const llista = (await sessions(clau))
            .map(comanda)
            .filter(c => !enllacos.length || enllacos.includes(c.enllac))
            .sort((a, b) => a.data - b.data);
        return resposta({ comandes: llista, actualitzat: Math.floor(Date.now() / 1000) });
    } catch (e) {
        return resposta({ error: e.message }, 502);
    }
};

export const config = { path: '/api/comandes' };
