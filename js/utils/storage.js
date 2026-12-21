const STORAGE_KEY = 'nihongo_tabi_state_v1';

const DEFAULT_STATE = {
  learnedKana: [],       // array of romaji/id keys e.g. "a", "ka"
  completedGrammar: [],  // array of grammar lesson IDs e.g. "g-01"
  mistakes: {},          // { [kanaId]: count }
  favorites: [],         // array of travel phrase IDs
  streak: 0,
  lastStudyDate: null,   // "YYYY-MM-DD"
  todayCount: 0,
  theme: 'light',
  slowSpeech: false
};

function getTodayStr() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    const state = { ...DEFAULT_STATE, ...parsed };
    // Reset todayCount if new day
    const today = getTodayStr();
    if (state.lastStudyDate && state.lastStudyDate !== today) {
      state.todayCount = 0;
    }
    return state;
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function recordActivity(state, amount = 1) {
  const today = getTodayStr();
  if (state.lastStudyDate !== today) {
    if (state.lastStudyDate) {
      const prev = new Date(state.lastStudyDate + 'T00:00:00');
      const curr = new Date(today + 'T00:00:00');
      const diffDays = Math.round((curr - prev) / 86400000);
      state.streak = diffDays === 1 ? state.streak + 1 : 1;
    } else {
      state.streak = 1;
    }
    state.lastStudyDate = today;
    state.todayCount = amount;
  } else {
    state.todayCount += amount;
  }
  saveState(state);
}

export function toggleLearnedKana(state, kanaId) {
  const idx = state.learnedKana.indexOf(kanaId);
  if (idx >= 0) {
    state.learnedKana.splice(idx, 1);
  } else {
    state.learnedKana.push(kanaId);
    recordActivity(state, 1);
  }
  saveState(state);
  return idx < 0;
}

export function recordQuizResult(state, kanaId, isCorrect) {
  if (!isCorrect) {
    state.mistakes[kanaId] = (state.mistakes[kanaId] || 0) + 1;
  } else if (state.mistakes[kanaId]) {
    state.mistakes[kanaId] = Math.max(0, state.mistakes[kanaId] - 1);
    if (state.mistakes[kanaId] === 0) delete state.mistakes[kanaId];
  }
  recordActivity(state, 1);
}

export function toggleFavoritePhrase(state, phraseId) {
  const idx = state.favorites.indexOf(phraseId);
  if (idx >= 0) {
    state.favorites.splice(idx, 1);
  } else {
    state.favorites.push(phraseId);
  }
  saveState(state);
  return idx < 0;
}

export function toggleCompletedGrammar(state, lessonId) {
  if (!Array.isArray(state.completedGrammar)) {
    state.completedGrammar = [];
  }
  const idx = state.completedGrammar.indexOf(lessonId);
  if (idx >= 0) {
    state.completedGrammar.splice(idx, 1);
  } else {
    state.completedGrammar.push(lessonId);
    recordActivity(state, 1);
  }
  saveState(state);
  return idx < 0;
}
