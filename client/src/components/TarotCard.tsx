import { useState } from 'react';
import { cn } from '@/lib/utils';

interface TarotCardProps {
  number: number;
  isSelected?: boolean;
  isSelectable?: boolean;
  onClick?: () => void;
  className?: string;
}

export default function TarotCard({ 
  number, 
  isSelected, 
  isSelectable = true,
  onClick, 
  className 
}: TarotCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    if (isSelectable) {
      console.log(`Card ${number} selected`);
      onClick?.();
    }
  };

  return (
    <div
      className={cn(
        'w-20 h-32 sm:w-24 sm:h-36 md:w-28 md:h-40 mystical-card rounded-xl cursor-pointer min-h-12',
        'touch-manipulation',
        'flex items-center justify-center text-xs sm:text-sm font-bold text-[#ffd700]',
        'transition-all duration-300',
        isSelectable && 'hover:scale-105',
        isSelected && 'selected scale-105 border-[#ffd700] bg-gradient-to-br from-[#6d4c41] to-[#8d5f47]',
        !isSelectable && 'cursor-default opacity-50',
        className
      )}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-testid={`card-${number}`}
    >
      <span className="text-center leading-tight">
        {number}
      </span>
    </div>
  );
}