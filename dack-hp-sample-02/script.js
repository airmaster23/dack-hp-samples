(() => {
  const header = document.getElementById('siteHeader');
  const nav = document.getElementById('nav');
  const burger = document.getElementById('burger');

  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 16);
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

  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
  }), { threshold: .1, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.section > .wrap > *, .hero__copy > *, .hero__photo, .service__item, .voice__card, .flow__steps li').forEach((el, i) => {
    el.classList.add('fade-in');
    if (i % 3) el.style.setProperty('--d', `${(i % 3) * 0.08}s`);
    io.observe(el);
  });

  const form = document.querySelector('.contact-form');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const b = form.querySelector('button');
    const txt = b.textContent;
    b.textContent = 'これはサンプル表示です';
    b.disabled = true;
    setTimeout(() => { b.textContent = txt; b.disabled = false; }, 2400);
  });
})();
