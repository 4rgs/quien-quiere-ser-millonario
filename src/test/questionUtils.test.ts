import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { shuffleArray, shuffleQuestionAnswers, prepareGameQuestions } from '../utils/questionUtils';
import type { Question } from '../types';

const mockQuestion: Question = {
  id: 1,
  question: 'Test question?',
  options: ['A', 'B', 'C', 'D'],
  correctAnswer: 0,
  prize: '$100',
  category: 'Test',
};

const mockQuestions: Question[] = [
  mockQuestion,
  { id: 2, question: 'Q2?', options: ['E', 'F', 'G', 'H'], correctAnswer: 1, prize: '$200', category: 'Test' },
  { id: 3, question: 'Q3?', options: ['I', 'J', 'K', 'L'], correctAnswer: 2, prize: '$300', category: 'Test' },
];

describe('shuffleArray', () => {
  it('should shuffle array elements', () => {
    const arr = [1, 2, 3, 4, 5];
    const shuffled = shuffleArray(arr);
    expect(shuffled).toHaveLength(arr.length);
    expect(shuffled).toContain(1);
    expect(shuffled).toContain(5);
  });

  it('should not mutate original array', () => {
    const arr = [1, 2, 3];
    const original = [...arr];
    shuffleArray(arr);
    expect(arr).toEqual(original);
  });

  it('should produce different order with mocked random', () => {
    const mathRandomSpy = vi.spyOn(Math, 'random');
    mathRandomSpy.mockReturnValueOnce(0.9).mockReturnValueOnce(0.1).mockReturnValueOnce(0.5);

    const arr = [1, 2, 3, 4];
    const shuffled = shuffleArray(arr);

    expect(shuffled).not.toEqual([1, 2, 3, 4]);
    expect(shuffled).toHaveLength(4);

    mathRandomSpy.mockRestore();
  });
});

describe('shuffleQuestionAnswers', () => {
  it('should shuffle options while preserving correct answer', () => {
    const mathRandomSpy = vi.spyOn(Math, 'random');
    mathRandomSpy
      .mockReturnValueOnce(0.9)
      .mockReturnValueOnce(0.1)
      .mockReturnValueOnce(0.5);

    const shuffled = shuffleQuestionAnswers(mockQuestion);

    expect(shuffled.options).toHaveLength(4);
    expect(shuffled.options).toContain('A');
    expect(shuffled.options).toContain('B');
    expect(shuffled.options).toContain('C');
    expect(shuffled.options).toContain('D');
    expect(shuffled.options[shuffled.correctAnswerIndex]).toBe('A');
    expect(shuffled.originalCorrectAnswer).toBe('A');

    mathRandomSpy.mockRestore();
  });
});

describe('prepareGameQuestions', () => {
  beforeEach(() => {
    vi.spyOn(Math, 'random')
      .mockReturnValueOnce(0.9)
      .mockReturnValueOnce(0.1)
      .mockReturnValueOnce(0.5)
      .mockReturnValueOnce(0.2)
      .mockReturnValueOnce(0.8)
      .mockReturnValueOnce(0.3);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should return correct number of questions', () => {
    const prepared = prepareGameQuestions(mockQuestions);
    expect(prepared.length).toBe(mockQuestions.length);
  });

  it('should shuffle questions with mocked random', () => {
    const prepared = prepareGameQuestions(mockQuestions);
    const ids = prepared.map(q => q.id);
    expect(ids).not.toEqual([1, 2, 3]);
    expect(ids).toContain(1);
    expect(ids).toContain(2);
    expect(ids).toContain(3);
  });

  it('should shuffle answers within questions', () => {
    const prepared = prepareGameQuestions(mockQuestions);
    prepared.forEach(q => {
      expect(q.options).toHaveLength(4);
      expect(q.options).toContain(q.originalCorrectAnswer);
      expect(q.options[q.correctAnswerIndex]).toBe(q.originalCorrectAnswer);
    });
  });
});
