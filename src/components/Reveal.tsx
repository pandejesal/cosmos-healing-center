import type { HTMLAttributes } from 'react';
import { useReveal } from '../hooks/useReveal';

interface RevealProps extends HTMLAttributes<HTMLDivElement> {
  /** Stagger delay in milliseconds. */
  delay?: number;
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  style,
  ...rest
}: RevealProps) {
  const ref = useReveal<HTMLDivElement>();
  const revealStyle = {
    '--reveal-delay': `${delay}ms`,
    ...style,
  };

  return (
    <div ref={ref} className={`reveal ${className}`.trim()} style={revealStyle} {...rest}>
      {children}
    </div>
  );
}
