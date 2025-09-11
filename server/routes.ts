import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // put application routes here
  // prefix all routes with /api

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  // Route pour récupérer l'horoscope du jour (GET et POST pour compatibilité)
  const horoscopeHandler = async (req: any, res: any) => {
    try {
      const { sign } = req.params;
      
      // Validation du signe zodiacal
      const validSigns = ['aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo', 
                         'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces'];
      
      if (!validSigns.includes(sign.toLowerCase())) {
        return res.status(400).json({ error: 'Signe zodiacal invalide' });
      }

      // Générer un horoscope personnalisé local
      const horoscope = generateDailyHoroscope(sign.toLowerCase());
      
      res.json(horoscope);
    } catch (error) {
      console.error('Erreur horoscope:', error);
      res.status(500).json({ error: 'Impossible de récupérer l\'horoscope du jour' });
    }
  };

  app.get('/api/horoscope/:sign', horoscopeHandler);
  app.post('/api/horoscope/:sign', horoscopeHandler);

  // Fonction pour générer des horoscopes personnalisés
  function generateDailyHoroscope(sign: string) {
    const today = new Date();
    const dateOptions: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    const currentDate = today.toLocaleDateString('fr-FR', dateOptions);
    
    // Base de données d'horoscopes par signe
    const horoscopes: Record<string, any> = {
      aries: {
        descriptions: [
          "Votre énergie débordante attire toutes les bonnes opportunités aujourd'hui. C'est le moment de foncer vers vos objectifs avec confiance.",
          "Mars vous donne un courage extraordinaire pour surmonter tous les obstacles. Vos initiatives seront couronnées de succès.",
          "Votre charisme naturel ouvre toutes les portes aujourd'hui. N'hésitez pas à prendre les devants dans vos projets."
        ],
        moods: ["Énergique", "Confiant", "Déterminé", "Passionné"],
        colors: ["Rouge", "Orange vif", "Bordeaux", "Corail"],
        compatibility: ["Lion, Sagittaire", "Gémeaux, Verseau", "Balance, Lion"]
      },
      taurus: {
        descriptions: [
          "La stabilité que vous recherchez se manifeste enfin dans votre vie. Profitez de cette période de sérénité pour savourer les plaisirs simples.",
          "Vénus vous apporte douceur et harmonie dans vos relations. C'est un jour parfait pour cultiver l'amour et l'amitié.",
          "Votre patience et votre persévérance portent leurs fruits. Les résultats de vos efforts passés se concrétisent aujourd'hui."
        ],
        moods: ["Paisible", "Sensuel", "Stable", "Généreux"],
        colors: ["Vert émeraude", "Rose tendre", "Beige doré", "Terre de Sienne"],
        compatibility: ["Vierge, Capricorne", "Cancer, Poissons", "Scorpion, Vierge"]
      },
      gemini: {
        descriptions: [
          "Votre curiosité naturelle vous mène vers de merveilleuses découvertes. Restez ouvert aux nouvelles rencontres et aux idées innovantes.",
          "Mercure stimule votre intelligence et votre créativité. C'est le jour idéal pour communiquer, écrire ou apprendre quelque chose de nouveau.",
          "Votre adaptabilité est votre plus grand atout aujourd'hui. Embrassez les changements avec enthousiasme."
        ],
        moods: ["Curieux", "Communicatif", "Vif", "Sociable"],
        colors: ["Jaune citron", "Bleu ciel", "Argent", "Lavande"],
        compatibility: ["Balance, Verseau", "Bélier, Lion", "Sagittaire, Balance"]
      },
      cancer: {
        descriptions: [
          "Votre intuition est particulièrement développée aujourd'hui. Suivez votre cœur, il vous guidera vers les bonnes décisions.",
          "La Lune illumine votre sensibilité et renforce vos liens familiaux. C'est un moment privilégié pour exprimer vos sentiments.",
          "Votre bienveillance naturelle attire les confidences et renforce vos amitiés. Vous êtes un refuge pour ceux qui vous entourent."
        ],
        moods: ["Émotionnel", "Protecteur", "Intuitif", "Tendre"],
        colors: ["Blanc nacré", "Bleu océan", "Argent lunaire", "Rose pâle"],
        compatibility: ["Scorpion, Poissons", "Taureau, Vierge", "Capricorne, Scorpion"]
      },
      leo: {
        descriptions: [
          "Votre rayonnement naturel éblouit votre entourage. C'est votre moment de gloire, profitez-en pour briller de mille feux.",
          "Le Soleil vous donne une confiance inébranlable. Vos projets créatifs et vos initiatives personnelles sont favorisés.",
          "Votre générosité et votre chaleur humaine vous valent l'admiration de tous. Vous inspirez et motivez ceux qui vous entourent."
        ],
        moods: ["Rayonnant", "Généreux", "Créatif", "Majestueux"],
        colors: ["Or", "Orange solaire", "Jaune impérial", "Rouge royal"],
        compatibility: ["Bélier, Sagittaire", "Gémeaux, Balance", "Verseau, Bélier"]
      },
      virgo: {
        descriptions: [
          "Votre perfectionnisme et votre attention aux détails vous mènent vers l'excellence. Chaque effort sera récompensé.",
          "Mercure affine votre sens critique et votre capacité d'analyse. C'est le moment idéal pour organiser et planifier vos projets.",
          "Votre serviabilité et votre dévouement touchent profondément votre entourage. Vos conseils sont précieux et recherchés."
        ],
        moods: ["Méthodique", "Serviable", "Précis", "Sage"],
        colors: ["Beige naturel", "Vert olive", "Gris perle", "Bleu marine"],
        compatibility: ["Taureau, Capricorne", "Cancer, Scorpion", "Poissons, Taureau"]
      },
      libra: {
        descriptions: [
          "Vénus vous inspire l'harmonie et la beauté dans tous vos projets. C'est un jour parfait pour cultiver l'art et l'esthétique.",
          "Votre diplomatie naturelle résout tous les conflits avec élégance. Vous êtes un médiateur né et apprécié de tous.",
          "L'équilibre que vous recherchez se manifeste dans tous les domaines de votre vie. Savourez cette période de sérénité."
        ],
        moods: ["Harmonieux", "Raffiné", "Diplomatique", "Équilibré"],
        colors: ["Rose pastel", "Bleu ciel", "Vert menthe", "Ivoire"],
        compatibility: ["Gémeaux, Verseau", "Lion, Sagittaire", "Bélier, Gémeaux"]
      },
      scorpio: {
        descriptions: [
          "Votre intensité et votre magnétisme attirent les opportunités exceptionnelles. Plongez dans vos passions avec détermination.",
          "Pluton transforme votre vie de manière positive. Embrassez les changements profonds qui s'offrent à vous.",
          "Votre intuition perçante révèle des vérités cachées. Utilisez cette clairvoyance pour prendre les bonnes décisions."
        ],
        moods: ["Intense", "Mystérieux", "Passionné", "Transformateur"],
        colors: ["Rouge bordeaux", "Noir profond", "Pourpre", "Grenat"],
        compatibility: ["Cancer, Poissons", "Vierge, Capricorne", "Taureau, Cancer"]
      },
      sagittarius: {
        descriptions: [
          "Jupiter élargit vos horizons et vous ouvre de nouveaux chemins. C'est le moment idéal pour voyager ou explorer de nouvelles philosophies.",
          "Votre optimisme contagieux inspire et motive votre entourage. Votre vision positive attire la chance et le succès.",
          "Votre soif d'aventure vous mène vers des expériences enrichissantes. Osez sortir de votre zone de confort."
        ],
        moods: ["Aventurier", "Optimiste", "Philosophe", "Libre"],
        colors: ["Bleu turquoise", "Violet royal", "Orange mandarine", "Vert forêt"],
        compatibility: ["Bélier, Lion", "Balance, Verseau", "Gémeaux, Bélier"]
      },
      capricorn: {
        descriptions: [
          "Saturne récompense votre patience et votre travail acharné. Vos efforts passés portent enfin leurs fruits de manière spectaculaire.",
          "Votre sens des responsabilités et votre maturité vous valent le respect et la reconnaissance. Vous inspirez confiance.",
          "Votre détermination inébranlable vous mène vers vos objectifs les plus ambitieux. Rien ne peut arrêter votre ascension."
        ],
        moods: ["Ambitieux", "Responsable", "Persévérant", "Sage"],
        colors: ["Gris anthracite", "Marron chocolat", "Vert foncé", "Bleu nuit"],
        compatibility: ["Taureau, Vierge", "Scorpion, Poissons", "Cancer, Taureau"]
      },
      aquarius: {
        descriptions: [
          "Uranus stimule votre originalité et votre innovation. Vos idées révolutionnaires changent positivement votre environnement.",
          "Votre vision futuriste et votre humanisme vous positionnent comme un leader visionnaire. Vous inspirez le progrès.",
          "Votre indépendance d'esprit vous libère des conventions limitantes. Suivez votre voie unique avec confiance."
        ],
        moods: ["Visionnaire", "Indépendant", "Humaniste", "Original"],
        colors: ["Bleu électrique", "Argent métallique", "Turquoise", "Violet"],
        compatibility: ["Gémeaux, Balance", "Sagittaire, Bélier", "Lion, Gémeaux"]
      },
      pisces: {
        descriptions: [
          "Neptune exalte votre sensibilité artistique et votre compassion. Votre créativité touche profondément ceux qui vous entourent.",
          "Votre empathie naturelle vous connecte aux émotions des autres. Vous êtes un guérisseur né avec un don précieux.",
          "Votre intuition vous guide vers des révélations spirituelles importantes. Faites confiance à votre sagesse intérieure."
        ],
        moods: ["Intuitif", "Compassionnel", "Artistique", "Spirituel"],
        colors: ["Bleu océan", "Vert aqua", "Violet mystique", "Blanc perle"],
        compatibility: ["Cancer, Scorpion", "Capricorne, Taureau", "Vierge, Cancer"]
      }
    };

    const signData = horoscopes[sign];
    if (!signData) {
      throw new Error('Signe non trouvé');
    }

    // Sélection aléatoire basée sur la date
    const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);
    const descIndex = dayOfYear % signData.descriptions.length;
    const moodIndex = dayOfYear % signData.moods.length;
    const colorIndex = dayOfYear % signData.colors.length;
    const compatIndex = dayOfYear % signData.compatibility.length;
    
    // Génération du chiffre porte-bonheur basé sur la date
    const luckyNumber = (dayOfYear % 50) + 1;

    return {
      sign: sign,
      date: getSignDateRange(sign),
      description: signData.descriptions[descIndex],
      mood: signData.moods[moodIndex],
      luckyNumber: luckyNumber.toString(),
      luckyColor: signData.colors[colorIndex],
      compatibility: signData.compatibility[compatIndex],
      currentDate: currentDate
    };
  }

  // Fonction pour obtenir la période du signe
  function getSignDateRange(sign: string): string {
    const ranges: Record<string, string> = {
      aries: "21 mars - 19 avril",
      taurus: "20 avril - 20 mai", 
      gemini: "21 mai - 20 juin",
      cancer: "21 juin - 22 juillet",
      leo: "23 juillet - 22 août",
      virgo: "23 août - 22 septembre",
      libra: "23 septembre - 22 octobre",
      scorpio: "23 octobre - 21 novembre",
      sagittarius: "22 novembre - 21 décembre",
      capricorn: "22 décembre - 19 janvier",
      aquarius: "20 janvier - 18 février",
      pisces: "19 février - 20 mars"
    };
    return ranges[sign] || "";
  }

  const httpServer = createServer(app);

  return httpServer;
}
