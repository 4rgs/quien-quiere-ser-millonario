import type { ShuffledQuestion } from '../types';
import './QuestionCard.css';

interface QuestionCardProps {
  question: ShuffledQuestion;
  currentQuestionIndex: number;
  currentPrize: string;
  selectedAnswer: number | null;
  isAnswerLocked: boolean;
  eliminatedOptions: number[];
  onSelectAnswer: (index: number) => void;
  onConfirmAnswer: () => void;
}

const optionLabels = ['A', 'B', 'C', 'D'];

export const QuestionCard = Object.assign(function QuestionCard({
  question,
  currentQuestionIndex,
  currentPrize,
  selectedAnswer,
  isAnswerLocked,
  eliminatedOptions,
  onSelectAnswer,
  onConfirmAnswer,
}: QuestionCardProps) {
  const questionNumber = currentQuestionIndex + 1;

  return (
    <article className="question-card" aria-label={`Pregunta ${questionNumber} de 15 por ${currentPrize}`}>
      <header className="question-header">
        <span className="question-prize" aria-label={`Premio actual: ${currentPrize}`}>{currentPrize}</span>
        <span className="question-number">Pregunta {questionNumber} de 15</span>
      </header>
      <div className="question-text" role="heading" aria-level={2}>{question.question}</div>
      <fieldset className="options-grid" aria-label="Opciones de respuesta" disabled={isAnswerLocked}>
        <legend className="sr-only">Selecciona una opción</legend>
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === index;
          const isEliminated = eliminatedOptions.includes(index);
          return (
            <button
              key={index}
              className={`option-button ${isSelected ? 'selected' : ''} ${isEliminated ? 'eliminated' : ''}`}
              onClick={() => onSelectAnswer(index)}
              disabled={isAnswerLocked || isEliminated}
              aria-pressed={isSelected}
              aria-disabled={isEliminated}
              aria-label={`Opción ${optionLabels[index]}: ${option}${isSelected ? ', seleccionada' : ''}${isEliminated ? ', eliminada' : ''}`}
              tabIndex={isSelected ? 0 : -1}
            >
              <span className="option-label" aria-hidden="true">{optionLabels[index]}</span>
              <span className="option-text">{option}</span>
            </button>
          );
        })}
      </fieldset>
      {selectedAnswer !== null && !isAnswerLocked && (
        <button
          className="confirm-button"
          onClick={onConfirmAnswer}
          aria-label={`Confirmar respuesta: ${question.options[selectedAnswer]}`}
        >
          CONFIRMAR RESPUESTA
        </button>
      )}
      <div className="keyboard-hints" aria-hidden="true">
        <span>↑↓ navegar</span>
        <span>Enter confirmar</span>
      </div>
    </article>
  );
}, { displayName: 'QuestionCard' });
