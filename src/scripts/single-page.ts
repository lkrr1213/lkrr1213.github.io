const nav = document.querySelector<HTMLElement>('.primary-nav');
const links = Array.from(nav?.querySelectorAll<HTMLAnchorElement>('a[href*="#"]') ?? []);
const sections = links.map((link) => ({
  link,
  target: document.getElementById(new URL(link.href).hash.slice(1)),
})).filter((item): item is { link: HTMLAnchorElement; target: HTMLElement } => !!item.target);

function updateNavigation() {
  const headerBottom = document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 0;
  let active = sections[0];
  for (const item of sections) {
    if (item.target.getBoundingClientRect().top <= headerBottom + 32) active = item;
  }
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8) {
    active = sections.at(-1) ?? active;
  }
  for (const item of sections) {
    if (item === active) item.link.setAttribute('aria-current', 'location');
    else item.link.removeAttribute('aria-current');
  }
}

function revealHashTarget() {
  let id: string;
  try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
  const target = document.getElementById(id);
  if (target instanceof HTMLDetailsElement) {
    target.open = true;
    requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
  }
  updateNavigation();
}

let scheduled = false;
window.addEventListener('scroll', () => {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => { updateNavigation(); scheduled = false; });
}, { passive: true });
window.addEventListener('resize', updateNavigation);
document.addEventListener('click', (event) => {
  if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const anchor = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
  if (!anchor) return;
  let id: string;
  try { id = decodeURIComponent(anchor.hash.slice(1)); } catch { return; }
  const target = document.getElementById(id);
  // Also reopen a detail when its hash is already in the address bar.
  if (target instanceof HTMLDetailsElement) target.open = true;
});
window.addEventListener('hashchange', revealHashTarget);
window.addEventListener('pageshow', revealHashTarget);
revealHashTarget();
