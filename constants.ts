// constants.ts
import { NatureSound } from './types';

export const QUOTES: string[] = [
  "Acalme sua mente e a alma falará.",
  "Respire fundo. É apenas um dia ruim, não uma vida ruim.",
  "Paz começa quando a expectativa termina.",
  "Relaxe. Você é o suficiente. Você tem o suficiente. Você faz o suficiente.",
  "O presente é um presente. É por isso que o chamamos de presente.",
  "A vida não é sobre esperar a tempestade passar, é sobre aprender a dançar na chuva.",
  "A serenidade não é a ausência de tempestades, mas a paz em meio à tempestade.",
  "Deixe ir o que te sobrecarrega.",
  "Encontre a beleza nas pequenas coisas.",
  "Não se preocupe com a perfeição. Apenas se preocupe em fazer as coisas."
];

export const NATURE_SOUNDS: NatureSound[] = [
  { name: 'Chuva Suave', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', icon: '🌧️' },
  { name: 'Ondas do Mar', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', icon: '🌊' },
  { name: 'Sons da Floresta', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', icon: '🌳' },
  { name: 'Rio Calmo', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', icon: '🏞️' },
  { name: 'Canto dos Pássaros', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3', icon: '🐦' },
];

export const BREATHING_EXERCISE_TIMES = {
  INHALE: 4000, // 4 seconds
  HOLD: 7000, // 7 seconds
  EXHALE: 8000, // 8 seconds
};
