const storageKey = 'wendy-archive:v1';
let state = { letters: [], souvenirs: [], afterHours: false };

function refresh() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved == null) return;
    const readList = key => Array.isArray(saved[key]) ? saved[key].filter(value => typeof value === 'string') : [];
    state = {
      letters: readList('letters'),
      souvenirs: readList('souvenirs'),
      afterHours: saved.afterHours === true,
    };
  } catch { /* Storage is optional. Keep the in-memory state. */ }
}

function set(key, value) {
  state[key] = value;
  try { localStorage.setItem(storageKey, JSON.stringify(state)); }
  catch { /* The current visit can still use the in-memory state. */ }
}

refresh();
window.addEventListener('pageshow', refresh);
window.addEventListener('storage', event => {
  if (event.key === storageKey) refresh();
});

export const collection = {
  get afterHours() { return state.afterHours; },
  light(enabled) { set('afterHours', enabled); },
  found(id) { return state.letters.includes(id); },
  read(id) { if (!this.found(id)) set('letters', [...state.letters, id]); },
  resetLetters() { set('letters', []); },
  has(id) { return id === 'admission' || state.souvenirs.includes(id); },
  collect(id) { if (id && !this.has(id)) set('souvenirs', [...state.souvenirs, id]); },
};
