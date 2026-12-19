// =====================================================
//  CALENDARIS - tot el que s'ha de canviar és aquí dalt
// =====================================================
const CALENDARI = {
    obert: true,                 // false = amaga els botons de compra
    preu: 17,                    // € per calendari (comissió de pagament inclosa)
    maxim: 10,                   // calendaris màxims per comanda
    enviamentEspanya: 4,         // € per comanda (un sol cop, en compris 1 o més)
    enviamentEuropa: 8,          // € per comanda (un sol cop). Fora d'Europa no s'envia
    recollida: 'Barcelona o Ribes',          // PENDENT: llocs exactes de recollida
    mida: 'DIN A3',
    quan: 'Les comandes es preparen al desembre. Si el reculls, la Lola t\'avisarà quan estigui a punt; si te l\'enviem, surt per correu durant els dies següents.',
    contacte: { text: '@holasoclalola_', url: 'https://www.instagram.com/holasoclalola_/' },

    // Enllaços de pagament de Stripe (Payment Links).
    // Mentre hi posi PENDENT, els botons diran que encara no està obert.
    stripe: {
        recollida: 'https://buy.stripe.com/9B67sL6051iI3fAc7I9ws00',    // p. ex. https://buy.stripe.com/xxxxxxxx
        espanya:   'https://buy.stripe.com/cNidR988d5yY9DY6No9ws01',
        europa:    'https://buy.stripe.com/00w5kDgEJ2mM6rM2x89ws02'
    }
};

// =====================================================

document.addEventListener('DOMContentLoaded', function() {
    const fill = (sel, val) => document.querySelectorAll(sel).forEach(el => el.textContent = val);
    fill('.js-preu', CALENDARI.preu);
    fill('.js-maxim', CALENDARI.maxim);
    fill('.js-env-espanya', CALENDARI.enviamentEspanya);
    fill('.js-env-europa', CALENDARI.enviamentEuropa);
    fill('.js-recollida', CALENDARI.recollida);
    fill('.js-mida', CALENDARI.mida);
    fill('.js-quan', CALENDARI.quan);
    document.querySelectorAll('.js-contacte').forEach(a => {
        a.textContent = CALENDARI.contacte.text;
        a.href = CALENDARI.contacte.url;
        a.target = '_blank';
        a.rel = 'noopener';
    });

    // Botons de pagament -> Stripe
    let algunTancat = !CALENDARI.obert;
    document.querySelectorAll('.js-pay').forEach(btn => {
        const link = CALENDARI.stripe[btn.dataset.link] || '';
        if (CALENDARI.obert && link.startsWith('https://')) {
            btn.href = link;
        } else {
            algunTancat = true;
            btn.classList.add('cal-btn-disabled');
            if (!btn.querySelector('img')) btn.textContent = 'AVIAT!';
            btn.addEventListener('click', e => e.preventDefault());
        }
    });

});
