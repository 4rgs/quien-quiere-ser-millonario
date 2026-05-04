export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  prize: string;
  category: string;
}

export interface ShuffledQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  originalCorrectAnswer: string;
  prize: string;
  category: string;
}

export interface GameState {
  screen: 'entry' | 'playing' | 'won' | 'lost';
  currentQuestionIndex: number;
  selectedAnswer: number | null;
  isAnswerLocked: boolean;
  lifelines: {
    fiftyFifty: boolean;
    phoneFriend: boolean;
    audiencePoll: boolean;
  };
  eliminatedOptions: number[];
  playerName: string;
  prizeWon: string;
}
