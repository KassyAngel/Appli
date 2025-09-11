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
        'w-20 h-32 md:w-24 md:h-36 mystical-card rounded-xl cursor-pointer',
        'flex items-center justify-center text-xs font-bold text-[#ffd700]',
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