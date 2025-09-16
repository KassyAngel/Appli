import { useState } from 'react';
import { cn } from '@/lib/utils';
import { OracleCard } from '@shared/schema';
import { useLanguage } from '@/contexts/LanguageContext';

interface FlipCardProps {
  card: OracleCard;
  position: string;
  isFlipped?: boolean;
  onFlip?: () => void;
  className?: string;
}

export default function FlipCard({ 
  card, 
  position, 
  isFlipped = false, 
  onFlip, 
  className 
}: FlipCardProps) {
  const [sparkles, setSparkles] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const { t } = useLanguage();

  const handleFlip = () => {
    if (!isFlipped && onFlip) {
      console.log(`Card ${card.name} flipped`);
      onFlip();
      
      // Create sparkle effect
      const newSparkles = Array.from({ length: 15 }, (_, i) => ({
        id: Date.now() + i,
        x: Math.random() * 100,
        y: Math.random() * 100
      }));
      
      setSparkles(newSparkles);
      
      // Remove sparkles after animation
      setTimeout(() => {
        setSparkles([]);
      }, 1000);
    }
  };

  return (
    <div className={cn('text-center max-w-xs', className)}>
      <div className="text-[#ffd700] text-xl font-bold mb-5 font-serif text-shadow-glow">
        {position}
      </div>
      
      <div className="flip-card w-44 h-64 perspective-1000 mx-auto mb-8 relative">
        <div 
          className={cn(
            'flip-card-inner relative w-full h-full text-center transition-transform duration-700 transform-preserve-3d',
            isFlipped ? 'rotate-y-180 pointer-events-none' : 'cursor-pointer'
          )}
          onClick={handleFlip}
          data-testid={`flip-card-${position.toLowerCase()}`}
        >
          <div className={cn(
            "flip-card-front absolute w-full h-full backface-hidden rounded-2xl flex items-center justify-center font-bold mystical-card",
            isFlipped && "pointer-events-none"
          )}>
            <span className="text-sm italic font-light tracking-wide text-white/80">
              {t('revelation.flipCard.reveal')}
            </span>
          </div>
          
          <div className={cn(
            "flip-card-back absolute w-full h-full backface-hidden rounded-2xl flex flex-col items-center justify-center font-bold p-5 mystical-card border-2 border-[#ffd700] rotate-y-180",
            isFlipped && "mystical-card-flipped"
          )}>
            <h3 className="text-[#ffd700] text-base font-bold mb-4 text-center font-serif">
              {card.name}
            </h3>
            <div className="text-[#c9a9dd] text-sm leading-relaxed text-center italic">
              {card.meaning}
            </div>
          </div>
        </div>
        
        {/* Sparkle effects */}
        {sparkles.map((sparkle) => (
          <div
            key={sparkle.id}
            className="sparkle absolute w-1 h-1 bg-[#ffd700] rounded-full pointer-events-none"
            style={{
              left: `${sparkle.x}%`,
              top: `${sparkle.y}%`,
            }}
          />
        ))}
      </div>
    </div>
  );
}