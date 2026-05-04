import { useState, useEffect } from 'react';
import { PrizeLadder } from './PrizeLadder';
import { PrizeLadderCompact } from './PrizeLadderCompact';
import { Lifelines } from './Lifelines';
import { QuestionCard } from './QuestionCard';
import { Confetti } from './Confetti';
import { useGame } from '../hooks/useGame';
import { useKeyboardNavigation } from '../hooks/useKeyboardNavigation';
import { prizeLadder } from '../data/questions';
import type { ShuffledQuestion } from '../types';
import './GameScreen.css';

interface GameScreenProps {
  questions: ShuffledQuestion[];
  playerName: string;
  onGameEnd: (prizeWon: string) => void;
}

export default function GameScreen({ questions, playerName, onGameEnd }: GameScreenProps) {
  const { state, actions } = useGame(questions, onGameEnd);
  const [showConfetti, setShowConfetti] = useState(false);

  const currentPrize = prizeLadder[state.currentQuestionIndex];
  const questionNumber = state.currentQuestionIndex + 1;

  useEffect(() => {
    document.title = `Pregunta ${questionNumber} de 15 - ${currentPrize} | ¿Quién Quiere Ser Millonario?`;
  }, [questionNumber, currentPrize]);

  useEffect(() => {
    if (state.showResult && state.isCorrect) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);
    }
  }, [state.showResult, state.isCorrect]);

  useKeyboardNavigation({
    onUp: () => {
      if (state.selectedAnswer !== null && state.selectedAnswer > 0) {
        actions.selectAnswer(state.selectedAnswer - 1);
      }
    },
    onDown: () => {
      if (state.selectedAnswer !== null && state.selectedAnswer < 3) {
        actions.selectAnswer(state.selectedAnswer + 1);
      } else if (state.selectedAnswer === null) {
        actions.selectAnswer(0);
      }
    },
    onLeft: () => {
      if (state.selectedAnswer !== null && state.selectedAnswer > 0) {
        actions.selectAnswer(state.selectedAnswer - 1);
      }
    },
    onRight: () => {
      if (state.selectedAnswer !== null && state.selectedAnswer < 3) {
        actions.selectAnswer(state.selectedAnswer + 1);
      }
    },
    onSelect: () => {
      if (state.selectedAnswer === null) {
        actions.selectAnswer(0);
      }
    },
    onConfirm: () => {
      if (state.selectedAnswer !== null && !state.isAnswerLocked) {
        actions.confirmAnswer();
      }
    },
    enabled: !state.showResult && !state.phoneFriendAnswer && !state.audienceResults,
  });

  return (
    <main className="game-screen" role="main" aria-label="Juego ¿Quién Quiere Ser Millonario?">
      <Confetti active={showConfetti} duration={2000} particleCount={80} />
      
      <header className="game-header">
        <span className="player-name" aria-label={`Jugador: ${playerName}`}>Jugador: {playerName}</span>
        <nav aria-label="Comodines disponibles">
          <Lifelines
            lifelines={state.lifelines}
            onUseFiftyFifty={actions.useFiftyFifty}
            onPhoneFriend={actions.usePhoneFriend}
            onAudiencePoll={actions.useAudiencePoll}
          />
        </nav>
      </header>

      <div className="game-content">
        <section aria-label="Pregunta actual">
          <QuestionCard
            question={state.currentQuestion}
            currentQuestionIndex={state.currentQuestionIndex}
            currentPrize={currentPrize}
            selectedAnswer={state.selectedAnswer}
            isAnswerLocked={state.isAnswerLocked}
            eliminatedOptions={state.eliminatedOptions}
            onSelectAnswer={actions.selectAnswer}
            onConfirmAnswer={actions.confirmAnswer}
          />
        </section>
        <aside className="prize-ladder-desktop" aria-label="Escalera de premios">
          <PrizeLadder
            currentQuestionIndex={state.currentQuestionIndex}
            prizeWon=""
          />
        </aside>
      </div>

      <div className="prize-ladder-mobile">
        <PrizeLadderCompact currentQuestionIndex={state.currentQuestionIndex} />
      </div>

      {state.showResult && (
        <div
          className={`result-overlay ${state.isCorrect ? 'correct' : 'incorrect'}`}
          role="alert"
          aria-live="assertive"
        >
          <div className="result-content">
            <h2>{state.isCorrect ? '¡CORRECTO!' : '¡INCORRECTO!'}</h2>
            <p>
              {state.isCorrect
                ? `Has ganado ${currentPrize}`
                : `La respuesta correcta era: ${state.currentQuestion.options[state.currentQuestion.correctAnswerIndex]}`}
            </p>
          </div>
        </div>
      )}

      {state.phoneFriendAnswer && (
        <div
          className="phone-friend-popup"
          role="dialog"
          aria-label="Respuesta del amigo"
          aria-live="polite"
        >
          <div className="phone-content">
            <h3>📞 Llamada al amigo</h3>
            <p>{state.phoneFriendAnswer}</p>
          </div>
        </div>
      )}

      {state.audienceResults && (
        <div
          className="audience-popup"
          role="dialog"
          aria-label="Resultados de la encuesta del público"
          aria-live="polite"
        >
          <div className="audience-content">
            <h3>👥 Encuesta del público</h3>
            <div className="audience-bars" role="group" aria-label="Porcentajes por opción">
              {['A', 'B', 'C', 'D'].map((label, index) => (
                <div key={label} className="audience-bar-item">
                  <span className="bar-label">{label}</span>
                  <div
                    className="bar-container"
                    role="progressbar"
                    aria-valuenow={Math.round(state.audienceResults![index.toString()] || 0)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`Opción ${label}: ${Math.round(state.audienceResults![index.toString()] || 0)}%`}
                  >
                    <div
                      className="bar-fill"
                      style={{ width: `${state.audienceResults![index.toString()] || 0}%` }}
                    />
                  </div>
                  <span className="bar-percent">
                    {Math.round(state.audienceResults![index.toString()] || 0)}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
