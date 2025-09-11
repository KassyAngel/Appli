import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // put application routes here
  // prefix all routes with /api

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  // Route pour récupérer l'horoscope du jour
  app.post('/api/horoscope/:sign', async (req, res) => {
    try {
      const { sign } = req.params;
      
      // Validation du signe zodiacal
      const validSigns = ['aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo', 
                         'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces'];
      
      if (!validSigns.includes(sign.toLowerCase())) {
        return res.status(400).json({ error: 'Signe zodiacal invalide' });
      }

      // Appel API Aztro pour récupérer l'horoscope
      const response = await fetch(`https://aztro.sameerkumar.website/?sign=${sign.toLowerCase()}&day=today`, {
        method: 'POST'
      });

      if (!response.ok) {
        throw new Error('Erreur lors de la récupération de l\'horoscope');
      }

      const horoscopeData = await response.json();
      
      // Structurer la réponse
      const horoscope = {
        sign: sign,
        date: horoscopeData.date_range,
        description: horoscopeData.description,
        mood: horoscopeData.mood,
        luckyNumber: horoscopeData.lucky_number,
        luckyColor: horoscopeData.color,
        compatibility: horoscopeData.compatibility,
        currentDate: horoscopeData.current_date
      };

      res.json(horoscope);
    } catch (error) {
      console.error('Erreur horoscope:', error);
      res.status(500).json({ error: 'Impossible de récupérer l\'horoscope du jour' });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
