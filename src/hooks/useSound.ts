import { useState, useCallback, useEffect } from 'react';
import { soundManager } from '../utils/soundManager';
import { backgroundMusic } from '../utils/backgroundMusic';

export function useSound() {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [musicEnabled, setMusicEnabled] = useState(false);

  useEffect(() => {
    soundManager.setEnabled(soundEnabled);
  }, [soundEnabled]);

  useEffect(() => {
    backgroundMusic.setEnabled(musicEnabled);
  }, [musicEnabled]);

  const playSound = useCallback((sound: Parameters<typeof soundManager.play>[0]) => {
    soundManager.play(sound);
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const newValue = !prev;
      soundManager.setEnabled(newValue);
      if (!newValue) {
        backgroundMusic.setEnabled(false);
        setMusicEnabled(false);
      }
      return newValue;
    });
  }, []);

  const toggleMusic = useCallback(() => {
    setMusicEnabled((prev) => {
      const newValue = !prev;
      if (soundEnabled) {
        backgroundMusic.setEnabled(newValue);
        if (newValue) {
          backgroundMusic.play();
        } else {
          backgroundMusic.stop();
        }
      }
      return newValue;
    });
  }, [soundEnabled]);

  const startMusic = useCallback(() => {
    if (soundEnabled && musicEnabled) {
      backgroundMusic.play();
    }
  }, [soundEnabled, musicEnabled]);

  const stopMusic = useCallback(() => {
    backgroundMusic.stop();
  }, []);

  const fadeOutMusic = useCallback((duration?: number) => {
    backgroundMusic.fadeOut(duration);
  }, []);

  const resumeAudio = useCallback(() => {
    soundManager.resume();
  }, []);

  return {
    soundEnabled,
    musicEnabled,
    playSound,
    toggleSound,
    toggleMusic,
    startMusic,
    stopMusic,
    fadeOutMusic,
    resumeAudio,
  };
}
