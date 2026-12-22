// Shared, tiny client script: scroll reveals, header state, mobile menu.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Reveal on scroll
const els = document.querySelectorAll<HTMLElement>('[data-reveal]');
if (reduce || !('IntersectionObserver' in window)) {
  els.forEach((e) => e.classList.add('in'));
} else {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  els.forEach((e) => io.observe(e));
}

// Header: transparent over hero, ivory once scrolled; hides on scroll down, shows on scroll up
const header = document.getElementById('site-header');
if (header) {
  const overlay = header.hasAttribute('data-overlay');
  let last = scrollY;
  const onScroll = () => {
    const y = scrollY;
    header.classList.toggle('solid', overlay ? y > innerHeight * 0.6 : y > 8 || !overlay);
    if (!document.body.classList.contains('menu-open')) header.classList.toggle('hide', y > last + 4 && y > 400 ? true : y < last - 4 ? false : header.classList.contains('hide'));
    last = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// Mobile menu
const btn = document.getElementById('menu-btn');
const menu = document.getElementById('mobile-menu');
if (btn && menu && header) {
  const set = (open: boolean) => {
    btn.setAttribute('aria-expanded', String(open));
    menu.toggleAttribute('data-open', open);
    menu.setAttribute('aria-hidden', String(!open));
    header.classList.toggle('menu-open', open);
    document.body.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => set(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
  matchMedia('(min-width: 768px)').addEventListener('change', (m) => m.matches && set(false));
}

// Image-save deterrent: blocks right-click, drag-out and long-press save on images.
// This only stops casual saving; images can always be captured via DevTools/screenshots.
const isImageTarget = (t: EventTarget | null) =>
  t instanceof Element && !!t.closest('img, picture, figure, .ratio, [data-lb], #lightbox');
document.addEventListener('contextmenu', (e) => { if (isImageTarget(e.target)) e.preventDefault(); });
document.addEventListener('dragstart', (e) => { if (e.target instanceof Element && e.target.closest('img')) e.preventDefault(); });
