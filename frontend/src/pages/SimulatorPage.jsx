import Simulator from '../components/Simulator';
import './SimulatorPage.css';

export default function SimulatorPage() {
  return (
    <div className="page simulator-page">
      <div className="sim-page-hero">
        <div className="sim-page-eyebrow">Practice Mode</div>
        <h1>Conversation Simulator</h1>
        <p>
          Engage in simulated emotional conversations and receive instant coaching feedback
          on your empathy, tone, and effectiveness.
        </p>
      </div>

      <div className="sim-page-layout">
        <div className="sim-page-main">
          <Simulator />
        </div>

        <aside className="sim-page-sidebar">
          <div className="sidebar-card">
            <div className="sidebar-card-title">Scoring guide</div>
            <div className="scoring-guide">
              {[
                { label: 'Empathy', desc: 'Do you acknowledge their feelings without judgment?' },
                { label: 'Tone', desc: 'Is your language warm, gentle, and appropriate?' },
                { label: 'Effectiveness', desc: 'Does your response help the person feel heard?' },
              ].map((s) => (
                <div key={s.label} className="scoring-item">
                  <strong>{s.label}</strong>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="sidebar-card">
            <div className="sidebar-card-title">Empathy phrases to try</div>
            <ul className="phrase-list">
              {[
                '"That sounds incredibly hard."',
                '"I can\'t imagine how you\'re feeling."',
                '"I\'m here. Take all the time you need."',
                '"You don\'t have to go through this alone."',
                '"What would help you most right now?"',
              ].map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
