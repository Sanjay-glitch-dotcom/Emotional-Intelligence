import { useState, useRef, useEffect } from 'react';
import { Send, RotateCcw, TrendingUp } from 'lucide-react';
import { startSimulation, replyToSimulation } from '../services/api';
import './Simulator.css';

const SCENARIOS = [
  { id: 1, label: 'Friend lost a loved one', scenario: 'Your close friend just lost their mother after a long illness. They are devastated and have called you.' },
  { id: 2, label: 'Colleague burnout', scenario: 'Your colleague is visibly exhausted and tells you they are thinking of quitting because they feel undervalued and burned out.' },
  { id: 3, label: 'Partner anxiety', scenario: 'Your partner is having a panic attack and feeling overwhelmed by everything in their life.' },
  { id: 4, label: 'Friend facing rejection', scenario: 'Your friend just got rejected from their dream job and is feeling like a failure.' },
];

function ScoreRing({ score, label }) {
  const pct = (score / 10) * 100;
  const color = score >= 7 ? '#4ade80' : score >= 4 ? '#fbbf24' : '#fb7185';
  return (
    <div className="score-ring-wrapper">
      <svg width="56" height="56" viewBox="0 0 56 56">
        <circle cx="28" cy="28" r="22" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="4" />
        <circle
          cx="28" cy="28" r="22" fill="none"
          stroke={color} strokeWidth="4"
          strokeDasharray={`${2 * Math.PI * 22}`}
          strokeDashoffset={`${2 * Math.PI * 22 * (1 - pct / 100)}`}
          strokeLinecap="round"
          transform="rotate(-90 28 28)"
          style={{ transition: 'stroke-dashoffset 0.6s ease' }}
        />
        <text x="28" y="32" textAnchor="middle" fill="white" fontSize="13" fontWeight="600">
          {score.toFixed(1)}
        </text>
      </svg>
      <span className="score-ring-label">{label}</span>
    </div>
  );
}

export default function Simulator() {
  const [phase, setPhase] = useState('setup'); // setup | active | feedback
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [customScenario, setCustomScenario] = useState('');
  const [sessionId] = useState(() => crypto.randomUUID());
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [latestFeedback, setLatestFeedback] = useState(null);
  const [overallScore, setOverallScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [error, setError] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleStart = async () => {
    const scenarioText = selectedScenario ? selectedScenario.scenario : customScenario.trim();
    if (!scenarioText) return;
    setLoading(true);
    setError('');
    try {
      const result = await startSimulation(scenarioText, sessionId);
      setMessages([{ role: 'assistant', content: result.opening_message }]);
      setPhase('active');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReply = async () => {
    if (!input.trim() || loading) return;
    const userText = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: userText }]);
    setLoading(true);
    setShowFeedback(false);
    try {
      const result = await replyToSimulation(sessionId, userText);
      setMessages((prev) => [...prev, { role: 'assistant', content: result.simulated_response }]);
      setLatestFeedback(result.feedback);
      setOverallScore(result.overall_score || 0);
      setShowFeedback(true);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setPhase('setup');
    setMessages([]);
    setInput('');
    setLatestFeedback(null);
    setOverallScore(0);
    setShowFeedback(false);
    setSelectedScenario(null);
    setCustomScenario('');
    setError('');
  };

  if (phase === 'setup') {
    return (
      <div className="simulator">
        <div className="sim-header">
          <h3>AI Conversation Simulator</h3>
          <p>Practice empathetic conversations in a safe space. Get real-time coaching feedback.</p>
        </div>
        <div className="sim-scenarios">
          <div className="section-label">Choose a scenario</div>
          <div className="scenario-grid">
            {SCENARIOS.map((s) => (
              <button
                key={s.id}
                className={`scenario-card ${selectedScenario?.id === s.id ? 'selected' : ''}`}
                onClick={() => { setSelectedScenario(s); setCustomScenario(''); }}
              >
                <span className="scenario-icon">🎭</span>
                <span>{s.label}</span>
              </button>
            ))}
          </div>
          <div className="section-label" style={{ marginTop: 16 }}>Or write your own</div>
          <textarea
            className="textarea"
            placeholder="Describe the scenario and emotional situation..."
            value={customScenario}
            onChange={(e) => { setCustomScenario(e.target.value); setSelectedScenario(null); }}
            rows={3}
          />
        </div>
        {error && <div className="sim-error">{error}</div>}
        {selectedScenario && (
          <div className="selected-scenario-preview">
            <p>{selectedScenario.scenario}</p>
          </div>
        )}
        <button
          className="btn btn-primary"
          style={{ width: '100%', justifyContent: 'center', marginTop: 16 }}
          onClick={handleStart}
          disabled={loading || (!selectedScenario && !customScenario.trim())}
        >
          {loading ? <><div className="spinner" style={{ width: 15, height: 15 }} /> Starting...</> : '▶  Start Simulation'}
        </button>
      </div>
    );
  }

  return (
    <div className="simulator active">
      <div className="sim-active-header">
        <div className="sim-active-title">
          <div className="pulse-dot" />
          <span>Simulation Active</span>
        </div>
        <div className="sim-score-pill">
          <TrendingUp size={12} />
          <span>Score: {overallScore.toFixed(1)}/10</span>
        </div>
        <button className="btn-icon" onClick={reset} title="Restart">
          <RotateCcw size={14} />
        </button>
      </div>

      <div className="sim-messages">
        {messages.map((msg, i) => (
          <div key={i} className={`sim-message ${msg.role}`}>
            <div className="sim-label">{msg.role === 'assistant' ? 'Them' : 'You'}</div>
            <div className={`bubble bubble-${msg.role === 'assistant' ? 'other' : 'user'}`}>
              {msg.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="sim-message assistant">
            <div className="sim-label">Them</div>
            <div className="bubble bubble-other typing-indicator">
              <span /><span /><span />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {showFeedback && latestFeedback && (
        <div className="feedback-panel fade-in">
          <div className="feedback-scores">
            <ScoreRing score={latestFeedback.empathy_score || 0} label="Empathy" />
            <ScoreRing score={latestFeedback.tone_score || 0} label="Tone" />
            <ScoreRing score={latestFeedback.effectiveness_score || 0} label="Effect" />
            <ScoreRing score={latestFeedback.overall_score || 0} label="Overall" />
          </div>
          <div className="feedback-text">
            {latestFeedback.strengths?.length > 0 && (
              <div className="feedback-section">
                <span className="feedback-icon">✅</span>
                <div>
                  <strong>Strengths</strong>
                  <ul>{latestFeedback.strengths.map((s, i) => <li key={i}>{s}</li>)}</ul>
                </div>
              </div>
            )}
            {latestFeedback.improvements?.length > 0 && (
              <div className="feedback-section">
                <span className="feedback-icon">💡</span>
                <div>
                  <strong>To improve</strong>
                  <ul>{latestFeedback.improvements.map((s, i) => <li key={i}>{s}</li>)}</ul>
                </div>
              </div>
            )}
            {latestFeedback.coach_note && (
              <div className="coach-note">
                🎯 {latestFeedback.coach_note}
              </div>
            )}
          </div>
        </div>
      )}

      {error && <div className="sim-error">{error}</div>}

      <div className="sim-input-row">
        <input
          className="input"
          placeholder="Type your response..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleReply()}
          disabled={loading}
          style={{ flex: 1 }}
        />
        <button className="btn btn-primary" onClick={handleReply} disabled={!input.trim() || loading}
          style={{ padding: '10px 16px' }}>
          <Send size={14} />
        </button>
      </div>
    </div>
  );
}
