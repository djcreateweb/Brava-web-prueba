/* ===================================================================
   Brava Coffee & Brunch — main.js
   Toda la interactividad de la web está en este archivo.
   Sin dependencias externas: usa solo APIs del navegador (IntersectionObserver,
   Date, querySelector). Si en el futuro quieres modificar algo, cada bloque
   está claramente separado y comentado.
   =================================================================== */

(function () {
  'use strict';

  // Helpers cortos para no repetir document.querySelector en todo el archivo
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  // Respetamos la preferencia del usuario de "menos movimiento"
  const prefersReducedMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Hero: cargar imagen desde data-hero-src ----------
     El hero arranca con un placeholder oscuro de CSS. Si data-hero-src apunta
     a una imagen existente, la inyectamos con fetchpriority="high" (LCP).
     Si la imagen no existe (404), simplemente queda el placeholder. */
  (function loadHero() {
    const hero = $('.hero[data-hero-src]');
    if (!hero) return;

    const src = hero.getAttribute('data-hero-src');
    if (!src) return;

    const bg = $('.hero-bg', hero);
    if (!bg) return;

    const img = new Image();
    img.alt = '';
    img.decoding = 'async';
    if ('fetchPriority' in img) img.fetchPriority = 'high';

    img.addEventListener('load', () => {
      img.classList.add('is-loaded');
      bg.appendChild(img);
    });
    // Si el archivo no existe aún, no hacemos nada — se ve el placeholder
    img.addEventListener('error', () => { /* silencioso */ });

    img.src = src;
  })();

  /* ---------- 2. Lazy loading real de imágenes con data-src ----------
     Buscamos todas las <img class="lazy-img" data-src="..."> y las cargamos
     justo antes de entrar en el viewport. Es lazy loading auténtico (no solo
     el atributo nativo). Cuando carga, añadimos clase .is-loaded para fade-in. */
  (function lazyImages() {
    const lazyImgs = $$('img.lazy-img[data-src]');
    if (lazyImgs.length === 0) return;

    const swap = (img) => {
      const src = img.dataset.src;
      if (!src) return;
      img.addEventListener('load', () => img.classList.add('is-loaded'), { once: true });
      img.src = src;
      img.removeAttribute('data-src');
    };

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            swap(entry.target);
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '200px 0px' });   // empieza a cargar 200px antes

      lazyImgs.forEach(img => io.observe(img));
    } else {
      // Fallback: cargamos todo de golpe
      lazyImgs.forEach(swap);
    }
  })();

  /* ---------- 3. Sticky nav (cambia de fondo al hacer scroll) ---------- */
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 50);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- 4. Menú móvil (hamburger) ---------- */
  const hamburger = $('#hamburger');
  const mobileMenu = $('#mobileMenu');
  const setMenu = (open) => {
    document.body.classList.toggle('menu-open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  hamburger.addEventListener('click', () => {
    setMenu(!document.body.classList.contains('menu-open'));
  });
  $$('#mobileMenu a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  window.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- 5. Smooth scroll para anchors (#inicio, #carta…) ---------- */
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({
        top,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  });

  /* ---------- 6. Reveal on scroll ----------
     Añade .visible a cada elemento con .reveal cuando entra en viewport.
     Las clases d1..d5 generan stagger (ver CSS). 600ms ease-out. */
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    $$('section:not(.hero) .reveal').forEach(el => io.observe(el));
  } else {
    // Sin IO o con reduced-motion: mostramos todo de inmediato
    $$('.reveal').forEach(el => el.classList.add('visible'));
  }

  /* ---------- 7. Nav active state según sección visible ----------
     Observamos cada <section> con id y marcamos el link de la nav que apunta
     a esa sección. Solo una activa a la vez (la que más área visible tiene). */
  (function navActive() {
    if (!('IntersectionObserver' in window)) return;

    const sections = $$('main section[id]');
    const linksMap = new Map();
    $$('.nav-links a[href^="#"]').forEach(a => {
      const id = a.getAttribute('href').slice(1);
      if (id) linksMap.set(id, a);
    });
    if (sections.length === 0 || linksMap.size === 0) return;

    const setActive = (id) => {
      linksMap.forEach((link, key) => {
        link.classList.toggle('nav--active', key === id);
      });
    };

    // Llevamos la cuenta de cuánto se ve cada sección y elegimos la mayor
    const visibility = new Map();
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => visibility.set(e.target.id, e.intersectionRatio));
      let bestId = null, bestRatio = 0;
      visibility.forEach((ratio, id) => {
        if (ratio > bestRatio) { bestRatio = ratio; bestId = id; }
      });
      if (bestId) setActive(bestId);
    }, {
      // 0 / 0.25 / 0.5 / 0.75 / 1 da una buena resolución sin spamear
      threshold: [0, 0.25, 0.5, 0.75, 1],
      rootMargin: '-80px 0px -40% 0px'  // descontamos altura del nav y zona inferior
    });

    sections.forEach(s => io.observe(s));
  })();

  /* ---------- 8. Tabs de la carta ----------
     Al cambiar de pestaña marcamos las .reveal del nuevo panel como .visible
     directamente: si no, quedan en opacity:0 (el IntersectionObserver no las
     "vio" porque su panel estaba display:none). */
  const tabs = $$('.menu-tab');
  const panels = $$('.menu-panel');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.target;
      tabs.forEach(t => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      panels.forEach(p => {
        const active = p.id === 'panel-' + target;
        p.classList.toggle('is-active', active);
        p.hidden = !active;
        if (active) {
          $$('.reveal', p).forEach(el => el.classList.add('visible'));
        }
      });
    });
  });

  /* ---------- 9. Estrellas de reseñas (SVG inline) ----------
     Color dorado #C9A84C como pidió el brief. Generamos SVGs porque así
     no dependemos de íconos externos ni de fuentes de íconos. */
  const STAR_GOLD = '#C9A84C';
  const STAR_EMPTY = 'rgba(201,168,76,.22)';

  const starSolid = () =>
    `<svg width="16" height="16" viewBox="0 0 24 24" fill="${STAR_GOLD}" aria-hidden="true">
       <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
     </svg>`;
  const starHalf = (id) =>
    `<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
       <defs>
         <linearGradient id="${id}" x1="0" x2="1" y1="0" y2="0">
           <stop offset="50%" stop-color="${STAR_GOLD}"/>
           <stop offset="50%" stop-color="${STAR_EMPTY}"/>
         </linearGradient>
       </defs>
       <path fill="url(#${id})" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
     </svg>`;
  const starEmpty = () =>
    `<svg width="16" height="16" viewBox="0 0 24 24" fill="${STAR_EMPTY}" aria-hidden="true">
       <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
     </svg>`;

  // Estrellas individuales por reseña (data-stars="N")
  $$('.review .stars').forEach((el) => {
    const n = parseInt(el.dataset.stars || '5', 10);
    el.innerHTML = Array.from({ length: 5 }, (_, k) =>
      k < n ? starSolid() : starEmpty()
    ).join('');
  });

  // Rating agregado: 4.1 = 4 enteras + 1 media
  const ratingStars = $('#ratingStars');
  if (ratingStars) {
    ratingStars.innerHTML =
      Array.from({ length: 4 }, () => starSolid()).join('') +
      starHalf('rs-grad-' + Math.random().toString(36).slice(2, 7));
  }

  /* ---------- 10. Hoy + indicador abierto/cerrado ----------
     - Marca el día actual en la tabla de horarios con clase .today
     - Genera el badge "ABIERTO AHORA" / "CERRADO" según el horario
     Día en JS: 0=Domingo, 1=Lunes, ..., 6=Sábado */
  const schedule = {
    0: [9, 0, 15, 0],     // Domingo
    1: [8, 0, 20, 30],    // Lunes
    2: [8, 0, 20, 30],    // Martes
    3: [8, 0, 20, 30],    // Miércoles
    4: [8, 0, 20, 30],    // Jueves
    5: [8, 0, 20, 30],    // Viernes
    6: [9, 0, 20, 30]     // Sábado
  };

  const now = new Date();
  const day = now.getDay();
  const todayRow = $(`#hoursList div[data-day="${day}"]`);
  if (todayRow) todayRow.classList.add('today');

  const indicator = $('#openIndicator');
  if (indicator) {
    const [oh, om, ch, cm] = schedule[day];
    const minsNow = now.getHours() * 60 + now.getMinutes();
    const open  = oh * 60 + om;
    const close = ch * 60 + cm;
    const isOpen = minsNow >= open && minsNow < close;
    const fmt = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
    indicator.innerHTML = isOpen
      ? `<span class="open-now">Abierto ahora · cierra a las ${fmt(ch, cm)}</span>`
      : `<span class="open-now is-closed">Cerrado · abrimos a las ${fmt(oh, om)}</span>`;
  }

  /* ---------- 11. Año dinámico en el footer ---------- */
  const footerYear = $('#footerYear');
  if (footerYear) footerYear.textContent = String(new Date().getFullYear());

})();
