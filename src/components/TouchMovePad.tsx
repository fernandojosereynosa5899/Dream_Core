import { useDreamStore } from '../hooks/useDreamStore';
import { liveRefs } from '../state/dreamStore';

function setMove(forward: number, strafe: number): void {
  liveRefs.moveForward = forward;
  liveRefs.moveStrafe = strafe;
}

function clearMove(): void {
  liveRefs.moveForward = 0;
  liveRefs.moveStrafe = 0;
}

export function TouchMovePad() {
  const entered = useDreamStore((s) => s.entered);
  const cinemaMode = useDreamStore((s) => s.cinemaMode);
  const bestiaryOpen = useDreamStore((s) => s.bestiaryOpen);
  const controlsOpen = useDreamStore((s) => s.controlsOpen);

  if (!entered || cinemaMode || bestiaryOpen || controlsOpen) return null;

  return (
    <div className="touch-move-pad hud-interactive" aria-label="Controles de movimiento">
      <div />
      <button
        type="button"
        className="dpad-btn"
        aria-label="Avanzar"
        onPointerDown={(e) => {
          e.preventDefault();
          setMove(1, 0);
        }}
        onPointerUp={clearMove}
        onPointerLeave={clearMove}
        onPointerCancel={clearMove}
      >
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 3L14 11H2L8 3Z" fill="currentColor" />
        </svg>
      </button>
      <div />

      <button
        type="button"
        className="dpad-btn"
        aria-label="Izquierda"
        onPointerDown={(e) => {
          e.preventDefault();
          setMove(0, -1);
        }}
        onPointerUp={clearMove}
        onPointerLeave={clearMove}
        onPointerCancel={clearMove}
      >
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M3 8L11 2V14L3 8Z" fill="currentColor" />
        </svg>
      </button>
      <div className="dpad-center" />
      <button
        type="button"
        className="dpad-btn"
        aria-label="Derecha"
        onPointerDown={(e) => {
          e.preventDefault();
          setMove(0, 1);
        }}
        onPointerUp={clearMove}
        onPointerLeave={clearMove}
        onPointerCancel={clearMove}
      >
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M13 8L5 2V14L13 8Z" fill="currentColor" />
        </svg>
      </button>

      <div />
      <button
        type="button"
        className="dpad-btn"
        aria-label="Retroceder"
        onPointerDown={(e) => {
          e.preventDefault();
          setMove(-1, 0);
        }}
        onPointerUp={clearMove}
        onPointerLeave={clearMove}
        onPointerCancel={clearMove}
      >
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 13L14 5H2L8 13Z" fill="currentColor" />
        </svg>
      </button>
      <div />
    </div>
  );
}
