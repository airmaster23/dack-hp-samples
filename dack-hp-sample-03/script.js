(() => {
  const hdr = document.getElementById('hdr');
  const nav = document.getElementById('nav');
  const burger = document.getElementById('burger');
  const liveTime = document.getElementById('liveTime');

  const onScroll = () => hdr.classList.toggle('is-scrolled', window.scrollY > 16);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    if (nav.classList.contains('is-open')) {
      nav.classList.remove('is-open');
      burger.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  }));

  const tick = () => {
    const d = new Date();
    const pad = n => String(n).padStart(2, '0');
    liveTime.textContent = `JST ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  };
  tick();
  setInterval(tick, 1000);

  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('is-visible');
      if (e.target.matches('.stat-card')) animateNum(e.target);
      io.unobserve(e.target);
    }
  }), { threshold: .15, rootMargin: '0px 0px -8% 0px' });

  const targets = document.querySelectorAll('.sec-label, .big-h, .stat-card, .module, .cert__card, .case, .eq__list li, .eq__visual, .contact__lines > div, .contact__form, .security__lead');
  targets.forEach((el, i) => {
    el.classList.add('fade-in');
    if (i % 3) el.style.setProperty('--d', `${(i % 3) * 0.08}s`);
    io.observe(el);
  });

  function animateNum(card) {
    const num = card.querySelector('.stat-card__num b[data-count]');
    if (!num) return;
    const end = parseFloat(num.dataset.count);
    const isDecimal = !Number.isInteger(end);
    let start = 0;
    const dur = 1400;
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const v = start + (end - start) * eased;
      num.textContent = isDecimal ? v.toFixed(1) : Math.round(v);
      if (p < 1) requestAnimationFrame(step);
      else num.textContent = isDecimal ? end.toFixed(1) : end;
    };
    requestAnimationFrame(step);
  }

  const form = document.querySelector('.contact__form');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const b = form.querySelector('button[type="submit"]');
    const html = b.innerHTML;
    b.innerHTML = '// SAMPLE_MODE: SEND_DISABLED';
    b.disabled = true;
    setTimeout(() => { b.innerHTML = html; b.disabled = false; }, 2600);
  });
})();
