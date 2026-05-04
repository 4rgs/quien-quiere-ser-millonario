import { useState, useEffect } from 'react';
import { useSound } from '../hooks/useSound';
import { Confetti } from './Confetti';
import './EndScreen.css';

interface EndScreenProps {
  playerName: string;
  prizeWon: string;
  onPlayAgain: () => void;
}

export default function EndScreen({ playerName, prizeWon, onPlayAgain }: EndScreenProps) {
  const isMillionaire = prizeWon === '$1,000,000';
  const { playSound } = useSound();
  const [showConfetti, setShowConfetti] = useState(isMillionaire);

  useEffect(() => {
    if (isMillionaire) {
      playSound('win');
      setShowConfetti(true);
      const timer = setTimeout(() => setShowConfetti(false), 5000);
      return () => clearTimeout(timer);
    } else {
      playSound('fanfare');
    }
  }, [isMillionaire, playSound]);

  return (
    <main className="end-screen" role="main" aria-label="Resultados del juego">
      <Confetti active={showConfetti} duration={5000} particleCount={150} />
      
      <div className="end-background" aria-hidden="true">
        {isMillionaire &&
          Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="sparkle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
      </div>
      <div className="end-content">
        <h1 className="end-title">
          {isMillionaire ? '¡ERES MILLONARIO!' : '¡JUEGO TERMINADO!'}
        </h1>
        <p className="end-player" aria-label={`Jugador: ${playerName}`}>{playerName}</p>
        <div className="end-prize-container">
          <span className="end-prize-label">Premio ganado</span>
          <span className="end-prize-amount" aria-label={`Has ganado ${prizeWon}`}>{prizeWon}</span>
        </div>
        <button className="play-again-button" onClick={onPlayAgain} aria-label="Jugar de nuevo">
          JUGAR DE NUEVO
        </button>
      </div>
    </main>
  );
}
