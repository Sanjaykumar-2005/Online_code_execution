import { Keyboard } from 'lucide-react';

export default function InputPanel({ stdin, onChange }) {
  return (
    <div className="input-panel" id="input-panel">
      <div className="input-header">
        <span className="input-title">
          <Keyboard size={12} />
          Standard Input (stdin)
        </span>
      </div>
      <textarea
        className="input-textarea"
        value={stdin}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter input for your program here... (each line is a separate input)"
        id="stdin-input"
        spellCheck={false}
      />
    </div>
  );
}
