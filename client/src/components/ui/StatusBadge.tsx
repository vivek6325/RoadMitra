import React from 'react';

export type BadgeTone = 'neutral' | 'amber' | 'emerald' | 'red' | 'blue';

export interface StatusBadgeProps {
  tone?: BadgeTone;
  pulse?: boolean;
  children: React.ReactNode;
  className?: string;
}

const toneClasses: Record<BadgeTone, string> = {
  neutral: 'bg-slate-800/80 text-slate-300 border-slate-700',
  amber: 'bg-amber-500/12 text-amber-300 border-amber-500/30',
  emerald: 'bg-emerald-500/12 text-emerald-300 border-emerald-500/30',
  red: 'bg-red-500/12 text-red-300 border-red-500/30',
  blue: 'bg-blue-500/12 text-blue-300 border-blue-500/30',
};

const dotClasses: Record<BadgeTone, string> = {
  neutral: 'bg-slate-400',
  amber: 'bg-amber-400',
  emerald: 'bg-emerald-400',
  red: 'bg-red-400',
  blue: 'bg-blue-400',
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  tone = 'neutral',
  pulse = false,
  children,
  className = '',
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold tracking-wide ${toneClasses[tone]} ${className}`}
    >
      <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
        {pulse && (
          <span
            className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${dotClasses[tone]}`}
          />
        )}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${dotClasses[tone]}`} />
      </span>
      <span>{children}</span>
    </span>
  );
};
