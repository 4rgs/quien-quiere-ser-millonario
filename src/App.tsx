import { useState, useCallback, useEffect, Suspense, lazy } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Loading } from './components/Loading';
import { SoundToggle } from './components/SoundToggle';
import { ScreenTransition } from './components/ScreenTransition';
import { useSound } from './hooks/useSound';
import { useServiceWorker } from './hooks/useServiceWorker';
import { allQuestions } from './data/questions';
import { prepareGameQuestions } from './utils/questionUtils';
import type { ShuffledQuestion } from './types';
import './App.css';

const EntryScreen = lazy(() => import('./components/EntryScreen'));
const GameScreen = lazy(() => import('./components/GameScreen'));
const EndScreen = lazy(() => import('./components/EndScreen'));

type Screen = 'entry' | 'playing' | 'ended';

function App() {
  useServiceWorker();
  const [screen, setScreen] = useState<Screen>('entry');
  const [playerName, setPlayerName] = useState('');
  const [prizeWon, setPrizeWon] = useState('');
  const { 
    soundEnabled, 
    musicEnabled,
    toggleSound, 
    toggleMusic,
    startMusic,
    fadeOutMusic,
    resumeAudio 
  } = useSound();
  
  const [gameQuestions, setGameQuestions] = useState<ShuffledQuestion[]>([]);

  useEffect(() => {
    const titles: Record<Screen, string> = {
      entry: '¿Quién Quiere Ser Millonario? - Juego Interactivo Online',
      playing: '¿Quién Quiere Ser Millonario?',
      ended: prizeWon === '$1,000,000'
        ? '¡ERES MILLONARIO! | ¿Quién Quiere Ser Millonario?'
        : `Juego Terminado - Ganaste ${prizeWon} | ¿Quién Quiere Ser Millonario?`,
    };
    if (screen !== 'playing') {
      document.title = titles[screen];
    }
  }, [screen, prizeWon]);

  useEffect(() => {
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      const descriptions: Record<Screen, string> = {
        entry: 'Juega al clásico ¿Quién Quiere Ser Millonario? online gratis. Responde 15 preguntas de cultura general, usa comodines y gana hasta $1,000,000.',
        playing: `Pregunta actual por ${gameQuestions[0]?.prize || '$100'}. ¡Responde correctamente para avanzar!`,
        ended: prizeWon === '$1,000,000'
          ? '¡Increíble! Has ganado el premio mayor de $1,000,000 en ¿Quién Quiere Ser Millonario?'
          : `Has ganado ${prizeWon} en ¿Quién Quiere Ser Millonario?. ¡Inténtalo de nuevo!`,
      };
      metaDescription.setAttribute('content', descriptions[screen]);
    }
  }, [screen, prizeWon, gameQuestions]);

  const handleStartGame = useCallback((name: string) => {
    resumeAudio();
    const shuffled = prepareGameQuestions(allQuestions);
    setGameQuestions(shuffled);
    setPlayerName(name);
    setScreen('playing');
    setPrizeWon('');
    startMusic();
  }, [resumeAudio, startMusic]);

  const handleGameEnd = useCallback((prize: string) => {
    fadeOutMusic(1000);
    setPrizeWon(prize);
    setScreen('ended');
  }, [fadeOutMusic]);

  const handlePlayAgain = useCallback(() => {
    setScreen('entry');
    setPlayerName('');
    setPrizeWon('');
    setGameQuestions([]);
  }, []);

  const renderScreen = () => {
    switch (screen) {
      case 'entry':
        return <EntryScreen onStartGame={handleStartGame} />;
      case 'playing':
        return (
          <GameScreen
            questions={gameQuestions}
            playerName={playerName}
            onGameEnd={handleGameEnd}
          />
        );
      case 'ended':
        return (
          <EndScreen
            playerName={playerName}
            prizeWon={prizeWon}
            onPlayAgain={handlePlayAgain}
          />
        );
    }
  };

  return (
    <ErrorBoundary>
      <Suspense fallback={<Loading message="Cargando juego..." />}>
        <SoundToggle 
          enabled={soundEnabled} 
          onToggle={toggleSound}
          musicEnabled={musicEnabled}
          onToggleMusic={toggleMusic}
        />
        <ScreenTransition screenKey={screen + playerName}>
          {renderScreen()}
        </ScreenTransition>
      </Suspense>
    </ErrorBoundary>
  );
}

export default App;
