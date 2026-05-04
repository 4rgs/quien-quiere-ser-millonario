import { prizeLadder } from '../data/questions';
import './PrizeLadder.css';

interface PrizeLadderProps {
  currentQuestionIndex: number;
  prizeWon: string;
}

export const PrizeLadder = Object.assign(function PrizeLadder({ currentQuestionIndex, prizeWon }: PrizeLadderProps) {
  const safeLevels = [4, 9];

  return (
    <nav className="prize-ladder" aria-label="Escalera de premios">
      <h3 className="ladder-title">ESCALERA DE PREMIOS</h3>
      <ol className="ladder-list" reversed>
        {[...prizeLadder].reverse().map((prize, reverseIndex) => {
          const level = prizeLadder.length - 1 - reverseIndex;
          const isCurrent = level === currentQuestionIndex;
          const isSafe = safeLevels.includes(level);
          const isPassed = level < currentQuestionIndex;

          return (
            <li
              key={level}
              className={`ladder-item ${isCurrent ? 'current' : ''} ${isPassed ? 'passed' : ''} ${isSafe ? 'safe' : ''}`}
              aria-current={isCurrent ? 'step' : undefined}
              aria-label={`Nivel ${level + 1}: ${prize}${isSafe ? ', nivel de seguridad' : ''}${isCurrent ? ', pregunta actual' : ''}${isPassed ? ', completada' : ''}`}
            >
              <span className="level-number">{level + 1}</span>
              <span className="level-prize">{prize}</span>
              {isSafe && <span className="safe-icon" aria-label="Nivel de seguridad">★</span>}
            </li>
          );
        })}
      </ol>
      {prizeWon && (
        <footer className="prize-won">
          <span>Te llevas:</span>
          <strong aria-label={`Premio ganado: ${prizeWon}`}>{prizeWon}</strong>
        </footer>
      )}
    </nav>
  );
}, { displayName: 'PrizeLadder' });
