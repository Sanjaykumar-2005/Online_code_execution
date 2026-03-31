import { useState, useRef, useEffect } from 'react';
import { Play, Sun, Moon, PanelLeftClose, PanelLeft, Terminal, ChevronDown } from 'lucide-react';
import { LANGUAGES, getLanguageById } from '../utils/languages';

export default function Header({
  theme,
  onToggleTheme,
  onToggleSidebar,
  onRun,
  isRunning,
  language,
  onLanguageChange,
  showInput,
  onToggleInput
}) {
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const currentLang = getLanguageById(language);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setLangDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <header className="header" id="app-header">
      <div className="header-left">
        <button
          className="sidebar-toggle"
          onClick={onToggleSidebar}
          title="Toggle Sidebar"
          id="sidebar-toggle-btn"
        >
          <PanelLeft size={18} />
        </button>

        <div className="logo">
          <div className="logo-icon">⚡</div>
          <span className="logo-text">CodeForge</span>
        </div>
      </div>

      <div className="header-center">
        {/* Language Selector */}
        <div className="lang-selector" ref={dropdownRef}>
          <button
            className="lang-selector-btn"
            onClick={() => setLangDropdownOpen(prev => !prev)}
            id="language-selector"
          >
            <span className="lang-icon">{currentLang.icon}</span>
            <span>{currentLang.name}</span>
            <span className="lang-version">v{currentLang.version}</span>
            <ChevronDown size={14} style={{ marginLeft: '4px', opacity: 0.5 }} />
          </button>

          {langDropdownOpen && (
            <div className="lang-dropdown" id="language-dropdown">
              {LANGUAGES.map(lang => (
                <button
                  key={lang.id}
                  className={`lang-dropdown-item ${lang.id === language ? 'active' : ''}`}
                  onClick={() => {
                    onLanguageChange(lang.id);
                    setLangDropdownOpen(false);
                  }}
                  id={`lang-option-${lang.id}`}
                >
                  <span className="lang-icon">{lang.icon}</span>
                  <div className="lang-meta">
                    <span className="lang-name">{lang.name}</span>
                    <span className="lang-version">v{lang.version}</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Run Button */}
        <button
          className={`run-btn ${isRunning ? 'running' : ''}`}
          onClick={onRun}
          disabled={isRunning}
          id="run-button"
        >
          {isRunning ? (
            <>
              <div className="spinner" />
              <span>Running...</span>
            </>
          ) : (
            <>
              <Play size={15} fill="currentColor" />
              <span>Run</span>
              <span className="shortcut-hint">Ctrl+↵</span>
            </>
          )}
        </button>
      </div>

      <div className="header-right">
        <button
          className={`icon-btn ${showInput ? 'active' : ''}`}
          onClick={onToggleInput}
          title="Toggle Stdin Input"
          id="toggle-input-btn"
        >
          <Terminal size={16} />
        </button>

        <button
          className="icon-btn"
          onClick={onToggleTheme}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          id="theme-toggle-btn"
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </header>
  );
}
