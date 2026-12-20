import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated';
}

export const Card: React.FC<CardProps> = ({
  variant = 'default',
  className = '',
  children,
  ...props
}) => {
  const surfaceClass =
    variant === 'elevated'
      ? 'bg-surface-2 border-border-tactical shadow-xl'
      : 'bg-surface-1 border-border-tactical shadow-lg shadow-black/30';

  return (
    <div
      className={`rounded-2xl border ${surfaceClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
