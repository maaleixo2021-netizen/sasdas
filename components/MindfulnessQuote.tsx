import React, { useState, useCallback } from 'react';
import { QUOTES } from '../constants';

const MindfulnessQuote: React.FC = () => {
  const [currentQuote, setCurrentQuote] = useState<string>(
    QUOTES[Math.floor(Math.random() * QUOTES.length)]
  );

  const getNewQuote = useCallback(() => {
    let newQuote = QUOTES[Math.floor(Math.random() * QUOTES.length)];
    // Ensure the new quote is different from the current one if possible
    while (newQuote === currentQuote && QUOTES.length > 1) {
      newQuote = QUOTES[Math.floor(Math.random() * QUOTES.length)];
    }
    setCurrentQuote(newQuote);
  }, [currentQuote]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-300 flex flex-col items-center justify-center text-center h-full">
      <h2 className="text-2xl font-semibold mb-4 text-blue-700">Citação para Reflexão</h2>
      <p className="text-lg italic text-gray-700 mb-6 flex-grow flex items-center justify-center">
        &ldquo;{currentQuote}&rdquo;
      </p>
      <button
        onClick={getNewQuote}
        className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full transition duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-opacity-75"
        aria-label="Obter nova citação"
      >
        Nova Citação
      </button>
    </div>
  );
};

export default MindfulnessQuote;
