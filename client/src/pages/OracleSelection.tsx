import { useState } from 'react';
import OracleCard from '@/components/OracleCard';
import MysticalButton from '@/components/MysticalButton';
import { UserSession } from '@shared/schema';
import { useLanguage } from '@/contexts/LanguageContext';

interface OracleSelectionProps {
  user: UserSession;
  onOracleSelect: (oracleType: string) => void;
  onBack: () => void;
  onHome: () => void;
}

export default function OracleSelection({ user, onOracleSelect, onBack, onHome }: OracleSelectionProps) {
  const [selectedOracle, setSelectedOracle] = useState('');
  const { t } = useLanguage();

  const oracles = [
    {
      id: 'daily',
      title: t('oracle.daily.title'),
      description: t('oracle.daily.description'),
      icon: '☀️'
    },
    {
      id: 'horoscope',
      title: t('oracle.horoscope.title'),
      description: t('oracle.horoscope.description'),
      icon: '♈'
    },
    {
      id: 'tarot',
      title: t('oracle.tarot.title'),
      description: t('oracle.tarot.description'),
      icon: '🔮'
    },
    {
      id: 'angels',
      title: t('oracle.angels.title'),
      description: t('oracle.angels.description'),
      icon: '👼'
    },
    {
      id: 'runes',
      title: t('oracle.runes.title'),
      description: t('oracle.runes.description'),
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
          {t('oracle.welcome').replace('{name}', user.name)}
        </h1>
        <p className="text-[#b19cd9] text-xl italic">
          {t('oracle.subtitle')}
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
            ← {t('oracle.back')}
          </MysticalButton>
          <MysticalButton onClick={onHome} data-testid="button-home">
            🏠 {t('oracle.home')}
          </MysticalButton>
        </div>
      </div>
    </div>
  );
}