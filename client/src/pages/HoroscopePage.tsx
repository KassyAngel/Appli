import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import MysticalButton from '@/components/MysticalButton';
import SummaryCard from '@/components/SummaryCard';
import { UserSession } from '@shared/schema';
import { useLanguage } from '@/contexts/LanguageContext';

interface HoroscopePageProps {
  user: UserSession;
  onBack: () => void;
  onHome: () => void;
}

interface HoroscopeData {
  sign: string;
  date: string;
  description: string;
  mood: string;
  luckyNumber: string;
  luckyColor: string;
  compatibility: string;
  currentDate: string;
}

// Mapping des signes français vers les noms anglais pour l'API
const signMapping: Record<string, string> = {
  'Bélier': 'aries',
  'Taureau': 'taurus', 
  'Gémeaux': 'gemini',
  'Cancer': 'cancer',
  'Lion': 'leo',
  'Vierge': 'virgo',
  'Balance': 'libra',
  'Scorpion': 'scorpio',
  'Sagittaire': 'sagittarius',
  'Capricorne': 'capricorn',
  'Verseau': 'aquarius',
  'Poissons': 'pisces'
};

export default function HoroscopePage({ user, onBack, onHome }: HoroscopePageProps) {
  const [showInterpretation, setShowInterpretation] = useState(false);
  const { t } = useLanguage();

  // Obtenir le signe en anglais pour l'API
  const englishSign = user.zodiacSign ? signMapping[user.zodiacSign.name] : 'aries';

  // Récupérer l'horoscope du jour
  const { data: horoscope, isLoading, error, refetch } = useQuery<HoroscopeData>({
    queryKey: ['/api/horoscope', englishSign],
    enabled: !!user.zodiacSign,
  });

  // Fonction pour réessayer la requête
  const handleRetry = async () => {
    await refetch();
  };

  useEffect(() => {
    if (horoscope) {
      // Afficher l'interprétation après 1 seconde
      const timer = setTimeout(() => {
        setShowInterpretation(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [horoscope]);

  // Générer l'interprétation personnalisée
  const generateInterpretation = (): string => {
    if (!horoscope || !user.zodiacSign) return '';

    const genderText = t(`interpretation.gender.${user.gender || 'autre'}`);
    
    const greeting = t('horoscope.greeting', {
      name: user.name,
      zodiacSign: user.zodiacSign.name,
      zodiacSymbol: user.zodiacSign.symbol
    });
    
    const predictionsTitle = t('horoscope.predictions.title');
    const moodToday = t('horoscope.mood.today', { mood: horoscope.mood });
    const moodEnergy = t('horoscope.mood.energy');
    const assetsTitle = t('horoscope.assets.title');
    const luckyNumber = t('horoscope.assets.luckyNumber', { luckyNumber: horoscope.luckyNumber });
    const luckyColor = t('horoscope.assets.luckyColor', { luckyColor: horoscope.luckyColor });
    const compatibility = t('horoscope.compatibility', { compatibility: horoscope.compatibility });
    const finalMessage = t('horoscope.message', {
      genderText,
      name: user.name,
      zodiacSign: user.zodiacSign.name
    });
    
    return `${greeting}

${predictionsTitle}
${horoscope.description}

${moodToday}
${moodEnergy}

${assetsTitle}
${luckyNumber}
${luckyColor}

${compatibility}

${finalMessage}`;
  };

  if (!user.zodiacSign) {
    return (
      <div className="horoscope-page min-h-screen p-5 text-center">
        <h1 className="mystical-title text-3xl md:text-5xl font-bold font-serif mb-8">
          {t('horoscope.title')}
        </h1>
        <p className="text-[#b19cd9] text-lg mb-8">
          {t('horoscope.noSign')}
        </p>
        <MysticalButton onClick={onBack}>
          {t('common.back')}
        </MysticalButton>
      </div>
    );
  }

  return (
    <div className="horoscope-page min-h-screen p-5">
      <div className="horoscope-header text-center mb-12">
        <h1 className="mystical-title text-3xl md:text-5xl font-bold font-serif mb-4">
          {t('horoscope.title')}
        </h1>
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">{user.zodiacSign.symbol}</div>
          <h2 className="text-[#ffd700] text-2xl md:text-3xl font-bold font-serif">
            {user.zodiacSign.name}
          </h2>
          <p className="text-[#b19cd9] text-lg italic">
            {horoscope?.date}
          </p>
        </div>
      </div>

      {isLoading && (
        <div className="text-center">
          <div className="mystical-loader mb-4">
            <div className="stars-spinner"></div>
          </div>
          <p className="text-[#b19cd9] text-lg">
            {t('horoscope.loading')}
          </p>
        </div>
      )}

      {error && (
        <div className="text-center mb-8">
          <p className="text-[#ff6b6b] text-lg mb-4">
            {t('horoscope.error')}
          </p>
          <MysticalButton onClick={handleRetry} data-testid="button-retry">
            {t('horoscope.retry')}
          </MysticalButton>
        </div>
      )}

      {horoscope && (
        <SummaryCard
          title={t('horoscope.predictions')}
          content={generateInterpretation()}
          isVisible={showInterpretation}
        />
      )}

      <div className="horoscope-controls text-center mt-10">
        <div className="flex gap-4 justify-center flex-wrap">
          <MysticalButton variant="secondary" onClick={onBack} data-testid="button-new-consultation">
            {t('horoscope.newConsultation')}
          </MysticalButton>
          <MysticalButton onClick={onHome} data-testid="button-home">
            {t('horoscope.home')}
          </MysticalButton>
        </div>
      </div>
    </div>
  );
}