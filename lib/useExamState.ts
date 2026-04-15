import { useState, useEffect } from 'react';

export interface ExamAttempt {
  shipId: string;
  highestScore: number;
  passed: boolean;
  attempts: number;
}

export function useExamState(shipId: string) {
  // Try to load initial state from local storage securely
  const [internalState, setInternalState] = useState<ExamAttempt>(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem(`cadet_exam_${shipId}`);
        if (stored) return JSON.parse(stored);
      } catch (e) {
        console.error('Failed to parse exam state', e);
      }
    }
    return {
      shipId,
      highestScore: 0,
      passed: false,
      attempts: 0,
    };
  });

  // Only update local storage when the internal state changes from a submission
  const submitScore = (score: number, passingScore: number) => {
    const passed = score >= passingScore;
    const newState: ExamAttempt = {
      shipId,
      highestScore: Math.max(score, internalState.highestScore),
      passed: internalState.passed || passed, // Once passed, always passed
      attempts: internalState.attempts + 1,
    };

    setInternalState(newState);
    if (typeof window !== 'undefined') {
      localStorage.setItem(`cadet_exam_${shipId}`, JSON.stringify(newState));
    }

    return newState;
  };

  return {
    examState: internalState,
    submitScore,
  };
}
