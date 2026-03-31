import { useState } from 'react';
import { X, Save } from 'lucide-react';
import { saveSnippet } from '../utils/storage';
import { getLanguageById } from '../utils/languages';

export default function SnippetModal({ code, language, onClose }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const lang = getLanguageById(language);

  function handleSave() {
    if (!name.trim()) return;

    saveSnippet({
      name: name.trim(),
      description: description.trim(),
      language,
      code
    });

    onClose();
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSave();
    }
    if (e.key === 'Escape') {
      onClose();
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose} id="snippet-modal-overlay">
      <div className="modal" onClick={(e) => e.stopPropagation()} id="snippet-modal">
        <div className="modal-header">
          <h2 className="modal-title">
            <Save size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
            Save Snippet
          </h2>
          <button className="modal-close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="form-group">
            <label className="form-label" htmlFor="snippet-name">Name</label>
            <input
              id="snippet-name"
              className="form-input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="e.g. Fibonacci Sequence"
              autoFocus
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="snippet-desc">Description (optional)</label>
            <textarea
              id="snippet-desc"
              className="form-textarea"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Brief description of this snippet..."
            />
          </div>

          <div style={{
            fontSize: '12px',
            color: 'var(--text-tertiary)',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}>
            <span style={{ fontSize: '14px' }}>{lang.icon}</span>
            <span>{lang.name} • {code.split('\n').length} lines</span>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button
            className="btn-primary"
            onClick={handleSave}
            disabled={!name.trim()}
            id="save-snippet-btn"
          >
            <Save size={14} style={{ marginRight: '4px' }} />
            Save Snippet
          </button>
        </div>
      </div>
    </div>
  );
}
