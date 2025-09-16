import { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'fr' | 'en' | 'es' | 'de' | 'it';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, params?: Record<string, string>) => string;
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
    'date.months.1': 'Janvier',
    'date.months.2': 'Février',
    'date.months.3': 'Mars',
    'date.months.4': 'Avril',
    'date.months.5': 'Mai',
    'date.months.6': 'Juin',
    'date.months.7': 'Juillet',
    'date.months.8': 'Août',
    'date.months.9': 'Septembre',
    'date.months.10': 'Octobre',
    'date.months.11': 'Novembre',
    'date.months.12': 'Décembre',
    
    // Gender Page
    'gender.title': 'Sexe',
    'gender.subtitle': 'Entrez votre sexe pour fournir un contexte à l\'IA',
    'gender.male': 'Homme',
    'gender.female': 'Féminin',
    'gender.other': 'Autre',
    'gender.next': 'COMMENCER',
    'gender.back': 'RETOUR',
    
    // Oracle Selection
    'oracle.welcome': 'Bienvenue {name} !',
    'oracle.subtitle': 'Découvrez les secrets de votre destinée',
    'oracle.daily.title': 'Tirage du Jour',
    'oracle.daily.description': 'Une carte pour vous guider et vous inspirer aujourd\'hui',
    'oracle.horoscope.title': 'Horoscope du Jour',
    'oracle.horoscope.description': 'Découvrez ce que les astres vous réservent aujourd\'hui selon votre signe',
    'oracle.tarot.title': 'Tarot de Marseille',
    'oracle.tarot.description': 'Les 22 arcanes majeurs révèlent les grands événements de votre vie',
    'oracle.angels.title': 'Oracle des Anges',
    'oracle.angels.description': 'Connectez-vous avec vos guides angéliques pour recevoir leurs messages d\'amour',
    'oracle.runes.title': 'Runes Nordiques',
    'oracle.runes.description': 'L\'ancienne sagesse des Vikings vous révèle votre chemin de guerre et de victoire',
    'oracle.back': 'RETOUR',
    'oracle.home': 'Accueil',
    
    // Card Game
    'cardgame.back': 'Retour',
    'cardgame.daily.instruction': 'Choisissez 1 carte pour votre conseil du jour',
    'cardgame.reading.instruction': 'Choisissez 3 cartes pour votre tirage passé-présent-futur',
    'cardgame.selected': 'Cartes sélectionnées: {current}/{max}',
    'cardgame.reveal': 'RÉVÉLER LES CARTES',
    
    // Revelation Page
    'revelation.positions.daily': 'Conseil du Jour',
    'revelation.positions.past': 'Passé',
    'revelation.positions.present': 'Présent',
    'revelation.positions.future': 'Futur',
    'revelation.summary.title': 'Votre Interprétation Personnalisée',
    'revelation.newConsultation': 'Nouvelle consultation',
    'revelation.title.daily': 'Votre Conseil du Jour',
    'revelation.title.reading': 'Votre Tirage - {oracle}',
    'revelation.instruction.daily': 'Cliquez sur votre carte pour révéler le message du jour',
    'revelation.instruction.reading': 'Cliquez sur chaque carte pour révéler votre destinée',
    'revelation.flipCard.reveal': 'Touchez pour révéler',
    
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
    'date.months.1': 'January',
    'date.months.2': 'February',
    'date.months.3': 'March',
    'date.months.4': 'April',
    'date.months.5': 'May',
    'date.months.6': 'June',
    'date.months.7': 'July',
    'date.months.8': 'August',
    'date.months.9': 'September',
    'date.months.10': 'October',
    'date.months.11': 'November',
    'date.months.12': 'December',
    
    // Gender Page
    'gender.title': 'Gender',
    'gender.subtitle': 'Enter your gender to provide context to the AI',
    'gender.male': 'Male',
    'gender.female': 'Female',
    'gender.other': 'Other',
    'gender.next': 'START',
    'gender.back': 'BACK',
    
    // Oracle Selection
    'oracle.welcome': 'Welcome {name}!',
    'oracle.subtitle': 'Discover the secrets of your destiny',
    'oracle.daily.title': 'Daily Card Reading',
    'oracle.daily.description': 'One card to guide and inspire you today',
    'oracle.horoscope.title': 'Daily Horoscope',
    'oracle.horoscope.description': 'Discover what the stars have in store for you today according to your sign',
    'oracle.tarot.title': 'Marseille Tarot',
    'oracle.tarot.description': 'The 22 major arcana reveal the great events of your life',
    'oracle.angels.title': 'Angel Oracle',
    'oracle.angels.description': 'Connect with your angelic guides to receive their messages of love',
    'oracle.runes.title': 'Nordic Runes',
    'oracle.runes.description': 'The ancient wisdom of the Vikings reveals your path of war and victory',
    'oracle.back': 'BACK',
    'oracle.home': 'Home',
    
    // Card Game
    'cardgame.back': 'Back',
    'cardgame.daily.instruction': 'Choose 1 card for your daily advice',
    'cardgame.reading.instruction': 'Choose 3 cards for your past-present-future reading',
    'cardgame.selected': 'Selected cards: {current}/{max}',
    'cardgame.reveal': 'REVEAL CARDS',
    
    // Revelation Page
    'revelation.positions.daily': 'Daily Advice',
    'revelation.positions.past': 'Past',
    'revelation.positions.present': 'Present',
    'revelation.positions.future': 'Future',
    'revelation.summary.title': 'Your Personalized Interpretation',
    'revelation.newConsultation': 'New consultation',
    'revelation.title.daily': 'Your Daily Advice',
    'revelation.title.reading': 'Your Reading - {oracle}',
    'revelation.instruction.daily': 'Click on your card to reveal today\'s message',
    'revelation.instruction.reading': 'Click on each card to reveal your destiny',
    'revelation.flipCard.reveal': 'Touch to reveal',
    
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
    'date.months.1': 'Enero',
    'date.months.2': 'Febrero',
    'date.months.3': 'Marzo',
    'date.months.4': 'Abril',
    'date.months.5': 'Mayo',
    'date.months.6': 'Junio',
    'date.months.7': 'Julio',
    'date.months.8': 'Agosto',
    'date.months.9': 'Septiembre',
    'date.months.10': 'Octubre',
    'date.months.11': 'Noviembre',
    'date.months.12': 'Diciembre',
    
    // Gender Page
    'gender.title': 'Género',
    'gender.subtitle': 'Ingresa tu género para proporcionar contexto a la IA',
    'gender.male': 'Hombre',
    'gender.female': 'Mujer',
    'gender.other': 'Otro',
    'gender.next': 'COMENZAR',
    'gender.back': 'ATRÁS',
    
    // Oracle Selection
    'oracle.welcome': '¡Bienvenido {name}!',
    'oracle.subtitle': 'Descubre los secretos de tu destino',
    'oracle.daily.title': 'Tirada del Día',
    'oracle.daily.description': 'Una carta para guiarte e inspirarte hoy',
    'oracle.horoscope.title': 'Horóscopo Diario',
    'oracle.horoscope.description': 'Descubre lo que te deparan las estrellas hoy según tu signo',
    'oracle.tarot.title': 'Tarot de Marsella',
    'oracle.tarot.description': 'Los 22 arcanos mayores revelan los grandes eventos de tu vida',
    'oracle.angels.title': 'Oráculo de los Ángeles',
    'oracle.angels.description': 'Conéctate con tus guías angelicales para recibir sus mensajes de amor',
    'oracle.runes.title': 'Runas Nórdicas',
    'oracle.runes.description': 'La antigua sabiduría de los vikingos revela tu camino de guerra y victoria',
    'oracle.back': 'ATRÁS',
    'oracle.home': 'Inicio',
    
    // Card Game
    'cardgame.back': 'Atrás',
    'cardgame.daily.instruction': 'Elige 1 carta para tu consejo del día',
    'cardgame.reading.instruction': 'Elige 3 cartas para tu lectura pasado-presente-futuro',
    'cardgame.selected': 'Cartas seleccionadas: {current}/{max}',
    'cardgame.reveal': 'REVELAR CARTAS',
    
    // Revelation Page
    'revelation.positions.daily': 'Consejo del Día',
    'revelation.positions.past': 'Pasado',
    'revelation.positions.present': 'Presente',
    'revelation.positions.future': 'Futuro',
    'revelation.summary.title': 'Tu Interpretación Personalizada',
    'revelation.newConsultation': 'Nueva consulta',
    'revelation.title.daily': 'Tu Consejo del Día',
    'revelation.title.reading': 'Tu Tirada - {oracle}',
    'revelation.instruction.daily': 'Haz clic en tu carta para revelar el mensaje del día',
    'revelation.instruction.reading': 'Haz clic en cada carta para revelar tu destino',
    'revelation.flipCard.reveal': 'Toca para revelar',
    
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
    'date.months.1': 'Januar',
    'date.months.2': 'Februar',
    'date.months.3': 'März',
    'date.months.4': 'April',
    'date.months.5': 'Mai',
    'date.months.6': 'Juni',
    'date.months.7': 'Juli',
    'date.months.8': 'August',
    'date.months.9': 'September',
    'date.months.10': 'Oktober',
    'date.months.11': 'November',
    'date.months.12': 'Dezember',
    
    // Gender Page
    'gender.title': 'Geschlecht',
    'gender.subtitle': 'Geben Sie Ihr Geschlecht ein, um der KI Kontext zu geben',
    'gender.male': 'Männlich',
    'gender.female': 'Weiblich',
    'gender.other': 'Andere',
    'gender.next': 'STARTEN',
    'gender.back': 'ZURÜCK',
    
    // Oracle Selection
    'oracle.welcome': 'Willkommen {name}!',
    'oracle.subtitle': 'Entdecken Sie die Geheimnisse Ihres Schicksals',
    'oracle.daily.title': 'Tägliche Kartenlegung',
    'oracle.daily.description': 'Eine Karte, die Sie heute führt und inspiriert',
    'oracle.horoscope.title': 'Tageshoroskop',
    'oracle.horoscope.description': 'Entdecken Sie, was die Sterne heute für Sie bereithalten, entsprechend Ihrem Zeichen',
    'oracle.tarot.title': 'Marseille Tarot',
    'oracle.tarot.description': 'Die 22 großen Arkana enthüllen die großen Ereignisse Ihres Lebens',
    'oracle.angels.title': 'Engel-Orakel',
    'oracle.angels.description': 'Verbinden Sie sich mit Ihren engelischen Führern, um ihre Liebesbotschaften zu empfangen',
    'oracle.runes.title': 'Nordische Runen',
    'oracle.runes.description': 'Die alte Weisheit der Wikinger enthüllt Ihren Weg des Krieges und Sieges',
    'oracle.back': 'ZURÜCK',
    'oracle.home': 'Startseite',
    
    // Card Game
    'cardgame.back': 'Zurück',
    'cardgame.daily.instruction': 'Wählen Sie 1 Karte für Ihren täglichen Rat',
    'cardgame.reading.instruction': 'Wählen Sie 3 Karten für Ihre Vergangenheit-Gegenwart-Zukunft-Lesung',
    'cardgame.selected': 'Ausgewählte Karten: {current}/{max}',
    'cardgame.reveal': 'KARTEN ENTHÜLLEN',
    
    // Revelation Page
    'revelation.positions.daily': 'Täglicher Rat',
    'revelation.positions.past': 'Vergangenheit',
    'revelation.positions.present': 'Gegenwart',
    'revelation.positions.future': 'Zukunft',
    'revelation.summary.title': 'Ihre Personalisierte Interpretation',
    'revelation.newConsultation': 'Neue Beratung',
    'revelation.title.daily': 'Ihr Täglicher Rat',
    'revelation.title.reading': 'Ihre Lesung - {oracle}',
    'revelation.instruction.daily': 'Klicken Sie auf Ihre Karte, um die heutige Nachricht zu enthüllen',
    'revelation.instruction.reading': 'Klicken Sie auf jede Karte, um Ihr Schicksal zu enthüllen',
    'revelation.flipCard.reveal': 'Berühren zum Enthüllen',
    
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
    'date.months.1': 'Gennaio',
    'date.months.2': 'Febbraio',
    'date.months.3': 'Marzo',
    'date.months.4': 'Aprile',
    'date.months.5': 'Maggio',
    'date.months.6': 'Giugno',
    'date.months.7': 'Luglio',
    'date.months.8': 'Agosto',
    'date.months.9': 'Settembre',
    'date.months.10': 'Ottobre',
    'date.months.11': 'Novembre',
    'date.months.12': 'Dicembre',
    
    // Gender Page
    'gender.title': 'Genere',
    'gender.subtitle': 'Inserisci il tuo genere per fornire contesto all\'IA',
    'gender.male': 'Maschio',
    'gender.female': 'Femmina',
    'gender.other': 'Altro',
    'gender.next': 'INIZIA',
    'gender.back': 'INDIETRO',
    
    // Oracle Selection
    'oracle.welcome': 'Benvenuto {name}!',
    'oracle.subtitle': 'Scopri i segreti del tuo destino',
    'oracle.daily.title': 'Lettura Giornaliera',
    'oracle.daily.description': 'Una carta per guidarti e ispirarti oggi',
    'oracle.horoscope.title': 'Oroscopo Giornaliero',
    'oracle.horoscope.description': 'Scopri cosa ti riservano le stelle oggi secondo il tuo segno',
    'oracle.tarot.title': 'Tarocchi di Marsiglia',
    'oracle.tarot.description': 'I 22 arcani maggiori rivelano i grandi eventi della tua vita',
    'oracle.angels.title': 'Oracolo degli Angeli',
    'oracle.angels.description': 'Connettiti con le tue guide angeliche per ricevere i loro messaggi d\'amore',
    'oracle.runes.title': 'Rune Nordiche',
    'oracle.runes.description': 'L\'antica saggezza dei Vichinghi rivela il tuo cammino di guerra e vittoria',
    'oracle.back': 'INDIETRO',
    'oracle.home': 'Casa',
    
    // Card Game
    'cardgame.back': 'Indietro',
    'cardgame.daily.instruction': 'Scegli 1 carta per il tuo consiglio del giorno',
    'cardgame.reading.instruction': 'Scegli 3 carte per la tua lettura passato-presente-futuro',
    'cardgame.selected': 'Carte selezionate: {current}/{max}',
    'cardgame.reveal': 'RIVELA CARTE',
    
    // Revelation Page
    'revelation.positions.daily': 'Consiglio del Giorno',
    'revelation.positions.past': 'Passato',
    'revelation.positions.present': 'Presente',
    'revelation.positions.future': 'Futuro',
    'revelation.summary.title': 'La Tua Interpretazione Personalizzata',
    'revelation.newConsultation': 'Nuova consultazione',
    'revelation.title.daily': 'Il Tuo Consiglio del Giorno',
    'revelation.title.reading': 'La Tua Lettura - {oracle}',
    'revelation.instruction.daily': 'Clicca sulla tua carta per rivelare il messaggio del giorno',
    'revelation.instruction.reading': 'Clicca su ogni carta per rivelare il tuo destino',
    'revelation.flipCard.reveal': 'Tocca per rivelare',
    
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

  const t = (key: string, params?: Record<string, string>): string => {
    let text = translations[language][key] || key;
    
    if (params) {
      Object.entries(params).forEach(([paramKey, value]) => {
        text = text.replace(`{${paramKey}}`, value);
      });
    }
    
    return text;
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