import { OracleData, ZodiacSign } from '@shared/schema';

export const oracleData: Record<string, OracleData> = {
  daily: {
    title: 'Tirage du Jour',
    description: 'Une carte pour vous guider et vous inspirer aujourd\'hui',
    cards: [
      { name: 'Nouveau Départ', meaning: 'Aujourd\'hui est parfait pour commencer quelque chose de nouveau. Lancez-vous !' },
      { name: 'Patience', meaning: 'Prenez votre temps aujourd\'hui. La patience sera votre meilleur allié.' },
      { name: 'Créativité', meaning: 'Laissez votre créativité s\'exprimer. C\'est le moment d\'être inventif !' },
      { name: 'Amour', meaning: 'Montrez de l\'amour à vos proches. Ils en ont besoin aujourd\'hui.' },
      { name: 'Courage', meaning: 'Soyez courageux face aux défis. Vous avez la force nécessaire.' },
      { name: 'Intuition', meaning: 'Écoutez votre voix intérieure. Elle vous guidera vers la bonne décision.' },
      { name: 'Gratitude', meaning: 'Prenez un moment pour apprécier ce que vous avez. C\'est précieux.' },
      { name: 'Communication', meaning: 'Exprimez-vous clairement aujourd\'hui. Vos mots ont du pouvoir.' },
      { name: 'Équilibre', meaning: 'Trouvez l\'harmonie entre travail et détente. Votre bien-être compte.' },
      { name: 'Confiance', meaning: 'Ayez confiance en vous. Vous êtes capable de grandes choses.' },
      { name: 'Lâcher-prise', meaning: 'Relâchez ce qui vous pèse. Libérez-vous de ce qui ne vous sert plus.' },
      { name: 'Joie', meaning: 'Cherchez la joie dans les petites choses. Elle est partout autour de vous.' },
      { name: 'Sagesse', meaning: 'Réfléchissez avant d\'agir. Votre sagesse vous évitera des erreurs.' },
      { name: 'Transformation', meaning: 'Acceptez les changements qui arrivent. Ils vous mènent vers le mieux.' },
      { name: 'Abondance', meaning: 'Vous avez tout ce qu\'il faut pour réussir. Croyez en votre potentiel.' },
      { name: 'Paix', meaning: 'Cultivez la sérénité intérieure. Elle vous apportera la clarté.' },
      { name: 'Force', meaning: 'Puisez dans votre force intérieure. Elle est plus grande que vous le pensez.' },
      { name: 'Pardon', meaning: 'Pardonnez-vous et pardonnez aux autres. C\'est libérateur.' },
      { name: 'Espoir', meaning: 'Gardez espoir même dans les moments difficiles. Le soleil reviendra.' },
      { name: 'Action', meaning: 'C\'est le moment d\'agir ! Ne remettez plus à demain.' },
      { name: 'Compassion', meaning: 'Soyez bienveillant envers vous-même et les autres aujourd\'hui.' },
      { name: 'Inspiration', meaning: 'Laissez-vous inspirer par ce qui vous entoure. L\'inspiration est partout.' }
    ]
  },
  horoscope: {
    title: 'Horoscope du Jour',
    description: 'Découvrez ce que les astres vous réservent aujourd\'hui selon votre signe',
    cards: [] // L'horoscope n'utilise pas de cartes
  },
  tarot: {
    title: 'Tarot de Marseille',
    description: 'Les 22 arcanes majeurs révèlent les grands événements de votre vie',
    cards: [
      { name: 'Le Fou', meaning: 'Nouveaux départs, spontanéité, liberté' },
      { name: 'Le Bateleur', meaning: 'Créativité, communication, nouveau projet' },
      { name: 'La Papesse', meaning: 'Intuition, mystère, connaissance cachée' },
      { name: 'L\'Impératrice', meaning: 'Fertilité, abondance, créativité féminine' },
      { name: 'L\'Empereur', meaning: 'Autorité, structure, leadership' },
      { name: 'Le Pape', meaning: 'Sagesse traditionnelle, guidance spirituelle' },
      { name: 'L\'Amoureux', meaning: 'Choix, relations, harmonie' },
      { name: 'Le Chariot', meaning: 'Victoire, maîtrise de soi, progression' },
      { name: 'La Justice', meaning: 'Équilibre, vérité, conséquences' },
      { name: 'L\'Hermite', meaning: 'Introspection, sagesse intérieure, guidance' },
      { name: 'La Roue de Fortune', meaning: 'Changement, cycles, destinée' },
      { name: 'La Force', meaning: 'Courage, patience, maîtrise intérieure' },
      { name: 'Le Pendu', meaning: 'Sacrifice, nouvelle perspective, lâcher-prise' },
      { name: 'L\'Arcane sans nom', meaning: 'Transformation profonde, fin de cycle' },
      { name: 'Tempérance', meaning: 'Modération, guérison, équilibre' },
      { name: 'Le Diable', meaning: 'Dépendances, illusions, matérialisme' },
      { name: 'La Maison Dieu', meaning: 'Révélation soudaine, changement radical' },
      { name: 'L\'Étoile', meaning: 'Espoir, inspiration, guidance divine' },
      { name: 'La Lune', meaning: 'Illusions, subconscient, intuition' },
      { name: 'Le Soleil', meaning: 'Joie, succès, vitalité' },
      { name: 'Le Jugement', meaning: 'Éveil spirituel, renaissance, pardon' },
      { name: 'Le Monde', meaning: 'Accomplissement, réussite, cycle complet' }
    ]
  },
  angels: {
    title: 'Oracle des Anges',
    description: 'Connectez-vous avec vos guides angéliques pour recevoir leurs messages d\'amour',
    cards: [
      { name: 'Archange Michel', meaning: 'Protection divine, courage et force' },
      { name: 'Archange Gabriel', meaning: 'Messages divins, créativité et communication' },
      { name: 'Archange Raphaël', meaning: 'Guérison physique et émotionnelle' },
      { name: 'Archange Uriel', meaning: 'Sagesse divine et illumination' },
      { name: 'Ange Gardien', meaning: 'Protection personnelle et guidance' },
      { name: 'Ange de l\'Amour', meaning: 'Relations harmonieuses et amour inconditionnel' },
      { name: 'Ange de la Paix', meaning: 'Sérénité intérieure et calme' },
      { name: 'Ange de la Prospérité', meaning: 'Abondance et réussite matérielle' },
      { name: 'Ange de la Guérison', meaning: 'Rétablissement et bien-être' },
      { name: 'Ange de la Sagesse', meaning: 'Connaissance spirituelle et discernement' },
      { name: 'Ange de la Joie', meaning: 'Bonheur et optimisme' },
      { name: 'Ange de la Foi', meaning: 'Confiance en l\'univers et espoir' },
      { name: 'Ange de la Créativité', meaning: 'Inspiration artistique et innovation' },
      { name: 'Ange de la Purification', meaning: 'Nettoyage énergétique et renouveau' },
      { name: 'Ange de la Compassion', meaning: 'Empathie et bienveillance' },
      { name: 'Ange de la Transformation', meaning: 'Changements positifs et évolution' },
      { name: 'Ange de l\'Abondance', meaning: 'Richesse spirituelle et matérielle' },
      { name: 'Ange de la Libération', meaning: 'Liberté des peurs et limitations' },
      { name: 'Ange de la Gratitude', meaning: 'Reconnaissance et appréciation' },
      { name: 'Ange de la Manifestation', meaning: 'Réalisation des rêves et projets' },
      { name: 'Ange de l\'Harmonie', meaning: 'Équilibre dans tous les aspects de la vie' },
      { name: 'Ange de la Nouvelle Vie', meaning: 'Nouveaux commencements et renaissance' }
    ]
  },
  runes: {
    title: 'Runes Nordiques',
    description: 'L\'ancienne sagesse des Vikings vous révèle votre chemin de guerre et de victoire',
    cards: [
      { name: 'Fehu', meaning: 'Richesse, prospérité, nouveau départ financier' },
      { name: 'Uruz', meaning: 'Force brute, santé, transformation' },
      { name: 'Thurisaz', meaning: 'Défense, protection, force destructrice' },
      { name: 'Ansuz', meaning: 'Communication divine, inspiration, sagesse' },
      { name: 'Raidho', meaning: 'Voyage, mouvement, progression' },
      { name: 'Kenaz', meaning: 'Connaissance, créativité, illumination' },
      { name: 'Gebo', meaning: 'Don, échange, partenariat' },
      { name: 'Wunjo', meaning: 'Joie, bonheur, harmonie' },
      { name: 'Hagalaz', meaning: 'Disruption, changement forcé, purification' },
      { name: 'Nauthiz', meaning: 'Nécessité, contrainte, leçon karmique' },
      { name: 'Isa', meaning: 'Glace, stagnation, patience' },
      { name: 'Jera', meaning: 'Récolte, cycles, récompense' },
      { name: 'Eihwaz', meaning: 'Endurance, protection, connexion spirituelle' },
      { name: 'Perthro', meaning: 'Mystère, destin, forces cachées' },
      { name: 'Algiz', meaning: 'Protection divine, connexion aux guides' },
      { name: 'Sowilo', meaning: 'Succès, victoire, énergie solaire' },
      { name: 'Tiwaz', meaning: 'Victoire, justice, sacrifice honorable' },
      { name: 'Berkano', meaning: 'Croissance, fertilité, nouveau cycle' },
      { name: 'Ehwaz', meaning: 'Mouvement, progrès, partenariat' },
      { name: 'Mannaz', meaning: 'Humanité, soi, intelligence' },
      { name: 'Laguz', meaning: 'Eau, intuition, émotions' },
      { name: 'Ingwaz', meaning: 'Fertilité masculine, énergie créatrice' },
      { name: 'Dagaz', meaning: 'Éveil, transformation, nouveau jour' },
      { name: 'Othala', meaning: 'Héritage, propriété, tradition familiale' }
    ]
  }
};

export const zodiacSigns: ZodiacSign[] = [
  { name: 'Bélier', symbol: '♈', startDate: { month: 3, day: 21 }, endDate: { month: 4, day: 19 } },
  { name: 'Taureau', symbol: '♉', startDate: { month: 4, day: 20 }, endDate: { month: 5, day: 20 } },
  { name: 'Gémeaux', symbol: '♊', startDate: { month: 5, day: 21 }, endDate: { month: 6, day: 20 } },
  { name: 'Cancer', symbol: '♋', startDate: { month: 6, day: 21 }, endDate: { month: 7, day: 22 } },
  { name: 'Lion', symbol: '♌', startDate: { month: 7, day: 23 }, endDate: { month: 8, day: 22 } },
  { name: 'Vierge', symbol: '♍', startDate: { month: 8, day: 23 }, endDate: { month: 9, day: 22 } },
  { name: 'Balance', symbol: '♎', startDate: { month: 9, day: 23 }, endDate: { month: 10, day: 22 } },
  { name: 'Scorpion', symbol: '♏', startDate: { month: 10, day: 23 }, endDate: { month: 11, day: 21 } },
  { name: 'Sagittaire', symbol: '♐', startDate: { month: 11, day: 22 }, endDate: { month: 12, day: 21 } },
  { name: 'Capricorne', symbol: '♑', startDate: { month: 12, day: 22 }, endDate: { month: 1, day: 19 } },
  { name: 'Verseau', symbol: '♒', startDate: { month: 1, day: 20 }, endDate: { month: 2, day: 18 } },
  { name: 'Poissons', symbol: '♓', startDate: { month: 2, day: 19 }, endDate: { month: 3, day: 20 } }
];

export function getZodiacSign(month: number, day: number): ZodiacSign | undefined {
  return zodiacSigns.find(sign => {
    if (sign.startDate.month === sign.endDate.month) {
      return month === sign.startDate.month && day >= sign.startDate.day && day <= sign.endDate.day;
    } else {
      return (month === sign.startDate.month && day >= sign.startDate.day) ||
             (month === sign.endDate.month && day <= sign.endDate.day);
    }
  });
}