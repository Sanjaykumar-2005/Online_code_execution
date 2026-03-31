const STORAGE_KEYS = {
  SNIPPETS: 'codeforge_snippets',
  HISTORY: 'codeforge_history',
  SETTINGS: 'codeforge_settings',
  TABS: 'codeforge_tabs'
};

// ── Snippets ──────────────────────────────────────────

export function saveSnippet(snippet) {
  const snippets = getSnippets();
  const newSnippet = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    name: snippet.name,
    description: snippet.description || '',
    language: snippet.language,
    code: snippet.code,
    createdAt: new Date().toISOString()
  };
  snippets.unshift(newSnippet);
  // Keep max 50 snippets
  if (snippets.length > 50) snippets.pop();
  localStorage.setItem(STORAGE_KEYS.SNIPPETS, JSON.stringify(snippets));
  return newSnippet;
}

export function getSnippets() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.SNIPPETS)) || [];
  } catch {
    return [];
  }
}

export function deleteSnippet(id) {
  const snippets = getSnippets().filter(s => s.id !== id);
  localStorage.setItem(STORAGE_KEYS.SNIPPETS, JSON.stringify(snippets));
}

// ── History ──────────────────────────────────────────

export function addToHistory(entry) {
  const history = getHistory();
  const newEntry = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    language: entry.language,
    code: entry.code,
    output: entry.output,
    error: entry.error,
    success: entry.success,
    executionTime: entry.executionTime,
    timestamp: new Date().toISOString()
  };
  history.unshift(newEntry);
  // Keep max 100 history entries
  if (history.length > 100) history.pop();
  localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
  return newEntry;
}

export function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.HISTORY)) || [];
  } catch {
    return [];
  }
}

export function clearHistory() {
  localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify([]));
}

// ── Settings ──────────────────────────────────────────

const DEFAULT_SETTINGS = {
  theme: 'dark',
  fontSize: 15,
  tabSize: 4,
  wordWrap: 'on',
  minimap: false,
  username: ''
};

export function getSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS));
    return { ...DEFAULT_SETTINGS, ...saved };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings) {
  const current = getSettings();
  const updated = { ...current, ...settings };
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(updated));
  return updated;
}

// ── Tabs ──────────────────────────────────────────

export function saveTabs(tabs) {
  localStorage.setItem(STORAGE_KEYS.TABS, JSON.stringify(tabs));
}

export function getSavedTabs() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.TABS)) || null;
  } catch {
    return null;
  }
}
