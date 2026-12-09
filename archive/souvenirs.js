import { exportPhotos, souvenirTemplates } from './souvenir-data.js';
import { frames, rolls } from './film-data.js';
import { collection } from './state.js';
import { button, element, makeDialog, openDialog, pad, siteURL } from './ui.js';

const SERIF = 'Georgia, "Times New Roman", serif';
const MONO = 'Menlo, Consolas, monospace';
const approved = frames.filter(frame => Object.hasOwn(exportPhotos, frame.id) && exportPhotos[frame.id]);
const visitDate = new Intl.DateTimeFormat('en', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date());
const wood = {
  paper: '#ebddbd', ink: '#2c4036', line: '#948065', accent: '#934832', edge: '#b8a78d',
};
const evening = {
  paper: '#332820', ink: '#f0d7aa', line: '#aa795c', accent: '#edac78', edge: '#a2795c',
};
let drawer;
let selectedId = 'admission';
let renderToken = 0;

function eligibleRolls(template) {
  return rolls.filter(roll => approved.filter(frame => frame.roll === roll).length >= template.minimum);
}

function available(template) {
  if (!collection.has(template.id)) return false;
  if (template.type === 'contact') return eligibleRolls(template).length > 0;
  if (template.type === 'postcard') return approved.length > 0;
  return true;
}

function font(ctx, size, family, style = '') {
  ctx.font = `${style} ${size}px ${family}`.trim();
}

function text(ctx, copy, x, y, width, size, family, style) {
  font(ctx, size, family, style);
  ctx.fillText(copy, x, y, width);
}

function line(ctx, x, y, toX, toY) {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(toX, toY);
  ctx.stroke();
}

function seal(ctx, x, y, radius, ink, room = '') {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-.12);
  ctx.strokeStyle = ink;
  ctx.fillStyle = ink;
  ctx.lineWidth = 2.5;
  for (const r of [radius, radius * .89]) {
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.textAlign = 'center';
  text(ctx, 'SY', 0, radius * .22, radius * 1.4, radius * .83, SERIF, 'italic');
  if (room) text(ctx, room, 0, radius * .56, radius * 1.32, radius * .2, MONO);
  ctx.restore();
}

function ticket(ctx, template, w, h) {
  const color = template.evening ? evening : wood;
  const seam = w - 475;
  ctx.fillStyle = color.paper;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = color.line;
  ctx.lineWidth = 2;
  ctx.strokeRect(35, 35, w - 70, h - 70);
  ctx.strokeRect(50, 50, w - 100, h - 100);
  ctx.setLineDash([12, 11]);
  line(ctx, seam, 50, seam, h - 50);
  ctx.setLineDash([]);

  ctx.fillStyle = color.ink;
  text(ctx, 'WENDY YANG   /   AN ARCHIVE OF BECOMING', 112, 155, seam - 190, 31, MONO);
  ctx.strokeStyle = color.edge;
  line(ctx, 112, 192, seam - 72, 192);
  text(ctx, template.evening ? 'Late-Night' : 'The Archive', 102, 402, seam - 190, 179, SERIF);
  text(ctx, 'Ticket', 109, 586, seam - 190, 164, SERIF, 'italic');
  ctx.fillStyle = color.accent;
  text(ctx, template.evening ? 'For a visit by lamplight.' : 'Collected moments, unfinished thoughts, and everything in between.', 112, 698, seam - 190, 41, SERIF, 'italic');
  ctx.fillStyle = color.ink;
  text(ctx, 'COLLECTED   /   ' + visitDate.toUpperCase(), 112, 792, seam - 190, 28, MONO);
  seal(ctx, seam + 216, 356, 128, color.accent, template.evening ? 'AFTER HOURS' : 'ADMISSION');
  ctx.textAlign = 'center';
  text(ctx, template.edition, seam + 216, 590, 335, 27, MONO);
  text(ctx, 'OPEN EDITION', seam + 216, 639, 335, 23, MONO);
  ctx.textAlign = 'left';

  ctx.globalCompositeOperation = 'destination-out';
  for (const y of [0, h]) {
    ctx.beginPath();
    ctx.arc(seam, y, 26, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalCompositeOperation = 'source-over';
}

function stamp(ctx, template, w, h) {
  ctx.fillStyle = wood.paper;
  ctx.fillRect(40, 40, w - 80, h - 80);
  ctx.globalCompositeOperation = 'destination-out';
  for (let n = 100; n <= w - 100; n += 80) {
    for (const [x, y] of [[n, 40], [n, h - 40], [40, n], [w - 40, n]]) {
      ctx.beginPath();
      ctx.arc(x, y, 24, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalCompositeOperation = 'source-over';
  ctx.strokeStyle = wood.ink;
  ctx.lineWidth = 4;
  ctx.strokeRect(115, 115, w - 230, h - 230);
  ctx.strokeRect(134, 134, w - 268, h - 268);
  ctx.textAlign = 'center';
  ctx.fillStyle = wood.ink;
  text(ctx, 'AN ARCHIVE OF BECOMING', w / 2, 261, w - 355, 45, MONO);
  ctx.strokeStyle = wood.accent;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(w / 2, 797, 416, 0, Math.PI * 2);
  ctx.stroke();
  drawStampMark(ctx, template.mark, w / 2, 797);
  ctx.fillStyle = wood.ink;
  text(ctx, template.room, w / 2, 1375, w - 330, 120, SERIF, 'italic');
  text(ctx, template.edition, w / 2, 1518, w - 330, 38, MONO);
  text(ctx, 'WENDY YANG', w / 2, 1590, w - 330, 33, MONO);
  ctx.textAlign = 'left';
}

function drawStampMark(ctx, mark, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.lineWidth = 7;
  if (mark === 'film') {
    ctx.strokeRect(-264, -166, 528, 332);
    ctx.strokeRect(-185, -121, 370, 242);
    for (const side of [-234, 206]) {
      for (let y = -132; y <= 104; y += 58) ctx.strokeRect(side, y, 28, 24);
    }
    ctx.beginPath();
    ctx.arc(0, 0, 83, 0, Math.PI * 2);
    ctx.stroke();
    for (let angle = 0; angle < 360; angle += 60) {
      const rad = angle * Math.PI / 180;
      line(ctx, Math.cos(rad) * 83, Math.sin(rad) * 83, Math.cos(rad + 1.4) * 38, Math.sin(rad + 1.4) * 38);
    }
  } else {
    const points = [[-208, 130], [-106, -108], [17, 95], [110, -140], [217, -16]];
    for (const [a, b] of [[0, 1], [0, 2], [0, 4], [1, 2], [1, 4], [2, 3], [2, 4], [3, 4]]) {
      line(ctx, ...points[a], ...points[b]);
    }
    ctx.fillStyle = wood.accent;
    for (const [x, y] of points) {
      ctx.beginPath();
      ctx.arc(x, y, 18, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function fit(ctx, img, x, y, w, h) {
  const scale = Math.min(w / img.naturalWidth, h / img.naturalHeight);
  const width = img.naturalWidth * scale;
  const height = img.naturalHeight * scale;
  ctx.drawImage(img, x + (w - width) / 2, y + (h - height) / 2, width, height);
}

function contact(ctx, template, w, h, picks, images) {
  const stock = '#28362e';
  ctx.fillStyle = stock;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#a28d68';
  ctx.lineWidth = 3;
  ctx.strokeRect(33, 33, w - 66, h - 66);
  ctx.fillStyle = '#f2e6c9';
  text(ctx, picks[0].roll.title, 94, 202, w - 188, 97, SERIF, 'italic');
  text(ctx, 'CONTACT CARD   /   ' + picks[0].roll.id, 98, 268, w - 195, 35, MONO);
  for (let x = 100; x <= w - 123; x += 53) {
    ctx.fillRect(x, 305, 29, 13);
    ctx.fillRect(x, h - 200, 29, 13);
  }
  const width = (w - 188 - 22 * (picks.length - 1)) / picks.length;
  for (const [i, frame] of picks.entries()) {
    const x = 94 + i * (width + 22);
    ctx.fillStyle = '#19231e';
    ctx.fillRect(x, 343, width, 487);
    fit(ctx, images[i], x + 10, 353, width - 20, 467);
    ctx.fillStyle = '#f2e6c9';
    text(ctx, 'FRAME ' + pad(frame.number), x + 9, 890, width - 15, 29, MONO);
  }
  text(ctx, template.edition + '   /   PHOTOGRAPHS BY WENDY YANG', 100, h - 95, w - 200, 28, MONO);
}

function postcard(ctx, template, w, h, picks, images) {
  const [frame] = picks;
  ctx.fillStyle = '#f3ead5';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = wood.line;
  ctx.lineWidth = 2;
  ctx.strokeRect(35, 35, w - 70, h - 70);
  ctx.fillStyle = '#e3d7ba';
  ctx.fillRect(68, 67, w - 136, 943);
  fit(ctx, images[0], 68, 67, w - 136, 943);
  ctx.fillStyle = wood.ink;
  text(ctx, frame.title, 80, 1097, w - 420, 63, SERIF, 'italic');
  text(ctx, 'The things I noticed along the way.', 83, 1150, w - 420, 31, SERIF);
  text(ctx, `${frame.roll.id}   /   ${template.edition}   /   WENDY YANG`, 83, 1202, w - 420, 25, MONO);
  seal(ctx, w - 156, 1111, 75, wood.accent, 'POSTCARD');
}

const drawings = { ticket, stamp, contact, postcard };

async function imageFor(frame) {
  const url = new URL(siteURL(exportPhotos[frame.id]));
  const assets = new URL(siteURL('assets/'));
  if (url.origin !== assets.origin || !url.pathname.startsWith(assets.pathname)) {
    throw new Error('Souvenir photographs must be local site assets');
  }
  const img = new Image();
  img.src = url.href;
  await img.decode();
  return img;
}

async function render(canvas, template, picks) {
  const [w, h] = template.size;
  const [images] = await Promise.all([Promise.all(picks.map(imageFor)), document.fonts?.ready]);
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');
  ctx.imageSmoothingQuality = 'high';
  drawings[template.type](ctx, template, w, h, picks, images);
}

function photoOptions(template, change) {
  const select = element('select', 'souvenir-select');
  const isContact = template.type === 'contact';
  const options = isContact ? eligibleRolls(template) : approved;
  select.setAttribute('aria-label', isContact ? 'Film roll for the contact card' : 'Photograph for the postcard');
  for (const [index, option] of options.entries()) {
    const node = element('option', '', option.title);
    node.value = index;
    select.append(node);
  }
  if (!isContact) {
    const update = () => change([options[Number(select.value)]]);
    select.addEventListener('change', update);
    return { picker: select, update };
  }

  const picker = element('div', 'souvenir-photo-picks');
  const fieldset = element('fieldset');
  picker.append(select, fieldset);
  let choices = [];
  function update() {
    const included = choices.filter(({ check }) => check.checked);
    for (const { check } of choices) check.disabled = included.length === 3 && !check.checked;
    change(included.map(({ frame }) => frame));
  }
  function changeRoll() {
    const roll = options[Number(select.value)];
    fieldset.replaceChildren(element('legend', '', 'Select two or three frames'));
    choices = approved.filter(frame => frame.roll === roll).map((frame, index) => {
      const label = element('label', 'souvenir-photo-choice');
      const check = element('input');
      check.type = 'checkbox';
      check.checked = index < 3;
      check.addEventListener('change', update);
      label.append(check, element('span', '', `${pad(frame.number)} · ${frame.title}`));
      fieldset.append(label);
      return { frame, check };
    });
    update();
  }
  select.addEventListener('change', changeRoll);
  changeRoll();
  return { picker, update };
}

function renderDrawer(trigger) {
  const { dialog, panel, heading, close } = drawer;
  const availableTemplates = souvenirTemplates.filter(available);
  const tray = element('div', 'souvenir-tray');
  tray.setAttribute('role', 'group');
  tray.setAttribute('aria-label', 'Available souvenirs');
  const preview = element('div', 'souvenir-preview');
  const controls = element('div', 'souvenir-controls');
  const status = element('p', 'archive-status');
  status.setAttribute('role', 'status');
  panel.replaceChildren(close, heading, tray, preview, controls, status);
  if (!availableTemplates.some(template => template.id === selectedId)) selectedId = 'admission';
  for (const template of availableTemplates) {
    const tab = button(template.title, 'souvenir-tab souvenir-' + template.type);
    tab.dataset.template = template.id;
    tab.classList.toggle('souvenir-late', Boolean(template.evening));
    tab.addEventListener('click', () => select(template));
    tray.append(tab);
  }

  function select(template) {
    selectedId = template.id;
    for (const item of tray.children) item.setAttribute('aria-pressed', String(item.dataset.template === selectedId));
    const canvas = element('canvas');
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', 'Preview of ' + template.title);
    canvas.hidden = true;
    const title = element('h3', 'souvenir-preview-title', template.title);
    preview.replaceChildren(canvas);
    const download = button('Download PNG');
    const retry = button('Retry preview');
    retry.hidden = true;
    controls.replaceChildren(title, download);
    async function previewImage(picks) {
      const token = ++renderToken;
      canvas.hidden = true;
      download.disabled = true;
      retry.hidden = true;
      if (template.minimum && picks.length < template.minimum) {
        status.textContent = 'Select at least two frames to preview the contact card.';
        return;
      }
      status.textContent = 'Preparing preview…';
      try {
        await render(canvas, template, picks);
        if (token !== renderToken) return;
        canvas.hidden = false;
        download.disabled = false;
        status.textContent = '';
      } catch {
        if (token !== renderToken) return;
        retry.hidden = false;
        status.textContent = 'This preview could not load.';
      }
    }
    if (template.minimum) {
      const { picker, update } = photoOptions(template, previewImage);
      controls.insertBefore(picker, download);
      retry.addEventListener('click', update);
      update();
    } else {
      retry.addEventListener('click', () => previewImage([]));
      previewImage([]);
    }
    controls.append(retry);
    download.addEventListener('click', () => {
      const token = renderToken;
      download.disabled = true;
      status.textContent = 'Preparing PNG…';
      function finish(blob) {
        if (token !== renderToken) return;
        download.disabled = false;
        if (!blob) {
          status.textContent = 'The PNG could not be prepared. Try downloading again.';
          return;
        }
        const url = URL.createObjectURL(blob);
        const file = element('a');
        file.href = url;
        file.download = `wendy-archive-${template.id}.png`;
        dialog.append(file);
        file.click();
        file.remove();
        setTimeout(() => URL.revokeObjectURL(url), 60_000);
        status.textContent = 'PNG download requested.';
      }
      try { canvas.toBlob(finish, 'image/png'); } catch { finish(null); }
    });
  }
  select(availableTemplates.find(template => template.id === selectedId));
  openDialog(dialog, trigger);
}

export function openDrawer(trigger) {
  if (!drawer) {
    drawer = makeDialog('archive-drawer', 'archive-drawer', 'Things You’ve Collected');
    drawer.dialog.addEventListener('close', () => { renderToken++; });
  }
  renderDrawer(trigger);
}
