import { useState } from 'react';
import TarotCard from '@/components/TarotCard';
import MysticalButton from '@/components/MysticalButton';
import { OracleData, UserSession, OracleType } from '@shared/schema';

interface CardGameProps {
  user: UserSession;
  oracle: OracleData;
  oracleType: OracleType;
  onCardsSelected: (selectedCardIndices: number[]) => void;
  onBack: () => void;
}

export default function CardGame({ user, oracle, oracleType, onCardsSelected, onBack }: CardGameProps) {
  const [selectedCards, setSelectedCards] = useState<number[]>([]);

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
          ← Retour
        </MysticalButton>
      </div>

      <div className="reading-type mb-8">
        <h2 className="text-[#ffd700] text-3xl md:text-4xl font-bold font-serif mb-4 text-shadow-glow">
          {oracle.title}
        </h2>
        <p className="text-[#b19cd9] text-lg max-w-2xl mx-auto">
          {oracle.description}
        </p>
        <p className="text-[#c9a9dd] text-base mt-4">
          {oracleType === 'daily' 
            ? 'Choisissez 1 carte pour votre conseil du jour'
            : 'Choisissez 3 cartes pour votre tirage passé-présent-futur'
          }
        </p>
      </div>

      <div className="cards-grid flex justify-center gap-4 flex-wrap mb-8 px-4">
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

      <div className="controls">
        <p className="text-[#b19cd9] mb-4">
          Cartes sélectionnées: {selectedCards.length}/{maxCards}
        </p>
        <MysticalButton
          onClick={handleReveal}
          disabled={!isComplete}
        >
          RÉVÉLER LES CARTES
        </MysticalButton>
      </div>
    </div>
  );
}