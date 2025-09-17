import { useState } from 'react';
import TarotCard from '@/components/TarotCard';
import MysticalButton from '@/components/MysticalButton';
import { OracleData, UserSession, OracleType } from '@shared/schema';
import { useLanguage } from '@/contexts/LanguageContext';

interface CardGameProps {
  user: UserSession;
  oracle: OracleData;
  oracleType: OracleType;
  onCardsSelected: (selectedCardIndices: number[]) => void;
  onBack: () => void;
}

export default function CardGame({ user, oracle, oracleType, onCardsSelected, onBack }: CardGameProps) {
  const [selectedCards, setSelectedCards] = useState<number[]>([]);
  const { t } = useLanguage();

  const maxCards = oracleType === 'daily' ? 1 : 3;

  const handleCardClick = (cardIndex: number) => {
    if (selectedCards.includes(cardIndex)) {
      setSelectedCards(selectedCards.filter(index => index !== cardIndex));
    } else if (selectedCards.length < maxCards) {
      setSelectedCards([...selectedCards, cardIndex]);
    }
  };

  const handleReveal = () => {
    if (selectedCards.length === maxCards) {
      console.log('Cards selected for revelation:', selectedCards);
      onCardsSelected(selectedCards);
    }
  };

  const isComplete = selectedCards.length === maxCards;

  return (
    <div className="game-area w-full text-center">
      <div className="absolute top-5 left-5">
        <MysticalButton variant="secondary" onClick={onBack} className="px-4 py-2 text-sm">
          ← {t('cardgame.back')}
        </MysticalButton>
      </div>

      <div className="reading-type mb-6 sm:mb-8 px-4">
        <h2 className="text-[#ffd700] text-2xl sm:text-3xl md:text-4xl font-bold font-serif mb-3 sm:mb-4 text-shadow-glow leading-tight">
          {oracle.title}
        </h2>
        <p className="text-[#b19cd9] text-base sm:text-lg max-w-2xl mx-auto">
          {oracle.description}
        </p>
        <p className="text-[#c9a9dd] text-sm sm:text-base mt-3 sm:mt-4">
          {oracleType === 'daily' 
            ? t('cardgame.daily.instruction')
            : t('cardgame.reading.instruction')
          }
        </p>
      </div>

      <div className="cards-grid grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2 sm:gap-3 md:gap-4 justify-items-center mb-6 sm:mb-8 px-4 max-w-6xl mx-auto">
        {oracle.cards.map((_, index) => (
          <TarotCard
            key={index}
            number={index + 1}
            isSelected={selectedCards.includes(index)}
            isSelectable={selectedCards.length < maxCards || selectedCards.includes(index)}
            onClick={() => handleCardClick(index)}
          />
        ))}
      </div>

      <div className="controls px-4">
        <p className="text-[#b19cd9] text-sm sm:text-base mb-4">
          {t('cardgame.selected').replace('{current}', selectedCards.length.toString()).replace('{max}', maxCards.toString())}
        </p>
        <MysticalButton
          onClick={handleReveal}
          disabled={!isComplete}
        >
          {t('cardgame.reveal')}
        </MysticalButton>
      </div>
    </div>
  );
}