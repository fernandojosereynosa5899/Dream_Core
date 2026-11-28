import { useEffect, useState } from 'react';
import { SURREAL_PHRASES } from '../entities/bestiaryData';
import { useDreamStore } from '../hooks/useDreamStore';
import { dreamStore } from '../state/dreamStore';

export function SurrealSubtitles() {
  const entered = useDreamStore((s) => s.entered);
  const bestiaryOpen = useDreamStore((s) => s.bestiaryOpen);
  const cinemaMode = useDreamStore((s) => s.cinemaMode);
  const currentScene = useDreamStore((s) => s.currentScene);
  const subtitle = useDreamStore((s) => s.currentSubtitle);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!entered) return;

    let hideTimer: number | undefined;

    const triggerPhrase = () => {
      const next = SURREAL_PHRASES[Math.floor(Math.random() * SURREAL_PHRASES.length)];
      dreamStore.setCurrentSubtitle(next);
      setVisible(true);
      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => {
        setVisible(false);
      }, 6400);
    };

    const initialTimer = window.setTimeout(triggerPhrase, 1600);
    const interval = window.setInterval(triggerPhrase, 13000);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearTimeout(hideTimer);
      window.clearInterval(interval);
    };
  }, [entered, currentScene]);

  if (!entered || bestiaryOpen || cinemaMode) return null;

  return (
    <div
      className="surreal-subtitles"
      style={{ opacity: visible ? 1 : 0 }}
      aria-live="polite"
    >
      <p
        className="font-dream"
        style={{
          fontSize: 'clamp(17px, 2.2vw, 24px)',
          margin: 0,
          lineHeight: 1.4,
        }}
      >
        “{subtitle}”
      </p>
    </div>
  );
}
