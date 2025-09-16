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

// Mapping inverse pour traduire les données d'horoscope du serveur
const createHoroscopeDataMapping = () => {
  // Descriptions par signe (dans l'ordre du serveur)
  const descriptions: Record<string, string[]> = {
    aries: [
      "Votre énergie débordante attire toutes les bonnes opportunités aujourd'hui. C'est le moment de foncer vers vos objectifs avec confiance.",
      "Mars vous donne un courage extraordinaire pour surmonter tous les obstacles. Vos initiatives seront couronnées de succès.",
      "Votre charisme naturel ouvre toutes les portes aujourd'hui. N'hésitez pas à prendre les devants dans vos projets."
    ],
    taurus: [
      "La stabilité que vous recherchez se manifeste enfin dans votre vie. Profitez de cette période de sérénité pour savourer les plaisirs simples.",
      "Vénus vous apporte douceur et harmonie dans vos relations. C'est un jour parfait pour cultiver l'amour et l'amitié.",
      "Votre patience et votre persévérance portent leurs fruits. Les résultats de vos efforts passés se concrétisent aujourd'hui."
    ],
    gemini: [
      "Votre curiosité naturelle vous mène vers de merveilleuses découvertes. Restez ouvert aux nouvelles rencontres et aux idées innovantes.",
      "Mercure stimule votre intelligence et votre créativité. C'est le jour idéal pour communiquer, écrire ou apprendre quelque chose de nouveau.",
      "Votre adaptabilité est votre plus grand atout aujourd'hui. Embrassez les changements avec enthousiasme."
    ],
    cancer: [
      "Votre intuition est particulièrement développée aujourd'hui. Suivez votre cœur, il vous guidera vers les bonnes décisions.",
      "La Lune illumine votre sensibilité et renforce vos liens familiaux. C'est un moment privilégié pour exprimer vos sentiments.",
      "Votre bienveillance naturelle attire les confidences et renforce vos amitiés. Vous êtes un refuge pour ceux qui vous entourent."
    ],
    leo: [
      "Votre rayonnement naturel éblouit votre entourage. C'est votre moment de gloire, profitez-en pour briller de mille feux.",
      "Le Soleil vous donne une confiance inébranlable. Vos projets créatifs et vos initiatives personnelles sont favorisés.",
      "Votre générosité et votre chaleur humaine vous valent l'admiration de tous. Vous inspirez et motivez ceux qui vous entourent."
    ],
    virgo: [
      "Votre perfectionnisme et votre attention aux détails vous mènent vers l'excellence. Chaque effort sera récompensé.",
      "Mercure affine votre sens critique et votre capacité d'analyse. C'est le moment idéal pour organiser et planifier vos projets.",
      "Votre serviabilité et votre dévouement touchent profondément votre entourage. Vos conseils sont précieux et recherchés."
    ],
    libra: [
      "Vénus vous inspire l'harmonie et la beauté dans tous vos projets. C'est un jour parfait pour cultiver l'art et l'esthétique.",
      "Votre diplomatie naturelle résout tous les conflits avec élégance. Vous êtes un médiateur né et apprécié de tous.",
      "L'équilibre que vous recherchez se manifeste dans tous les domaines de votre vie. Savourez cette période de sérénité."
    ],
    scorpio: [
      "Votre intensité et votre magnétisme attirent les opportunités exceptionnelles. Plongez dans vos passions avec détermination.",
      "Pluton transforme votre vie de manière positive. Embrassez les changements profonds qui s'offrent à vous.",
      "Votre intuition perçante révèle des vérités cachées. Utilisez cette clairvoyance pour prendre les bonnes décisions."
    ],
    sagittarius: [
      "Jupiter élargit vos horizons et vous ouvre de nouveaux chemins. C'est le moment idéal pour voyager ou explorer de nouvelles philosophies.",
      "Votre optimisme contagieux inspire et motive votre entourage. Votre vision positive attire la chance et le succès.",
      "Votre soif d'aventure vous mène vers des expériences enrichissantes. Osez sortir de votre zone de confort."
    ],
    capricorn: [
      "Saturne récompense votre patience et votre travail acharné. Vos efforts passés portent enfin leurs fruits de manière spectaculaire.",
      "Votre sens des responsabilités et votre maturité vous valent le respect et la reconnaissance. Vous inspirez confiance.",
      "Votre détermination inébranlable vous mène vers vos objectifs les plus ambitieux. Rien ne peut arrêter votre ascension."
    ],
    aquarius: [
      "Uranus stimule votre originalité et votre innovation. Vos idées révolutionnaires changent positivement votre environnement.",
      "Votre vision futuriste et votre humanisme vous positionnent comme un leader visionnaire. Vous inspirez le progrès.",
      "Votre indépendance d'esprit vous libère des conventions limitantes. Suivez votre voie unique avec confiance."
    ],
    pisces: [
      "Neptune exalte votre sensibilité artistique et votre compassion. Votre créativité touche profondément ceux qui vous entourent.",
      "Votre empathie naturelle vous connecte aux émotions des autres. Vous êtes un guérisseur né avec un don précieux.",
      "Votre intuition vous guide vers des révélations spirituelles importantes. Faites confiance à votre sagesse intérieure."
    ]
  };

  return { descriptions };
};

// Fonction pour traduire les données d'horoscope reçues du serveur
const translateHoroscopeData = (horoscope: HoroscopeData, sign: string, t: (key: string) => string) => {
  const { descriptions } = createHoroscopeDataMapping();
  
  // Fonction pour trouver l'index d'une description
  const findDescriptionIndex = (frenchText: string, sign: string): number => {
    if (descriptions[sign]) {
      return descriptions[sign].findIndex(desc => desc === frenchText);
    }
    return -1;
  };

  // Traduire la description
  const translateDescription = (frenchDescription: string): string => {
    const descIndex = findDescriptionIndex(frenchDescription, sign);
    if (descIndex !== -1) {
      const key = `horoscope.data.descriptions.${sign}.${descIndex}`;
      return t(key);
    }
    return frenchDescription; // Fallback vers le texte français si traduction non trouvée
  };

  // Traduire l'humeur
  const translateMood = (frenchMood: string): string => {
    const key = `horoscope.data.moods.${frenchMood}`;
    return t(key) !== key ? t(key) : frenchMood; // Fallback si clé non trouvée
  };

  // Traduire la couleur
  const translateColor = (frenchColor: string): string => {
    const key = `horoscope.data.colors.${frenchColor}`;
    return t(key) !== key ? t(key) : frenchColor; // Fallback si clé non trouvée
  };

  // Traduire la compatibilité
  const translateCompatibility = (frenchCompatibility: string): string => {
    const key = `horoscope.data.compatibility.${frenchCompatibility}`;
    return t(key) !== key ? t(key) : frenchCompatibility; // Fallback si clé non trouvée
  };

  // Traduire les dates du signe
  const translateDate = (sign: string): string => {
    const key = `horoscope.data.dates.${sign}`;
    return t(key) !== key ? t(key) : horoscope.date; // Fallback vers la date du serveur
  };

  return {
    ...horoscope,
    description: translateDescription(horoscope.description),
    mood: translateMood(horoscope.mood),
    luckyColor: translateColor(horoscope.luckyColor),
    compatibility: translateCompatibility(horoscope.compatibility),
    date: translateDate(sign)
  };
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

    // Traduire les données d'horoscope reçues du serveur
    const translatedHoroscope = translateHoroscopeData(horoscope, englishSign, t);

    const genderText = t(`interpretation.gender.${user.gender || 'autre'}`);
    
    const greeting = t('horoscope.greeting', {
      name: user.name,
      zodiacSign: user.zodiacSign.name,
      zodiacSymbol: user.zodiacSign.symbol
    });
    
    const predictionsTitle = t('horoscope.predictions.title');
    const moodToday = t('horoscope.mood.today', { mood: translatedHoroscope.mood });
    const moodEnergy = t('horoscope.mood.energy');
    const assetsTitle = t('horoscope.assets.title');
    const luckyNumber = t('horoscope.assets.luckyNumber', { luckyNumber: translatedHoroscope.luckyNumber });
    const luckyColor = t('horoscope.assets.luckyColor', { luckyColor: translatedHoroscope.luckyColor });
    const compatibility = t('horoscope.compatibility', { compatibility: translatedHoroscope.compatibility });
    const finalMessage = t('horoscope.message', {
      genderText,
      name: user.name,
      zodiacSign: user.zodiacSign.name
    });
    
    return `${greeting}

${predictionsTitle}
${translatedHoroscope.description}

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
            {horoscope ? translateHoroscopeData(horoscope, englishSign, t).date : ''}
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
          title={t('horoscope.predictions.title')}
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