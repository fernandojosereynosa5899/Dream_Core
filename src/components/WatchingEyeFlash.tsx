import { useDreamStore } from '../hooks/useDreamStore';

export function WatchingEyeFlash() {
  const visible = useDreamStore((s) => s.watchingEyeFlash);
  if (!visible) return null;

  return (
    <div className="watching-eye-flash" aria-hidden="true">
      <svg
        width="320"
        height="190"
        viewBox="0 0 320 190"
        style={{ filter: 'drop-shadow(0 0 28px rgba(255, 0, 60, 0.85))' }}
      >
        <path
          d="M16 95 Q160 -20 304 95 Q160 210 16 95 Z"
          fill="#E8F1F2"
          stroke="#FF003C"
          strokeWidth="4"
        />
        <circle cx="160" cy="95" r="46" fill="#00F0FF" stroke="#090617" strokeWidth="6" />
        <circle cx="160" cy="95" r="21" fill="#000000" />
        <ellipse cx="144" cy="80" rx="9" ry="5" fill="#FFFFFF" opacity="0.9" />
      </svg>
      <p className="font-dream" style={{ fontSize: 28, color: '#FF003C', marginTop: 18 }}>
        ¿Por qué me dejaste solo?
      </p>
    </div>
  );
}
