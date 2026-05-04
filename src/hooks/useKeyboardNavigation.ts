import { useEffect, useCallback, useRef } from 'react';

interface UseKeyboardNavigationOptions {
  onUp?: () => void;
  onDown?: () => void;
  onLeft?: () => void;
  onRight?: () => void;
  onSelect?: () => void;
  onConfirm?: () => void;
  onEscape?: () => void;
  enabled?: boolean;
}

export function useKeyboardNavigation({
  onUp,
  onDown,
  onLeft,
  onRight,
  onSelect,
  onConfirm,
  onEscape,
  enabled = true,
}: UseKeyboardNavigationOptions): void {
  const handlersRef = useRef({ onUp, onDown, onLeft, onRight, onSelect, onConfirm, onEscape });

  useEffect(() => {
    handlersRef.current = { onUp, onDown, onLeft, onRight, onSelect, onConfirm, onEscape };
  }, [onUp, onDown, onLeft, onRight, onSelect, onConfirm, onEscape]);

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (!enabled) return;

    const { key } = event;
    const handlers = handlersRef.current;

    switch (key) {
      case 'ArrowUp':
        event.preventDefault();
        handlers.onUp?.();
        break;
      case 'ArrowDown':
        event.preventDefault();
        handlers.onDown?.();
        break;
      case 'ArrowLeft':
        event.preventDefault();
        handlers.onLeft?.();
        break;
      case 'ArrowRight':
        event.preventDefault();
        handlers.onRight?.();
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        handlers.onConfirm?.();
        break;
      case 'Escape':
        handlers.onEscape?.();
        break;
      case '1':
        handlers.onSelect?.();
        break;
    }
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown, enabled]);
}
