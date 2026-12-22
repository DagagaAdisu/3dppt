import React from 'react';

interface SitBrandProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
}

/**
 * Inline SVG recreation of the Shaggar Institute of Technology (SIT)
 * starburst emblem & geometric motifs from Project_Format_-Dec._2026.pdf.
 */
export const SitLogoMark: React.FC<SitBrandProps> = ({ variant = 'dark', compact = false }) => {
  const textColor = variant === 'dark' ? '#F2F6F6' : '#082A30';
  const rayColor = '#FF5A1F';
  const diamondCut = variant === 'dark' ? '#082A30' : '#FFFFFF';
  const h = compact ? 22 : 34;

  return (
    <span className="inline-flex items-center gap-2 shrink-0">
      <svg
        width={h * 1.35}
        height={h}
        viewBox="0 0 64 46"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M32 39C24 27 14 23 3 23C10 29 18 33 27 40H32V39Z" fill={rayColor} />
        <path d="M32 39C40 27 50 23 61 23C54 29 46 33 37 40H32V39Z" fill={rayColor} />
        <path d="M30 37C23 23 18 14 14 6C20 12 25 22 31 36L30 37Z" fill={rayColor} />
        <path d="M34 37C41 23 46 14 50 6C44 12 39 22 33 36L34 37Z" fill={rayColor} />
        <path d="M32 2L36 28L32 38L28 28L32 2Z" fill={rayColor} />
        <path
          d="M32 26C32 32 36 35 42 35C36 35 32 38 32 44C32 38 28 35 22 35C28 35 32 32 32 26Z"
          fill={diamondCut}
        />
      </svg>
      <span
        className={`font-display font-extrabold tracking-tight ${compact ? 'text-sm' : 'text-2xl'}`}
        style={{ color: textColor }}
      >
        SIT
      </span>
    </span>
  );
};

export const SitAstroidIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 16,
  color = '#FF5A1F',
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 1C12 8.2 15.8 12 23 12C15.8 12 12 15.8 12 23C12 15.8 8.2 12 1 12C8.2 12 12 8.2 12 1Z"
      fill={color}
    />
  </svg>
);

export const SitTangentMotif: React.FC<{ className?: string; strokeColor?: string }> = ({
  className = '',
  strokeColor = 'rgba(255,255,255,0.16)',
}) => (
  <svg
    viewBox="0 0 200 200"
    className={`pointer-events-none select-none ${className}`}
    fill="none"
    aria-hidden="true"
  >
    <circle cx="52" cy="52" r="48" stroke={strokeColor} strokeWidth="1.2" />
    <circle cx="148" cy="52" r="48" stroke={strokeColor} strokeWidth="1.2" />
    <circle cx="52" cy="148" r="48" stroke={strokeColor} strokeWidth="1.2" />
    <circle cx="148" cy="148" r="48" stroke={strokeColor} strokeWidth="1.2" />
    <line x1="100" y1="0" x2="100" y2="200" stroke={strokeColor} strokeWidth="1" />
    <line x1="0" y1="100" x2="200" y2="100" stroke={strokeColor} strokeWidth="1" />
    <path
      d="M100 52C100 84 116 100 148 100C116 100 100 116 100 148C100 116 84 100 52 100C84 100 100 84 100 52Z"
      fill="#FF5A1F"
    />
  </svg>
);

/**
 * Geometric interlocking double-line & diamond top-left corner motif from
 * Project_Format_-Dec._2026.pdf pages 3 (Methodology), 4 (Results), and 7 (Future Work).
 */
export const SitCornerMotif: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = 'rgba(220,231,230,0.72)',
}) => (
  <svg
    viewBox="0 0 180 180"
    className={`pointer-events-none select-none ${className}`}
    fill="none"
    aria-hidden="true"
  >
    {/* Horizontal double rails */}
    <line x1="0" y1="8" x2="165" y2="8" stroke={color} strokeWidth="3.2" />
    <line x1="0" y1="22" x2="165" y2="22" stroke={color} strokeWidth="3.2" />
    {/* Vertical double rails */}
    <line x1="8" y1="0" x2="8" y2="165" stroke={color} strokeWidth="3.2" />
    <line x1="22" y1="0" x2="22" y2="165" stroke={color} strokeWidth="3.2" />
    {/* Interlocking square node */}
    <rect x="14" y="14" width="14" height="14" fill={color} />
    {/* Rotated geometric diamonds along top & left rails */}
    <path d="M40 0L58 18L40 36L22 18Z" stroke={color} strokeWidth="2.8" />
    <path d="M18 22L36 40L18 58L0 40Z" stroke={color} strokeWidth="2.8" />
    <line x1="58" y1="18" x2="72" y2="4" stroke={color} strokeWidth="2.6" />
    <line x1="18" y1="58" x2="4" y2="72" stroke={color} strokeWidth="2.6" />
  </svg>
);

/**
 * Four faint tangent outlined circles + crosshair band motif from
 * Project_Format_-Dec._2026.pdf pages 1 (Title) and 8 (THANK YOU!).
 */
export const SitFourCirclesBand: React.FC<{ className?: string; side?: 'left' | 'right' }> = ({
  className = '',
  side = 'left',
}) => (
  <svg
    viewBox="0 0 260 220"
    className={`pointer-events-none select-none ${className}`}
    fill="none"
    aria-hidden="true"
  >
    <line x1="0" y1="60" x2="260" y2="60" stroke="rgba(220,231,230,0.22)" strokeWidth="1" />
    <line x1="0" y1="160" x2="260" y2="160" stroke="rgba(220,231,230,0.22)" strokeWidth="1" />
    <line
      x1={side === 'left' ? 110 : 150}
      y1="0"
      x2={side === 'left' ? 110 : 150}
      y2="220"
      stroke="rgba(220,231,230,0.22)"
      strokeWidth="1"
    />
    <circle
      cx={side === 'left' ? 60 : 100}
      cy="110"
      r="49"
      stroke="rgba(220,231,230,0.24)"
      strokeWidth="1"
    />
    <circle
      cx={side === 'left' ? 160 : 200}
      cy="110"
      r="49"
      stroke="rgba(220,231,230,0.24)"
      strokeWidth="1"
    />
    <circle
      cx={side === 'left' ? 60 : 100}
      cy="208"
      r="49"
      stroke="rgba(220,231,230,0.2)"
      strokeWidth="1"
    />
    <circle
      cx={side === 'left' ? 160 : 200}
      cy="208"
      r="49"
      stroke="rgba(220,231,230,0.2)"
      strokeWidth="1"
    />
  </svg>
);
