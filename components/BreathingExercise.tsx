import React, { useState, useEffect, useCallback, useRef } from 'react';
import { BreathingPhase } from '../types';
import { BREATHING_EXERCISE_TIMES } from '../constants';

const BreathingExercise: React.FC = () => {
  const [phase, setPhase] = useState<BreathingPhase>(BreathingPhase.IDLE);
  const [timer, setTimer] = useState<number>(0);
  const [animationClass, setAnimationClass] = useState<string>('');
  const intervalRef = useRef<number | null>(null);

  const startExercise = useCallback(() => {
    setPhase(BreathingPhase.INHALE);
    setTimer(BREATHING_EXERCISE_TIMES.INHALE / 1000);
    setAnimationClass('animate-breathe-in');
  }, []);

  const resetExercise = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setPhase(BreathingPhase.IDLE);
    setTimer(0);
    setAnimationClass('');
  }, []);

  useEffect(() => {
    if (phase === BreathingPhase.IDLE) {
      return;
    }

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    let duration = 0;
    switch (phase) {
      case BreathingPhase.INHALE:
        duration = BREATHING_EXERCISE_TIMES.INHALE;
        setAnimationClass('animate-breathe-in');
        break;
      case BreathingPhase.HOLD:
        duration = BREATHING_EXERCISE_TIMES.HOLD;
        setAnimationClass('animate-breathe-hold');
        break;
      case BreathingPhase.EXHALE:
        duration = BREATHING_EXERCISE_TIMES.EXHALE;
        setAnimationClass('animate-breathe-out');
        break;
      default:
        break;
    }

    setTimer(duration / 1000);
    intervalRef.current = window.setInterval(() => {
      setTimer((prevTimer) => {
        if (prevTimer <= 1) {
          clearInterval(intervalRef.current!);
          intervalRef.current = null;
          // Move to next phase or reset
          switch (phase) {
            case BreathingPhase.INHALE:
              setPhase(BreathingPhase.HOLD);
              return BREATHING_EXERCISE_TIMES.HOLD / 1000;
            case BreathingPhase.HOLD:
              setPhase(BreathingPhase.EXHALE);
              return BREATHING_EXERCISE_TIMES.EXHALE / 1000;
            case BreathingPhase.EXHALE:
              // After one full cycle, restart or go idle
              setPhase(BreathingPhase.INHALE); // Loop for continuous breathing
              setAnimationClass('animate-breathe-in');
              return BREATHING_EXERCISE_TIMES.INHALE / 1000;
            default:
              resetExercise();
              return 0;
          }
        }
        return prevTimer - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [phase, resetExercise]); // eslint-disable-next-line react-hooks/exhaustive-deps

  const getPhaseText = () => {
    switch (phase) {
      case BreathingPhase.INHALE:
        return 'Inspire (4s)';
      case BreathingPhase.HOLD:
        return 'Segure (7s)';
      case BreathingPhase.EXHALE:
        return 'Expire (8s)';
      case BreathingPhase.IDLE:
      default:
        return 'Clique para Iniciar';
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-300 md:col-span-1 flex flex-col items-center justify-center">
      <h2 className="text-2xl font-semibold mb-4 text-center text-blue-700">Exercício de Respiração (4-7-8)</h2>
      <p className="text-gray-600 mb-6 text-center max-w-md">
        A técnica 4-7-8 é um poderoso calmante natural. Inspire por 4 segundos, segure por 7 e expire por 8.
      </p>
      <div className="relative w-40 h-40 bg-blue-400 rounded-full flex items-center justify-center mb-6 shadow-md transition-all duration-1000">
        <div className={`absolute w-full h-full bg-blue-600 rounded-full ${animationClass}`}></div>
        <div className="relative z-10 text-white text-xl font-bold flex flex-col items-center">
          <span>{getPhaseText()}</span>
          {phase !== BreathingPhase.IDLE && <span className="text-3xl mt-1">{timer}</span>}
        </div>
      </div>
      <div className="flex space-x-4">
        {phase === BreathingPhase.IDLE ? (
          <button
            onClick={startExercise}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full transition duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75"
          >
            Iniciar Exercício
          </button>
        ) : (
          <button
            onClick={resetExercise}
            className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-full transition duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-opacity-75"
          >
            Parar Exercício
          </button>
        )}
      </div>
    </div>
  );
};

export default BreathingExercise;
