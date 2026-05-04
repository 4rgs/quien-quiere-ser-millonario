import { useState, useCallback } from 'react';
import type { ShuffledQuestion } from '../types';
import { soundManager } from '../utils/soundManager';

interface UseGameState {
  currentQuestionIndex: number;
  selectedAnswer: number | null;
  isAnswerLocked: boolean;
  lifelines: {
    fiftyFifty: boolean;
    phoneFriend: boolean;
    audiencePoll: boolean;
  };
  eliminatedOptions: number[];
  showResult: boolean;
  isCorrect: boolean;
  phoneFriendAnswer: string | null;
  audienceResults: Record<string, number> | null;
  currentQuestion: ShuffledQuestion;
}

interface UseGameActions {
  selectAnswer: (index: number) => void;
  confirmAnswer: () => void;
  useFiftyFifty: () => void;
  usePhoneFriend: () => void;
  useAudiencePoll: () => void;
  resetGame: () => void;
}

interface UseGameReturn {
  state: UseGameState;
  actions: UseGameActions;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;
const SAFE_LEVELS = [4, 9] as const;

export function useGame(
  questions: ShuffledQuestion[],
  onGameEnd: (prizeWon: string) => void
): UseGameReturn {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswerLocked, setIsAnswerLocked] = useState(false);
  const [lifelines, setLifelines] = useState({
    fiftyFifty: true,
    phoneFriend: true,
    audiencePoll: true,
  });
  const [eliminatedOptions, setEliminatedOptions] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [phoneFriendAnswer, setPhoneFriendAnswer] = useState<string | null>(null);
  const [audienceResults, setAudienceResults] = useState<Record<string, number> | null>(null);

  const currentQuestion = questions[currentQuestionIndex];

  const selectAnswer = useCallback((index: number) => {
    soundManager.play('select');
    setSelectedAnswer(index);
  }, []);

  const confirmAnswer = useCallback(() => {
    soundManager.play('confirm');
    setIsAnswerLocked(true);
    
    setTimeout(() => {
      const correct = selectedAnswer === currentQuestion.correctAnswerIndex;
      setIsCorrect(correct);
      
      if (correct) {
        soundManager.play('correct');
      } else {
        soundManager.play('trumpet');
      }
      
      setShowResult(true);

      setTimeout(() => {
        if (correct) {
          if (currentQuestionIndex === questions.length - 1) {
            setTimeout(() => soundManager.play('win'), 500);
            onGameEnd(currentQuestion.prize);
          } else {
            setCurrentQuestionIndex((prev) => prev + 1);
            setSelectedAnswer(null);
            setIsAnswerLocked(false);
            setEliminatedOptions([]);
            setShowResult(false);
          }
        } else {
          let prizeWon = '$0';
          for (const level of [...SAFE_LEVELS].reverse()) {
            if (currentQuestionIndex > level) {
              prizeWon = questions[level].prize;
              break;
            }
          }
          setTimeout(() => soundManager.play('fanfare'), 300);
          onGameEnd(prizeWon);
        }
      }, 2000);
    }, 300);
  }, [selectedAnswer, currentQuestion, currentQuestionIndex, questions, onGameEnd]);

  const useFiftyFifty = useCallback(() => {
    if (!lifelines.fiftyFifty) return;
    soundManager.play('lifeline');
    setLifelines((prev) => ({ ...prev, fiftyFifty: false }));

    const wrongOptions = [0, 1, 2, 3].filter(
      (i) => i !== currentQuestion.correctAnswerIndex
    );
    const toEliminate = wrongOptions.sort(() => Math.random() - 0.5).slice(0, 2);
    setEliminatedOptions(toEliminate);

    if (selectedAnswer !== null && toEliminate.includes(selectedAnswer)) {
      setSelectedAnswer(null);
    }
  }, [lifelines.fiftyFifty, currentQuestion, selectedAnswer]);

  const usePhoneFriend = useCallback(() => {
    if (!lifelines.phoneFriend) return;
    soundManager.play('lifeline');
    setLifelines((prev) => ({ ...prev, phoneFriend: false }));

    const confidence = currentQuestionIndex < 5 ? 0.9 : currentQuestionIndex < 10 ? 0.7 : 0.5;
    const isFriendCorrect = Math.random() < confidence;
    const answerIndex = isFriendCorrect
      ? currentQuestion.correctAnswerIndex
      : [0, 1, 2, 3].filter((i) => i !== currentQuestion.correctAnswerIndex)[
          Math.floor(Math.random() * 3)
        ];
    setPhoneFriendAnswer(
      `Creo que la respuesta correcta es ${OPTION_LABELS[answerIndex]}`
    );

    setTimeout(() => setPhoneFriendAnswer(null), 4000);
  }, [lifelines.phoneFriend, currentQuestion, currentQuestionIndex]);

  const useAudiencePoll = useCallback(() => {
    if (!lifelines.audiencePoll) return;
    soundManager.play('lifeline');
    setLifelines((prev) => ({ ...prev, audiencePoll: false }));

    const correctPercent = currentQuestionIndex < 5 ? 60 : currentQuestionIndex < 10 ? 45 : 35;
    const totalRemaining = 100 - correctPercent;
    const wrongOptions = [0, 1, 2, 3].filter(
      (i) => i !== currentQuestion.correctAnswerIndex
    );
    const rawPercents = wrongOptions.map(() => Math.random());
    const rawSum = rawPercents.reduce((sum, v) => sum + v, 0);
    const otherPercents = rawPercents.map((p) => (p / rawSum) * totalRemaining);

    const results: Record<string, number> = {};
    let otherIndex = 0;
    for (let i = 0; i < 4; i++) {
      if (i === currentQuestion.correctAnswerIndex) {
        results[i.toString()] = correctPercent;
      } else {
        results[i.toString()] = Math.round(otherPercents[otherIndex] * 10) / 10;
        otherIndex++;
      }
    }

    setAudienceResults(results);
    setTimeout(() => setAudienceResults(null), 5000);
  }, [lifelines.audiencePoll, currentQuestion, currentQuestionIndex]);

  const resetGame = useCallback(() => {
    soundManager.play('start');
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setIsAnswerLocked(false);
    setLifelines({ fiftyFifty: true, phoneFriend: true, audiencePoll: true });
    setEliminatedOptions([]);
    setShowResult(false);
    setIsCorrect(false);
    setPhoneFriendAnswer(null);
    setAudienceResults(null);
  }, []);

  return {
    state: {
      currentQuestionIndex,
      selectedAnswer,
      isAnswerLocked,
      lifelines,
      eliminatedOptions,
      showResult,
      isCorrect,
      phoneFriendAnswer,
      audienceResults,
      currentQuestion,
    },
    actions: {
      selectAnswer,
      confirmAnswer,
      useFiftyFifty,
      usePhoneFriend,
      useAudiencePoll,
      resetGame,
    },
  };
}
