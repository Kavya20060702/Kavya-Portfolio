import React from 'react';

interface StarProps {
  className?: string;
  size?: number;
  color?: string;
  delay?: string;
  twinkle?: boolean;
}

export const FourPointStar: React.FC<StarProps> = ({
  className = '',
  size = 28,
  color = '#FFF9FC',
  delay = '0s',
  twinkle = false,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none ${
      twinkle ? 'animate-twinkle' : 'animate-float-soft'
    } ${className}`}
    style={{ animationDelay: delay }}
  >
    <path
      d="M20 0C21.2 13.4 26.6 18.8 40 20C26.6 21.2 21.2 26.6 20 40C18.8 26.6 13.4 21.2 0 20C13.4 18.8 18.8 13.4 20 0Z"
      fill={color}
    />
  </svg>
);

export const CuteHeartAccent: React.FC<{
  className?: string;
  size?: number;
  color?: string;
  delay?: string;
}> = ({ className = '', size = 20, color = '#F3D8FA', delay = '0.4s' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none animate-float-soft ${className}`}
    style={{ animationDelay: delay }}
  >
    <path
      d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
      fill={color}
    />
  </svg>
);

export const BotanicalLineFlourish: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = 'rgba(255, 249, 252, 0.55)',
}) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <path
      d="M14 96C32 72 52 58 86 44"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M42 68C32 52 34 34 46 22C54 34 54 52 42 68Z"
      stroke={color}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M64 56C66 38 78 24 96 20C94 38 82 52 64 56Z"
      stroke={color}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M52 62C68 62 84 72 90 88C72 88 58 78 52 62Z"
      stroke={color}
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

export const HeroSignatureOverlay: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`pointer-events-none select-none flex items-center justify-center animate-signature-in ${className}`}
    aria-label="P. Kavya Sai"
  >
    <span
      className="font-normal text-[#17161E] tracking-wide drop-shadow-[0_2px_12px_rgba(255,249,252,0.55)]"
      style={{
        fontFamily: 'var(--font-script)',
        fontSize: 'clamp(2.6rem, 6.4vw, 5.4rem)',
        lineHeight: 1.05,
      }}
    >
      P. Kavya Sai
    </span>
  </div>
);
