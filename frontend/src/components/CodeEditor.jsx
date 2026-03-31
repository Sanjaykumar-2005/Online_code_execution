import { forwardRef, useRef, useCallback } from 'react';
import Editor from '@monaco-editor/react';
import { getLanguageById } from '../utils/languages';

const CodeEditor = forwardRef(function CodeEditor({ code, language, theme, onChange, settings }, ref) {
  const editorInstanceRef = useRef(null);
  const lang = getLanguageById(language);

  const handleMount = useCallback((editor, monaco) => {
    editorInstanceRef.current = editor;
    if (ref) ref.current = editor;

    // Define custom dark theme
    monaco.editor.defineTheme('codeforge-dark', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '5a6480', fontStyle: 'italic' },
        { token: 'keyword', foreground: 'c084fc' },
        { token: 'string', foreground: '34d399' },
        { token: 'number', foreground: 'fbbf24' },
        { token: 'type', foreground: '38bdf8' },
        { token: 'function', foreground: '38bdf8' },
        { token: 'variable', foreground: 'e8ecf4' },
        { token: 'operator', foreground: 'f472b6' },
      ],
      colors: {
        'editor.background': '#0f1425',
        'editor.foreground': '#e8ecf4',
        'editor.lineHighlightBackground': '#151b2e',
        'editor.selectionBackground': '#38bdf830',
        'editor.inactiveSelectionBackground': '#38bdf818',
        'editorCursor.foreground': '#38bdf8',
        'editorLineNumber.foreground': '#3a4260',
        'editorLineNumber.activeForeground': '#8b95b0',
        'editor.selectionHighlightBackground': '#38bdf815',
        'editorIndentGuide.background': '#1e2540',
        'editorIndentGuide.activeBackground': '#2e3658',
        'editorBracketMatch.background': '#38bdf820',
        'editorBracketMatch.border': '#38bdf850',
        'scrollbar.shadow': '#00000000',
        'scrollbarSlider.background': '#3a426040',
        'scrollbarSlider.hoverBackground': '#3a426080',
        'scrollbarSlider.activeBackground': '#3a4260a0',
      }
    });

    // Define custom light theme
    monaco.editor.defineTheme('codeforge-light', {
      base: 'vs',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '8b95b0', fontStyle: 'italic' },
        { token: 'keyword', foreground: '9333ea' },
        { token: 'string', foreground: '16a34a' },
        { token: 'number', foreground: 'd97706' },
        { token: 'type', foreground: '2563eb' },
        { token: 'function', foreground: '2563eb' },
        { token: 'variable', foreground: '1a1e2e' },
        { token: 'operator', foreground: 'db2777' },
      ],
      colors: {
        'editor.background': '#ffffff',
        'editor.foreground': '#1a1e2e',
        'editor.lineHighlightBackground': '#f5f7fb',
        'editor.selectionBackground': '#2563eb25',
        'editorCursor.foreground': '#2563eb',
        'editorLineNumber.foreground': '#c0c8dc',
        'editorLineNumber.activeForeground': '#5a6480',
        'editorIndentGuide.background': '#edf0f7',
        'editorIndentGuide.activeBackground': '#d0d6e6',
      }
    });

    // Set initial theme
    monaco.editor.setTheme(theme === 'dark' ? 'codeforge-dark' : 'codeforge-light');

    editor.focus();
  }, [ref, theme]);

  return (
    <div className="editor-container" id="code-editor">
      <Editor
        height="100%"
        language={lang.monacoId}
        value={code}
        onChange={(value) => onChange(value || '')}
        onMount={handleMount}
        theme={theme === 'dark' ? 'codeforge-dark' : 'codeforge-light'}
        options={{
          fontFamily: "'JetBrains Mono', 'Fira Code', 'Consolas', monospace",
          fontSize: settings?.fontSize || 15,
          fontLigatures: true,
          tabSize: settings?.tabSize || 4,
          wordWrap: settings?.wordWrap || 'on',
          minimap: { enabled: settings?.minimap || false },
          smoothScrolling: true,
          cursorBlinking: 'smooth',
          cursorSmoothCaretAnimation: 'on',
          renderLineHighlight: 'all',
          renderWhitespace: 'none',
          bracketPairColorization: { enabled: true },
          guides: {
            bracketPairs: true,
            indentation: true,
          },
          padding: { top: 14, bottom: 14 },
          scrollBeyondLastLine: false,
          automaticLayout: true,
          suggest: {
            showKeywords: true,
            showSnippets: true,
          },
          quickSuggestions: true,
          formatOnPaste: true,
          formatOnType: true,
        }}
        loading={
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            color: 'var(--text-tertiary)',
            fontFamily: 'var(--font-sans)',
            fontSize: '14px',
            gap: '8px'
          }}>
            <div className="spinner" style={{ width: 20, height: 20, borderWidth: 2, borderColor: 'var(--border-color)', borderTopColor: 'var(--accent-primary)' }}></div>
            Loading Editor...
          </div>
        }
      />
    </div>
  );
});

export default CodeEditor;
