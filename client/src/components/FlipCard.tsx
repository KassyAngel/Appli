import { useState } from 'react';
import { cn } from '@/lib/utils';
import { OracleCard } from '@shared/schema';
import { useLanguage } from '@/contexts/LanguageContext';

interface FlipCardProps {
  card: OracleCard;
  position: string;
  oracleType: string;
  isFlipped?: boolean;
  onFlip?: () => void;
  className?: string;
}

export default function FlipCard({ 
  card, 
  position, 
  oracleType,
  isFlipped = false, 
  onFlip, 
  className 
}: FlipCardProps) {
  const [sparkles, setSparkles] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const { t } = useLanguage();

  // Determine the oracle category for translation keys
  const getOracleCategory = () => {
    if (oracleType === 'runes') return 'runes';
    if (oracleType === 'tarot') return 'tarot';
    if (oracleType === 'angels') return 'angels';
    if (oracleType === 'daily') return 'daily';
    return 'runes'; // fallback
  };

  const getTranslatedCardName = () => {
    const category = getOracleCategory();
    const cardKey = card.name.replace(/\s+/g, '').replace(/'/g, '');
    const translationKey = `cards.${category}.${cardKey}.name`;
    const translated = t(translationKey);
    return translated !== translationKey ? translated : card.name;
  };

  const getTranslatedCardMeaning = () => {
    const category = getOracleCategory();
    const cardKey = card.name.replace(/\s+/g, '').replace(/'/g, '');
    const translationKey = `cards.${category}.${cardKey}.meaning`;
    const translated = t(translationKey);
    return translated !== translationKey ? translated : card.meaning;
  };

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
      <div className="text-[#ffd700] text-lg sm:text-xl font-bold mb-3 sm:mb-5 font-serif text-shadow-glow">
        {position}
      </div>
      
      <div className="flip-card w-36 h-52 sm:w-40 sm:h-60 md:w-44 md:h-64 perspective-1000 mx-auto mb-6 sm:mb-8 relative">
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
            <span className="text-xs sm:text-sm italic font-light tracking-wide text-white/80">
              {t('revelation.flipCard.reveal')}
            </span>
          </div>
          
          <div className={cn(
            "flip-card-back absolute w-full h-full backface-hidden rounded-2xl flex flex-col items-center justify-center font-bold p-3 sm:p-4 md:p-5 mystical-card border-2 border-[#ffd700] rotate-y-180 overflow-hidden",
            isFlipped && "mystical-card-flipped"
          )}>
            <h3 className="text-[#ffd700] text-sm sm:text-base font-bold mb-2 sm:mb-4 text-center font-serif leading-tight">
              {getTranslatedCardName()}
            </h3>
            <div className="text-[#c9a9dd] text-xs sm:text-sm leading-relaxed text-center italic overflow-auto">
              {getTranslatedCardMeaning()}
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