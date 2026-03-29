import { useState, useRef } from 'react';
import { Send, Sparkles, AlertTriangle } from 'lucide-react';
import './InputBox.css';

const EXAMPLES = [
  "My friend just lost his father today.",
  "My colleague seems really burned out and withdrawn.",
  "My sister told me she's been feeling hopeless lately.",
  "My partner just found out they didn't get the job they wanted.",
];

export default function InputBox({ onSubmit, loading }) {
  const [text, setText] = useState('');
  const textareaRef = useRef(null);

  const handleSubmit = () => {
    if (!text.trim() || loading) return;
    onSubmit(text.trim());
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleSubmit();
    }
  };

  const useExample = (example) => {
    setText(example);
    textareaRef.current?.focus();
  };

  const charCount = text.length;
  const isOverLimit = charCount > 1000;

  return (
    <div className="input-box">
      <div className="input-box-header">
        <div className="input-box-label">
          <Sparkles size={14} />
          <span>Describe the situation</span>
        </div>
        <span className={`char-count ${isOverLimit ? 'over' : ''}`}>
          {charCount}/1000
        </span>
      </div>

      <div className="textarea-wrapper">
        <textarea
          ref={textareaRef}
          className="textarea"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKey}
          placeholder="e.g. My friend just lost his father today and I don't know what to say..."
          maxLength={1000}
          rows={4}
        />
      </div>

      <div className="input-box-footer">
        <div className="examples-row">
          <span className="examples-label">Try an example:</span>
          <div className="examples-chips">
            {EXAMPLES.map((ex, i) => (
              <button key={i} className="example-chip" onClick={() => useExample(ex)}>
                {ex.length > 38 ? ex.slice(0, 38) + '…' : ex}
              </button>
            ))}
          </div>
        </div>

        <div className="input-actions">
          <span className="hotkey-hint">⌘↵ to analyze</span>
          <button
            className="btn btn-primary"
            onClick={handleSubmit}
            disabled={!text.trim() || loading || isOverLimit}
          >
            {loading ? (
              <>
                <div className="spinner" style={{ width: 15, height: 15 }} />
                Analyzing...
              </>
            ) : (
              <>
                <Send size={14} />
                Analyze
              </>
            )}
          </button>
        </div>
      </div>

      <div className="input-disclaimer">
        <AlertTriangle size={12} />
        <span>This tool supports emotional communication — it does not replace professional mental health care.</span>
      </div>
    </div>
  );
}
