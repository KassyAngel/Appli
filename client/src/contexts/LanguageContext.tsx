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
    
    // Interpretation Templates
    'interpretation.gender.femme': 'Ma chère',
    'interpretation.gender.homme': 'Mon cher',
    'interpretation.gender.autre': 'Chère âme',
    'interpretation.daily.greeting': 'Bonjour {name} ! Voici ton conseil pour cette belle journée.',
    'interpretation.daily.zodiac': 'En tant que {zodiacSign}, ',
    'interpretation.daily.cardMessage': 'la carte "{cardName}" a une énergie spéciale pour toi aujourd\'hui.',
    'interpretation.daily.wisdom': 'En tant que {zodiacSign}, tu as la sagesse nécessaire pour bien utiliser ce conseil. Fais confiance à ton instinct et laisse cette énergie positive guider tes actions d\'aujourd\'hui.',
    'interpretation.daily.closing': 'Bonne journée {genderText} {name}, et que les étoiles illuminent ton chemin !',
    'interpretation.tarot.greeting': 'Salut {name} ! Alors, ton tirage de Tarot me dit des choses intéressantes.',
    'interpretation.tarot.past': '{cardName} dans ton passé montre que tu as vécu des moments qui t\'ont vraiment fait grandir. C\'était pas toujours facile, mais ça t\'a rendu{genderSuffix} plus fort{genderSuffix}.',
    'interpretation.tarot.present': 'En ce moment, {cardName} influence ta vie de manière positive. Tu es dans une période où les choses bougent, et c\'est plutôt bon signe pour la suite.',
    'interpretation.tarot.future': 'Pour ton futur, {cardName} annonce de belles choses ! Tu peux t\'attendre à des changements heureux qui vont t\'apporter satisfaction.',
    'interpretation.tarot.advice': 'Mon conseil : {name}, avec ton caractère de {zodiacSign}, fais confiance à ton instinct. Tu as tout ce qu\'il faut pour réussir !',
    'interpretation.angels.greeting': 'Coucou {name} ! Les anges ont des messages plein d\'amour pour toi.',
    'interpretation.angels.past': '{cardName} me dit que même dans tes moments difficiles, tu étais protégé{genderSuffix}. Tes guides étaient là, même si tu ne le sentais pas toujours.',
    'interpretation.angels.present': 'En ce moment, {cardName} brille autour de toi. Cette énergie douce et bienveillante t\'aide à voir les choses du bon côté et à rester optimiste.',
    'interpretation.angels.future': 'Pour ton futur, {cardName} t\'apporte plein de bénédictions ! Attends-toi à recevoir de l\'aide inattendue et des moments de pure joie.',
    'interpretation.angels.message': 'Message des anges : {name}, ta nature de {zodiacSign} attire naturellement les bonnes vibrations. Continue à garder ton cœur ouvert, les miracles arrivent !',
    'interpretation.runes.greeting': 'Salut {name} ! Les runes anciennes parlent de ta force intérieure.',
    'interpretation.runes.past': '{cardName} montre que tu as du caractère et que tu ne te laisses pas faire. Tes ancêtres seraient fiers de toi !',
    'interpretation.runes.present': 'En ce moment, {cardName} t\'accompagne avec sa sagesse ancestrale. Cette rune te donne le courage nécessaire pour affronter ce qui t\'attend.',
    'interpretation.runes.future': 'Ton avenir avec {cardName} s\'annonce victorieux ! Tu vas surmonter tes défis et en sortir grandi{genderSuffix}.',
    'interpretation.runes.advice': 'Conseil des anciens : {name}, ton esprit de {zodiacSign} te permettra de réaliser tes rêves. Tu as la force des guerriers en toi, alors fonce !',
    'interpretation.fallback.zodiac': 'personne intuitive',
    'interpretation.fallback.angels': 'âme douce',
    'interpretation.fallback.runes': 'battant',
    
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
    
    // Interpretation Templates
    'interpretation.gender.femme': 'My dear',
    'interpretation.gender.homme': 'My dear',
    'interpretation.gender.autre': 'Dear soul',
    'interpretation.daily.greeting': 'Hello {name}! Here is your advice for this beautiful day.',
    'interpretation.daily.zodiac': 'As a {zodiacSign}, ',
    'interpretation.daily.cardMessage': 'the card "{cardName}" has a special energy for you today.',
    'interpretation.daily.wisdom': 'As a {zodiacSign}, you have the wisdom to use this advice well. Trust your instinct and let this positive energy guide your actions today.',
    'interpretation.daily.closing': 'Have a good day {genderText} {name}, and may the stars light your path!',
    'interpretation.tarot.greeting': 'Hi {name}! Your Tarot reading tells me interesting things.',
    'interpretation.tarot.past': '{cardName} in your past shows that you have lived moments that really made you grow. It wasn\'t always easy, but it made you stronger.',
    'interpretation.tarot.present': 'Right now, {cardName} influences your life positively. You are in a period where things are moving, and that\'s a good sign for what\'s ahead.',
    'interpretation.tarot.future': 'For your future, {cardName} announces beautiful things! You can expect happy changes that will bring you satisfaction.',
    'interpretation.tarot.advice': 'My advice: {name}, with your character as a {zodiacSign}, trust your instinct. You have everything it takes to succeed!',
    'interpretation.angels.greeting': 'Hello {name}! The angels have messages full of love for you.',
    'interpretation.angels.past': '{cardName} tells me that even in your difficult moments, you were protected. Your guides were there, even if you didn\'t always feel it.',
    'interpretation.angels.present': 'Right now, {cardName} shines around you. This gentle and benevolent energy helps you see things positively and stay optimistic.',
    'interpretation.angels.future': 'For your future, {cardName} brings you many blessings! Expect to receive unexpected help and moments of pure joy.',
    'interpretation.angels.message': 'Message from the angels: {name}, your nature as a {zodiacSign} naturally attracts good vibrations. Keep your heart open, miracles happen!',
    'interpretation.runes.greeting': 'Hi {name}! The ancient runes speak of your inner strength.',
    'interpretation.runes.past': '{cardName} shows that you have character and don\'t let yourself be pushed around. Your ancestors would be proud of you!',
    'interpretation.runes.present': 'Right now, {cardName} accompanies you with its ancestral wisdom. This rune gives you the courage to face what awaits.',
    'interpretation.runes.future': 'Your future with {cardName} looks victorious! You will overcome your challenges and come out stronger.',
    'interpretation.runes.advice': 'Advice from the ancients: {name}, your fighting spirit as a {zodiacSign} will allow you to achieve your dreams. You have the strength of warriors in you, so go for it!',
    'interpretation.fallback.zodiac': 'intuitive person',
    'interpretation.fallback.angels': 'gentle soul',
    'interpretation.fallback.runes': 'fighter',
    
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
    
    // Interpretation Templates
    'interpretation.gender.femme': 'Mi querida',
    'interpretation.gender.homme': 'Mi querido',
    'interpretation.gender.autre': 'Querida alma',
    'interpretation.daily.greeting': '¡Hola {name}! Aquí está tu consejo para este hermoso día.',
    'interpretation.daily.zodiac': 'Como {zodiacSign}, ',
    'interpretation.daily.cardMessage': 'la carta "{cardName}" tiene una energía especial para ti hoy.',
    'interpretation.daily.wisdom': 'Como {zodiacSign}, tienes la sabiduría necesaria para usar bien este consejo. Confía en tu instinto y deja que esta energía positiva guíe tus acciones hoy.',
    'interpretation.daily.closing': '¡Que tengas un buen día {genderText} {name}, y que las estrellas iluminen tu camino!',
    'interpretation.tarot.greeting': '¡Hola {name}! Tu lectura de Tarot me dice cosas interesantes.',
    'interpretation.tarot.past': '{cardName} en tu pasado muestra que has vivido momentos que realmente te hicieron crecer. No siempre fue fácil, pero te hizo más fuerte.',
    'interpretation.tarot.present': 'En este momento, {cardName} influye en tu vida de manera positiva. Estás en un período donde las cosas se mueven, y eso es buena señal para lo que viene.',
    'interpretation.tarot.future': 'Para tu futuro, {cardName} anuncia cosas hermosas! Puedes esperar cambios felices que te traerán satisfacción.',
    'interpretation.tarot.advice': 'Mi consejo: {name}, con tu carácter de {zodiacSign}, confía en tu instinto. ¡Tienes todo lo que se necesita para tener éxito!',
    'interpretation.angels.greeting': '¡Hola {name}! Los ángeles tienen mensajes llenos de amor para ti.',
    'interpretation.angels.past': '{cardName} me dice que incluso en tus momentos difíciles, estabas protegido/a. Tus guías estaban ahí, aunque no siempre lo sintieras.',
    'interpretation.angels.present': 'En este momento, {cardName} brilla a tu alrededor. Esta energía suave y benevolente te ayuda a ver las cosas positivamente y mantenerte optimista.',
    'interpretation.angels.future': 'Para tu futuro, {cardName} te trae muchas bendiciones! Espera recibir ayuda inesperada y momentos de pura alegría.',
    'interpretation.angels.message': 'Mensaje de los ángeles: {name}, tu naturaleza de {zodiacSign} atrae naturalmente buenas vibraciones. Mantén tu corazón abierto, ¡los milagros suceden!',
    'interpretation.runes.greeting': '¡Hola {name}! Las runas antiguas hablan de tu fuerza interior.',
    'interpretation.runes.past': '{cardName} muestra que tienes carácter y no te dejas pisotear. ¡Tus ancestros estarían orgullosos de ti!',
    'interpretation.runes.present': 'En este momento, {cardName} te acompaña con su sabiduría ancestral. Esta runa te da el valor necesario para enfrentar lo que te espera.',
    'interpretation.runes.future': '¡Tu futuro con {cardName} se ve victorioso! Superarás tus desafíos y saldrás más fuerte.',
    'interpretation.runes.advice': 'Consejo de los antiguos: {name}, tu espíritu luchador de {zodiacSign} te permitirá lograr tus sueños. Tienes la fuerza de los guerreros en ti, ¡así que adelante!',
    'interpretation.fallback.zodiac': 'persona intuitiva',
    'interpretation.fallback.angels': 'alma gentil',
    'interpretation.fallback.runes': 'luchador',
    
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
    
    // Interpretation Templates
    'interpretation.gender.femme': 'Meine Liebe',
    'interpretation.gender.homme': 'Mein Lieber',
    'interpretation.gender.autre': 'Liebe Seele',
    'interpretation.daily.greeting': 'Hallo {name}! Hier ist dein Rat für diesen schönen Tag.',
    'interpretation.daily.zodiac': 'Als {zodiacSign}, ',
    'interpretation.daily.cardMessage': 'hat die Karte "{cardName}" heute eine besondere Energie für dich.',
    'interpretation.daily.wisdom': 'Als {zodiacSign} hast du die Weisheit, diesen Rat gut zu nutzen. Vertraue deinem Instinkt und lass diese positive Energie deine Handlungen heute leiten.',
    'interpretation.daily.closing': 'Hab einen schönen Tag {genderText} {name}, und mögen die Sterne deinen Weg erhellen!',
    'interpretation.tarot.greeting': 'Hallo {name}! Deine Tarot-Lesung erzählt mir interessante Dinge.',
    'interpretation.tarot.past': '{cardName} in deiner Vergangenheit zeigt, dass du Momente erlebt hast, die dich wirklich wachsen ließen. Es war nicht immer einfach, aber es hat dich stärker gemacht.',
    'interpretation.tarot.present': 'Im Moment beeinflusst {cardName} dein Leben positiv. Du befindest dich in einer Zeit, in der sich Dinge bewegen, und das ist ein gutes Zeichen für das, was kommt.',
    'interpretation.tarot.future': 'Für deine Zukunft kündigt {cardName} schöne Dinge an! Du kannst glückliche Veränderungen erwarten, die dir Zufriedenheit bringen werden.',
    'interpretation.tarot.advice': 'Mein Rat: {name}, mit deinem Charakter als {zodiacSign}, vertraue deinem Instinkt. Du hast alles, was es braucht, um erfolgreich zu sein!',
    'interpretation.angels.greeting': 'Hallo {name}! Die Engel haben Botschaften voller Liebe für dich.',
    'interpretation.angels.past': '{cardName} sagt mir, dass du selbst in deinen schwierigen Momenten beschützt warst. Deine Führer waren da, auch wenn du es nicht immer gespürt hast.',
    'interpretation.angels.present': 'Im Moment leuchtet {cardName} um dich herum. Diese sanfte und wohlwollende Energie hilft dir, die Dinge positiv zu sehen und optimistisch zu bleiben.',
    'interpretation.angels.future': 'Für deine Zukunft bringt {cardName} dir viele Segnungen! Erwarte unerwartete Hilfe und Momente purer Freude.',
    'interpretation.angels.message': 'Botschaft der Engel: {name}, deine Natur als {zodiacSign} zieht natürlich gute Schwingungen an. Halte dein Herz offen, Wunder geschehen!',
    'interpretation.runes.greeting': 'Hallo {name}! Die alten Runen sprechen von deiner inneren Stärke.',
    'interpretation.runes.past': '{cardName} zeigt, dass du Charakter hast und dich nicht herumschubsen lässt. Deine Vorfahren wären stolz auf dich!',
    'interpretation.runes.present': 'Im Moment begleitet dich {cardName} mit seiner uralten Weisheit. Diese Rune gibt dir den Mut, dem zu begegnen, was dich erwartet.',
    'interpretation.runes.future': 'Deine Zukunft mit {cardName} sieht siegreich aus! Du wirst deine Herausforderungen überwinden und stärker herauskommen.',
    'interpretation.runes.advice': 'Rat der Alten: {name}, dein Kämpfergeist als {zodiacSign} wird es dir ermöglichen, deine Träume zu verwirklichen. Du hast die Kraft der Krieger in dir, also mach weiter!',
    'interpretation.fallback.zodiac': 'intuitive Person',
    'interpretation.fallback.angels': 'sanfte Seele',
    'interpretation.fallback.runes': 'Kämpfer',
    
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
    
    // Interpretation Templates
    'interpretation.gender.femme': 'Mia cara',
    'interpretation.gender.homme': 'Mio caro',
    'interpretation.gender.autre': 'Cara anima',
    'interpretation.daily.greeting': 'Ciao {name}! Ecco il tuo consiglio per questa bella giornata.',
    'interpretation.daily.zodiac': 'Come {zodiacSign}, ',
    'interpretation.daily.cardMessage': 'la carta "{cardName}" ha un\'energia speciale per te oggi.',
    'interpretation.daily.wisdom': 'Come {zodiacSign}, hai la saggezza necessaria per usare bene questo consiglio. Fidati del tuo istinto e lascia che questa energia positiva guidi le tue azioni oggi.',
    'interpretation.daily.closing': 'Buona giornata {genderText} {name}, e che le stelle illuminino il tuo cammino!',
    'interpretation.tarot.greeting': 'Ciao {name}! La tua lettura dei Tarocchi mi dice cose interessanti.',
    'interpretation.tarot.past': '{cardName} nel tuo passato mostra che hai vissuto momenti che ti hanno davvero fatto crescere. Non è sempre stato facile, ma ti ha reso più forte.',
    'interpretation.tarot.present': 'In questo momento, {cardName} influenza la tua vita in modo positivo. Sei in un periodo in cui le cose si muovono, ed è un buon segno per quello che verrà.',
    'interpretation.tarot.future': 'Per il tuo futuro, {cardName} annuncia cose belle! Puoi aspettarti cambiamenti felici che ti porteranno soddisfazione.',
    'interpretation.tarot.advice': 'Il mio consiglio: {name}, con il tuo carattere di {zodiacSign}, fidati del tuo istinto. Hai tutto quello che serve per avere successo!',
    'interpretation.angels.greeting': 'Ciao {name}! Gli angeli hanno messaggi pieni d\'amore per te.',
    'interpretation.angels.past': '{cardName} mi dice che anche nei tuoi momenti difficili, eri protetto/a. Le tue guide erano lì, anche se non l\'hai sempre sentito.',
    'interpretation.angels.present': 'In questo momento, {cardName} brilla intorno a te. Questa energia dolce e benevola ti aiuta a vedere le cose positivamente e rimanere ottimista.',
    'interpretation.angels.future': 'Per il tuo futuro, {cardName} ti porta molte benedizioni! Aspettati di ricevere aiuto inaspettato e momenti di pura gioia.',
    'interpretation.angels.message': 'Messaggio degli angeli: {name}, la tua natura di {zodiacSign} attrae naturalmente buone vibrazioni. Mantieni il tuo cuore aperto, i miracoli accadono!',
    'interpretation.runes.greeting': 'Ciao {name}! Le antiche rune parlano della tua forza interiore.',
    'interpretation.runes.past': '{cardName} mostra che hai carattere e non ti lasci calpestare. I tuoi antenati sarebbero orgogliosi di te!',
    'interpretation.runes.present': 'In questo momento, {cardName} ti accompagna con la sua saggezza ancestrale. Questa runa ti dà il coraggio necessario per affrontare quello che ti aspetta.',
    'interpretation.runes.future': 'Il tuo futuro con {cardName} sembra vittorioso! Supererai le tue sfide e ne uscirai più forte.',
    'interpretation.runes.advice': 'Consiglio degli antichi: {name}, il tuo spirito combattivo di {zodiacSign} ti permetterà di realizzare i tuoi sogni. Hai la forza dei guerrieri in te, quindi vai avanti!',
    'interpretation.fallback.zodiac': 'persona intuitiva',
    'interpretation.fallback.angels': 'anima gentile',
    'interpretation.fallback.runes': 'combattente',
    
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