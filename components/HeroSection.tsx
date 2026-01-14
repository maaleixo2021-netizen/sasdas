import React from 'react';

const HeroSection: React.FC = () => {
  return (
    <section
      className="relative bg-cover bg-center h-80 sm:h-96 md:h-[500px] flex items-center justify-center text-white"
      style={{ backgroundImage: 'url(https://picsum.photos/1920/1080?blur=5&random=1)' }}
      aria-label="Cena relaxante com água e pedras"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-blue-900 to-transparent opacity-60"></div>
      <div className="relative z-10 text-center p-4">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg leading-tight">
          Encontre a sua Calma Interior
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl font-light drop-shadow-md">
          Reduza o Estresse e Recarregue as suas Energias
        </p>
        <a
          href="#content"
          className="mt-8 inline-block bg-white text-blue-700 hover:bg-blue-100 px-6 py-3 rounded-full text-lg font-semibold shadow-lg transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75"
        >
          Comece a Relaxar
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
