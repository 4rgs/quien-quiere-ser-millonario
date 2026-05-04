import './SoundToggle.css';

interface SoundToggleProps {
  enabled: boolean;
  onToggle: () => void;
  musicEnabled: boolean;
  onToggleMusic: () => void;
}

export function SoundToggle({ enabled, onToggle, musicEnabled, onToggleMusic }: SoundToggleProps) {
  return (
    <div className="sound-controls">
      <button
        className={`sound-toggle ${enabled ? 'enabled' : 'disabled'}`}
        onClick={onToggle}
        aria-label={enabled ? 'Silenciar sonidos' : 'Activar sonidos'}
        aria-pressed={enabled}
      >
        <span className="sound-icon" aria-hidden="true">
          {enabled ? '🔊' : '🔇'}
        </span>
      </button>
      {enabled && (
        <button
          className={`sound-toggle music-toggle ${musicEnabled ? 'enabled' : 'disabled'}`}
          onClick={onToggleMusic}
          aria-label={musicEnabled ? 'Desactivar música' : 'Activar música'}
          aria-pressed={musicEnabled}
        >
          <span className="sound-icon" aria-hidden="true">
            {musicEnabled ? '🎵' : '🎶'}
          </span>
        </button>
      )}
    </div>
  );
}
