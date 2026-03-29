import { useState } from 'react';
import { Copy, Check, ChevronDown, ChevronUp } from 'lucide-react';
import './ResponseCard.css';

export default function ResponseCard({ response, index }) {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(response.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const approach = response.approach || 'support';

  return (
    <div className="response-card fade-in" style={{ animationDelay: `${index * 80}ms` }}>
      <div className="response-card-header">
        <div className="response-number">{index + 1}</div>
        <span className={`approach-tag approach-${approach}`}>{approach}</span>
        <button className="btn-icon" onClick={handleCopy} title="Copy">
          {copied ? <Check size={14} style={{ color: '#4ade80' }} /> : <Copy size={14} />}
        </button>
      </div>

      <p className="response-text">{response.text}</p>

      {response.why_it_works && (
        <button
          className="why-toggle"
          onClick={() => setExpanded(!expanded)}
        >
          <span>Why this works</span>
          {expanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
        </button>
      )}

      {expanded && response.why_it_works && (
        <div className="why-content fade-in">
          <p>{response.why_it_works}</p>
        </div>
      )}
    </div>
  );
}
