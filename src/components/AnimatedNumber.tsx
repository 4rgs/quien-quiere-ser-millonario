import { useState, useEffect, useRef } from 'react';
import './AnimatedNumber.css';

interface AnimatedNumberProps {
  value: string;
  duration?: number;
  className?: string;
}

export function AnimatedNumber({ value, duration = 500, className = '' }: AnimatedNumberProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const [isAnimating, setIsAnimating] = useState(false);
  const prevValueRef = useRef(value);

  useEffect(() => {
    if (value !== prevValueRef.current) {
      setIsAnimating(true);
      
      const timer = setTimeout(() => {
        setDisplayValue(value);
        setIsAnimating(false);
      }, duration / 2);

      prevValueRef.current = value;
      return () => clearTimeout(timer);
    }
  }, [value, duration]);

  return (
    <span
      className={`animated-number ${isAnimating ? 'animating' : ''} ${className}`}
      aria-live="polite"
    >
      {displayValue}
    </span>
  );
}
