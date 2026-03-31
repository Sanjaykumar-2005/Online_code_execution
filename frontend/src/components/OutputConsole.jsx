import { useState, useRef, useCallback } from 'react';
import { Terminal, Trash2, CheckCircle, XCircle, Clock, Copy, Check } from 'lucide-react';

export default function OutputConsole({ output, isRunning }) {
  const [copied, setCopied] = useState(false);
  const [height, setHeight] = useState(240);
  const resizeRef = useRef(null);

  // Resize handler
  const handleResizeStart = useCallback((e) => {
    e.preventDefault();
    const startY = e.clientY;
    const startHeight = height;

    function onMove(moveEvent) {
      const diff = startY - moveEvent.clientY;
      const newHeight = Math.min(Math.max(startHeight + diff, 120), window.innerHeight * 0.6);
      setHeight(newHeight);
    }

    function onUp() {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
    }

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  }, [height]);

  // Copy output
  const handleCopy = useCallback(() => {
    if (!output) return;
    const text = output.output || output.error || '';
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [output]);

  const hasOutput = output && (output.output || output.error);

  return (
    <div className="output-panel" id="output-console" style={{ height }}>
      <div className="resize-handle" onMouseDown={handleResizeStart} ref={resizeRef} />

      <div className="output-header">
        <div className="output-header-left">
          <span className="output-title">
            <Terminal size={13} />
            Output
          </span>

          {output && (
            <>
              {output.success ? (
                <span className="output-badge success">
                  <CheckCircle size={10} />
                  Success
                </span>
              ) : output.error ? (
                <span className="output-badge error">
                  <XCircle size={10} />
                  Error
                </span>
              ) : null}

              {output.executionTime && (
                <span className="output-badge success" style={{ background: 'transparent', border: 'none' }}>
                  <Clock size={10} />
                  {output.executionTime}
                </span>
              )}
            </>
          )}

          {isRunning && (
            <span className="output-badge success" style={{ background: 'transparent', border: 'none' }}>
              <div className="spinner" style={{ width: 10, height: 10, borderWidth: 1.5 }} />
              Executing...
            </span>
          )}
        </div>

        <div className="output-header-right">
          {hasOutput && (
            <button className="icon-btn" onClick={handleCopy} title="Copy output" style={{ width: 28, height: 28 }}>
              {copied ? <Check size={13} /> : <Copy size={13} />}
            </button>
          )}
        </div>
      </div>

      <div className="output-body">
        {isRunning ? (
          <div className="output-empty">
            <div className="spinner" style={{ width: 24, height: 24, borderWidth: 2, borderColor: 'var(--border-color)', borderTopColor: 'var(--accent-primary)' }}></div>
            <span>Running your code...</span>
          </div>
        ) : hasOutput ? (
          <>
            {output.output && (
              <pre className="output-content">{output.output}</pre>
            )}
            {output.error && (
              <pre className="output-content error-text">{output.error}</pre>
            )}
          </>
        ) : (
          <div className="output-empty">
            <Terminal size={32} />
            <span>Click "Run" or press Ctrl+Enter to execute your code</span>
          </div>
        )}
      </div>
    </div>
  );
}
