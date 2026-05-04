import './Loading.css';

interface LoadingProps {
  message?: string;
}

export function Loading({ message = 'Cargando...' }: LoadingProps) {
  return (
    <div className="loading-container" role="status" aria-live="polite" aria-label={message}>
      <div className="loading-spinner" aria-hidden="true">
        <div className="spinner-ring" />
        <div className="spinner-ring" />
        <div className="spinner-ring" />
      </div>
      <p className="loading-message">{message}</p>
    </div>
  );
}
