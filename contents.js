import { backdropClose, motion, openDialog } from './archive/ui.js';

const main = document.querySelector('#main-content');
const header = document.querySelector('.home-header');
const rail = document.querySelector('#contents-rail');
const panel = document.querySelector('#site-contents');
const drawer = document.querySelector('#contents-drawer');
const toggle = document.querySelector('#contents-open');
const close = document.querySelector('#contents-close');
const compact = matchMedia('(max-width: 1080px)');
const links = new Map([...panel.querySelectorAll('a[href^="#"]')].map(link => [link.hash.slice(1), link]));
const sections = [...main.children].filter(section => links.has(section.id));
let current = null;
let pendingSection = null;
let scrollFrame;

function mark(section) {
  const link = links.get(section.id);
  if (link === current) return;
  current?.removeAttribute('aria-current');
  link.setAttribute('aria-current', 'location');
  current = link;
}

function markFromScroll() {
  scrollFrame = null;
  const marker = header.offsetHeight + 52;
  let section = sections[0];
  for (const candidate of sections) {
    if (candidate.getBoundingClientRect().top > marker) break;
    section = candidate;
  }
  if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3) section = sections.at(-1);
  mark(section);
}

function scheduleMark() {
  if (scrollFrame == null) scrollFrame = requestAnimationFrame(markFromScroll);
}

function jump(section) {
  const hash = '#' + section.id;
  if (location.hash !== hash) history.pushState(null, '', hash);
  const heading = section.querySelector('h1, h2') || section;
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
  section.scrollIntoView({ block: 'start', behavior: motion.matches ? 'auto' : 'smooth' });
}

function placePanel() {
  if (!compact.matches && drawer.open) drawer.close();
  (compact.matches ? drawer : rail).append(panel);
  rail.hidden = compact.matches;
  toggle.hidden = !compact.matches;
}

panel.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link || event.button || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

  const hash = link.getAttribute('href');
  const section = hash.startsWith('#') && document.getElementById(hash.slice(1));
  if (!section) {
    if (drawer.open) drawer.close();
    return;
  }
  event.preventDefault();
  if (drawer.open) {
    pendingSection = section;
    drawer.close();
  } else {
    jump(section);
  }
});

toggle.addEventListener('click', () => {
  openDialog(drawer, toggle, false);
  toggle.setAttribute('aria-expanded', 'true');
  current?.focus();
});
close.addEventListener('click', () => drawer.close());
drawer.addEventListener('close', () => {
  toggle.setAttribute('aria-expanded', 'false');
  if (pendingSection) {
    jump(pendingSection);
    pendingSection = null;
  } else if (compact.matches) {
    toggle.focus({ preventScroll: true });
  }
});

backdropClose(drawer);
placePanel();
markFromScroll();
compact.addEventListener('change', placePanel);
window.addEventListener('scroll', scheduleMark, { passive: true });
window.addEventListener('resize', scheduleMark);
window.addEventListener('pageshow', scheduleMark);
