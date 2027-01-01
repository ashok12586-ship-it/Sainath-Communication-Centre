// Ten small animations. The page works the same if this file does not load.
(() => {
  const all = (s) => [...document.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 10 Curtain: once per visit
  let seen = false;
  try { seen = sessionStorage.getItem('curtain'); sessionStorage.setItem('curtain', '1'); } catch {}
  if (!seen && !calm) {
    const c = document.createElement('div');
    c.className = 'curtain';
    c.textContent = 'Sainath Communication Centre';
    c.setAttribute('aria-hidden', 'true');
    document.body.append(c);
    setTimeout(() => c.remove(), 1800);
  }

  // 2 Shrinking headline
  const shrink = () => document.documentElement.style.setProperty('--shrink', Math.max(0.8, 1 - scrollY / 1600));
  addEventListener('scroll', shrink, { passive: true });
  shrink();

  // 3 Drawn underline
  if ('IntersectionObserver' in window) {
    const seeIt = new IntersectionObserver((list) => list.forEach((e) => { if (e.isIntersecting) e.target.classList.add('drawn'); }));
    all('h2').forEach((h) => seeIt.observe(h));
  } else all('h2').forEach((h) => h.classList.add('drawn'));

  // 6 Soft shake and 4 Button to tick, on the three WhatsApp form buttons
  const forms = { wa: ['n', 'm'], wa2: ['n2', 'm2'], wa4: ['em4'] };
  for (const [id, fields] of Object.entries(forms)) {
    const button = document.getElementById(id);
    if (!button) continue;
    const label = button.textContent;
    button.addEventListener('click', (e) => {
      const empty = fields.map((f) => document.getElementById(f)).filter((i) => i && !i.value.trim());
      if (empty.length) {
        e.preventDefault();
        empty.forEach((i) => { i.classList.remove('shake'); void i.offsetWidth; i.classList.add('shake'); });
        empty[0].focus();
        return;
      }
      button.classList.add('ticked');
      button.textContent = '✓ Opening WhatsApp';
      setTimeout(() => { button.classList.remove('ticked'); button.textContent = label; }, 2200);
    });
    fields.forEach((f) => document.getElementById(f)?.addEventListener('input', (e) => e.target.classList.remove('shake')));
  }

  // 7 Tab glide
  const menu = document.querySelector('.menu');
  if (menu) {
    const bar = document.createElement('span');
    bar.className = 'glide';
    menu.append(bar);
    const links = [...menu.querySelectorAll('a')];
    const current = () => links.find((a) => a.getAttribute('href') === location.hash);
    const move = (a) => {
      bar.style.width = a ? `${a.offsetWidth}px` : '0';
      if (a) bar.style.transform = `translateX(${a.offsetLeft}px)`;
    };
    links.forEach((a) => ['pointerenter', 'focus', 'click'].forEach((t) => a.addEventListener(t, () => move(a))));
    menu.addEventListener('pointerleave', () => move(current()));
    addEventListener('hashchange', () => move(current()));
    addEventListener('resize', () => move(current()));
    move(current());
  }

  // 8 Grey shapes while pictures load
  all('img').forEach((img) => {
    if (img.complete) return;
    img.classList.add('skel');
    const done = () => img.classList.remove('skel');
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
  });

  // 9 Page slide
  const main = document.querySelector('main');
  addEventListener('hashchange', () => {
    if (!main) return;
    main.classList.remove('slide');
    void main.offsetWidth;
    main.classList.add('slide');
    main.addEventListener('animationend', () => main.classList.remove('slide'), { once: true });
  });
})();
