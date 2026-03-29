import ChatUI from '../components/ChatUI';
import './ConversationPage.css';

export default function ConversationPage() {
  return (
    <div className="page conversation-page">
      <div className="conv-hero">
        <div className="conv-eyebrow">Real-time Helper</div>
        <h1>Conversation Helper</h1>
        <p>
          Building a real conversation? Add messages from both sides and get context-aware,
          empathetic reply suggestions.
        </p>
      </div>
      <div className="conv-layout">
        <div className="conv-main">
          <ChatUI />
        </div>
        <aside className="conv-sidebar">
          <div className="sidebar-card">
            <div className="sidebar-card-title">How to use</div>
            <div className="how-steps">
              {[
                { n: '1', t: 'Add their message', d: 'Select "Them" and type what they said.' },
                { n: '2', t: 'Add your reply', d: 'Switch to "You" and add what you said back.' },
                { n: '3', t: 'Get suggestions', d: 'Click Suggest after their last message for empathetic replies.' },
                { n: '4', t: 'Use or continue', d: 'Click a suggestion to add it, then keep building.' },
              ].map((s) => (
                <div key={s.n} className="how-step">
                  <div className="how-step-num">{s.n}</div>
                  <div><strong>{s.t}</strong><p>{s.d}</p></div>
                </div>
              ))}
            </div>
          </div>
          <div className="sidebar-card">
            <div className="sidebar-card-title">Conversation principles</div>
            <ul className="remember-list">
              <li>Always acknowledge before you respond.</li>
              <li>Avoid "but" — it erases what came before it.</li>
              <li>Ask one question at a time, if any.</li>
              <li>Match their energy — don't be too upbeat when they're low.</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
