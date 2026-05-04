import { type ReactNode, useState, useEffect } from 'react';
import './ScreenTransition.css';

interface ScreenTransitionProps {
  children: ReactNode;
  screenKey: string;
}

export function ScreenTransition({ children, screenKey }: ScreenTransitionProps) {
  const [displayChildren, setDisplayChildren] = useState(children);
  const [transitionStage, setTransitionStage] = useState<'enter' | 'exit' | 'idle'>('enter');

  useEffect(() => {
    if (screenKey !== undefined) {
      setTransitionStage('exit');
      const exitTimer = setTimeout(() => {
        setDisplayChildren(children);
        setTransitionStage('enter');
      }, 300);

      return () => clearTimeout(exitTimer);
    }
  }, [screenKey, children]);

  return (
    <div
      className={`screen-transition ${transitionStage}`}
      role="group"
      aria-live="polite"
    >
      {displayChildren}
    </div>
  );
}
