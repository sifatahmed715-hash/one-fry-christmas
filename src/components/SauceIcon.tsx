import React from 'react';
import { Ban, Droplet, Flame, Sparkles, Sun } from 'lucide-react';
import type { SauceIconKey } from '../data/copy';

interface SauceIconProps {
  icon: SauceIconKey;
  className?: string;
}

export const SauceIcon: React.FC<SauceIconProps> = ({ icon, className = 'h-4 w-4' }) => {
  switch (icon) {
    case 'ban':
      return <Ban className={className} strokeWidth={2.4} />;
    case 'droplet':
      return <Droplet className={className} strokeWidth={2.4} />;
    case 'sparkles':
      return <Sparkles className={className} strokeWidth={2.4} />;
    case 'sun':
      return <Sun className={className} strokeWidth={2.4} />;
    case 'flame':
      return <Flame className={className} strokeWidth={2.4} />;
  }
};
