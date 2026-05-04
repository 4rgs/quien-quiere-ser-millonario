import { prizeLadder } from '../data/questions';
import './PrizeLadderCompact.css';

interface PrizeLadderCompactProps {
  currentQuestionIndex: number;
}

export function PrizeLadderCompact({ currentQuestionIndex }: PrizeLadderCompactProps) {
  return (
    <div className="prize-ladder-compact" aria-label="Escalera de premios">
      <div className="prize-track">
        {prizeLadder.map((prize, index) => {
          const isCurrent = index === currentQuestionIndex;
          const isPassed = index < currentQuestionIndex;
          const isSafe = index === 4 || index === 9;
          
          return (
            <div
              key={index}
              className={`prize-step ${isCurrent ? 'current' : ''} ${isPassed ? 'passed' : ''} ${isSafe ? 'safe' : ''}`}
              aria-label={`Nivel ${index + 1}: ${prize}${isSafe ? ', nivel de seguridad' : ''}${isCurrent ? ', pregunta actual' : ''}`}
            >
              <span className="step-number">{index + 1}</span>
              <span className="step-prize">{prize}</span>
              {isSafe && <span className="step-star">★</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
