import { useState, useCallback, useEffect, useRef } from 'react';
import Header from './components/Header';
import TabBar from './components/TabBar';
import CodeEditor from './components/CodeEditor';
import OutputConsole from './components/OutputConsole';
import InputPanel from './components/InputPanel';
import Sidebar from './components/Sidebar';
import SnippetModal from './components/SnippetModal';
import { LANGUAGES, getLanguageById, getDefaultBoilerplate } from './utils/languages';
import { runCode } from './utils/api';
import { addToHistory, getSettings, saveSettings, getSavedTabs, saveTabs as persistTabs } from './utils/storage';

function createTab(language = 'python') {
  const lang = getLanguageById(language);
  return {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
    name: `main.${lang.extension}`,
    language: language,
    code: getDefaultBoilerplate(language),
  };
}

export default function App() {
  // Theme
  const [theme, setTheme] = useState(() => getSettings().theme || 'dark');

  // Tabs
  const [tabs, setTabs] = useState(() => {
    const saved = getSavedTabs();
    if (saved && saved.length > 0) return saved;
    return [createTab('python')];
  });
  const [activeTabId, setActiveTabId] = useState(() => tabs[0]?.id);

  // UI state
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showInput, setShowInput] = useState(false);
  const [showSnippetModal, setShowSnippetModal] = useState(false);
  const [stdin, setStdin] = useState('');

  // Execution state
  const [isRunning, setIsRunning] = useState(false);
  const [output, setOutput] = useState(null);

  const editorRef = useRef(null);

  // Active tab
  const activeTab = tabs.find(t => t.id === activeTabId) || tabs[0];

  // Apply theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    saveSettings({ theme });
  }, [theme]);

  // Persist tabs
  useEffect(() => {
    persistTabs(tabs);
  }, [tabs]);

  // Keyboard shortcuts
  useEffect(() => {
    function handleKeyDown(e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        handleRun();
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        setShowSnippetModal(true);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTab, isRunning]);

  // Update tab code
  const updateTabCode = useCallback((code) => {
    setTabs(prev => prev.map(t =>
      t.id === activeTabId ? { ...t, code } : t
    ));
  }, [activeTabId]);

  // Change language for active tab
  const changeLanguage = useCallback((langId) => {
    const lang = getLanguageById(langId);
    setTabs(prev => prev.map(t =>
      t.id === activeTabId
        ? { ...t, language: langId, name: `main.${lang.extension}`, code: getDefaultBoilerplate(langId) }
        : t
    ));
  }, [activeTabId]);

  // Add tab
  const addTab = useCallback(() => {
    const newTab = createTab(activeTab?.language || 'python');
    setTabs(prev => [...prev, newTab]);
    setActiveTabId(newTab.id);
  }, [activeTab]);

  // Close tab
  const closeTab = useCallback((tabId) => {
    setTabs(prev => {
      if (prev.length <= 1) return prev;
      const filtered = prev.filter(t => t.id !== tabId);
      if (activeTabId === tabId) {
        setActiveTabId(filtered[filtered.length - 1].id);
      }
      return filtered;
    });
  }, [activeTabId]);

  // Run code
  const handleRun = useCallback(async () => {
    if (isRunning || !activeTab) return;

    setIsRunning(true);
    setOutput(null);

    const lang = getLanguageById(activeTab.language);

    try {
      const result = await runCode(
        lang.pistonId,
        activeTab.code,
        stdin,
        lang.version
      );

      setOutput(result);

      // Save to history
      addToHistory({
        language: activeTab.language,
        code: activeTab.code,
        output: result.output,
        error: result.error,
        success: result.success,
        executionTime: result.executionTime
      });
    } catch (err) {
      setOutput({
        success: false,
        output: '',
        error: err.message || 'An unexpected error occurred',
        executionTime: '0s'
      });
    } finally {
      setIsRunning(false);
    }
  }, [activeTab, isRunning, stdin]);

  // Load snippet
  const loadSnippet = useCallback((snippet) => {
    const lang = getLanguageById(snippet.language);
    const newTab = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      name: snippet.name + `.${lang.extension}`,
      language: snippet.language,
      code: snippet.code
    };
    setTabs(prev => [...prev, newTab]);
    setActiveTabId(newTab.id);
  }, []);

  // Load from history
  const loadHistory = useCallback((entry) => {
    const lang = getLanguageById(entry.language);
    const newTab = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      name: `history.${lang.extension}`,
      language: entry.language,
      code: entry.code
    };
    setTabs(prev => [...prev, newTab]);
    setActiveTabId(newTab.id);
  }, []);

  // Toggle theme
  const toggleTheme = useCallback(() => {
    document.body.classList.add('theme-transitioning');
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    setTimeout(() => document.body.classList.remove('theme-transitioning'), 500);
  }, []);

  return (
    <div className="app">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onToggleSidebar={() => setSidebarOpen(prev => !prev)}
        onRun={handleRun}
        isRunning={isRunning}
        language={activeTab?.language}
        onLanguageChange={changeLanguage}
        showInput={showInput}
        onToggleInput={() => setShowInput(prev => !prev)}
      />

      <div className="app-body">
        <Sidebar
          isOpen={sidebarOpen}
          onLoadSnippet={loadSnippet}
          onLoadHistory={loadHistory}
        />

        <div className="main-content">
          <TabBar
            tabs={tabs}
            activeTabId={activeTabId}
            onSelectTab={setActiveTabId}
            onCloseTab={closeTab}
            onAddTab={addTab}
          />

          <div className="editor-panel">
            <CodeEditor
              ref={editorRef}
              code={activeTab?.code || ''}
              language={activeTab?.language || 'python'}
              theme={theme}
              onChange={updateTabCode}
              settings={getSettings()}
            />
          </div>

          {showInput && (
            <InputPanel
              stdin={stdin}
              onChange={setStdin}
            />
          )}

          <OutputConsole
            output={output}
            isRunning={isRunning}
          />
        </div>
      </div>

      <div className="status-bar">
        <div className="status-bar-left">
          <span className="status-indicator">
            <span className="status-dot"></span>
            Ready
          </span>
        </div>
        <div className="status-bar-right">
          <span>{getLanguageById(activeTab?.language)?.name} {getLanguageById(activeTab?.language)?.version}</span>
          <span>UTF-8</span>
        </div>
      </div>

      {showSnippetModal && (
        <SnippetModal
          code={activeTab?.code || ''}
          language={activeTab?.language || 'python'}
          onClose={() => setShowSnippetModal(false)}
        />
      )}
    </div>
  );
}
