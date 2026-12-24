(() => {
  'use strict';

  /* Header shadow on scroll */
  const header = document.getElementById('siteHeader');
  const backToTop = document.getElementById('backToTop');

  const onScroll = () => {
    const scrolled = window.scrollY > 12;
    header.classList.toggle('scrolled', scrolled);
    backToTop.classList.toggle('visible', window.scrollY > 480);
  };
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* Mobile nav toggle */
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('mainNav');

  const closeNav = () => {
    nav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menu');
  };

  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeNav);
  });

  document.addEventListener('click', (e) => {
    if (nav.classList.contains('open') && !nav.contains(e.target) && !navToggle.contains(e.target)) {
      closeNav();
    }
  });

  /* Scroll reveal */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 70}ms`;
      observer.observe(el);
    });
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* FAQ accordion */
  document.querySelectorAll('.accordion-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const panel = trigger.nextElementSibling;
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';

      document.querySelectorAll('.accordion-trigger').forEach((t) => {
        t.setAttribute('aria-expanded', 'false');
        t.nextElementSibling.style.maxHeight = null;
      });

      if (!isOpen) {
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = `${panel.scrollHeight}px`;
      }
    });
  });

  /* Footer year */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* Parallax */
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.getElementById('stage').dataset.stage = '3';
    return;
  }

  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const small = window.matchMedia('(max-width: 980px)');
  const all = (sel) => [...document.querySelectorAll(sel)];

  const layers = all('[data-speed]').map((el) => ({ el, speed: Number(el.dataset.speed), hero: Boolean(el.closest('.hero')) }));
  const spinners = all('[data-spin]').map((el) => ({ el, spin: Number(el.dataset.spin) }));
  const floats = all('[data-depth]').map((el) => ({ el, depth: Number(el.dataset.depth), img: el.querySelector('img') }));
  const projects = all('.project-slot').map((slot) => ({
    slot, card: slot.firstElementChild, view: slot.querySelector('.window-view'), img: slot.querySelector('img'),
  }));
  const steps = all('.step').map((el) => ({ el }));
  const scene = document.getElementById('heroScene');
  const stage = document.getElementById('stage');

  let vh = 0;
  let y = window.scrollY;
  let mouseX = 0;
  let mouseY = 0;
  let mx = 0;
  let my = 0;
  let frame = 0;

  /* Posição no documento sem contar transforms */
  const docTop = (el) => {
    let top = 0;
    for (let n = el; n; n = n.offsetParent) top += n.offsetTop;
    return top;
  };

  const measure = () => {
    vh = window.innerHeight;
    layers.forEach((l) => {
      const box = l.el.closest('.service, .testimonial, .cta-final, .hero');
      l.mid = docTop(box) + box.offsetHeight / 2;
    });
    spinners.forEach((s) => { s.mid = docTop(s.el.closest('.service')); });
    floats.forEach((f) => { f.travel = Math.max(0, f.img.offsetHeight - f.img.parentElement.offsetHeight); });
    projects.forEach((p) => {
      p.top = docTop(p.slot);
      p.height = p.slot.offsetHeight;
      p.travel = p.img ? Math.max(0, p.img.offsetHeight - p.view.offsetHeight) : 0;
    });
    steps.forEach((s) => { s.mid = docTop(s.el) + s.el.offsetHeight / 2; });
    request();
  };

  const render = () => {
    frame = 0;
    const target = window.scrollY;
    y += (target - y) * 0.16;
    if (Math.abs(target - y) < 0.3) y = target;
    mx += (mouseX - mx) * 0.08;
    my += (mouseY - my) * 0.08;

    /* Telas pequenas: paralaxe bem mais suave */
    const factor = small.matches ? 0.1 : 1;
    const turn = small.matches ? 0.2 : 1;

    layers.forEach(({ el, speed, hero, mid }) => {
      const dist = hero ? y : y + vh / 2 - mid;
      if (Math.abs(dist) > vh * 1.6) return;
      el.style.transform = `translate3d(0, ${(-dist * speed * factor).toFixed(1)}px, 0)`;
    });

    spinners.forEach(({ el, spin, mid }) => {
      el.style.transform = `rotate(${((y - mid) * spin * 2 * turn).toFixed(1)}deg)`;
    });

    if (y < vh * 1.4) {
      const p = clamp(y / vh, 0, 1.4);
      scene.style.transform = `rotateX(${(8 - p * 10 * turn - my * 5).toFixed(2)}deg) rotateY(${(-20 + p * 14 * turn + mx * 7).toFixed(2)}deg) rotateZ(${(3 - p * 3 * turn).toFixed(2)}deg)`;
      floats.forEach(({ el, depth, img, travel }) => {
        const dx = -mx * 26 * depth;
        const dy = -my * 18 * depth - p * 190 * depth * factor;
        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, ${(depth * 130).toFixed(0)}px)`;
        img.style.transform = `translate3d(0, ${(-Math.min(p * 0.45 * turn, 1) * travel).toFixed(1)}px, 0)`;
      });
    }

    projects.forEach(({ card, img, top, height, travel }, i) => {
      if (y + vh < top - 200 || y > top + height + vh) return;
      const p = clamp((y + vh * 0.55 - top) / (height + vh * 0.35), 0, 1);
      if (img) img.style.transform = `translate3d(0, ${(-p * travel).toFixed(1)}px, 0)`;
      const next = projects[i + 1];
      const covered = next && !small.matches ? clamp((y + vh - next.top) / vh, 0, 1) : 0;
      card.style.transform = `scale(${(1 - covered * 0.07).toFixed(4)})`;
    });

    /* Etapa mais próxima do centro da tela */
    const focus = y + vh * (small.matches ? 0.72 : 0.5);
    let current = 0;
    steps.forEach((s, i) => { if (Math.abs(s.mid - focus) < Math.abs(steps[current].mid - focus)) current = i; });
    if (stage.dataset.stage !== String(current) || !steps[current].el.classList.contains('active')) {
      stage.dataset.stage = String(current);
      steps.forEach((s, i) => s.el.classList.toggle('active', i === current));
    }

    if (y !== target || Math.abs(mouseX - mx) > 0.002 || Math.abs(mouseY - my) > 0.002) request();
  };

  function request() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  document.addEventListener('scroll', request, { passive: true });
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.addEventListener('pointermove', (e) => {
      if (y > vh * 1.4) return;
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = (e.clientY / vh) * 2 - 1;
      request();
    }, { passive: true });
  }
  window.addEventListener('load', measure);
  new ResizeObserver(measure).observe(document.body);
  measure();
})();
