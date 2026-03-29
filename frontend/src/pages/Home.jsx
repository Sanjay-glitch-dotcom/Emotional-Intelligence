import { useState } from 'react';
import { AlertTriangle, Phone, XCircle, ChevronDown, ChevronUp, Lightbulb, X } from 'lucide-react';
import InputBox from '../components/InputBox';
import ResponseCard from '../components/ResponseCard';
import EmotionBadge from '../components/EmotionBadge';
import { detectEmotion, generateResponse, emergencyCheck } from '../services/api';
import './Home.css';

function IntensityMeter({ value }) {
  const bars = 8;
  return (
    <div className="intensity-meter">
      {Array.from({ length: bars }).map((_, i) => {
        const threshold = (i + 1) / bars;
        const active = value >= threshold;
        const color = value > 0.7 ? 'var(--rose)' : value > 0.4 ? 'var(--amber)' : 'var(--teal)';
        return (
          <div
            key={i}
            className="intensity-bar"
            style={{
              height: `${10 + i * 3}px`,
              background: active ? color : undefined,
            }}
          />
        );
      })}
    </div>
  );
}

function CrisisBanner({ crisis }) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed || crisis.crisis_level === 'none') return null;

  return (
    <div className="crisis-banner slide-up">
      <div className="crisis-banner-header">
        <AlertTriangle size={16} style={{ color: 'var(--rose)', flexShrink: 0 }} />
        <strong>Please take this seriously</strong>
        <button className="btn-icon" style={{ marginLeft: 'auto', width: 24, height: 24 }} onClick={() => setDismissed(true)}>
          <X size={12} />
        </button>
      </div>
      <p className="crisis-message">{crisis.message_to_user}</p>
      {crisis.resources?.length > 0 && (
        <div className="crisis-resources">
          {crisis.resources.map((r, i) => (
            <a key={i} href={r.contact?.startsWith('http') ? r.contact : `tel:${r.contact}`}
              className="crisis-resource-pill" target="_blank" rel="noreferrer">
              <Phone size={11} />
              <strong>{r.name}</strong>
              <span>{r.contact}</span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

function WhatNotToSay({ items }) {
  const [expanded, setExpanded] = useState(false);
  if (!items?.length) return null;

  return (
    <div className="wnts-section">
      <button className="wnts-toggle" onClick={() => setExpanded(!expanded)}>
        <XCircle size={15} style={{ color: 'var(--rose)' }} />
        <span>What NOT to say ({items.length} examples)</span>
        {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>
      {expanded && (
        <div className="wnts-list fade-in">
          {items.map((item, i) => (
            <div key={i} className="wnts-item">
              <div className="wnts-bad">
                <span className="wnts-label">❌ Avoid saying:</span>
                <p>"{item.text}"</p>
              </div>
              <div className="wnts-why">
                <span className="wnts-label">Why it hurts:</span>
                <p>{item.why_harmful}</p>
              </div>
              {item.better_alternative && (
                <div className="wnts-better">
                  <span className="wnts-label">✅ Instead try:</span>
                  <p>"{item.better_alternative}"</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState('idle'); // idle | detecting | generating | done
  const [emotionData, setEmotionData] = useState(null);
  const [responseData, setResponseData] = useState(null);
  const [crisis, setCrisis] = useState(null);
  const [error, setError] = useState('');
  const [currentSituation, setCurrentSituation] = useState('');

  const handleAnalyze = async (situation) => {
    setLoading(true);
    setError('');
    setEmotionData(null);
    setResponseData(null);
    setCrisis(null);
    setCurrentSituation(situation);

    try {
      // Step 1: Detect emotion
      setStep('detecting');
      const emotion = await detectEmotion(situation);
      setEmotionData(emotion);

      // Step 2: Emergency check (parallel with response gen)
      const [responses, emergencyResult] = await Promise.all([
        generateResponse(situation, emotion, emotion.id),
        emergencyCheck(situation),
      ]);

      setResponseData(responses);
      if (emergencyResult.crisis_level !== 'none') {
        setCrisis(emergencyResult);
      }
      setStep('done');
    } catch (e) {
      setError(e.message);
      setStep('idle');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setStep('idle');
    setEmotionData(null);
    setResponseData(null);
    setCrisis(null);
    setError('');
  };

  return (
    <div className="page home-page">
      <div className="home-hero">
        <div className="home-hero-eyebrow">Emotional Intelligence</div>
        <h1>Respond with<br /><em>genuine empathy</em></h1>
        <p className="home-hero-sub">
          Describe a situation, get AI-crafted empathetic responses, and learn what to avoid.
        </p>
      </div>

      <div className="home-layout">
        <div className="home-main">
          <InputBox onSubmit={handleAnalyze} loading={loading} />

          {error && (
            <div className="error-banner fade-in">
              <AlertTriangle size={14} />
              {error}
            </div>
          )}

          {step === 'detecting' && (
            <div className="loading-state fade-in">
              <div className="spinner" />
              <span>Detecting emotional context…</span>
            </div>
          )}

          {crisis && <CrisisBanner crisis={crisis} />}

          {emotionData && (
            <div className="emotion-result slide-up">
              <div className="emotion-result-header">
                <div>
                  <div className="section-label">Emotional Analysis</div>
                  <div className="emotion-badges-row">
                    {emotionData.detected_emotions?.map((e) => (
                      <EmotionBadge key={e} emotion={e} />
                    ))}
                  </div>
                </div>
                <div className="intensity-block">
                  <span className="section-label">Intensity</span>
                  <IntensityMeter value={emotionData.intensity || 0} />
                </div>
              </div>

              {emotionData.emotional_context && (
                <p className="emotional-context">{emotionData.emotional_context}</p>
              )}

              {emotionData.needs?.length > 0 && (
                <div className="needs-row">
                  <span className="section-label">Emotional needs:</span>
                  {emotionData.needs.map((n) => (
                    <span key={n} className="need-chip">{n.replace('_', ' ')}</span>
                  ))}
                </div>
              )}
            </div>
          )}

          {responseData?.responses && (
            <div className="responses-section slide-up">
              <div className="section-label" style={{ marginBottom: 14 }}>
                Empathetic responses ({responseData.responses.length})
              </div>
              <div className="responses-grid">
                {responseData.responses.map((r, i) => (
                  <ResponseCard key={i} response={r} index={i} />
                ))}
              </div>
            </div>
          )}

          {responseData?.what_not_to_say && (
            <WhatNotToSay items={responseData.what_not_to_say} />
          )}

          {responseData?.tips?.length > 0 && (
            <div className="tips-section fade-in">
              <div className="tips-header">
                <Lightbulb size={14} style={{ color: 'var(--amber)' }} />
                <span>Communication tips for this situation</span>
              </div>
              <ul className="tips-list">
                {responseData.tips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
          )}

          {step === 'done' && (
            <button className="btn btn-secondary" onClick={reset} style={{ marginTop: 8, fontSize: 13 }}>
              Analyze another situation
            </button>
          )}
        </div>

        <aside className="home-sidebar">
          <div className="sidebar-card">
            <div className="sidebar-card-title">How it works</div>
            <div className="how-steps">
              {[
                { n: '1', t: 'Describe', d: 'Tell us about the emotional situation you need to respond to.' },
                { n: '2', t: 'AI analyzes', d: 'We detect emotions, intensity, and what the person needs.' },
                { n: '3', t: 'Get responses', d: 'Receive 4 human-like, empathetic response options.' },
                { n: '4', t: 'Learn', d: 'Understand what to avoid and why certain responses work.' },
              ].map((s) => (
                <div key={s.n} className="how-step">
                  <div className="how-step-num">{s.n}</div>
                  <div>
                    <strong>{s.t}</strong>
                    <p>{s.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="sidebar-card">
            <div className="sidebar-card-title">Remember</div>
            <ul className="remember-list">
              <li>You don't need the perfect words — presence matters most.</li>
              <li>Avoid trying to "fix" or minimize their pain.</li>
              <li>Silence and a hug are sometimes more powerful than words.</li>
              <li>Check in again later — grief and distress don't end in one conversation.</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
