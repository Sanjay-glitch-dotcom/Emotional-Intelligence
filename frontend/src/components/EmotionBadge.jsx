const EMOTION_ICONS = {
  grief: '💔', sadness: '😢', anxiety: '😰', anger: '😤',
  stress: '😓', loneliness: '🫥', fear: '😨', shame: '😳',
  overwhelm: '🌊', joy: '✨', neutral: '😶',
};

export default function EmotionBadge({ emotion, size = 'md' }) {
  const normalized = emotion?.toLowerCase().replace(/\s+/g, '') || 'neutral';
  const icon = EMOTION_ICONS[normalized] || '💭';

  return (
    <span className={`emotion-badge emotion-${normalized}`} style={size === 'lg' ? { fontSize: '13px', padding: '5px 12px' } : {}}>
      <span style={{ fontSize: size === 'lg' ? '14px' : '12px' }}>{icon}</span>
      {emotion}
    </span>
  );
}
