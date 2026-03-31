import { useState } from 'react';
import { Bookmark, Clock, Trash2, ChevronDown, ChevronRight, Code2, FileCode } from 'lucide-react';
import { getSnippets, deleteSnippet, getHistory, clearHistory } from '../utils/storage';
import { getLanguageById } from '../utils/languages';

export default function Sidebar({ isOpen, onLoadSnippet, onLoadHistory }) {
  const [snippetsOpen, setSnippetsOpen] = useState(true);
  const [historyOpen, setHistoryOpen] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  const snippets = getSnippets();
  const history = getHistory();

  const refresh = () => setRefreshKey(prev => prev + 1);

  function formatTime(iso) {
    const date = new Date(iso);
    const now = new Date();
    const diffMs = now - date;
    const diffMin = Math.floor(diffMs / 60000);

    if (diffMin < 1) return 'Just now';
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr}h ago`;
    return date.toLocaleDateString();
  }

  return (
    <aside className={`sidebar ${isOpen ? '' : 'collapsed'}`} id="sidebar">
      {/* Snippets Section */}
      <div className="sidebar-section">
        <div
          className="sidebar-section-header"
          onClick={() => setSnippetsOpen(prev => !prev)}
        >
          <span className="sidebar-section-title">
            <Bookmark size={13} />
            Saved Snippets
          </span>
          {snippetsOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        </div>

        {snippetsOpen && (
          <div className="sidebar-section-content">
            {snippets.length === 0 ? (
              <div className="empty-state">
                <Code2 size={24} />
                <p>No saved snippets yet</p>
                <p style={{ fontSize: '10px', opacity: 0.7 }}>Press Ctrl+S to save</p>
              </div>
            ) : (
              snippets.map(snippet => {
                const lang = getLanguageById(snippet.language);
                return (
                  <div
                    key={snippet.id}
                    className="snippet-item"
                    onClick={() => onLoadSnippet(snippet)}
                  >
                    <span style={{ fontSize: '16px' }}>{lang.icon}</span>
                    <div className="snippet-item-info">
                      <div className="snippet-item-name">{snippet.name}</div>
                      <div className="snippet-item-meta">
                        <span>{lang.name}</span>
                        <span>•</span>
                        <span>{formatTime(snippet.createdAt)}</span>
                      </div>
                    </div>
                    <button
                      className="snippet-delete"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteSnippet(snippet.id);
                        refresh();
                      }}
                      title="Delete snippet"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>

      {/* History Section */}
      <div className="sidebar-section">
        <div
          className="sidebar-section-header"
          onClick={() => setHistoryOpen(prev => !prev)}
        >
          <span className="sidebar-section-title">
            <Clock size={13} />
            Run History
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {history.length > 0 && (
              <button
                className="snippet-delete"
                style={{ opacity: 1, position: 'relative' }}
                onClick={(e) => {
                  e.stopPropagation();
                  clearHistory();
                  refresh();
                }}
                title="Clear history"
              >
                <Trash2 size={12} />
              </button>
            )}
            {historyOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          </div>
        </div>

        {historyOpen && (
          <div className="sidebar-section-content">
            {history.length === 0 ? (
              <div className="empty-state">
                <FileCode size={24} />
                <p>No run history yet</p>
                <p style={{ fontSize: '10px', opacity: 0.7 }}>Run code to see history</p>
              </div>
            ) : (
              history.slice(0, 20).map(entry => {
                const lang = getLanguageById(entry.language);
                return (
                  <div
                    key={entry.id}
                    className="history-item"
                    onClick={() => onLoadHistory(entry)}
                  >
                    <div className={`history-status ${entry.success ? 'success' : 'error'}`} />
                    <div className="history-item-info">
                      <div className="snippet-item-name">
                        {lang.icon} {lang.name}
                      </div>
                      <div className="history-item-meta">
                        <span>{entry.executionTime}</span>
                        <span>•</span>
                        <span>{formatTime(entry.timestamp)}</span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
