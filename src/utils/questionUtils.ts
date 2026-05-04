import type { Question, ShuffledQuestion } from '../types';

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function shuffleQuestionAnswers(question: Question): ShuffledQuestion {
  const originalCorrectAnswer = question.options[question.correctAnswer];
  
  const shuffledOptions = shuffleArray(question.options);
  
  const newCorrectIndex = shuffledOptions.indexOf(originalCorrectAnswer);
  
  return {
    id: question.id,
    question: question.question,
    options: shuffledOptions,
    correctAnswerIndex: newCorrectIndex,
    originalCorrectAnswer,
    prize: question.prize,
    category: question.category,
  };
}

export function prepareGameQuestions(questions: Question[]): ShuffledQuestion[] {
  const shuffledQuestions = shuffleArray(questions);
  
  return shuffledQuestions.map(shuffleQuestionAnswers);
}
