import { useState, useEffect } from 'react';
import FlipCard from '@/components/FlipCard';
import SummaryCard from '@/components/SummaryCard';
import MysticalButton from '@/components/MysticalButton';
import { OracleData, OracleCard, UserSession, OracleType } from '@shared/schema';
import { useLanguage } from '@/contexts/LanguageContext';

interface RevelationPageProps {
  user: UserSession;
  oracle: OracleData;
  oracleType: OracleType;
  selectedCardIndices: number[];
  onBack: () => void;
  onHome: () => void;
}

export default function RevelationPage({ 
  user, 
  oracle, 
  oracleType,
  selectedCardIndices, 
  onBack, 
  onHome 
}: RevelationPageProps) {
  const [flippedCards, setFlippedCards] = useState<string[]>([]);
  const [showSummary, setShowSummary] = useState(false);
  const { t } = useLanguage();

  // Function to normalize card names for translation keys
  const normalizeCardName = (cardName: string): string => {
    return cardName
      .replace(/\s+/g, '') // Remove all spaces
      .replace(/'/g, '') // Remove apostrophes
      .replace(/'/g, ''); // Remove smart quotes
      // Note: Keep hyphens for cards like "Lâcher-prise"
  };

  const isDailyReading = oracleType === 'daily';
  const positions = isDailyReading 
    ? [t('revelation.positions.daily')] 
    : [t('revelation.positions.past'), t('revelation.positions.present'), t('revelation.positions.future')];
  const maxCards = isDailyReading ? 1 : 3;
  const selectedCards: OracleCard[] = selectedCardIndices.map(index => oracle.cards[index]);

  const handleCardFlip = (position: string) => {
    if (!flippedCards.includes(position)) {
      const newFlippedCards = [...flippedCards, position];
      setFlippedCards(newFlippedCards);
      
      if (newFlippedCards.length === maxCards) {
        setTimeout(() => {
          setShowSummary(true);
        }, 1000);
      }
    }
  };

  // Generate interpretation based on oracle type
  const generateInterpretation = (): string => {
    const genderText = t(`interpretation.gender.${user.gender || 'autre'}`);
    const genderSuffix = user.gender === 'femme' ? 'e' : '';
    const zodiacName = user.zodiacSign?.name || '';
    
    if (isDailyReading) {
      const dailyCard = selectedCards[0];
      const zodiacText = zodiacName ? t('interpretation.daily.zodiac', { zodiacSign: zodiacName }) : '';
      const fallbackZodiac = zodiacName || t('interpretation.fallback.zodiac');
      
      const paragraphs = [
        t('interpretation.daily.greeting', { name: user.name }) + ' ' + zodiacText + t('interpretation.daily.cardMessage', { cardName: dailyCard.name }),
        t(`cards.daily.${normalizeCardName(dailyCard.name)}.meaning`),
        t('interpretation.daily.wisdom', { zodiacSign: fallbackZodiac }),
        t('interpretation.daily.closing', { genderText, name: user.name })
      ];
      
      return paragraphs.filter(Boolean).join('\n\n');
    }

    const pastCard = selectedCards[0];
    const presentCard = selectedCards[1];
    const futureCard = selectedCards[2];
    const zodiacText = zodiacName ? t('interpretation.daily.zodiac', { zodiacSign: zodiacName }) : '';
    
    if (oracle.title === 'Tarot de Marseille') {
      const fallbackZodiac = zodiacName || t('interpretation.fallback.zodiac');
      
      const paragraphs = [
        t('interpretation.tarot.greeting', { name: user.name }) + ' ' + zodiacText + t('interpretation.tarot.past', { cardName: pastCard.name, cardMeaning: t(`cards.tarot.${normalizeCardName(pastCard.name)}.meaning`), genderSuffix }),
        t('interpretation.tarot.present', { cardName: presentCard.name, cardMeaning: t(`cards.tarot.${normalizeCardName(presentCard.name)}.meaning`) }),
        t('interpretation.tarot.future', { cardName: futureCard.name, cardMeaning: t(`cards.tarot.${normalizeCardName(futureCard.name)}.meaning`) }),
        t('interpretation.tarot.advice', { name: user.name, zodiacSign: fallbackZodiac })
      ];
      
      return paragraphs.filter(Boolean).join('\n\n');
    } else if (oracle.title === 'Oracle des Anges') {
      const fallbackZodiac = zodiacName || t('interpretation.fallback.angels');
      
      const paragraphs = [
        t('interpretation.angels.greeting', { name: user.name }),
        t('interpretation.angels.past', { cardName: pastCard.name, cardMeaning: t(`cards.angels.${normalizeCardName(pastCard.name)}.meaning`), genderSuffix }),
        t('interpretation.angels.present', { cardName: presentCard.name, cardMeaning: t(`cards.angels.${normalizeCardName(presentCard.name)}.meaning`) }),
        t('interpretation.angels.future', { cardName: futureCard.name, cardMeaning: t(`cards.angels.${normalizeCardName(futureCard.name)}.meaning`) }),
        t('interpretation.angels.message', { genderText, name: user.name, zodiacSign: fallbackZodiac, genderSuffix })
      ];
      
      return paragraphs.filter(Boolean).join('\n\n');
    } else {
      const fallbackZodiac = zodiacName || t('interpretation.fallback.runes');
      
      const paragraphs = [
        t('interpretation.runes.greeting', { name: user.name, genderSuffix }),
        t('interpretation.runes.past', { cardName: pastCard.name, cardMeaning: t(`cards.runes.${normalizeCardName(pastCard.name)}.meaning`), genderSuffix }),
        t('interpretation.runes.present', { cardName: presentCard.name, cardMeaning: t(`cards.runes.${normalizeCardName(presentCard.name)}.meaning`), genderSuffix }),
        t('interpretation.runes.future', { cardName: futureCard.name, cardMeaning: t(`cards.runes.${normalizeCardName(futureCard.name)}.meaning`), genderSuffix }),
        t('interpretation.runes.advice', { genderText, name: user.name, zodiacSign: fallbackZodiac, genderSuffix })
      ];
      
      return paragraphs.filter(Boolean).join('\n\n');
    }
  };

  return (
    <div className="revelation-page min-h-screen p-5">
      <div className="revelation-header text-center mb-8 sm:mb-12 px-4">
        <h1 className="mystical-title text-2xl sm:text-3xl md:text-5xl font-bold font-serif mb-3 sm:mb-4 leading-tight">
          {isDailyReading 
            ? t('revelation.title.daily')
            : t('revelation.title.reading', { oracle: oracle.title })
          }
        </h1>
        <p className="text-[#b19cd9] text-base sm:text-lg italic">
          {isDailyReading 
            ? t('revelation.instruction.daily')
            : t('revelation.instruction.reading')
          }
        </p>
      </div>

      <div className="revelation-cards flex justify-center gap-6 sm:gap-8 md:gap-12 mb-8 sm:mb-12 flex-wrap px-4">
        {selectedCards.map((card, index) => (
          <FlipCard
            key={positions[index]}
            card={card}
            position={positions[index]}
            oracleType={oracleType}
            isFlipped={flippedCards.includes(positions[index])}
            onFlip={() => handleCardFlip(positions[index])}
          />
        ))}
      </div>

      <SummaryCard
        title={t('revelation.summary.title')}
        content={generateInterpretation()}
        isVisible={showSummary}
      />

      <div className="revelation-controls text-center mt-8 sm:mt-10 px-4">
        <MysticalButton variant="secondary" onClick={onBack}>
          ← {t('revelation.newConsultation')}
        </MysticalButton>
      </div>
    </div>
  );
}