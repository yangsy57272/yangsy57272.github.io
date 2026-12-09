import { deskObjects } from './desk-data.js';
import { frameById, photoAsset } from './film-data.js';
import { mountLetter, publishedAt } from './collection.js';
import { collection } from './state.js';
import { button, element, link, makeDialog, motion, openDialog, picture, siteURL } from './ui.js';

const desk = document.querySelector('#wendys-desk');
const scene = document.querySelector('#desk-scene');
const objectIndex = document.querySelector('#desk-index-list');
const lamp = document.querySelector('#desk-light');
const mobile = matchMedia('(max-width: 760px)');
const objects = new Map();
const flowerTitle = document.querySelector('#curiosity-title').textContent;
const flowerStory = ['#curiosity-copy', '#curiosity-reflection'].map(selector => document.querySelector(selector).textContent);
let topLayer = Math.max(...deskObjects.map(object => Math.max(object.desktop[5], object.mobile[5])));
let apertureTimer;

function renderImage(asset, eager = false) {
  return picture({ ...asset, src: siteURL(asset.src) }, eager);
}

function symbol(id) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const use = document.createElementNS(svg.namespaceURI, 'use');
  use.setAttribute('href', '#' + id);
  svg.setAttribute('viewBox', '0 0 120 120');
  svg.setAttribute('aria-hidden', 'true');
  svg.append(use);
  return svg;
}

function setLayout(node, object) {
  const [x, y, width, ratio, angle, layer] = mobile.matches ? object.mobile : object.desktop;
  for (const [name, value] of Object.entries({
    x: x + '%', y: y + '%', width: width + '%', ratio, angle: angle + 'deg', layer,
  })) node.style.setProperty('--desk-' + name, value);
}

function artFor(object) {
  const art = element('span', 'desk-art desk-art-' + object.art);
  art.setAttribute('aria-hidden', 'true');
  if (object.asset) {
    art.classList.add('desk-art-custom');
    art.append(renderImage(object.asset));
    return art;
  }
  switch (object.art) {
    case 'notebook':
      art.append(element('span', 'desk-notebook-title', 'No three\nin a line'), renderImage(object.diagram));
      break;
    case 'prints': {
      const [first, second, third] = object.frames.map(frameById);
      [third, second, first].forEach((frame, index) => {
        const print = element('span', 'desk-print desk-print-' + index);
        print.append(picture(photoAsset(frame, '235px')));
        art.append(print);
      });
      break;
    }
    case 'camera': {
      const lens = element('span', 'desk-lens');
      lens.append(picture(photoAsset(frameById(object.frames[0]), '150px')));
      art.append(element('span', 'desk-viewfinder'), lens, element('span', 'desk-shutter'));
      break;
    }
    case 'laptop':
      art.append(element('span', 'desk-laptop-glyph', '{ }'));
      break;
    case 'robotics':
      art.append(renderImage(object.photos[0]), element('span', 'archive-kicker', 'IronPulse · 10541'));
      break;
    case 'record':
      art.append(element('span', 'desk-record-disc'));
      break;
    case 'flower':
      art.append(symbol(object.symbol));
      break;
  }
  return art;
}

function addEnvelope(object, container, indexEntry) {
  const letter = publishedAt(object.discovery);
  if (!letter) return;
  const physical = element('span');
  physical.dataset.label = object.name;
  physical.dataset.style = 'desk-object desk-letter-object';
  const alternative = element('span');
  alternative.dataset.label = 'Look under the notebook';
  mountLetter([physical, alternative], letter);
  const shell = physical.firstElementChild;
  setLayout(shell, object);
  shell.setAttribute('aria-label', object.name);
  const art = element('span', 'desk-envelope-art');
  art.setAttribute('aria-hidden', 'true');
  const label = element('span', 'desk-object-label', object.annotation);
  shell.replaceChildren(art, label);
  container.append(shell);
  indexEntry.append(alternative);
  objects.set(object, shell);
}

function renderDesk() {
  for (const [index, object] of deskObjects.entries()) {
    const item = element('li');
    if (object.action === 'letter') {
      addEnvelope(object, scene, item);
    } else {
      const control = object.href ? link('', object.href, 'desk-object') : button('', 'desk-object');
      control.dataset.object = object.id;
      control.style.setProperty('--desk-arrival', `${index * 43}ms`);
      control.setAttribute('aria-label', [object.imprint, object.annotation].filter(Boolean).join(' '));
      const label = element('span', 'desk-object-label', object.annotation);
      label.setAttribute('aria-hidden', 'true');
      control.append(artFor(object), label);
      setLayout(control, object);
      control.addEventListener('click', event => act(object, control, event));
      scene.append(control);
      const alternate = object.href ? link(object.name, object.href) : button(object.name);
      alternate.addEventListener('click', event => act(object, alternate, event));
      item.append(alternate);
      makeDraggable(control);
      objects.set(object, control);
    }
    if (item.childElementCount) objectIndex.append(item);
  }
}

function makeDraggable(node) {
  let drag;
  let skipClick = false;
  node.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    skipClick = false;
    const bounds = scene.getBoundingClientRect();
    const rect = node.getBoundingClientRect();
    drag = {
      id: event.pointerId, type: event.pointerType, x: event.clientX, y: event.clientY, bounds,
      left: rect.left - bounds.left, right: rect.right - bounds.left,
      top: rect.top - bounds.top, bottom: rect.bottom - bounds.top,
      centerX: rect.left + rect.width / 2 - bounds.left,
      centerY: rect.top + rect.height / 2 - bounds.top, moved: false,
    };
  });
  node.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!drag.moved) {
      if (drag.type === 'touch' && Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) {
        drag = null;
        return;
      }
      if (Math.hypot(dx, dy) < 8) return;
      drag.moved = true;
      node.setPointerCapture(event.pointerId);
      node.classList.add('is-dragging');
      node.style.setProperty('--desk-layer', ++topLayer);
    }
    const x = Math.max(7 - drag.left, Math.min(drag.bounds.width - drag.right - 7, dx));
    const y = Math.max(8 - drag.top, Math.min(drag.bounds.height - drag.bottom - 8, dy));
    node.style.setProperty('--desk-x', `${(drag.centerX + x) / drag.bounds.width * 100}%`);
    node.style.setProperty('--desk-y', `${(drag.centerY + y) / drag.bounds.height * 100}%`);
  });
  function finish(event) {
    if (drag?.id !== event.pointerId) return;
    skipClick = drag.moved && event.type === 'pointerup';
    node.classList.remove('is-dragging');
    drag = null;
  }
  node.addEventListener('pointerup', finish);
  node.addEventListener('pointercancel', finish);
  node.addEventListener('lostpointercapture', finish);
  node.addEventListener('click', event => {
    if (!skipClick || !event.detail) return;
    skipClick = false;
    event.preventDefault();
    event.stopImmediatePropagation();
  }, true);
  node.addEventListener('dragstart', event => event.preventDefault());
}

function reset() {
  for (const [object, node] of objects) {
    node.classList.remove('is-dragging');
    setLayout(node, object);
  }
}

const objectDisplays = {
  notebook(object, panel) {
    const page = element('div', 'desk-open-notebook');
    page.append(renderImage(object.diagram, true), element('p', 'archive-kicker', 'Grid transformations · Combinatorial geometry'));
    panel.append(page);
  },
  flower(object, panel) {
    const paper = element('div', 'desk-flower-letter');
    paper.append(symbol(object.symbol), element('h3', '', flowerTitle), ...flowerStory.map(text => element('p', '', text)));
    const story = link('Read more in Little Things ↗', '#curiosity');
    story.addEventListener('click', () => {
      document.querySelector('#curiosity-tab-flower').click();
      panel.closest('dialog').close();
    });
    paper.append(story);
    panel.append(paper);
  },
  workbench(object, panel) {
    const instructions = element('p', 'archive-kicker', 'Engineering & software');
    panel.append(instructions);
  },
  robotics(object, panel) {
    const stack = element('div', 'desk-robotics-photos');
    for (const photo of object.photos) {
      const print = element('figure');
      print.append(renderImage(photo, true), element('figcaption', '', photo.alt));
      stack.append(print);
    }
    panel.append(stack);
  },
  prints(object, panel) {
    const frame = frameById(object.frames[0]);
    const card = element('div', 'desk-examined-print');
    const front = picture(photoAsset(frame, '(max-width: 650px) 83vw, 550px'), true);
    const back = element('div', 'desk-print-back');
    back.hidden = true;
    back.append(element('p', 'archive-kicker', frame.roll.id), element('h3', '', frame.title), element('p', '', frame.caption));
    const noteSlot = element('span');
    noteSlot.dataset.label = 'Read the note';
    mountLetter([noteSlot], publishedAt('photo-back', frame.id));
    back.append(noteSlot);
    const flip = button('Turn the print over');
    flip.setAttribute('aria-pressed', 'false');
    flip.addEventListener('click', () => {
      const reverse = back.hidden;
      front.hidden = reverse;
      back.hidden = !reverse;
      flip.setAttribute('aria-pressed', String(reverse));
      flip.textContent = reverse ? 'Show the photograph' : 'Turn the print over';
      if (!motion.matches) card.animate([{ transform: 'perspective(600px) rotateY(-12deg)' }, { transform: 'none' }], { duration: 320, easing: 'ease-out' });
    });
    const links = element('div', 'desk-display-links');
    for (const id of object.frames) {
      const photo = frameById(id);
      links.append(link(photo.title + ' ↗', siteURL('photography.html#photo-' + id)));
    }
    card.append(front, back);
    panel.append(card, flip, links);
  },
};

const inspector = new Map();
function inspect(object, control) {
  let view = inspector.get(object.id);
  if (!view) {
    const title = object.action === 'workbench' ? 'The Workbench' : object.name;
    view = makeDialog('inspect-' + object.id, 'desk-inspect desk-inspect-' + object.art, title);
    objectDisplays[object.action](object, view.panel);
    if (object.links) {
      const list = element('div', 'desk-display-links');
      for (const entry of object.links) {
        const onHomepage = entry.href.startsWith('index.html#');
        const anchor = link(entry.text + ' ↗', onHomepage ? entry.href.slice('index.html'.length) : siteURL(entry.href));
        if (onHomepage) anchor.addEventListener('click', () => view.dialog.close());
        list.append(anchor);
      }
      view.panel.append(list);
    }
    inspector.set(object.id, view);
  }
  openDialog(view.dialog, control);
}

function act(object, control, event) {
  if (object.href && (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey)) return;
  if (object.action === 'camera') {
    if (motion.matches || !control.classList.contains('desk-object')) return;
    event.preventDefault();
    control.classList.add('is-opening');
    clearTimeout(apertureTimer);
    apertureTimer = setTimeout(() => location.assign(siteURL(object.href)), 310);
  } else if (object.action === 'music') {
    requestAnimationFrame(() => document.querySelector('#music .music-toggle')?.focus({ preventScroll: true }));
  } else {
    collection.collect(object.souvenir);
    inspect(object, control);
  }
}

function syncLamp() {
  const enabled = collection.afterHours;
  desk.toggleAttribute('data-after-hours', enabled);
  lamp.setAttribute('aria-pressed', String(enabled));
  document.querySelector('#desk-lamp-letter').hidden = !enabled || !publishedAt('after-hours');
}

renderDesk();
syncLamp();
document.querySelector('#desk-reset').addEventListener('click', reset);
lamp.addEventListener('click', () => {
  collection.light(!collection.afterHours);
  if (collection.afterHours) collection.collect('late-ticket');
  syncLamp();
});
mobile.addEventListener('change', reset);
window.addEventListener('pageshow', () => {
  scene.querySelector('.is-opening')?.classList.remove('is-opening');
  syncLamp();
});

const audio = document.querySelector('#wendy-audio');
if (audio) {
  const play = () => desk.classList.toggle('desk-music-playing', !audio.paused && !audio.ended);
  for (const type of ['playing', 'pause', 'ended', 'error']) audio.addEventListener(type, play);
  play();
}
if ('IntersectionObserver' in window) {
  const entrance = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    scene.classList.add('desk-arrived');
    entrance.disconnect();
  }, { threshold: .2 });
  entrance.observe(scene);
}
