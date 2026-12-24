import React from 'react';

interface Flake {
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
  variant: 'dot' | 'ring';
}

const FLAKES: Flake[] = [
  { left: '4%', size: 8, duration: '18s', delay: '-2s', opacity: 0.55, variant: 'dot' },
  { left: '9%', size: 12, duration: '24s', delay: '-11s', opacity: 0.35, variant: 'ring' },
  { left: '14%', size: 6, duration: '16s', delay: '-5s', opacity: 0.6, variant: 'dot' },
  { left: '19%', size: 10, duration: '22s', delay: '-14s', opacity: 0.45, variant: 'dot' },
  { left: '24%', size: 14, duration: '27s', delay: '-7s', opacity: 0.32, variant: 'ring' },
  { left: '29%', size: 7, duration: '19s', delay: '-1s', opacity: 0.52, variant: 'dot' },
  { left: '34%', size: 9, duration: '21s', delay: '-9s', opacity: 0.48, variant: 'dot' },
  { left: '39%', size: 11, duration: '25s', delay: '-16s', opacity: 0.36, variant: 'ring' },
  { left: '44%', size: 6, duration: '17s', delay: '-4s', opacity: 0.58, variant: 'dot' },
  { left: '49%', size: 10, duration: '23s', delay: '-12s', opacity: 0.4, variant: 'dot' },
  { left: '54%', size: 13, duration: '28s', delay: '-6s', opacity: 0.3, variant: 'ring' },
  { left: '59%', size: 7, duration: '20s', delay: '-15s', opacity: 0.5, variant: 'dot' },
  { left: '64%', size: 9, duration: '22s', delay: '-3s', opacity: 0.44, variant: 'dot' },
  { left: '69%', size: 12, duration: '26s', delay: '-10s', opacity: 0.34, variant: 'ring' },
  { left: '74%', size: 6, duration: '16s', delay: '-8s', opacity: 0.56, variant: 'dot' },
  { left: '79%', size: 10, duration: '21s', delay: '-13s', opacity: 0.42, variant: 'dot' },
  { left: '84%', size: 13, duration: '27s', delay: '-1s', opacity: 0.3, variant: 'ring' },
  { left: '89%', size: 7, duration: '19s', delay: '-17s', opacity: 0.52, variant: 'dot' },
  { left: '94%', size: 11, duration: '24s', delay: '-7s', opacity: 0.38, variant: 'dot' },
  { left: '12%', size: 5, duration: '15s', delay: '-10s', opacity: 0.5, variant: 'dot' },
  { left: '31%', size: 6, duration: '18s', delay: '-14s', opacity: 0.48, variant: 'dot' },
  { left: '47%', size: 8, duration: '20s', delay: '-3s', opacity: 0.46, variant: 'dot' },
  { left: '62%', size: 5, duration: '17s', delay: '-9s', opacity: 0.54, variant: 'dot' },
  { left: '77%', size: 7, duration: '23s', delay: '-5s', opacity: 0.42, variant: 'dot' },
  { left: '91%', size: 6, duration: '16s', delay: '-12s', opacity: 0.5, variant: 'dot' },
  { left: '2%', size: 9, duration: '25s', delay: '-15s', opacity: 0.38, variant: 'ring' },
  { left: '52%', size: 7, duration: '21s', delay: '-19s', opacity: 0.44, variant: 'dot' },
  { left: '82%', size: 8, duration: '20s', delay: '-6s', opacity: 0.46, variant: 'dot' },
];

export const Snowfall: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {FLAKES.map((flake, index) => (
        <span
          key={index}
          className="animate-snowfall absolute -top-6 rounded-full"
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
            opacity: flake.opacity,
            backgroundColor: flake.variant === 'dot' ? '#FFFFFF' : 'transparent',
            border:
              flake.variant === 'ring'
                ? '2px solid rgba(255, 255, 255, 0.92)'
                : '1.5px solid rgba(31, 26, 23, 0.14)',
          }}
        />
      ))}
    </div>
  );
};
