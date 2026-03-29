import { useState } from 'react';
import './Learn.css';

const MODULES = [
  {
    id: 'empathy',
    icon: '💛',
    title: 'The Art of Empathy',
    subtitle: 'Understanding vs. fixing',
    color: 'amber',
    content: {
      intro: 'Empathy is the ability to understand and share the feelings of another — not to fix them, not to advise them, but to truly be with them in their experience.',
      sections: [
        {
          heading: 'Cognitive vs. Emotional Empathy',
          body: 'Cognitive empathy is understanding what someone thinks and feels intellectually. Emotional empathy is actually feeling it with them. Great empathizers use both — they understand the situation AND allow themselves to feel moved by it.',
        },
        {
          heading: 'The Empathy Trap',
          body: 'When someone is in pain, our instinct is to fix it. We offer silver linings ("at least..."), comparisons ("others have it worse"), or solutions. This actually disconnects us. The person needs to feel understood before they can hear advice.',
        },
        {
          heading: 'The Power of "Me Too"',
          body: 'Vulnerability researcher Brené Brown found that connection is built on shared vulnerability. Saying "I\'ve been there" or "that fear makes complete sense" creates a bridge between two people.',
        },
      ],
      keyPhrases: [
        '"That sounds really painful."',
        '"I can see why you\'d feel that way."',
        '"You don\'t have to explain yourself to me."',
        '"I\'m not going anywhere."',
      ],
    },
  },
  {
    id: 'listening',
    icon: '👂',
    title: 'Active Listening',
    subtitle: 'Hearing what isn\'t said',
    color: 'teal',
    content: {
      intro: 'Active listening is a full-body practice. It\'s not waiting for your turn to speak — it\'s being so present that the other person feels the weight of your attention.',
      sections: [
        {
          heading: 'The 80/20 Rule',
          body: 'In emotional conversations, listen 80% of the time. Speak 20%. Most people underestimate how much healing happens when someone simply feels deeply heard, with no agenda.',
        },
        {
          heading: 'Reflective Listening',
          body: 'Repeat back what you heard, in your own words. "So it sounds like you\'re feeling overwhelmed because you feel unseen at work — is that right?" This confirms understanding and shows genuine attention.',
        },
        {
          heading: 'Sitting with Silence',
          body: 'Silence is not awkward — it\'s space for processing. Resist the urge to fill every pause. A held silence after someone shares something painful is one of the most powerful gifts you can offer.',
        },
      ],
      keyPhrases: [
        '"Tell me more about that."',
        '"I\'m listening. Take your time."',
        '"So if I\'m hearing you right..."',
        '"What was that like for you?"',
      ],
    },
  },
  {
    id: 'validation',
    icon: '🤝',
    title: 'Emotional Validation',
    subtitle: 'Making feelings feel okay',
    color: 'violet',
    content: {
      intro: 'Validation means communicating that someone\'s emotional response is understandable given their experience. You don\'t have to agree with their conclusion — only that their feeling makes sense.',
      sections: [
        {
          heading: 'Validation ≠ Agreement',
          body: 'You can validate someone\'s anger without agreeing they should be angry. "I can see why that made you furious" doesn\'t mean "you were right to react that way." This distinction is crucial — it lets you be empathetic without compromising honesty.',
        },
        {
          heading: 'Levels of Validation',
          body: 'Level 1: Being present and attentive. Level 2: Accurate reflection. Level 3: Acknowledging the unspoken. Level 4: Understanding history and context. Level 5: Normalizing the response. Level 6: Radical genuineness — treating them as a capable adult with valid feelings.',
        },
        {
          heading: 'The Invalidation Pitfalls',
          body: '"You shouldn\'t feel that way" (dismissal). "It could be worse" (minimizing). "I know exactly how you feel" (hijacking). "You\'re being too sensitive" (pathologizing). Each of these increases shame and disconnection.',
        },
      ],
      keyPhrases: [
        '"Of course you feel that way — anyone would."',
        '"Your feelings make complete sense."',
        '"It\'s okay to not be okay right now."',
        '"You don\'t have to be strong right now."',
      ],
    },
  },
  {
    id: 'grief',
    icon: '🕊️',
    title: 'Navigating Grief & Loss',
    subtitle: 'What grief really needs',
    color: 'rose',
    content: {
      intro: 'Grief is one of the most misunderstood human experiences. It doesn\'t follow stages neatly, it doesn\'t have a timeline, and it can\'t be rushed, bypassed, or fixed.',
      sections: [
        {
          heading: 'What Grief Is Not',
          body: 'Grief is not a problem to be solved. It is love with nowhere to go. Trying to comfort someone by explaining their loss ("they\'re in a better place") often shuts down the grieving process by rushing them past their pain.',
        },
        {
          heading: 'The Dual Process Model',
          body: 'Grief research shows people oscillate between loss-orientation (crying, remembering, missing) and restoration-orientation (distraction, new roles, moving forward). Both are healthy. Don\'t be surprised if someone laughs one moment and sobs the next.',
        },
        {
          heading: 'Long-Tail Support',
          body: 'Support floods in immediately after a loss. But grief persists for months and years. The most meaningful thing you can do is check in three months, six months, a year later. Say their loved one\'s name. Remember anniversaries.',
        },
      ],
      keyPhrases: [
        '"I\'m so sorry. There are no words."',
        '"[Name] was so loved. Tell me about them."',
        '"You don\'t have to hold it together with me."',
        '"I\'ll be thinking of you on [difficult date]."',
      ],
    },
  },
  {
    id: 'stress',
    icon: '🌊',
    title: 'Supporting Through Stress',
    subtitle: 'Anxiety & overwhelm',
    color: 'sage',
    content: {
      intro: 'Stress and anxiety operate on a different register than grief. The person in distress often can\'t articulate what they need — and may not even know themselves.',
      sections: [
        {
          heading: 'Ask Before Advising',
          body: '"Do you want me to help you problem-solve, or do you just need to vent right now?" This single question prevents a massive amount of miscommunication. Some people need a solution. Many just need a witness.',
        },
        {
          heading: 'The Co-regulation Effect',
          body: 'When you stay calm, grounded, and present with someone who is dysregulated, your nervous system actually helps regulate theirs — this is called co-regulation. Don\'t match their panic. Hold the steadiness they need.',
        },
        {
          heading: 'Practical Empathy',
          body: 'After someone feels heard, practical support can be offered gently. Instead of "let me know if you need anything" (which puts labor on them), say "I\'m bringing dinner Thursday" or "Can I pick up the kids tomorrow?"',
        },
      ],
      keyPhrases: [
        '"Do you want to problem-solve or just vent?"',
        '"That sounds completely overwhelming."',
        '"Let\'s take this one thing at a time."',
        '"What\'s the smallest thing that might help right now?"',
      ],
    },
  },
];

function ModuleCard({ module, onSelect, isActive }) {
  return (
    <button
      className={`module-card ${isActive ? 'active' : ''} module-${module.color}`}
      onClick={() => onSelect(module.id)}
    >
      <span className="module-icon">{module.icon}</span>
      <div className="module-card-text">
        <strong>{module.title}</strong>
        <span>{module.subtitle}</span>
      </div>
    </button>
  );
}

function ModuleDetail({ module }) {
  const { content } = module;
  return (
    <div className="module-detail fade-in">
      <div className={`module-detail-header module-${module.color}`}>
        <span className="module-detail-icon">{module.icon}</span>
        <div>
          <h2>{module.title}</h2>
          <p className="module-detail-subtitle">{module.subtitle}</p>
        </div>
      </div>

      <p className="module-intro">{content.intro}</p>

      <div className="module-sections">
        {content.sections.map((s, i) => (
          <div key={i} className="module-section">
            <h4>{s.heading}</h4>
            <p>{s.body}</p>
          </div>
        ))}
      </div>

      <div className={`key-phrases module-phrases-${module.color}`}>
        <div className="section-label" style={{ marginBottom: 12 }}>Key phrases to remember</div>
        <div className="phrases-grid">
          {content.keyPhrases.map((phrase, i) => (
            <div key={i} className="phrase-card">{phrase}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Learn() {
  const [activeModule, setActiveModule] = useState(MODULES[0].id);
  const currentModule = MODULES.find((m) => m.id === activeModule);

  return (
    <div className="page learn-page">
      <div className="learn-hero">
        <div className="learn-eyebrow">Learning Center</div>
        <h1>Emotional Intelligence<br />Foundations</h1>
        <p>Build the skills to show up for the people who matter most.</p>
      </div>

      <div className="learn-layout">
        <aside className="learn-sidebar">
          <div className="section-label" style={{ marginBottom: 10 }}>Modules</div>
          <div className="modules-list">
            {MODULES.map((m) => (
              <ModuleCard
                key={m.id}
                module={m}
                onSelect={setActiveModule}
                isActive={activeModule === m.id}
              />
            ))}
          </div>
        </aside>

        <main className="learn-content">
          {currentModule && <ModuleDetail module={currentModule} />}
        </main>
      </div>
    </div>
  );
}
