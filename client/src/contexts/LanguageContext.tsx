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
    
    // Horoscope daily sections
    'horoscope.greeting': `Salut {name} ! Voici ton horoscope du jour en tant que {zodiacSign} {zodiacSymbol}`,
    'horoscope.predictions.title': 'Prévisions du jour :',
    'horoscope.mood.today': 'Ton humeur aujourd\'hui : {mood}',
    'horoscope.mood.energy': 'Cette énergie va t\'accompagner toute la journée. Profite-en pour faire les choses qui te font du bien !',
    'horoscope.assets.title': 'Tes atouts du jour :',
    'horoscope.assets.luckyNumber': '• Chiffre porte-bonheur : {luckyNumber}',
    'horoscope.assets.luckyColor': '• Couleur porte-bonheur : {luckyColor}',
    'horoscope.compatibility': 'Compatibilité : Tu t\'entendras particulièrement bien avec les signes {compatibility} aujourd\'hui. C\'est le moment idéal pour renforcer tes relations !',
    'horoscope.message': `{genderText} {name}, en tant que {zodiacSign}, tu as cette belle énergie qui attire les bonnes choses. Fais confiance aux astres et à ton intuition aujourd\'hui !`,
    
    // Card Names and Meanings - Runes
    'cards.runes.Fehu.name': 'Fehu',
    'cards.runes.Fehu.meaning': 'Richesse, prospérité, nouveau départ financier',
    'cards.runes.Uruz.name': 'Uruz',
    'cards.runes.Uruz.meaning': 'Force brute, santé, transformation',
    'cards.runes.Thurisaz.name': 'Thurisaz',
    'cards.runes.Thurisaz.meaning': 'Défense, protection, force destructrice',
    'cards.runes.Ansuz.name': 'Ansuz',
    'cards.runes.Ansuz.meaning': 'Communication divine, inspiration, sagesse',
    'cards.runes.Raidho.name': 'Raidho',
    'cards.runes.Raidho.meaning': 'Voyage, mouvement, progression',
    'cards.runes.Kenaz.name': 'Kenaz',
    'cards.runes.Kenaz.meaning': 'Connaissance, créativité, illumination',
    'cards.runes.Gebo.name': 'Gebo',
    'cards.runes.Gebo.meaning': 'Don, échange, partenariat',
    'cards.runes.Wunjo.name': 'Wunjo',
    'cards.runes.Wunjo.meaning': 'Joie, bonheur, harmonie',
    'cards.runes.Hagalaz.name': 'Hagalaz',
    'cards.runes.Hagalaz.meaning': 'Disruption, changement forcé, purification',
    'cards.runes.Nauthiz.name': 'Nauthiz',
    'cards.runes.Nauthiz.meaning': 'Nécessité, contrainte, leçon karmique',
    'cards.runes.Isa.name': 'Isa',
    'cards.runes.Isa.meaning': 'Glace, stagnation, patience',
    'cards.runes.Jera.name': 'Jera',
    'cards.runes.Jera.meaning': 'Récolte, cycles, récompense',
    'cards.runes.Eihwaz.name': 'Eihwaz',
    'cards.runes.Eihwaz.meaning': 'Endurance, protection, connexion spirituelle',
    'cards.runes.Perthro.name': 'Perthro',
    'cards.runes.Perthro.meaning': 'Mystère, destin, forces cachées',
    'cards.runes.Algiz.name': 'Algiz',
    'cards.runes.Algiz.meaning': 'Protection divine, connexion aux guides',
    'cards.runes.Sowilo.name': 'Sowilo',
    'cards.runes.Sowilo.meaning': 'Succès, victoire, énergie solaire',
    'cards.runes.Tiwaz.name': 'Tiwaz',
    'cards.runes.Tiwaz.meaning': 'Victoire, justice, sacrifice honorable',
    'cards.runes.Berkano.name': 'Berkano',
    'cards.runes.Berkano.meaning': 'Croissance, fertilité, nouveau cycle',
    'cards.runes.Ehwaz.name': 'Ehwaz',
    'cards.runes.Ehwaz.meaning': 'Mouvement, progrès, partenariat',
    'cards.runes.Mannaz.name': 'Mannaz',
    'cards.runes.Mannaz.meaning': 'Humanité, soi, intelligence',
    'cards.runes.Laguz.name': 'Laguz',
    'cards.runes.Laguz.meaning': 'Eau, intuition, émotions',
    'cards.runes.Ingwaz.name': 'Ingwaz',
    'cards.runes.Ingwaz.meaning': 'Fertilité masculine, énergie créatrice',
    'cards.runes.Dagaz.name': 'Dagaz',
    'cards.runes.Dagaz.meaning': 'Éveil, transformation, nouveau jour',
    'cards.runes.Othala.name': 'Othala',
    'cards.runes.Othala.meaning': 'Héritage, propriété, tradition familiale',
    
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
    
    // Horoscope daily sections
    'horoscope.greeting': `Hi {name}! Here's your daily horoscope as {zodiacSign} {zodiacSymbol}`,
    'horoscope.predictions.title': 'Today\'s predictions:',
    'horoscope.mood.today': 'Your mood today: {mood}',
    'horoscope.mood.energy': 'This energy will accompany you all day. Take advantage of it to do things that make you feel good!',
    'horoscope.assets.title': 'Your assets of the day:',
    'horoscope.assets.luckyNumber': '• Lucky number: {luckyNumber}',
    'horoscope.assets.luckyColor': '• Lucky color: {luckyColor}',
    'horoscope.compatibility': 'Compatibility: You will get along particularly well with {compatibility} signs today. It\'s the ideal time to strengthen your relationships!',
    'horoscope.message': `{genderText} {name}, as {zodiacSign}, you have this beautiful energy that attracts good things. Trust the stars and your intuition today!`,
    
    // Card Names and Meanings - Runes
    'cards.runes.Fehu.name': 'Fehu',
    'cards.runes.Fehu.meaning': 'Wealth, prosperity, new financial beginning',
    'cards.runes.Uruz.name': 'Uruz',
    'cards.runes.Uruz.meaning': 'Brute strength, health, transformation',
    'cards.runes.Thurisaz.name': 'Thurisaz',
    'cards.runes.Thurisaz.meaning': 'Defense, protection, destructive force',
    'cards.runes.Ansuz.name': 'Ansuz',
    'cards.runes.Ansuz.meaning': 'Divine communication, inspiration, wisdom',
    'cards.runes.Raidho.name': 'Raidho',
    'cards.runes.Raidho.meaning': 'Journey, movement, progression',
    'cards.runes.Kenaz.name': 'Kenaz',
    'cards.runes.Kenaz.meaning': 'Knowledge, creativity, illumination',
    'cards.runes.Gebo.name': 'Gebo',
    'cards.runes.Gebo.meaning': 'Gift, exchange, partnership',
    'cards.runes.Wunjo.name': 'Wunjo',
    'cards.runes.Wunjo.meaning': 'Joy, happiness, harmony',
    'cards.runes.Hagalaz.name': 'Hagalaz',
    'cards.runes.Hagalaz.meaning': 'Disruption, forced change, purification',
    'cards.runes.Nauthiz.name': 'Nauthiz',
    'cards.runes.Nauthiz.meaning': 'Necessity, constraint, karmic lesson',
    'cards.runes.Isa.name': 'Isa',
    'cards.runes.Isa.meaning': 'Ice, stagnation, patience',
    'cards.runes.Jera.name': 'Jera',
    'cards.runes.Jera.meaning': 'Harvest, cycles, reward',
    'cards.runes.Eihwaz.name': 'Eihwaz',
    'cards.runes.Eihwaz.meaning': 'Endurance, protection, spiritual connection',
    'cards.runes.Perthro.name': 'Perthro',
    'cards.runes.Perthro.meaning': 'Mystery, destiny, hidden forces',
    'cards.runes.Algiz.name': 'Algiz',
    'cards.runes.Algiz.meaning': 'Divine protection, connection to guides',
    'cards.runes.Sowilo.name': 'Sowilo',
    'cards.runes.Sowilo.meaning': 'Success, victory, solar energy',
    'cards.runes.Tiwaz.name': 'Tiwaz',
    'cards.runes.Tiwaz.meaning': 'Victory, justice, honorable sacrifice',
    'cards.runes.Berkano.name': 'Berkano',
    'cards.runes.Berkano.meaning': 'Growth, fertility, new cycle',
    'cards.runes.Ehwaz.name': 'Ehwaz',
    'cards.runes.Ehwaz.meaning': 'Movement, progress, partnership',
    'cards.runes.Mannaz.name': 'Mannaz',
    'cards.runes.Mannaz.meaning': 'Humanity, self, intelligence',
    'cards.runes.Laguz.name': 'Laguz',
    'cards.runes.Laguz.meaning': 'Water, intuition, emotions',
    'cards.runes.Ingwaz.name': 'Ingwaz',
    'cards.runes.Ingwaz.meaning': 'Masculine fertility, creative energy',
    'cards.runes.Dagaz.name': 'Dagaz',
    'cards.runes.Dagaz.meaning': 'Awakening, transformation, new day',
    'cards.runes.Othala.name': 'Othala',
    'cards.runes.Othala.meaning': 'Heritage, property, family tradition',
    
    // Horoscope
    'horoscope.title': 'Daily Horoscope',
    'horoscope.predictions': 'Your Astral Predictions',
    'horoscope.retry': 'Retry',
    'horoscope.home': 'Home',
    'horoscope.newConsultation': 'New consultation',
    'horoscope.error': 'Sorry, unable to fetch your daily horoscope.',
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
    'landing.subtitle': 'Descubre los misterios de tu destino a través de las cartas, las estrellas y la sabiduría ancestral',
    'landing.enter': 'ENTRAR',
    
    // Basic translations omitted for brevity - keeping only Runes
    'oracle.runes.title': 'Runas Nórdicas',
    'oracle.runes.description': 'La antigua sabiduría de los vikingos revela tu camino de guerra y victoria',
    
    // Horoscope daily sections
    'horoscope.greeting': `¡Hola {name}! Aquí tienes tu horóscopo diario como {zodiacSign} {zodiacSymbol}`,
    'horoscope.predictions.title': 'Predicciones del día:',
    'horoscope.mood.today': 'Tu estado de ánimo hoy: {mood}',
    'horoscope.mood.energy': '¡Esta energía te acompañará todo el día. Aprovéchala para hacer cosas que te hagan sentir bien!',
    'horoscope.assets.title': 'Tus ventajas del día:',
    'horoscope.assets.luckyNumber': '• Número de la suerte: {luckyNumber}',
    'horoscope.assets.luckyColor': '• Color de la suerte: {luckyColor}',
    'horoscope.compatibility': 'Compatibilidad: Te llevarás particularmente bien con los signos {compatibility} hoy. ¡Es el momento ideal para fortalecer tus relaciones!',
    'horoscope.message': `{genderText} {name}, como {zodiacSign}, tienes esta hermosa energía que atrae cosas buenas. ¡Confía en las estrellas y en tu intuición hoy!`,
    
    // Card Names and Meanings - Runes
    'cards.runes.Fehu.name': 'Fehu',
    'cards.runes.Fehu.meaning': 'Riqueza, prosperidad, nuevo comienzo financiero',
    'cards.runes.Uruz.name': 'Uruz',
    'cards.runes.Uruz.meaning': 'Fuerza bruta, salud, transformación',
    'cards.runes.Thurisaz.name': 'Thurisaz',
    'cards.runes.Thurisaz.meaning': 'Defensa, protección, fuerza destructiva',
    'cards.runes.Ansuz.name': 'Ansuz',
    'cards.runes.Ansuz.meaning': 'Comunicación divina, inspiración, sabiduría',
    'cards.runes.Raidho.name': 'Raidho',
    'cards.runes.Raidho.meaning': 'Viaje, movimiento, progresión',
    'cards.runes.Kenaz.name': 'Kenaz',
    'cards.runes.Kenaz.meaning': 'Conocimiento, creatividad, iluminación',
    'cards.runes.Gebo.name': 'Gebo',
    'cards.runes.Gebo.meaning': 'Regalo, intercambio, asociación',
    'cards.runes.Wunjo.name': 'Wunjo',
    'cards.runes.Wunjo.meaning': 'Alegría, felicidad, armonía',
    'cards.runes.Hagalaz.name': 'Hagalaz',
    'cards.runes.Hagalaz.meaning': 'Disrupción, cambio forzado, purificación',
    'cards.runes.Nauthiz.name': 'Nauthiz',
    'cards.runes.Nauthiz.meaning': 'Necesidad, restricción, lección kármica',
    'cards.runes.Isa.name': 'Isa',
    'cards.runes.Isa.meaning': 'Hielo, estancamiento, paciencia',
    'cards.runes.Jera.name': 'Jera',
    'cards.runes.Jera.meaning': 'Cosecha, ciclos, recompensa',
    'cards.runes.Eihwaz.name': 'Eihwaz',
    'cards.runes.Eihwaz.meaning': 'Resistencia, protección, conexión espiritual',
    'cards.runes.Perthro.name': 'Perthro',
    'cards.runes.Perthro.meaning': 'Misterio, destino, fuerzas ocultas',
    'cards.runes.Algiz.name': 'Algiz',
    'cards.runes.Algiz.meaning': 'Protección divina, conexión con guías',
    'cards.runes.Sowilo.name': 'Sowilo',
    'cards.runes.Sowilo.meaning': 'Éxito, victoria, energía solar',
    'cards.runes.Tiwaz.name': 'Tiwaz',
    'cards.runes.Tiwaz.meaning': 'Victoria, justicia, sacrificio honorable',
    'cards.runes.Berkano.name': 'Berkano',
    'cards.runes.Berkano.meaning': 'Crecimiento, fertilidad, nuevo ciclo',
    'cards.runes.Ehwaz.name': 'Ehwaz',
    'cards.runes.Ehwaz.meaning': 'Movimiento, progreso, asociación',
    'cards.runes.Mannaz.name': 'Mannaz',
    'cards.runes.Mannaz.meaning': 'Humanidad, yo, inteligencia',
    'cards.runes.Laguz.name': 'Laguz',
    'cards.runes.Laguz.meaning': 'Agua, intuición, emociones',
    'cards.runes.Ingwaz.name': 'Ingwaz',
    'cards.runes.Ingwaz.meaning': 'Fertilidad masculina, energía creativa',
    'cards.runes.Dagaz.name': 'Dagaz',
    'cards.runes.Dagaz.meaning': 'Despertar, transformación, nuevo día',
    'cards.runes.Othala.name': 'Othala',
    'cards.runes.Othala.meaning': 'Herencia, propiedad, tradición familiar',
    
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
    
    // Basic translations omitted for brevity - keeping only Runes
    'oracle.runes.title': 'Nordische Runen',
    'oracle.runes.description': 'Die alte Weisheit der Wikinger offenbart Ihren Weg des Krieges und des Sieges',
    
    // Horoscope daily sections
    'horoscope.greeting': `Hallo {name}! Hier ist Ihr Tageshoroskop als {zodiacSign} {zodiacSymbol}`,
    'horoscope.predictions.title': 'Vorhersagen für den Tag:',
    'horoscope.mood.today': 'Ihre Stimmung heute: {mood}',
    'horoscope.mood.energy': 'Diese Energie wird Sie den ganzen Tag begleiten. Nutzen Sie sie, um Dinge zu tun, die Ihnen gut tun!',
    'horoscope.assets.title': 'Ihre Trümpfe des Tages:',
    'horoscope.assets.luckyNumber': '• Glückszahl: {luckyNumber}',
    'horoscope.assets.luckyColor': '• Glücksfarbe: {luckyColor}',
    'horoscope.compatibility': 'Kompatibilität: Sie werden sich heute besonders gut mit {compatibility} Zeichen verstehen. Es ist der ideale Zeitpunkt, um Ihre Beziehungen zu stärken!',
    'horoscope.message': `{genderText} {name}, als {zodiacSign} haben Sie diese schöne Energie, die gute Dinge anzieht. Vertrauen Sie heute auf die Sterne und Ihre Intuition!`,
    
    // Card Names and Meanings - Runes
    'cards.runes.Fehu.name': 'Fehu',
    'cards.runes.Fehu.meaning': 'Reichtum, Wohlstand, neuer finanzieller Anfang',
    'cards.runes.Uruz.name': 'Uruz',
    'cards.runes.Uruz.meaning': 'Rohe Kraft, Gesundheit, Transformation',
    'cards.runes.Thurisaz.name': 'Thurisaz',
    'cards.runes.Thurisaz.meaning': 'Verteidigung, Schutz, zerstörerische Kraft',
    'cards.runes.Ansuz.name': 'Ansuz',
    'cards.runes.Ansuz.meaning': 'Göttliche Kommunikation, Inspiration, Weisheit',
    'cards.runes.Raidho.name': 'Raidho',
    'cards.runes.Raidho.meaning': 'Reise, Bewegung, Fortschritt',
    'cards.runes.Kenaz.name': 'Kenaz',
    'cards.runes.Kenaz.meaning': 'Wissen, Kreativität, Erleuchtung',
    'cards.runes.Gebo.name': 'Gebo',
    'cards.runes.Gebo.meaning': 'Geschenk, Austausch, Partnerschaft',
    'cards.runes.Wunjo.name': 'Wunjo',
    'cards.runes.Wunjo.meaning': 'Freude, Glück, Harmonie',
    'cards.runes.Hagalaz.name': 'Hagalaz',
    'cards.runes.Hagalaz.meaning': 'Störung, erzwungene Veränderung, Reinigung',
    'cards.runes.Nauthiz.name': 'Nauthiz',
    'cards.runes.Nauthiz.meaning': 'Notwendigkeit, Zwang, karmische Lektion',
    'cards.runes.Isa.name': 'Isa',
    'cards.runes.Isa.meaning': 'Eis, Stagnation, Geduld',
    'cards.runes.Jera.name': 'Jera',
    'cards.runes.Jera.meaning': 'Ernte, Zyklen, Belohnung',
    'cards.runes.Eihwaz.name': 'Eihwaz',
    'cards.runes.Eihwaz.meaning': 'Ausdauer, Schutz, spirituelle Verbindung',
    'cards.runes.Perthro.name': 'Perthro',
    'cards.runes.Perthro.meaning': 'Geheimnis, Schicksal, verborgene Kräfte',
    'cards.runes.Algiz.name': 'Algiz',
    'cards.runes.Algiz.meaning': 'Göttlicher Schutz, Verbindung zu Führern',
    'cards.runes.Sowilo.name': 'Sowilo',
    'cards.runes.Sowilo.meaning': 'Erfolg, Sieg, Sonnenenergie',
    'cards.runes.Tiwaz.name': 'Tiwaz',
    'cards.runes.Tiwaz.meaning': 'Sieg, Gerechtigkeit, ehrenvolles Opfer',
    'cards.runes.Berkano.name': 'Berkano',
    'cards.runes.Berkano.meaning': 'Wachstum, Fruchtbarkeit, neuer Zyklus',
    'cards.runes.Ehwaz.name': 'Ehwaz',
    'cards.runes.Ehwaz.meaning': 'Bewegung, Fortschritt, Partnerschaft',
    'cards.runes.Mannaz.name': 'Mannaz',
    'cards.runes.Mannaz.meaning': 'Menschlichkeit, Selbst, Intelligenz',
    'cards.runes.Laguz.name': 'Laguz',
    'cards.runes.Laguz.meaning': 'Wasser, Intuition, Emotionen',
    'cards.runes.Ingwaz.name': 'Ingwaz',
    'cards.runes.Ingwaz.meaning': 'Männliche Fruchtbarkeit, kreative Energie',
    'cards.runes.Dagaz.name': 'Dagaz',
    'cards.runes.Dagaz.meaning': 'Erwachen, Transformation, neuer Tag',
    'cards.runes.Othala.name': 'Othala',
    'cards.runes.Othala.meaning': 'Erbe, Eigentum, Familientradition',
    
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
    
    // Basic translations omitted for brevity - keeping only Runes
    'oracle.runes.title': 'Rune Nordiche',
    'oracle.runes.description': 'L\'antica saggezza dei Vichinghi rivela il tuo cammino di guerra e vittoria',
    
    // Horoscope daily sections
    'horoscope.greeting': `Ciao {name}! Ecco il tuo oroscopo giornaliero come {zodiacSign} {zodiacSymbol}`,
    'horoscope.predictions.title': 'Previsioni del giorno:',
    'horoscope.mood.today': 'Il tuo umore oggi: {mood}',
    'horoscope.mood.energy': 'Questa energia ti accompagnerà per tutta la giornata. Approfittane per fare cose che ti fanno stare bene!',
    'horoscope.assets.title': 'I tuoi vantaggi del giorno:',
    'horoscope.assets.luckyNumber': '• Numero fortunato: {luckyNumber}',
    'horoscope.assets.luckyColor': '• Colore fortunato: {luckyColor}',
    'horoscope.compatibility': 'Compatibilità: Andrai particolarmente d\'accordo con i segni {compatibility} oggi. È il momento ideale per rafforzare le tue relazioni!',
    'horoscope.message': `{genderText} {name}, come {zodiacSign}, hai questa bella energia che attira cose buone. Fidati delle stelle e della tua intuizione oggi!`,
    
    // Card Names and Meanings - Runes
    'cards.runes.Fehu.name': 'Fehu',
    'cards.runes.Fehu.meaning': 'Ricchezza, prosperità, nuovo inizio finanziario',
    'cards.runes.Uruz.name': 'Uruz',
    'cards.runes.Uruz.meaning': 'Forza bruta, salute, trasformazione',
    'cards.runes.Thurisaz.name': 'Thurisaz',
    'cards.runes.Thurisaz.meaning': 'Difesa, protezione, forza distruttiva',
    'cards.runes.Ansuz.name': 'Ansuz',
    'cards.runes.Ansuz.meaning': 'Comunicazione divina, ispirazione, saggezza',
    'cards.runes.Raidho.name': 'Raidho',
    'cards.runes.Raidho.meaning': 'Viaggio, movimento, progressione',
    'cards.runes.Kenaz.name': 'Kenaz',
    'cards.runes.Kenaz.meaning': 'Conoscenza, creatività, illuminazione',
    'cards.runes.Gebo.name': 'Gebo',
    'cards.runes.Gebo.meaning': 'Dono, scambio, partenariato',
    'cards.runes.Wunjo.name': 'Wunjo',
    'cards.runes.Wunjo.meaning': 'Gioia, felicità, armonia',
    'cards.runes.Hagalaz.name': 'Hagalaz',
    'cards.runes.Hagalaz.meaning': 'Interruzione, cambiamento forzato, purificazione',
    'cards.runes.Nauthiz.name': 'Nauthiz',
    'cards.runes.Nauthiz.meaning': 'Necessità, costrizione, lezione karmica',
    'cards.runes.Isa.name': 'Isa',
    'cards.runes.Isa.meaning': 'Ghiaccio, stagnazione, pazienza',
    'cards.runes.Jera.name': 'Jera',
    'cards.runes.Jera.meaning': 'Raccolto, cicli, ricompensa',
    'cards.runes.Eihwaz.name': 'Eihwaz',
    'cards.runes.Eihwaz.meaning': 'Resistenza, protezione, connessione spirituale',
    'cards.runes.Perthro.name': 'Perthro',
    'cards.runes.Perthro.meaning': 'Mistero, destino, forze nascoste',
    'cards.runes.Algiz.name': 'Algiz',
    'cards.runes.Algiz.meaning': 'Protezione divina, connessione con le guide',
    'cards.runes.Sowilo.name': 'Sowilo',
    'cards.runes.Sowilo.meaning': 'Successo, vittoria, energia solare',
    'cards.runes.Tiwaz.name': 'Tiwaz',
    'cards.runes.Tiwaz.meaning': 'Vittoria, giustizia, sacrificio onorevole',
    'cards.runes.Berkano.name': 'Berkano',
    'cards.runes.Berkano.meaning': 'Crescita, fertilità, nuovo ciclo',
    'cards.runes.Ehwaz.name': 'Ehwaz',
    'cards.runes.Ehwaz.meaning': 'Movimento, progresso, partenariato',
    'cards.runes.Mannaz.name': 'Mannaz',
    'cards.runes.Mannaz.meaning': 'Umanità, sé, intelligenza',
    'cards.runes.Laguz.name': 'Laguz',
    'cards.runes.Laguz.meaning': 'Acqua, intuizione, emozioni',
    'cards.runes.Ingwaz.name': 'Ingwaz',
    'cards.runes.Ingwaz.meaning': 'Fertilità maschile, energia creativa',
    'cards.runes.Dagaz.name': 'Dagaz',
    'cards.runes.Dagaz.meaning': 'Risveglio, trasformazione, nuovo giorno',
    'cards.runes.Othala.name': 'Othala',
    'cards.runes.Othala.meaning': 'Eredità, proprietà, tradizione familiare',
    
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

  const t = (key: string, params?: Record<string, string>) => {
    let translation = translations[language][key] || key;
    
    if (params) {
      Object.entries(params).forEach(([paramKey, paramValue]) => {
        translation = translation.replace(`{${paramKey}}`, paramValue);
      });
    }
    
    return translation;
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