import { useState } from 'react';
import OracleCard from '@/components/OracleCard';
import MysticalButton from '@/components/MysticalButton';
import { UserSession } from '@shared/schema';

interface OracleSelectionProps {
  user: UserSession;
  onOracleSelect: (oracleType: string) => void;
  onBack: () => void;
  onHome: () => void;
}

export default function OracleSelection({ user, onOracleSelect, onBack, onHome }: OracleSelectionProps) {
  const [selectedOracle, setSelectedOracle] = useState('');

  const oracles = [
    {
      id: 'daily',
      title: 'Tirage du Jour',
      description: 'Une carte pour vous guider et vous inspirer aujourd\'hui',
      icon: '☀️'
    },
    {
      id: 'horoscope',
      title: 'Horoscope du Jour',
      description: 'Découvrez ce que les astres vous réservent aujourd\'hui selon votre signe',
      icon: '♈'
    },
    {
      id: 'tarot',
      title: 'Tarot de Marseille',
      description: 'Les 22 arcanes majeurs révèlent les grands événements de votre vie',
      icon: '🔮'
    },
    {
      id: 'angels',
      title: 'Oracle des Anges',
      description: 'Connectez-vous avec vos guides angéliques pour recevoir leurs messages d\'amour',
      icon: '👼'
    },
    {
      id: 'runes',
      title: 'Runes Nordiques',
      description: 'L\'ancienne sagesse des Vikings vous révèle votre chemin de guerre et de victoire',
      icon: '⚡'
    }
  ];

  const handleOracleClick = (oracleId: string) => {
    setSelectedOracle(oracleId);
    setTimeout(() => {
      onOracleSelect(oracleId);
    }, 500);
  };

  return (
    <div className="main-content w-full">
      <div className="text-center mb-10 p-8">
        <h1 className="mystical-title text-4xl md:text-6xl font-bold font-serif mb-4">
          Bienvenue {user.name} !
        </h1>
        <p className="text-[#b19cd9] text-xl italic">
          Découvrez les secrets de votre destinée
        </p>
      </div>

      <div className="flex justify-center gap-8 mb-10 flex-wrap px-4">
        {oracles.map((oracle) => (
          <OracleCard
            key={oracle.id}
            title={oracle.title}
            description={oracle.description}
            icon={oracle.icon}
            isSelected={selectedOracle === oracle.id}
            onClick={() => handleOracleClick(oracle.id)}
          />
        ))}
      </div>

      <div className="text-center">
        <div className="flex gap-4 justify-center flex-wrap">
          <MysticalButton variant="secondary" onClick={onBack}>
            ← RETOUR
          </MysticalButton>
          <MysticalButton onClick={onHome} data-testid="button-home">
            🏠 Accueil
          </MysticalButton>
        </div>
      </div>
    </div>
  );
}