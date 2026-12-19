// --- Menú lateral funcional universal ---
document.addEventListener('DOMContentLoaded', function() {
    var gatVideo = document.getElementById('mainLogoVideo');
    if (gatVideo instanceof HTMLVideoElement) {
        gatVideo.defaultPlaybackRate = 1.25;
        gatVideo.playbackRate = 1.25;
        gatVideo.addEventListener('loadedmetadata', function() {
            gatVideo.playbackRate = 1.25;
        });
    }

    const menuIcon = document.getElementById('menu-icon');
    const sideMenu = document.getElementById('side-menu');
    const closeBtn = document.getElementById('menu-close');
    // Abrir menú
    if (menuIcon && sideMenu) {
        menuIcon.addEventListener('click', function() {
            var menuWidth = window.innerWidth <= 480 ? '100%' : '250px';
            sideMenu.style.left = '0';
            sideMenu.style.width = menuWidth;
            menuIcon.style.display = 'none';
        });
    }
    // Cerrar menú
    if (closeBtn && sideMenu) {
        closeBtn.addEventListener('click', function() {
            sideMenu.style.left = '-100%';
            sideMenu.style.width = '0';
            menuIcon.style.display = 'flex';
        });
    }
    // Cerrar menú al hacer click fuera del menú
    document.addEventListener('click', function(e) {
        if (sideMenu && sideMenu.style.left === '0px' && !sideMenu.contains(e.target) && e.target !== menuIcon && !menuIcon.contains(e.target)) {
            sideMenu.style.left = '-100%';
            sideMenu.style.width = '0';
            menuIcon.style.display = 'flex';
        }
    });
});

// --- GALERÍA TATUS ---
const tatusData = [
    {idx:1, img:'1BN.jpg', color:'1.jpg', vid:'video-1.mp4'},
    {idx:2, img:'2BN.jpg', color:'2.jpg', vid:'video-2.mp4'},
    {idx:3, img:'3BN.jpg', color:'3.png', vid:'video-3.mp4'},
    {idx:4, img:'4BN.jpg', color:'4.png', vid:'video-4.mp4'},
    {idx:5, img:'5BN.jpg', color:'5.png', vid:'video-5.mp4'},
    {idx:6, img:'6BN.jpg', color:'6.jpg', vid:'video-6.mp4'},
    {idx:7, img:'7BN.jpg', color:'7.png', vid:'video-7.mp4'},
    {idx:8, img:'8BN.jpg', color:'8.jpg', vid:'video-8.mp4'},
    {idx:9, img:'9BN.jpg', color:'9.jpg', vid:'video-9.mp4'},
    {idx:10, img:'10BN.jpg', color:'10.jpg', vid:'video-10.mp4'},
    {idx:11, img:'11BN.jpg', color:'11.jpg', vid:'video-11.mp4'},
    {idx:12, img:'12BN.jpg', color:'12.jpg', vid:'video-12.mp4'},
    {idx:13, img:'13BN.jpg', color:'13.jpg'},
    {idx:14, img:'14BN.jpg', color:'14.jpg'},
    {idx:15, img:'15BN.jpg', color:'15.PNG', vid:'video-15.mp4'},
    {idx:16, img:'16BN.jpg', color:'16.jpg', vid:'video-16.mp4'},
    {idx:17, img:'17BN.jpg', color:'17.jpg', vid:'video-17.mp4'},
    {idx:18, img:'18BN.jpg', color:'18.jpg', vid:'video-18.mp4'},
    {idx:19, img:'19BN.jpg', color:'19.jpg'},
    {idx:20, img:'20BN.jpg', color:'20.jpg'},
    {idx:21, img:'21BN.jpg', color:'21.jpg'}
];

// Graella de miniatures enganxades (estils a .grid-fotos / .grid-foto).
function createGallery() {
    const grid = document.getElementById('galleryGrid');
    if (!grid) return;
    grid.innerHTML = '';
    tatusData.forEach(function(item) {
        const cell = document.createElement('div');
        cell.className = 'grid-foto';
        cell.dataset.idx = item.idx;
        // Foto en blanc i negre
        const img = document.createElement('img');
        img.src = `images/tatus/fets/${item.idx}/${item.img}`;
        img.alt = `Tatu ${item.idx}`;
        img.loading = 'lazy';
        cell.appendChild(img);
        // Si té vídeo, es reprodueix en passar-hi el ratolí
        if(item.vid) {
            const vid = document.createElement('video');
            vid.src = `images/tatus/fets/${item.idx}/${item.vid}`;
            vid.muted = true;
            vid.setAttribute('playsinline','');
            vid.setAttribute('muted','');
            vid.setAttribute('loop','');
            vid.setAttribute('preload','none');
            cell.appendChild(vid);
            cell.addEventListener('mouseenter',()=>{
                cell.classList.add('hovered');
                vid.currentTime = 0;
                vid.play().catch(()=>{});
            });
            cell.addEventListener('mouseleave',()=>{
                cell.classList.remove('hovered');
                vid.pause();
            });
        }
        // En clicar, s'obre la foto en color (i la fletxa porta al vídeo)
        cell.addEventListener('click',()=>openTatusModal(item));
        grid.appendChild(cell);
    });
}

// --- MODAL ---
let tatusModalIndex = null;
let tatusModalShowingVideo = false;
function openTatusModal(item) {
    tatusModalIndex = item.idx;
    tatusModalShowingVideo = false;
    const modal = document.getElementById('tatusModal');
    const img = document.getElementById('tatusModalImage');
    const vid = document.getElementById('tatusModalVideo');
    const arrowL = document.getElementById('tatusModalArrowLeft');
    const arrowR = document.getElementById('tatusModalArrowRight');
    img.src = `images/tatus/fets/${item.idx}/${item.color}`;
    img.style.display = 'block';
    vid.style.display = 'none';
    arrowL.style.display = 'none';
    if(item.vid) {
        arrowR.style.display = 'flex';
    } else {
        arrowR.style.display = 'none';
    }
    modal.style.display = 'flex';
}
function showTatusModalVideo() {
    const item = tatusData.find(t=>t.idx==tatusModalIndex);
    if(!item||!item.vid) return;
    tatusModalShowingVideo = true;
    const modal = document.getElementById('tatusModal');
    const img = document.getElementById('tatusModalImage');
    const vid = document.getElementById('tatusModalVideo');
    const arrowL = document.getElementById('tatusModalArrowLeft');
    const arrowR = document.getElementById('tatusModalArrowRight');
    img.style.display = 'none';
    vid.style.display = 'block';
    vid.src = `images/tatus/fets/${item.idx}/${item.vid}`;
    vid.currentTime = 0;
    vid.muted = false;
    vid.play();
    arrowL.style.display = 'flex';
    arrowR.style.display = 'none';
}
function showTatusModalImage() {
    const item = tatusData.find(t=>t.idx==tatusModalIndex);
    if(!item) return;
    tatusModalShowingVideo = false;
    const img = document.getElementById('tatusModalImage');
    const vid = document.getElementById('tatusModalVideo');
    const arrowL = document.getElementById('tatusModalArrowLeft');
    const arrowR = document.getElementById('tatusModalArrowRight');
    img.style.display = 'block';
    vid.style.display = 'none';
    if(item.vid) {
        arrowR.style.display = 'flex';
    } else {
        arrowR.style.display = 'none';
    }
    arrowL.style.display = 'none';
}
function closeTatusModal() {
    document.getElementById('tatusModal').style.display = 'none';
    document.getElementById('tatusModalVideo').pause();
}
document.addEventListener('DOMContentLoaded',function(){
    createGallery();
    var tatusModalCloseEl = document.getElementById('tatusModalClose');
    var tatusModalArrowRightEl = document.getElementById('tatusModalArrowRight');
    var tatusModalArrowLeftEl = document.getElementById('tatusModalArrowLeft');
    var tatusModalEl = document.getElementById('tatusModal');
    if (tatusModalCloseEl) tatusModalCloseEl.onclick = closeTatusModal;
    if (tatusModalArrowRightEl) tatusModalArrowRightEl.onclick = showTatusModalVideo;
    if (tatusModalArrowLeftEl) tatusModalArrowLeftEl.onclick = showTatusModalImage;
    if (tatusModalEl) tatusModalEl.onclick = function(e){
        if(e.target===this) closeTatusModal();
    };
    document.addEventListener('keydown',function(e){
        var modal = document.getElementById('tatusModal');
        if(modal && modal.style.display !== 'none') {
            if(e.key==='Escape') closeTatusModal();
        }
    });
});

// --- Scroll-based menu icon transition ---
window.addEventListener('scroll', function() {
    var menuIcon = document.getElementById('menu-icon');
    if (!menuIcon) return;
    // Pàgines amb fons vermell: la icona es queda negra (<body data-menu-negre>)
    if (document.body.hasAttribute('data-menu-negre')) return;
    if (window.scrollY > 80) {
        menuIcon.classList.add('scrolled');
    } else {
        menuIcon.classList.remove('scrolled');
    }
});

// --- Títols alternants (Samarretes, Cartells, Logos i Conte il·lustrat) ---
document.addEventListener('DOMContentLoaded', function() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    document.querySelectorAll('.titol-alternant').forEach(function(titol) {
        var actiu = false;
        window.setInterval(function() {
            actiu = !actiu;
            titol.classList.toggle('titol-alternant-actiu', actiu);
        }, 300);
    });
});

// --- VISOR DE FOTOS (Llibretes, Samarretes, Cartells, Calendaris anteriors) ---
// Cada graella amb l'atribut data-visor és un grup: en clicar una foto s'obre en gran
// i es pot passar a la següent/anterior (fletxes, teclat o lliscant el dit).
// Cada element pot portar data-full (foto gran) o data-video (vídeo amb so).
const visor = (function() {
    let llista = [], pos = 0, el = null;
    function crea() {
        el = document.createElement('div');
        el.className = 'visor';
        el.hidden = true;
        el.innerHTML =
            '<button class="visor-tancar" aria-label="Tancar"><img src="images/icons/close_icon_red.png" alt=""></button>' +
            '<button class="visor-fletxa visor-ant" aria-label="Anterior"><img src="images/icons/left_arrow_red.png" alt=""></button>' +
            '<button class="visor-fletxa visor-seg" aria-label="Següent"><img src="images/icons/right_arrow_red.png" alt=""></button>' +
            '<div class="visor-contingut"></div>' +
            '<div class="visor-comptador"></div>';
        document.body.appendChild(el);
        el.querySelector('.visor-tancar').onclick = tanca;
        el.querySelector('.visor-ant').onclick = function(e) { e.stopPropagation(); mou(-1); };
        el.querySelector('.visor-seg').onclick = function(e) { e.stopPropagation(); mou(1); };
        el.addEventListener('click', function(e) {
            if (e.target === el || e.target.classList.contains('visor-contingut')) tanca();
        });
        let x0 = null;
        el.addEventListener('touchstart', function(e) { x0 = e.touches[0].clientX; }, {passive: true});
        el.addEventListener('touchend', function(e) {
            if (x0 === null) return;
            const dx = e.changedTouches[0].clientX - x0; x0 = null;
            if (Math.abs(dx) > 50) mou(dx < 0 ? 1 : -1);
        });
        document.addEventListener('keydown', function(e) {
            if (el.hidden) return;
            if (e.key === 'Escape') tanca();
            if (e.key === 'ArrowRight') mou(1);
            if (e.key === 'ArrowLeft') mou(-1);
        });
    }
    function mostra() {
        const item = llista[pos];
        const box = el.querySelector('.visor-contingut');
        box.innerHTML = '';
        let m;
        if (item.video) {
            m = document.createElement('video');
            m.src = item.video; m.controls = true; m.autoplay = true; m.playsInline = true; m.loop = true;
        } else {
            m = document.createElement('img');
            m.src = item.full; m.alt = item.alt || '';
        }
        box.appendChild(m);
        const varis = llista.length > 1;
        el.querySelector('.visor-ant').hidden = !varis;
        el.querySelector('.visor-seg').hidden = !varis;
        el.querySelector('.visor-comptador').textContent = varis ? (pos + 1) + ' / ' + llista.length : '';
    }
    function mou(d) { pos = (pos + d + llista.length) % llista.length; mostra(); }
    function obre(l, i) {
        if (!el) crea();
        llista = l; pos = i;
        mostra();
        el.hidden = false;
        document.body.style.overflow = 'hidden';
    }
    function tanca() {
        el.hidden = true;
        el.querySelector('.visor-contingut').innerHTML = '';
        document.body.style.overflow = '';
    }
    return { obre: obre };
})();

document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('[data-visor]').forEach(function(grup) {
        const items = Array.from(grup.querySelectorAll('[data-full], [data-video]'));
        const llista = items.map(function(it) {
            const img = it.tagName === 'IMG' ? it : it.querySelector('img');
            return { full: it.dataset.full, video: it.dataset.video, alt: img ? img.alt : (it.getAttribute('aria-label') || '') };
        });
        items.forEach(function(it, i) {
            it.addEventListener('click', function() { visor.obre(llista, i); });
        });
    });
    // Vídeos dins les graelles: només es reprodueixen quan es veuen a la pantalla
    const vids = document.querySelectorAll('.grid-video video:not([preload="none"])'); // els pesats (preload=none) només es veuen en clicar
    if (vids.length && 'IntersectionObserver' in window) {
        const io = new IntersectionObserver(function(entries) {
            entries.forEach(function(en) {
                if (en.isIntersecting) en.target.play().catch(function(){}); else en.target.pause();
            });
        }, { threshold: 0.25 });
        vids.forEach(function(v) { io.observe(v); });
    }
});

// --- CONTE (Il·lustracions): es llegeix pàgina a pàgina ---
document.addEventListener('DOMContentLoaded', function() {
    const conte = document.getElementById('conte');
    if (!conte) return;
    const minis = Array.from(document.querySelectorAll('#conteMiniatures .conte-mini'));
    const pagines = minis.map(function(m) { return { full: m.dataset.full, alt: m.querySelector('img').alt }; });
    const img = document.getElementById('conteImatge');
    const comptador = document.getElementById('contePagina');
    let pos = 0;

    function mostra(i) {
        pos = (i + pagines.length) % pagines.length;
        img.classList.add('canviant');
        const nova = new Image();
        nova.onload = function() {
            img.src = pagines[pos].full;
            img.alt = pagines[pos].alt;
            img.classList.remove('canviant');
        };
        nova.src = pagines[pos].full;
        comptador.textContent = (pos + 1) + ' / ' + pagines.length;
        minis.forEach(function(m, k) { m.classList.toggle('actual', k === pos); });
        // precarrega la següent
        new Image().src = pagines[(pos + 1) % pagines.length].full;
    }
    const ant = function() { mostra(pos - 1); };
    const seg = function() { mostra(pos + 1); };
    document.getElementById('conteAnt').onclick = ant;
    document.getElementById('conteSeg').onclick = seg;
    conte.querySelector('.conte-zona-ant').onclick = ant;
    conte.querySelector('.conte-zona-seg').onclick = seg;
    minis.forEach(function(m, k) { m.onclick = function() { mostra(k); }; });
    document.getElementById('conteGran').onclick = function() { visor.obre(pagines, pos); };

    document.addEventListener('keydown', function(e) {
        if (document.querySelector('.visor:not([hidden])')) return;   // el visor gran té les seves tecles
        if (e.key === 'ArrowRight') seg();
        if (e.key === 'ArrowLeft') ant();
    });
    let x0 = null;
    const llibre = conte.querySelector('.conte-llibre');
    llibre.addEventListener('touchstart', function(e) { x0 = e.touches[0].clientX; }, {passive: true});
    llibre.addEventListener('touchend', function(e) {
        if (x0 === null) return;
        const dx = e.changedTouches[0].clientX - x0; x0 = null;
        if (Math.abs(dx) > 50) (dx < 0 ? seg : ant)();
    });
    mostra(0);
});

// ===== Enllaços de correu =====
// Si l'ordinador no té cap programa de correu, "mailto:" no fa res.
// Per això, en clicar-hi també copiem l'adreça i ho avisem.
document.addEventListener('click', function(e) {
    const a = e.target.closest('a[href^="mailto:"]');
    if (!a) return;
    const correu = a.getAttribute('href').replace('mailto:', '').split('?')[0];
    const avisa = function(text) {
        let t = document.getElementById('avisCorreu');
        if (!t) {
            t = document.createElement('div');
            t.id = 'avisCorreu';
            t.className = 'avis-correu';
            document.body.appendChild(t);
        }
        t.innerHTML = text;
        t.classList.add('visible');
        clearTimeout(t._timer);
        t._timer = setTimeout(function() { t.classList.remove('visible'); }, 4000);
    };
    const missatge = 'Correu de la Lola copiat!<br><strong>' + correu + '</strong>';
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(correu).then(function() { avisa(missatge); },
            function() { avisa('Escriu a la Lola a<br><strong>' + correu + '</strong>'); });
    } else {
        avisa('Escriu a la Lola a<br><strong>' + correu + '</strong>');
    }
});
