import './Lifelines.css';

interface LifelinesProps {
  lifelines: {
    fiftyFifty: boolean;
    phoneFriend: boolean;
    audiencePoll: boolean;
  };
  onUseFiftyFifty: () => void;
  onPhoneFriend: () => void;
  onAudiencePoll: () => void;
}

export const Lifelines = Object.assign(function Lifelines({
  lifelines,
  onUseFiftyFifty,
  onPhoneFriend,
  onAudiencePoll,
}: LifelinesProps) {
  return (
    <div className="lifelines" role="group" aria-label="Comodines disponibles">
      <button
        className={`lifeline-button ${!lifelines.fiftyFifty ? 'used' : ''}`}
        onClick={onUseFiftyFifty}
        disabled={!lifelines.fiftyFifty}
        aria-label={lifelines.fiftyFifty ? 'Comodín 50:50 - Elimina dos respuestas incorrectas' : 'Comodín 50:50 ya utilizado'}
        aria-pressed={false}
      >
        <span className="lifeline-icon" aria-hidden="true">50:50</span>
      </button>
      <button
        className={`lifeline-button ${!lifelines.phoneFriend ? 'used' : ''}`}
        onClick={onPhoneFriend}
        disabled={!lifelines.phoneFriend}
        aria-label={lifelines.phoneFriend ? 'Comodín Llamar a un amigo' : 'Comodín Llamar a un amigo ya utilizado'}
        aria-pressed={false}
      >
        <span className="lifeline-icon" aria-hidden="true">📞</span>
      </button>
      <button
        className={`lifeline-button ${!lifelines.audiencePoll ? 'used' : ''}`}
        onClick={onAudiencePoll}
        disabled={!lifelines.audiencePoll}
        aria-label={lifelines.audiencePoll ? 'Comodín Encuesta del público' : 'Comodín Encuesta del público ya utilizado'}
        aria-pressed={false}
      >
        <span className="lifeline-icon" aria-hidden="true">👥</span>
      </button>
    </div>
  );
}, { displayName: 'Lifelines' });
