import { Plus, X } from 'lucide-react';
import { getLanguageById } from '../utils/languages';

export default function TabBar({ tabs, activeTabId, onSelectTab, onCloseTab, onAddTab }) {
  return (
    <div className="tab-bar" id="tab-bar">
      {tabs.map(tab => {
        const lang = getLanguageById(tab.language);
        return (
          <button
            key={tab.id}
            className={`tab ${tab.id === activeTabId ? 'active' : ''}`}
            onClick={() => onSelectTab(tab.id)}
            id={`tab-${tab.id}`}
          >
            <span className="tab-icon">{lang.icon}</span>
            <span>{tab.name}</span>
            {tabs.length > 1 && (
              <span
                className="tab-close"
                onClick={(e) => {
                  e.stopPropagation();
                  onCloseTab(tab.id);
                }}
                title="Close tab"
              >
                <X size={12} />
              </span>
            )}
          </button>
        );
      })}

      <button
        className="add-tab"
        onClick={onAddTab}
        title="New tab"
        id="add-tab-btn"
      >
        <Plus size={14} />
      </button>
    </div>
  );
}
