import { useDreamStore } from '../hooks/useDreamStore';

export function SecretToast() {
  const toast = useDreamStore((s) => s.secretToast);
  if (!toast) return null;

  return (
    <div className="secret-toast" role="status">
      <div className="font-vcr" style={{ fontSize: 10.5, color: '#00F0FF' }}>
        [ SECRETO DESBLOQUEADO // {toast.count}/8 ]
      </div>
      <div className="font-dream" style={{ fontSize: 18, color: '#FFFCE8', marginTop: 2 }}>
        {toast.title}
      </div>
    </div>
  );
}
