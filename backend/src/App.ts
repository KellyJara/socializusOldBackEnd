import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import path from 'node:path';

import makeApiMiddleware from 'api-express-exporter';

// Debug purposes (shows all HTTP requests with responses)
import morganBody from 'morgan-body';
import bodyParser from 'body-parser';


// Routes
import MailVerificationRoutes from './routes/MailVerificationRoutes';
import PhoneVerificationRoutes from './routes/PhoneVerificationRoutes';
import UsersRoutes from './routes/UsersRoutes';
import OrganisersRatingsRouter from './routes/OrganisersRatingsRoutes';
import ActivityRouters from './routes/ActivityRoutes';
import RoleRoutes from './routes/RoleRoutes'; // Ajout des routes pour les rôles

import './models'; // A ne pas retirer

export const app: Express = express();

// must parse body before morganBody as body will be logged
app.use(bodyParser.json());

// hook morganBody to express app in terminal
// morganBody(app, { logAllReqHeader: true, maxBodyLength: 5000 });

// Health check endpoint
app.get('/health', (_req: Request, res: Response): void => {
  res.status(200).send('Healthy');
});

// Métriques
app.use(makeApiMiddleware());

// Origins autorisés
let allowedOrigins: RegExp[] = [
  /localhost:\d{4,5}$/,
  /^https:\/\/maps\.app\.goo\.gl\//,
  /^http:\/\/localhost:8080\/https%3A%2F%2Fmaps\.app\.goo\.gl/,
];

if (process.env.CORS_ORIGINS) {
  const originsRegex: RegExp[] = process.env.CORS_ORIGINS.split(',').map(
    (origin: string) => new RegExp(origin)
  );

  allowedOrigins = [...allowedOrigins, ...originsRegex];
}

const GOOGLE_MAPS_API_KEY = process.env.GOOGLE_MAPS_API_KEY;

const corsConfig: { maxAge: number; credentials: boolean; origin: RegExp[] } = {
  origin: allowedOrigins,
  maxAge: 86_400,
  credentials: true,
};

app.use(cors(corsConfig));
app.use(express.json());



/**
 * Récupère les coordonnées GPS d'une adresse fournie par Google Maps.
 */

app.get('/api/maps', async (req: Request, res: Response): Promise<Response> => {
  const url: string | undefined =
    typeof req.query.url === 'string' ? req.query.url : undefined;

  try {
    if (!url) {
      console.error('URL non fournie');
      return res.status(500).send('URL non fournie');
    }

    const response = await fetch(url, {
      method: 'GET',
      redirect: 'follow', // Suivre les redirections
    });
    const finalUrl: string = response.url || '';
    const parts: string | undefined = finalUrl.split('@')[1];

    if (!parts) {
      return res.status(500).send('Coordonnées introuvables');
    }

    // On récupére seulement les deux premières coordonnées (lati) et
    const coords: string[] = parts.split(',').slice(0, 2);
    console.log('coords:', coords, typeof coords);

    // Vérifie si les coordonnées sont bien définies
    if (coords.length < 2 || isNaN(Number(coords[0])) || isNaN(Number(coords[1]))) {
      return res.status(500).send('Coordonnées incomplètes');
    }

    // if (
    //   coords.length < 2 ||
    //   coords[0] !== typeof 'string' ||
    //   coords[1] !== typeof 'string'
    // ) {
    //   return res.status(500).send('Coordonnées incomplètes');
    // }
    // Ensure coords are strings and not undefined
    const lat: string | undefined = coords[0];
    const lng: string | undefined = coords[1];

    console.log('coords:', coords, typeof coords);

    return res.status(200).json({ lat, lng });
  } catch (error) {
    console.error('Erreur lors de la requête à Google Maps:', error);
    return res.status(500).send('Erreur serveur');
  }
});


// 🇫🇷 Récupère des suggestions d'adresse à partir d'une adresse proposée 
// 🇬🇧 Retrieves address suggestions from a proposed address

app.get('/api/maps/suggestions', async (req: Request, res: Response): Promise<Response> => {
  // 1Récupération du paramètre `input`
  const input: string | undefined = typeof req.query.input === 'string' ? req.query.input : undefined;

  try {
    // Vérification si `input` est fourni
    if (!input) {
      console.error('Paramètre "input" non fourni');
      return res.status(400).json({ error: 'Le paramètre "input" est requis' });
    }

    // Encodage de l'input pour éviter les erreurs d'URL
    const encodedInput = encodeURIComponent(input);

    // Requête vers l'API Google Maps
    const url = `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodedInput}&key=${GOOGLE_MAPS_API_KEY}&language=en`;

    const response = await fetch(url, {
      method: 'GET',
      redirect: 'follow', // Suivre les redirections
    });

    // Vérification de la réponse de Google Maps
    if (!response.ok) {
      console.error('Erreur Google Maps API:', response.statusText);
      return res.status(500).json({ error: 'Erreur lors de la récupération des suggestions' });
    }

    // Conversion de la réponse en JSON
    const data = await response.json();

    // Vérification du statut de la réponse Google
    if (data.status !== 'OK') {
      console.error('Google Maps API a retourné une erreur:', data.status);
      return res.status(400).json({ error: 'Erreur Google Maps API', details: data });
    }

    // Extraction des suggestions
    const suggestions = data.predictions.map((place: { description: string; place_id: string; structured_formatting?: { main_text?: string; secondary_text?: string } }) => ({
      description: place.description,
      place_id: place.place_id,
      main_text: place.structured_formatting?.main_text,
      secondary_text: place.structured_formatting?.secondary_text,
    }));

    // Retourne les suggestions en JSON
    return res.status(200).json(suggestions);
  } catch (error) {
    console.error('Erreur lors de la récupération des suggestions d\'adresse:', error);
    return res.status(500).json({ error: 'Erreur serveur' });
  }
});

// 🇫🇷 Récupérer la localisation à partir d'une adresse 
// 🇬🇧 Retrieve location from address

app.get('/api/maps/details', async (req: Request, res: Response): Promise<Response> => {
  const placeId: string | undefined = req.query.placeid ? String(req.query.placeid) : undefined;

  try {
    // Vérification si `placeId` est fourni
    if (!placeId) {
      console.error('Paramètre "placeid" non fourni');
      return res.status(400).json({ error: 'Le paramètre "placeid" est requis' });
    }

    const encodedPlaceId = encodeURIComponent(placeId);

    // Construction de l'URL de l'API Google Maps
    const url = `https://maps.googleapis.com/maps/api/place/details/json?placeid=${encodedPlaceId}&key=${GOOGLE_MAPS_API_KEY}&language=en`;

    console.log('URL de l\'API Google Maps:', url);

    // Requête vers l'API Google Maps
    const response = await fetch(url);

    // Vérification de la réponse de Google Maps
    if (!response.ok) {
      console.error('Erreur Google Maps API:', response.statusText);
      return res.status(500).json({ error: 'Erreur lors de la récupération des détails de l\'adresse' });
    }

    // Conversion de la réponse en JSON
    const data = await response.json();

    // Vérification du statut de la réponse Google Maps
    if (data.status !== 'OK') {
      console.error('Google Maps API a retourné une erreur:', data.status);
      return res.status(400).json({ error: 'Erreur Google Maps API', details: data });
    }

    // Extraire les informations pertinentes dans la structure demandée
    const { formatted_address, geometry, address_components, url: googleMapsUrl } = data.result;

    // Extraire la latitude et la longitude de geometry.location
    const latitude = geometry.location.lat;
    const longitude = geometry.location.lng;

    // Retourner les informations au format demandé
    return res.status(200).json({
      formatted_address,
      geometry: {
        location: {
          lat: latitude,
          lng: longitude
        }
      },
      address_components,
      url: googleMapsUrl || ''
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des détails d\'adresse:', error);
    return res.status(500).json({ error: 'Erreur serveur' });
  }
});

// eslint-disable-next-line unicorn/prefer-module
app.use(express.static(path.join(__dirname, '../public')));

// Routes

app.use(MailVerificationRoutes);
app.use(PhoneVerificationRoutes);
app.use(UsersRoutes);
app.use(ActivityRouters);
app.use(OrganisersRatingsRouter);
app.use(RoleRoutes); // Utilisation des routes pour les rôles
