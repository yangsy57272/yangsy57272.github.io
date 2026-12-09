export const motion = matchMedia('(prefers-reduced-motion: reduce)');
export const pad = (number, places = 2) => String(number).padStart(places, '0');
export const siteURL = path => new URL('../' + path, import.meta.url).href;

export function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

export function button(text, className = 'archive-action') {
  const node = element('button', className, text);
  node.type = 'button';
  return node;
}

export function link(text, href, className = 'archive-action') {
  const node = element('a', className, text);
  node.href = href;
  return node;
}

export function picture({ src, width, height, alt = '', sources }, eager = false) {
  const img = element('img');
  Object.assign(img, { alt, width, height, loading: eager ? 'eager' : 'lazy', decoding: 'async', draggable: false });
  if (sources) {
    img.sizes = sources.sizes;
    img.srcset = sources.srcset;
  }
  img.src = src;
  return img;
}

function trapTab(event) {
  if (event.key !== 'Tab') return;
  const dialog = event.currentTarget;
  const controls = [...dialog.querySelectorAll('button, a[href], input, select, textarea, [tabindex], summary')]
    .filter(node => node.tabIndex >= 0 && !node.disabled && node.getClientRects().length);
  const first = controls[0];
  const last = controls.at(-1);
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

const dialogs = new Set();
let previousOverflow;
export function openDialog(dialog, trigger = document.activeElement, restore = true) {
  if (dialog.open) return;
  dialog.showModal();
  if (!dialogs.size) {
    previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
  }
  dialogs.add(dialog);
  dialog.addEventListener('keydown', trapTab);
  dialog.addEventListener('close', () => {
    dialog.removeEventListener('keydown', trapTab);
    dialogs.delete(dialog);
    if (!dialogs.size) document.documentElement.style.overflow = previousOverflow;
    if (restore && trigger?.isConnected) trigger.focus({ preventScroll: true });
  }, { once: true });
}

export function backdropClose(dialog) {
  let down = false;
  dialog.addEventListener('pointerdown', event => { down = event.target === dialog; });
  dialog.addEventListener('click', event => {
    if (down && event.target === dialog) dialog.close();
    down = false;
  });
}

export function makeDialog(id, className, title) {
  const dialog = element('dialog', 'archive-dialog ' + className);
  dialog.id = id;
  const panel = element('div', 'archive-dialog-panel');
  const heading = element('h2', '', title);
  heading.id = id + '-title';
  dialog.setAttribute('aria-labelledby', heading.id);
  const close = button('×', 'archive-close');
  close.setAttribute('aria-label', 'Close ' + title);
  close.autofocus = true;
  close.addEventListener('click', () => dialog.close());
  panel.append(close, heading);
  dialog.append(panel);
  document.body.append(dialog);
  backdropClose(dialog);
  return { dialog, panel, heading, close };
}
