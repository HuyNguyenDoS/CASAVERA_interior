const links = [...document.querySelectorAll<HTMLAnchorElement>('a[data-lb]')];
const dlg = document.getElementById('lightbox') as HTMLDialogElement | null;
if (dlg && links.length) {
  const img = document.getElementById('lb-img') as HTMLImageElement;
  const cap = document.getElementById('lb-cap')!;
  const count = document.getElementById('lb-count')!;
  let i = 0;
  const show = (n: number) => {
    i = (n + links.length) % links.length;
    const a = links[i];
    img.style.opacity = '0';
    const next = new Image();
    next.onload = () => { img.src = next.src; img.alt = a.dataset.alt || ''; img.style.opacity = '1'; };
    next.src = a.href;
    cap.textContent = a.dataset.caption || '';
    count.textContent = `${String(i + 1).padStart(2, '0')} / ${String(links.length).padStart(2, '0')}`;
    // warm neighbours
    [i + 1, i - 1].forEach((k) => { new Image().src = links[(k + links.length) % links.length].href; });
  };
  const open = (n: number) => { dlg.showModal(); document.body.style.overflow = 'hidden'; show(n); };
  links.forEach((a, n) => a.addEventListener('click', (e) => { e.preventDefault(); open(n); }));
  document.getElementById('lb-close')!.addEventListener('click', () => dlg.close());
  document.getElementById('lb-prev')!.addEventListener('click', () => show(i - 1));
  document.getElementById('lb-next')!.addEventListener('click', () => show(i + 1));
  dlg.addEventListener('close', () => (document.body.style.overflow = ''));
  dlg.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') show(i + 1); if (e.key === 'ArrowLeft') show(i - 1); });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  // touch swipe
  let x0 = 0;
  dlg.addEventListener('touchstart', (e) => (x0 = e.touches[0].clientX), { passive: true });
  dlg.addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); });
}
