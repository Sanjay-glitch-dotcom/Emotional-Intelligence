import { useState, useRef, useEffect } from 'react';
import { Send, Plus, Lightbulb, ChevronRight } from 'lucide-react';
import { conversationHelper } from '../services/api';
import './ChatUI.css';

export default function ChatUI() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [currentRole, setCurrentRole] = useState('other');
  const [suggestions, setSuggestions] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sessionId] = useState(() => crypto.randomUUID());
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, suggestions]);

  const addMessage = () => {
    if (!input.trim()) return;
    const msg = { role: currentRole, content: input.trim(), id: Date.now() };
    setMessages((prev) => [...prev, msg]);
    setInput('');
    setCurrentRole(currentRole === 'other' ? 'user' : 'other');
    setSuggestions(null);
  };

  const getSuggestions = async () => {
    if (messages.length === 0) return;
    // Make sure last message is from "other"
    const lastMsg = messages[messages.length - 1];
    if (lastMsg.role !== 'other') {
      setError('Add a message from the other person first, then get suggestions.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const result = await conversationHelper(messages, '', sessionId);
      setSuggestions(result);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const useSuggestion = (text) => {
    setMessages((prev) => [...prev, { role: 'user', content: text, id: Date.now() }]);
    setSuggestions(null);
    setCurrentRole('other');
  };

  const clearConversation = () => {
    setMessages([]);
    setSuggestions(null);
    setError('');
  };

  return (
    <div className="chat-ui">
      <div className="chat-header">
        <div>
          <h3>Conversation Helper</h3>
          <p>Add messages from both sides, then get empathetic reply suggestions.</p>
        </div>
        {messages.length > 0 && (
          <button className="btn btn-ghost" onClick={clearConversation} style={{ fontSize: 12 }}>
            Clear
          </button>
        )}
      </div>

      <div className="chat-messages">
        {messages.length === 0 ? (
          <div className="chat-empty">
            <div className="chat-empty-icon">💬</div>
            <p>Start by adding what the other person said.</p>
          </div>
        ) : (
          messages.map((msg) => (
            <div key={msg.id} className={`chat-message ${msg.role}`}>
              <div className="message-label">
                {msg.role === 'other' ? 'Them' : 'You'}
              </div>
              <div className={`bubble bubble-${msg.role}`}>
                {msg.content}
              </div>
            </div>
          ))
        )}
        <div ref={bottomRef} />
      </div>

      {suggestions && (
        <div className="suggestions-panel fade-in">
          <div className="suggestions-header">
            <Lightbulb size={14} style={{ color: 'var(--amber)' }} />
            <span>Suggested replies</span>
            {suggestions.emotional_read && (
              <span className="emotional-read">They seem: {suggestions.emotional_read}</span>
            )}
          </div>
          <div className="suggestions-list">
            {suggestions.suggestions?.map((s, i) => (
              <button key={i} className="suggestion-item" onClick={() => useSuggestion(s.text)}>
                <div className="suggestion-meta">
                  <span className={`approach-tag approach-${s.tone}`}>{s.tone}</span>
                  <span className="suggestion-focus">{s.focus}</span>
                </div>
                <p>{s.text}</p>
                <ChevronRight size={14} className="suggestion-arrow" />
              </button>
            ))}
          </div>
          {suggestions.caution && (
            <div className="suggestions-caution">
              ⚠️ {suggestions.caution}
            </div>
          )}
        </div>
      )}

      {error && <div className="chat-error">{error}</div>}

      <div className="chat-input-row">
        <div className="role-toggle">
          <button
            className={`role-btn ${currentRole === 'other' ? 'active' : ''}`}
            onClick={() => setCurrentRole('other')}
          >
            Them
          </button>
          <button
            className={`role-btn ${currentRole === 'user' ? 'active' : ''}`}
            onClick={() => setCurrentRole('user')}
          >
            You
          </button>
        </div>

        <input
          className="input"
          placeholder={`Type what ${currentRole === 'other' ? 'they' : 'you'} said...`}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addMessage()}
          style={{ flex: 1 }}
        />

        <button className="btn-icon" onClick={addMessage} disabled={!input.trim()} title="Add message">
          <Plus size={16} />
        </button>

        <button
          className="btn btn-primary"
          onClick={getSuggestions}
          disabled={loading || messages.length === 0}
          style={{ fontSize: 13, padding: '8px 14px' }}
        >
          {loading ? <div className="spinner" style={{ width: 14, height: 14 }} /> : <Lightbulb size={14} />}
          Suggest
        </button>
      </div>
    </div>
  );
}
