import { letters } from './letters-data.js';
import { collection } from './state.js';
import { button, element, link, makeDialog, openDialog, siteURL } from './ui.js';

export const publishedAt = (location, frame) => letters.find(letter =>
  letter.published && letter.paragraphs.length && letter.location === location && (!letter.frame || letter.frame === frame)
);

export function mountLetter(slots, letter) {
  if (!letter) return;
  for (const slot of slots) {
    const control = button(slot.dataset.label || 'Open the envelope', slot.dataset.style || 'archive-action archive-envelope-mark');
    control.setAttribute('aria-label', control.textContent);
    control.addEventListener('click', () => openLetter(letter, control));
    slot.append(control);
    slot.hidden = false;
  }
}

let letterView;
function openLetter(letter, trigger) {
  if (!letterView) letterView = makeDialog('archive-letter', 'archive-letter', 'A letter');
  const { dialog, panel, heading, close } = letterView;
  dialog.dataset.folded = 'true';
  heading.textContent = letter.title;
  const stamp = element('div', 'archive-kicker archive-letter-stamp', letter.number);
  const label = element('p', 'archive-letter-subtitle', letter.subtitle);
  const text = element('div', 'archive-letter-text');
  if (letter.date) text.append(element('p', 'archive-kicker', letter.date));
  for (const paragraph of letter.paragraphs) text.append(element('p', '', paragraph));
  if (letter.source && siteURL(letter.source.href) !== location.href) {
    const source = new URL(siteURL(letter.source.href));
    const onCurrentPage = source.pathname === location.pathname ||
      (source.pathname.endsWith('/index.html') && source.pathname.slice(0, -10) === location.pathname);
    const anchor = link(letter.source.text, onCurrentPage ? source.hash : source.href);
    if (onCurrentPage) anchor.addEventListener('click', () => {
      for (const open of [...document.querySelectorAll('.archive-dialog[open]')].reverse()) open.close();
    });
    text.append(anchor);
  }
  const envelope = element('div', 'archive-letter-envelope');
  const open = button('Unfold letter', 'archive-action');
  const read = () => {
    dialog.dataset.folded = 'false';
    envelope.hidden = true;
    heading.hidden = false;
    stamp.hidden = false;
    label.hidden = !letter.subtitle;
    text.hidden = false;
    collection.read(letter.id);
    collection.collect(letter.souvenir);
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  };
  open.addEventListener('click', read);
  envelope.append(element('span', 'archive-kicker', letter.number), open);
  heading.hidden = stamp.hidden = label.hidden = text.hidden = true;
  panel.replaceChildren(close, heading, envelope, label, text, stamp);
  openDialog(dialog, trigger);
  if (collection.found(letter.id)) read();
  else open.focus();
}

let book;
export function openLetterBook(trigger) {
  if (!book) book = makeDialog('archive-letter-book', 'archive-paper', 'Things You’ve Found');
  const { dialog, panel, close, heading } = book;
  function draw() {
    const published = letters.filter(letter => letter.published && letter.paragraphs.length);
    const found = published.filter(letter => collection.found(letter.id));
    const count = element('p', 'archive-kicker', `${found.length} of ${published.length} letters found`);
    const contents = element('ul', 'archive-found-list');
    for (const letter of found) {
      const item = element('li');
      const read = button(letter.title);
      read.addEventListener('click', () => openLetter(letter, read));
      item.append(read);
      contents.append(item);
    }
    const clue = published.find(letter => !collection.found(letter.id))?.clue;
    const reset = button('Reset letter discoveries');
    reset.addEventListener('click', () => {
      collection.resetLetters();
      draw();
      close.focus();
    });
    panel.replaceChildren(close, heading, count, contents);
    if (clue) panel.append(element('p', '', clue));
    if (found.length) panel.append(reset);
  }
  draw();
  openDialog(dialog, trigger);
}

for (const item of document.querySelectorAll('[data-archive-letter]')) {
  mountLetter([item], publishedAt(item.dataset.archiveLetter));
}
for (const trigger of document.querySelectorAll('[data-letter-book]')) {
  trigger.addEventListener('click', () => openLetterBook(trigger));
}
for (const trigger of document.querySelectorAll('[data-souvenir-drawer]')) {
  trigger.addEventListener('click', async () => {
    try {
      const { openDrawer } = await import('./souvenirs.js');
      openDrawer(trigger);
    } catch {
      const status = element('span', 'archive-status', 'The drawer could not open. Please reload and try again.');
      status.setAttribute('role', 'status');
      trigger.after(status);
    }
  });
}
