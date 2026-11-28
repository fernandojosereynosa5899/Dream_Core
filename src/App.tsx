import { useEffect, useRef } from 'react';
import { audioEngine } from './audio/AudioEngine';
import { BestiaryDrawer } from './components/BestiaryDrawer';
import { BlueScreenOverlay } from './components/BlueScreenOverlay';
import { EntryVeil } from './components/EntryVeil';
import { HandycamHUD } from './components/HandycamHUD';
import { SecretToast } from './components/SecretToast';
import { ShadowSmilerOverlay } from './components/ShadowSmilerOverlay';
import { SurrealSubtitles } from './components/SurrealSubtitles';
import { WatchingEyeFlash } from './components/WatchingEyeFlash';
import { Webcore98Cascade } from './components/Webcore98Cascade';
import { DreamEngine } from './engine/DreamEngine';
import { useBrowserAnomalies } from './hooks/useBrowserAnomalies';
import { useDreamStore } from './hooks/useDreamStore';

export default function App() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<DreamEngine | null>(null);
  const activeSoundscape = useDreamStore((s) => s.activeSoundscape);

  useBrowserAnomalies();

  useEffect(() => {
    audioEngine.setSoundscape(activeSoundscape);
  }, [activeSoundscape]);

  useEffect(() => {
    const container = stageRef.current;
    if (!container) return;

    const engine = new DreamEngine(container);
    engineRef.current = engine;

    return () => {
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  return (
    <main className="app-root">
      <div ref={stageRef} className="webgl-stage" />
      <ShadowSmilerOverlay />
      <SurrealSubtitles />
      <HandycamHUD engineRef={engineRef} />
      <BestiaryDrawer engineRef={engineRef} />
      <SecretToast />
      <Webcore98Cascade />
      <WatchingEyeFlash />
      <BlueScreenOverlay />
      <EntryVeil />
    </main>
  );
}
