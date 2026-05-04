import { useState } from 'react';
import { useSound } from '../hooks/useSound';
import './EntryScreen.css';

interface EntryScreenProps {
  onStartGame: (playerName: string) => void;
}

export default function EntryScreen({ onStartGame }: EntryScreenProps) {
  const [playerName, setPlayerName] = useState('');
  const { playSound, resumeAudio } = useSound();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (playerName.trim()) {
      resumeAudio();
      playSound('start');
      onStartGame(playerName.trim());
    }
  };

  const handleInputFocus = () => {
    resumeAudio();
  };

  return (
    <main className="entry-screen" role="main" aria-label="Pantalla de inicio del juego">
      <div className="entry-background" aria-hidden="true">
        <div className="lights">
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} className="light" style={{ animationDelay: `${i * 0.1}s` }} />
          ))}
        </div>
      </div>
      <div className="entry-content">
        <header className="logo-container">
          <div className="logo-glow" aria-hidden="true" />
          <h1 className="logo">¿QUIÉN QUIERE SER MILLONARIO?</h1>
          <p className="sr-only">Juego interactivo de preguntas y respuestas</p>
        </header>
        <form className="entry-form" onSubmit={handleSubmit} aria-label="Formulario de inicio de juego">
          <label htmlFor="playerName" className="entry-label">
            Ingresa tu nombre
          </label>
          <input
            id="playerName"
            type="text"
            className="entry-input"
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            onFocus={handleInputFocus}
            placeholder="Tu nombre..."
            maxLength={30}
            autoFocus
            required
            autoComplete="name"
            aria-required="true"
            aria-describedby="name-help"
          />
          <span id="name-help" className="sr-only">
            Ingresa tu nombre para comenzar el juego
          </span>
          <button
            type="submit"
            className="start-button"
            disabled={!playerName.trim()}
            aria-disabled={!playerName.trim()}
          >
            COMENZAR EL JUEGO
          </button>
        </form>
        <footer className="prize-preview" aria-label="Información del premio">
          <span className="prize-amount" aria-label="Premio mayor de un millón de dólares">$1,000,000</span>
          <span className="prize-label">es el premio mayor</span>
        </footer>
      </div>
    </main>
  );
}
