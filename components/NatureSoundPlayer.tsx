import React, { useState, useRef, useEffect, useCallback } from 'react';
import { NATURE_SOUNDS } from '../constants';
import { NatureSound } from '../types';

const NatureSoundPlayer: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [currentSound, setCurrentSound] = useState<NatureSound>(NATURE_SOUNDS[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.5);

  const togglePlayPause = useCallback(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(error => console.error("Erro ao tocar áudio:", error));
      }
      setIsPlaying(!isPlaying);
    }
  }, [isPlaying]);

  const handleSoundChange = useCallback((event: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedSound = NATURE_SOUNDS.find(sound => sound.name === event.target.value);
    if (selectedSound) {
      setCurrentSound(selectedSound);
      setIsPlaying(false); // Pause when changing sound, user can play again
    }
  }, []);

  const handleVolumeChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(event.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load(); // Load the new sound
      if (isPlaying) {
        audioRef.current.play().catch(error => console.error("Erro ao tocar áudio:", error));
      }
    }
  }, [currentSound, isPlaying]); // eslint-disable-next-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-300 flex flex-col items-center justify-center h-full">
      <h2 className="text-2xl font-semibold mb-4 text-blue-700">Sons da Natureza</h2>
      <p className="text-gray-600 mb-6 text-center">
        Mergulhe em paisagens sonoras relaxantes para acalmar a mente.
      </p>

      <audio ref={audioRef} src={currentSound.src} loop preload="auto" />

      <div className="mb-6 flex items-center space-x-4">
        <button
          onClick={togglePlayPause}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold p-4 rounded-full transition duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75"
          aria-label={isPlaying ? 'Pausar som' : 'Tocar som'}
        >
          {isPlaying ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263c0 .784.823 1.23 1.472.76L14.752 12A1 1 0 0014.752 11.168z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )}
        </button>

        <select
          value={currentSound.name}
          onChange={handleSoundChange}
          className="p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 text-lg md:min-w-[180px] bg-white text-gray-700"
          aria-label="Selecionar som da natureza"
        >
          {NATURE_SOUNDS.map((sound) => (
            <option key={sound.name} value={sound.name}>
              {sound.icon} {sound.name}
            </option>
          ))}
        </select>
      </div>

      <div className="w-full max-w-xs flex items-center space-x-3 mt-4">
        <label htmlFor="volume-slider" className="sr-only">Volume</label>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.647 11.5 4.103 11.5 5v14c0 .897-.577 1.353-1.207.793L5.586 15z" />
        </svg>
        <input
          id="volume-slider"
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={handleVolumeChange}
          className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer range-sm accent-blue-600"
          aria-label="Controle de volume"
        />
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      </div>
    </div>
  );
};

export default NatureSoundPlayer;
