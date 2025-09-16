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
    const genderText = user.gender === 'femme' ? 'Ma chère' : user.gender === 'homme' ? 'Mon cher' : 'Chère âme';
    const zodiacText = user.zodiacSign ? `En tant que ${user.zodiacSign.name}, ` : '';
    
    if (isDailyReading) {
      const dailyCard = selectedCards[0];
      return `Bonjour ${user.name} ! Voici ton conseil pour cette belle journée. ${zodiacText}la carte "${dailyCard.name}" a une énergie spéciale pour toi aujourd'hui.

${dailyCard.meaning}

En tant que ${user.zodiacSign ? user.zodiacSign.name : 'personne intuitive'}, tu as la sagesse nécessaire pour bien utiliser ce conseil. Fais confiance à ton instinct et laisse cette énergie positive guider tes actions d'aujourd'hui.

Bonne journée ${genderText} ${user.name}, et que les étoiles illuminent ton chemin ! ✨`;
    }

    const pastCard = selectedCards[0];
    const presentCard = selectedCards[1];
    const futureCard = selectedCards[2];

    if (oracle.title === 'Tarot de Marseille') {
      return `Salut ${user.name} ! Alors, ton tirage de Tarot me dit des choses intéressantes. ${zodiacText}${pastCard.name} dans ton passé montre que tu as vécu des moments qui t'ont vraiment fait grandir. C'était pas toujours facile, mais ça t'a rendu${user.gender === 'femme' ? 'e' : ''} plus fort${user.gender === 'femme' ? 'e' : ''}.

En ce moment, ${presentCard.name} influence ta vie de manière positive. Tu es dans une période où les choses bougent, et c'est plutôt bon signe pour la suite.

Pour ton futur, ${futureCard.name} annonce de belles choses ! Tu peux t'attendre à des changements heureux qui vont t'apporter satisfaction.

Mon conseil : ${user.name}, avec ton caractère de ${user.zodiacSign ? user.zodiacSign.name : 'personne intuitive'}, fais confiance à ton instinct. Tu as tout ce qu'il faut pour réussir !`;
    } else if (oracle.title === 'Oracle des Anges') {
      return `Coucou ${user.name} ! Les anges ont des messages plein d'amour pour toi. ${zodiacText}${pastCard.name} me dit que même dans tes moments difficiles, tu étais protégé${user.gender === 'femme' ? 'e' : ''}. Tes guides étaient là, même si tu ne le sentais pas toujours.

En ce moment, ${presentCard.name} brille autour de toi. Cette énergie douce et bienveillante t'aide à voir les choses du bon côté et à rester optimiste.

Pour ton futur, ${futureCard.name} t'apporte plein de bénédictions ! Attends-toi à recevoir de l'aide inattendue et des moments de pure joie.

Message des anges : ${user.name}, ta nature de ${user.zodiacSign ? user.zodiacSign.name : 'âme douce'} attire naturellement les bonnes vibrations. Continue à garder ton cœur ouvert, les miracles arrivent !`;
    } else {
      return `Salut ${user.name} ! Les runes anciennes parlent de ta force intérieure. ${zodiacText}${pastCard.name} montre que tu as du caractère et que tu ne te laisses pas faire. Tes ancêtres seraient fier${user.gender === 'femme' ? 's' : 's'} de toi !

En ce moment, ${presentCard.name} t'accompagne avec sa sagesse ancestrale. Cette rune te donne le courage nécessaire pour affronter ce qui t'attend.

Ton avenir avec ${futureCard.name} s'annonce victorieux ! Tu vas surmonter tes défis et en sortir grandi${user.gender === 'femme' ? 'e' : ''}.

Conseil des anciens : ${user.name}, ton esprit de ${user.zodiacSign ? user.zodiacSign.name : 'battant'} te permettra de réaliser tes rêves. Tu as la force des guerriers en toi, alors fonce !`;
    }
  };

  return (
    <div className="revelation-page min-h-screen p-5">
      <div className="revelation-header text-center mb-12">
        <h1 className="mystical-title text-3xl md:text-5xl font-bold font-serif mb-4">
          {isDailyReading 
            ? t('revelation.title.daily')
            : t('revelation.title.reading').replace('{oracle}', oracle.title)
          }
        </h1>
        <p className="text-[#b19cd9] text-lg italic">
          {isDailyReading 
            ? t('revelation.instruction.daily')
            : t('revelation.instruction.reading')
          }
        </p>
      </div>

      <div className="revelation-cards flex justify-center gap-12 mb-12 flex-wrap">
        {selectedCards.map((card, index) => (
          <FlipCard
            key={positions[index]}
            card={card}
            position={positions[index]}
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

      <div className="revelation-controls text-center mt-10">
        <MysticalButton variant="secondary" onClick={onBack}>
          ← {t('revelation.newConsultation')}
        </MysticalButton>
      </div>
    </div>
  );
}