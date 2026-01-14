import React from 'react';
import HeroSection from './components/HeroSection';
import BreathingExercise from './components/BreathingExercise';
import MindfulnessQuote from './components/MindfulnessQuote';
import NatureSoundPlayer from './components/NatureSoundPlayer';
import Footer from './components/Footer';
import { BREATHING_EXERCISE_TIMES } from './constants';

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Custom Tailwind CSS animations for breathing exercise */}
      <style>{`
        @keyframes breatheIn {
          0% { transform: scale(0.6); opacity: 0.7; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes breatheHold {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes breatheOut {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(0.6); opacity: 0.7; }
        }

        .animate-breathe-in {
          animation: breatheIn ${BREATHING_EXERCISE_TIMES.INHALE}ms forwards ease-in-out;
        }
        .animate-breathe-hold {
          animation: breatheHold ${BREATHING_EXERCISE_TIMES.HOLD}ms forwards ease-in-out;
        }
        .animate-breathe-out {
          animation: breatheOut ${BREATHING_EXERCISE_TIMES.EXHALE}ms forwards ease-in-out;
        }
      `}</style>

      <HeroSection />

      <main id="content" className="flex-grow container mx-auto p-4 sm:p-6 lg:p-8 mt-8">
        <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          <BreathingExercise />
          <MindfulnessQuote />
          <NatureSoundPlayer />
        </section>

        <section className="max-w-4xl mx-auto mt-16 p-6 bg-white rounded-xl shadow-lg text-center">
          <h2 className="text-3xl font-bold text-blue-800 mb-6">Por que reduzir o estresse?</h2>
          <p className="text-lg text-gray-700 mb-4">
            O estresse crônico pode afetar seriamente sua saúde física e mental. Ao praticar técnicas de relaxamento, como as apresentadas nesta página, você pode:
          </p>
          <ul className="list-disc list-inside text-left text-lg text-gray-700 space-y-2 inline-block">
            <li>Melhorar seu humor e bem-estar geral.</li>
            <li>Reduzir a ansiedade e a irritabilidade.</li>
            <li>Aumentar sua concentração e produtividade.</li>
            <li>Melhorar a qualidade do sono.</li>
            <li>Fortalecer seu sistema imunológico.</li>
          </ul>
          <p className="text-lg text-gray-700 mt-6">
            Reserve um momento para você e comece sua jornada para uma vida mais calma e equilibrada.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
