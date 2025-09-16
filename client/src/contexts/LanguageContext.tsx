import { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'fr' | 'en' | 'es' | 'de' | 'it';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Traductions pour les différentes langues
const translations: Record<Language, Record<string, string>> = {
  fr: {
    // Landing Page
    'landing.title': 'CartoMystik',
    'landing.subtitle': 'Découvrez les mystères de votre destinée à travers les cartes, les astres et la sagesse ancienne',
    'landing.enter': 'ENTRER',
    
    // Name Page
    'name.title': 'Prénom',
    'name.subtitle': 'Comment préférez-vous être appelé ? Entrez votre nom ou votre surnom',
    'name.placeholder': 'Entrez votre nom',
    'name.next': 'SUIVANT',
    
    // Date Page
    'date.title': 'Date de naissance',
    'date.subtitle': 'Révélez votre signe astrologique pour une divination personnalisée',
    'date.day': 'Jour',
    'date.month': 'Mois',
    'date.year': 'Année',
    'date.next': 'SUIVANT',
    
    // Gender Page
    'gender.title': 'Genre',
    'gender.subtitle': 'Cette information nous aide à personnaliser votre expérience mystique',
    'gender.male': 'Homme',
    'gender.female': 'Femme',
    'gender.other': 'Autre',
    'gender.next': 'SUIVANT',
    
    // Oracle Selection
    'oracle.title': 'Choisissez votre Oracle',
    'oracle.subtitle': 'Quel mystère voulez-vous révéler aujourd\'hui ?',
    
    // Horoscope
    'horoscope.title': 'Horoscope du Jour',
    'horoscope.predictions': 'Vos Prédictions Astrales',
    'horoscope.retry': 'Réessayer',
    'horoscope.home': 'Accueil',
    'horoscope.newConsultation': 'Nouvelle consultation',
    'horoscope.error': 'Désolé, impossible de récupérer votre horoscope du jour.',
    'horoscope.loading': 'Les astres révèlent vos prédictions...',
    'horoscope.noSign': 'Désolé, nous avons besoin de votre signe astrologique pour afficher votre horoscope.',
    
    // Common
    'common.back': 'Retour',
    'common.home': 'Accueil',
    'common.language': 'Langue'
  },
  
  en: {
    // Landing Page
    'landing.title': 'CartoMystik',
    'landing.subtitle': 'Discover the mysteries of your destiny through cards, stars and ancient wisdom',
    'landing.enter': 'ENTER',
    
    // Name Page
    'name.title': 'First Name',
    'name.subtitle': 'How would you like to be called? Enter your name or nickname',
    'name.placeholder': 'Enter your name',
    'name.next': 'NEXT',
    
    // Date Page
    'date.title': 'Birth Date',
    'date.subtitle': 'Reveal your astrological sign for a personalized divination',
    'date.day': 'Day',
    'date.month': 'Month',
    'date.year': 'Year',
    'date.next': 'NEXT',
    
    // Gender Page
    'gender.title': 'Gender',
    'gender.subtitle': 'This information helps us personalize your mystical experience',
    'gender.male': 'Male',
    'gender.female': 'Female',
    'gender.other': 'Other',
    'gender.next': 'NEXT',
    
    // Oracle Selection
    'oracle.title': 'Choose your Oracle',
    'oracle.subtitle': 'What mystery do you want to reveal today?',
    
    // Horoscope
    'horoscope.title': 'Daily Horoscope',
    'horoscope.predictions': 'Your Astral Predictions',
    'horoscope.retry': 'Retry',
    'horoscope.home': 'Home',
    'horoscope.newConsultation': 'New consultation',
    'horoscope.error': 'Sorry, unable to retrieve your daily horoscope.',
    'horoscope.loading': 'The stars reveal your predictions...',
    'horoscope.noSign': 'Sorry, we need your astrological sign to display your horoscope.',
    
    // Common
    'common.back': 'Back',
    'common.home': 'Home',
    'common.language': 'Language'
  },
  
  es: {
    // Landing Page
    'landing.title': 'CartoMystik',
    'landing.subtitle': 'Descubre los misterios de tu destino a través de las cartas, las estrellas y la sabiduría antigua',
    'landing.enter': 'ENTRAR',
    
    // Name Page
    'name.title': 'Nombre',
    'name.subtitle': '¿Cómo te gustaría que te llamen? Ingresa tu nombre o apodo',
    'name.placeholder': 'Ingresa tu nombre',
    'name.next': 'SIGUIENTE',
    
    // Date Page
    'date.title': 'Fecha de Nacimiento',
    'date.subtitle': 'Revela tu signo astrológico para una adivinación personalizada',
    'date.day': 'Día',
    'date.month': 'Mes',
    'date.year': 'Año',
    'date.next': 'SIGUIENTE',
    
    // Gender Page
    'gender.title': 'Género',
    'gender.subtitle': 'Esta información nos ayuda a personalizar tu experiencia mística',
    'gender.male': 'Hombre',
    'gender.female': 'Mujer',
    'gender.other': 'Otro',
    'gender.next': 'SIGUIENTE',
    
    // Oracle Selection
    'oracle.title': 'Elige tu Oráculo',
    'oracle.subtitle': '¿Qué misterio quieres revelar hoy?',
    
    // Horoscope
    'horoscope.title': 'Horóscopo Diario',
    'horoscope.predictions': 'Tus Predicciones Astrales',
    'horoscope.retry': 'Reintentar',
    'horoscope.home': 'Inicio',
    'horoscope.newConsultation': 'Nueva consulta',
    'horoscope.error': 'Lo siento, no se puede recuperar tu horóscopo diario.',
    'horoscope.loading': 'Las estrellas revelan tus predicciones...',
    'horoscope.noSign': 'Lo siento, necesitamos tu signo astrológico para mostrar tu horóscopo.',
    
    // Common
    'common.back': 'Atrás',
    'common.home': 'Inicio',
    'common.language': 'Idioma'
  },
  
  de: {
    // Landing Page
    'landing.title': 'CartoMystik',
    'landing.subtitle': 'Entdecken Sie die Geheimnisse Ihres Schicksals durch Karten, Sterne und alte Weisheit',
    'landing.enter': 'EINTRETEN',
    
    // Name Page
    'name.title': 'Vorname',
    'name.subtitle': 'Wie möchten Sie genannt werden? Geben Sie Ihren Namen oder Spitznamen ein',
    'name.placeholder': 'Geben Sie Ihren Namen ein',
    'name.next': 'WEITER',
    
    // Date Page
    'date.title': 'Geburtsdatum',
    'date.subtitle': 'Enthüllen Sie Ihr astrologisches Zeichen für eine personalisierte Wahrsagung',
    'date.day': 'Tag',
    'date.month': 'Monat',
    'date.year': 'Jahr',
    'date.next': 'WEITER',
    
    // Gender Page
    'gender.title': 'Geschlecht',
    'gender.subtitle': 'Diese Information hilft uns, Ihre mystische Erfahrung zu personalisieren',
    'gender.male': 'Männlich',
    'gender.female': 'Weiblich',
    'gender.other': 'Andere',
    'gender.next': 'WEITER',
    
    // Oracle Selection
    'oracle.title': 'Wählen Sie Ihr Orakel',
    'oracle.subtitle': 'Welches Geheimnis möchten Sie heute enthüllen?',
    
    // Horoscope
    'horoscope.title': 'Tageshoroskop',
    'horoscope.predictions': 'Ihre Astralen Vorhersagen',
    'horoscope.retry': 'Wiederholen',
    'horoscope.home': 'Startseite',
    'horoscope.newConsultation': 'Neue Beratung',
    'horoscope.error': 'Entschuldigung, Ihr Tageshoroskop kann nicht abgerufen werden.',
    'horoscope.loading': 'Die Sterne enthüllen Ihre Vorhersagen...',
    'horoscope.noSign': 'Entschuldigung, wir benötigen Ihr astrologisches Zeichen, um Ihr Horoskop anzuzeigen.',
    
    // Common
    'common.back': 'Zurück',
    'common.home': 'Startseite',
    'common.language': 'Sprache'
  },
  
  it: {
    // Landing Page
    'landing.title': 'CartoMystik',
    'landing.subtitle': 'Scopri i misteri del tuo destino attraverso le carte, le stelle e la saggezza antica',
    'landing.enter': 'ENTRARE',
    
    // Name Page
    'name.title': 'Nome',
    'name.subtitle': 'Come vorresti essere chiamato? Inserisci il tuo nome o soprannome',
    'name.placeholder': 'Inserisci il tuo nome',
    'name.next': 'AVANTI',
    
    // Date Page
    'date.title': 'Data di Nascita',
    'date.subtitle': 'Rivela il tuo segno astrologico per una divinazione personalizzata',
    'date.day': 'Giorno',
    'date.month': 'Mese',
    'date.year': 'Anno',
    'date.next': 'AVANTI',
    
    // Gender Page
    'gender.title': 'Genere',
    'gender.subtitle': 'Questa informazione ci aiuta a personalizzare la tua esperienza mistica',
    'gender.male': 'Maschio',
    'gender.female': 'Femmina',
    'gender.other': 'Altro',
    'gender.next': 'AVANTI',
    
    // Oracle Selection
    'oracle.title': 'Scegli il tuo Oracolo',
    'oracle.subtitle': 'Quale mistero vuoi rivelare oggi?',
    
    // Horoscope
    'horoscope.title': 'Oroscopo Giornaliero',
    'horoscope.predictions': 'Le Tue Previsioni Astrali',
    'horoscope.retry': 'Riprova',
    'horoscope.home': 'Casa',
    'horoscope.newConsultation': 'Nuova consultazione',
    'horoscope.error': 'Spiacente, impossibile recuperare il tuo oroscopo giornaliero.',
    'horoscope.loading': 'Le stelle rivelano le tue previsioni...',
    'horoscope.noSign': 'Spiacente, abbiamo bisogno del tuo segno astrologico per mostrare il tuo oroscopo.',
    
    // Common
    'common.back': 'Indietro',
    'common.home': 'Casa',
    'common.language': 'Lingua'
  }
};

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguage] = useState<Language>('fr');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}