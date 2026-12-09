import { frameById, frames, original, photoAsset, rolls } from './film-data.js';
import { mountLetter, publishedAt } from './collection.js';
import { collection } from './state.js';
import { backdropClose, button, element, link, motion, openDialog, pad, picture, siteURL } from './ui.js';

const qs = selector => document.querySelector(selector);
const modeButtons = [...document.querySelectorAll('[data-mode]')];
const frameRoot = qs('#film-frames');
const rollHeader = qs('#film-roll-header');
const rollIndex = qs('#film-rolls');
const rollLinks = new Map();
const positions = new Map();
const developed = new Set();
let activeRoll;
let mode = 'contact';
let viewSequence = 0;
try {
  const savedMode = sessionStorage.getItem('wendy-film-mode');
  if (modeButtons.some(control => control.dataset.mode === savedMode)) mode = savedMode;
} catch { /* Session storage is optional. */ }

const development = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) {
    if (!isIntersecting) continue;
    development.unobserve(target);
    if (!motion.matches && !developed.has(target.dataset.frame)) {
      developed.add(target.dataset.frame);
      target.classList.add('film-developed');
    }
  }
}, { threshold: 0.28 }) : null;

function archivePicture(frame, sizes, eager, addOriginal) {
  const image = picture(photoAsset(frame, sizes, addOriginal), eager);
  image.addEventListener('error', () => {
    image.removeAttribute('srcset');
    image.src = original(frame);
  }, { once: true });
  return image;
}

function collectFilmSouvenirs() {
  collection.collect('contact');
  collection.collect('film-stamp');
}

function renderRollIndex() {
  qs('#count-total').textContent = `${frames.length} photographs / ${pad(rolls.length)} rolls`;
  for (const roll of rolls) {
    const entry = link('', '#' + roll.slug, 'film-index-entry');
    const titles = element('span', 'film-index-caption');
    titles.append(
      element('span', 'archive-kicker', `ROLL ${roll.id.split('–').at(-1)} · ${pad(roll.frames.length)} FRAMES`),
      element('strong', '', roll.title),
    );
    const previews = element('span', 'film-index-previews');
    for (const id of (roll.previews || [roll.cover])) {
      const frame = frameById(id);
      if (!frame) continue;
      const thumb = archivePicture(frame, '120px');
      thumb.alt = '';
      previews.append(thumb);
    }
    previews.setAttribute('aria-hidden', 'true');
    entry.append(titles, previews);
    entry.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      if (location.hash !== '#' + roll.slug) history.pushState(null, '', '#' + roll.slug);
      activate(roll);
      collectFilmSouvenirs();
      rollHeader.scrollIntoView({ block: 'start', behavior: motion.matches ? 'auto' : 'smooth' });
      qs('#film-roll-title').focus({ preventScroll: true });
    });
    rollLinks.set(roll.slug, entry);
    // Keep each collection a native destination, including with a direct URL.
    const marker = element('span', 'film-hash-anchor');
    marker.id = roll.slug;
    rollIndex.append(marker, entry);
  }
}

function activate(roll, selection) {
  if (selection != null) positions.set(roll.slug, selection);
  if (activeRoll === roll && selection == null) return;
  activeRoll = roll;
  for (const [slug, anchor] of rollLinks) {
    if (slug === roll.slug) anchor.setAttribute('aria-current', 'location');
    else anchor.removeAttribute('aria-current');
  }
  const heading = element('h2', '', roll.title);
  heading.id = 'film-roll-title';
  heading.tabIndex = -1;
  const choices = [roll.id, roll.location, roll.date, roll.medium, `${roll.frames.length} frames`].filter(Boolean);
  rollHeader.replaceChildren(element('div', 'archive-kicker', choices.join(' / ')), heading);
  if (roll.description) rollHeader.append(element('p', 'film-lede', roll.description));
  if (roll.note) rollHeader.append(element('p', 'film-note', roll.note));
  if (roll.related) rollHeader.append(link(roll.related.text + ' ↗', siteURL(roll.related.href)));
  renderFrames();
}

function frameCard(frame) {
  const shot = button('', 'film-frame');
  shot.id = 'frame-' + frame.id;
  shot.dataset.photo = frame.id;
  shot.dataset.frame = frame.id;
  shot.title = 'Examine photograph';
  const window = element('span', 'film-frame-image');
  const sizes = {
    contact: '(max-width: 600px) 44vw, (max-width: 1050px) 27vw, 22vw',
    strip: '(max-width: 760px) 74vw, 55vw',
    exhibition: '(max-width: 760px) 92vw, 62vw',
  };
  const image = archivePicture(frame, sizes[mode]);
  image.alt = '';
  window.append(image);
  const label = element('span', 'film-frame-label');
  label.append(element('span', 'archive-kicker', pad(frame.number)), element('span', 'film-frame-title', frame.title));
  const note = element('span', 'film-frame-caption', [frame.caption, frame.location, frame.date, frame.camera].filter(Boolean).join(' · '));
  shot.append(window, label, note);
  return shot;
}

function renderFrames() {
  const sequence = ++viewSequence;
  development?.disconnect();
  for (const control of modeButtons) control.setAttribute('aria-pressed', String(control.dataset.mode === mode));
  const group = frames.filter(frame => frame.roll === activeRoll);
  const cards = group.map(frameCard);
  if (mode === 'strip') {
    const selected = positions.get(activeRoll.slug) || 0;
    for (const i of [selected - 1, selected, selected + 1]) {
      const image = cards[i]?.querySelector('img');
      if (image) image.loading = 'eager';
    }
  }
  if (mode !== 'strip') {
    const area = element('div', 'film-' + mode);
    if (mode === 'exhibition') {
      group.forEach((frame, index) => {
        if (frame.id === frame.roll.cover || index % 5 === 0) cards[index].classList.add('film-wide');
      });
    }
    area.append(...cards);
    frameRoot.replaceChildren(area);
  } else {
    const track = element('div', 'film-strip');
    track.setAttribute('role', 'region');
    track.setAttribute('aria-label', 'Scrollable filmstrip');
    track.tabIndex = 0;
    track.append(...cards);
    const controls = element('div', 'film-strip-controls');
    const prev = button('← Previous');
    const next = button('Next →');
    const status = element('p', 'archive-kicker');
    const caption = element('p', 'film-strip-caption');
    const picker = element('select', 'film-frame-picker');
    picker.setAttribute('aria-label', 'Jump to a filmstrip frame');
    for (const frame of group) {
      const option = element('option', '', `${pad(frame.number)} · ${frame.title}`);
      option.value = frame.number - 1;
      picker.append(option);
    }
    const readout = element('div', 'film-strip-readout');
    readout.append(status, caption, picker);
    controls.append(prev, readout, next);
    frameRoot.replaceChildren(track, controls);
    const roll = activeRoll;
    let selected = positions.get(roll.slug) || 0;
    let scrollFrame = 0;
    const offset = card => card.offsetLeft + (card.offsetWidth - track.clientWidth) / 2;
    function mark(index) {
      selected = index;
      positions.set(roll.slug, index);
      const frame = group[index];
      for (const [i, card] of cards.entries()) {
        card.toggleAttribute('data-active', i === selected);
        card.tabIndex = i === selected ? 0 : -1;
      }
      status.textContent = `FRAME ${pad(frame.number)} / ${pad(group.length)} · ${frame.title}`;
      caption.textContent = [frame.caption, frame.location, frame.date, frame.camera].filter(Boolean).join(' · ');
      picker.value = String(index);
      prev.disabled = index === 0;
      next.disabled = index === cards.length - 1;
    }
    function go(index, immediate = false) {
      const target = Math.min(cards.length - 1, Math.max(0, index));
      mark(target);
      track.scrollTo({ left: offset(cards[target]), behavior: immediate || motion.matches ? 'auto' : 'smooth' });
    }
    function nearest() {
      return cards.reduce((best, card, index) =>
        Math.abs(offset(card) - track.scrollLeft) < Math.abs(offset(cards[best]) - track.scrollLeft) ? index : best, 0);
    }
    let targetIndex = null;
    function step(index) {
      targetIndex = Math.min(cards.length - 1, Math.max(0, index));
      go(targetIndex);
    }
    prev.addEventListener('click', () => step((targetIndex ?? selected) - 1));
    next.addEventListener('click', () => step((targetIndex ?? selected) + 1));
    picker.addEventListener('change', () => step(Number(picker.value)));
    track.addEventListener('keydown', event => {
      const delta = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
      if (!delta) return;
      event.preventDefault();
      step((targetIndex ?? selected) + delta);
      if (event.target !== track) cards[selected].focus({ preventScroll: true });
    });
    track.addEventListener('wheel', () => { targetIndex = null; }, { passive: true });
    track.addEventListener('pointerdown', () => { targetIndex = null; });
    track.addEventListener('scroll', () => {
      if (scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0;
        if (sequence !== viewSequence) return;
        const index = nearest();
        if (targetIndex !== null && index !== targetIndex) return;
        targetIndex = null;
        if (index !== selected) mark(index);
      });
    }, { passive: true });
    enableStripDrag(track, () => go(nearest()));
    go(selected, true);
  }
  for (const card of cards) development?.observe(card);
}

function enableStripDrag(track, settle) {
  let drag;
  let skipClick = false;
  track.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    skipClick = false;
    drag = { id: event.pointerId, x: event.clientX, scroll: track.scrollLeft, moved: false };
  });
  track.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId || event.buttons !== 1) return;
    const delta = event.clientX - drag.x;
    if (!drag.moved && Math.abs(delta) < 7) return;
    if (!drag.moved) {
      drag.moved = true;
      track.setPointerCapture(event.pointerId);
      track.classList.add('film-dragging');
    }
    track.scrollLeft = drag.scroll - delta;
  });
  function release(event) {
    if (drag?.id !== event.pointerId) return;
    if (drag.moved) {
      skipClick = event.type === 'pointerup';
      track.classList.remove('film-dragging');
      settle();
    }
    drag = null;
  }
  track.addEventListener('pointerup', release);
  track.addEventListener('pointercancel', release);
  track.addEventListener('lostpointercapture', release);
  track.addEventListener('click', event => {
    if (skipClick && event.detail) {
      event.preventDefault();
      event.stopPropagation();
      skipClick = false;
    }
  }, true);
}

const viewer = qs('#lightbox');
const well = qs('#lb-image-well');
const caption = qs('#lb-caption');
const progress = qs('#lb-progress');
const play = qs('#lb-play');
const zoom = qs('#lb-zoom');
const share = qs('#lb-share');
const close = qs('#lb-close');
const letterSlot = qs('#lb-letter');
let current;
let originalHash = '';
let playing = false;
const slideDuration = 4500;
let slideshowTimer;
let slideProgress;
let returnFocus;

function labelPhotoURL(hash) {
  history.replaceState(null, '', location.pathname + location.search + hash);
}

function show(frame, retry = false) {
  current = frame;
  positions.set(frame.roll.slug, frame.number - 1);
  collectFilmSouvenirs();
  zoom.setAttribute('aria-pressed', 'false');
  zoom.textContent = 'Zoom in';
  well.classList.remove('is-zoomed');
  well.removeAttribute('tabindex');
  well.removeAttribute('role');
  well.removeAttribute('aria-label');
  const asset = photoAsset(frame, '(max-width: 760px) 92vw, 75vw');
  if (retry) {
    asset.src += '?retry=' + Date.now();
    delete asset.sources;
  }
  const image = picture(asset, true);
  image.addEventListener('error', () => {
    if (image.src !== original(frame)) {
      image.removeAttribute('srcset');
      image.src = original(frame);
      return;
    }
    const failed = button('Photograph unavailable. Try again');
    failed.addEventListener('click', () => show(frame, true));
    image.replaceWith(failed);
    stopSlideshow();
  });
  well.replaceChildren(image);
  qs('#lb-hd').href = original(frame);
  const meta = [frame.roll.id, `FRAME ${pad(frame.number)} / ${pad(frame.roll.frames.length)}`, frame.location || frame.roll.location, frame.date, frame.camera, frame.medium || frame.roll.medium].filter(Boolean);
  caption.replaceChildren(element('p', 'archive-kicker', meta.join(' · ')), element('p', 'film-viewer-title', frame.title));
  if (frame.caption) caption.append(element('p', '', frame.caption));
  if (frame.note) caption.append(element('p', 'film-note', frame.note));
  letterSlot.replaceChildren();
  letterSlot.dataset.label = 'Turn the print over';
  mountLetter([letterSlot], publishedAt('photo-back', frame.id));
  labelPhotoURL('#photo-' + frame.id);
  if (playing) queueSlide();
  return image;
}

function examine(frame, trigger) {
  if (viewer.open) { show(frame); return; }
  const oldHash = location.hash;
  originalHash = /^#(?:photo-|random)/.test(oldHash) ? '#' + frame.roll.slug : oldHash;
  returnFocus = trigger;
  const source = trigger?.querySelector('img');
  function open() {
    const image = show(frame);
    openDialog(viewer, trigger, false);
    if (source && !motion.matches) image.style.viewTransitionName = 'archive-frame-transfer';
  }
  if (!motion.matches && source?.complete && source.naturalWidth && document.startViewTransition) {
    source.style.viewTransitionName = 'archive-frame-transfer';
    const transition = document.startViewTransition(() => {
      source.style.viewTransitionName = '';
      open();
    });
    transition.finished.catch(() => {}).finally(() => {
      const target = well.querySelector('img');
      if (target) target.style.viewTransitionName = '';
    });
  } else {
    open();
  }
}

function move(delta) {
  const index = frames.indexOf(current);
  show(frames[(index + delta + frames.length) % frames.length]);
}

function queueSlide() {
  clearTimeout(slideshowTimer);
  slideProgress?.cancel();
  if (!motion.matches && progress.animate) {
    slideProgress = progress.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], slideDuration);
  }
  slideshowTimer = setTimeout(() => move(1), slideDuration);
}

function startSlideshow() {
  if (!viewer.open) return;
  playing = true;
  play.textContent = 'Pause slideshow';
  play.setAttribute('aria-pressed', 'true');
  queueSlide();
}

function stopSlideshow() {
  clearTimeout(slideshowTimer);
  slideProgress?.cancel();
  playing = false;
  play.textContent = 'Play slideshow';
  play.setAttribute('aria-pressed', 'false');
}

backdropClose(viewer);
close.addEventListener('click', () => viewer.close());
viewer.addEventListener('close', () => {
  stopSlideshow();
  labelPhotoURL(originalHash);
  if (returnFocus?.isConnected && returnFocus !== document.body) {
    returnFocus.focus({ preventScroll: true });
  } else {
    const roll = rolls.find(entry => '#' + entry.slug === originalHash) || current.roll;
    activate(roll, roll === current.roll ? current.number - 1 : undefined);
    const frame = qs('#frame-' + current.id);
    const target = mode === 'strip' ? rollHeader.querySelector('h2') : frame || rollHeader.querySelector('h2');
    target?.focus({ preventScroll: true });
    rollHeader.scrollIntoView({ block: 'start', behavior: 'auto' });
  }
});
qs('#lb-prev').addEventListener('click', () => move(-1));
qs('#lb-next').addEventListener('click', () => move(1));
play.addEventListener('click', () => playing ? stopSlideshow() : startSlideshow());
zoom.addEventListener('click', () => {
  const image = well.querySelector('img');
  if (!image) return;
  const on = well.classList.toggle('is-zoomed');
  zoom.setAttribute('aria-pressed', String(on));
  zoom.textContent = on ? 'Fit photograph' : 'Zoom in';
  image.removeAttribute('srcset');
  image.src = on ? original(current) : photoAsset(current).src;
  well.tabIndex = on ? 0 : -1;
  if (on) {
    well.setAttribute('role', 'region');
    well.setAttribute('aria-label', 'Zoomed photograph, scroll to pan');
  } else {
    well.removeAttribute('tabindex');
    well.removeAttribute('role');
    well.removeAttribute('aria-label');
  }
});
share.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    share.textContent = 'Link copied';
    setTimeout(() => { share.textContent = 'Copy link'; }, 1800);
  } catch {
    const field = element('input', 'film-share-url');
    field.readOnly = true;
    field.value = location.href;
    field.setAttribute('aria-label', 'Link to this photograph');
    caption.append(field);
    field.select();
  }
});
viewer.addEventListener('keydown', event => {
  if (well.classList.contains('is-zoomed') && well.contains(event.target)) return;
  if (event.target.closest('input, select, textarea')) return;
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    move(event.key === 'ArrowRight' ? 1 : -1);
  }
});
let touch;
well.addEventListener('touchstart', event => {
  touch = event.touches.length === 1 ? event.touches[0] : null;
}, { passive: true });
well.addEventListener('touchcancel', () => { touch = null; });
well.addEventListener('touchend', event => {
  if (!touch || well.classList.contains('is-zoomed')) return;
  const end = event.changedTouches[0];
  const delta = end.clientX - touch.clientX;
  const vertical = end.clientY - touch.clientY;
  touch = null;
  if (Math.abs(delta) > 45 && Math.abs(delta) > Math.abs(vertical)) move(delta < 0 ? 1 : -1);
}, { passive: true });

document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-photo]');
  if (!trigger || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const frame = frameById(trigger.dataset.photo);
  if (!frame) return;
  event.preventDefault();
  examine(frame, trigger);
});
for (const control of modeButtons) {
  control.addEventListener('click', () => {
    if (mode === control.dataset.mode) return;
    mode = control.dataset.mode;
    try { sessionStorage.setItem('wendy-film-mode', mode); } catch { /* Optional. */ }
    renderFrames();
    collectFilmSouvenirs();
  });
}
function random() { return frames[Math.floor(Math.random() * frames.length)]; }
qs('#btn-random').addEventListener('click', event => examine(random(), event.currentTarget));
qs('#btn-slideshow').addEventListener('click', event => {
  examine(frames[0], event.currentTarget);
  startSlideshow();
});

function fromHash(initial = false) {
  const key = location.hash.slice(1);
  if (key === 'random') return examine(random());
  const frame = key.startsWith('photo-') && frameById(key.slice(6));
  if (frame) {
    activate(frame.roll, frame.number - 1);
    return examine(frame);
  }
  const roll = rolls.find(entry => entry.slug === key);
  if (roll) {
    activate(roll);
    if (initial) requestAnimationFrame(() => rollHeader.scrollIntoView({ block: 'start', behavior: 'auto' }));
  }
}

renderRollIndex();
activate(rolls[0]);
fromHash(true);
window.addEventListener('hashchange', () => fromHash());
const menu = qs('#nav-menu');
const menuToggle = qs('#menu-toggle');
menuToggle.addEventListener('click', () => menuToggle.setAttribute('aria-expanded', String(menu.classList.toggle('open'))));
menu.addEventListener('click', event => {
  if (!event.target.closest('a')) return;
  menu.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
});
const progressBar = qs('#progress-bar');
window.addEventListener('scroll', () => {
  const range = document.documentElement.scrollHeight - innerHeight;
  progressBar.style.transform = 'scaleX(' + (range > 0 ? scrollY / range : 0) + ')';
}, { passive: true });

const soundtrack = qs('.film-soundtrack summary');
const audio = qs('#wendy-audio');
if (audio) {
  function updateSoundtrack() {
    soundtrack.textContent = audio.paused ? 'Soundtrack' : 'Soundtrack · playing';
  }
  for (const event of ['playing', 'pause', 'ended']) audio.addEventListener(event, updateSoundtrack);
}
