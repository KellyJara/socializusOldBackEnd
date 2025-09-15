// FR Importation du module mongoose pour la gestion de MongoDB
// GB Importation of the mongoose module for MongoDB management
import mongoose from 'mongoose';

// FR Importation du module dotenv pour la gestion des variables d'environnement
// GB Importation of the dotenv module for environment variable management
import 'dotenv/config';

// Importation des gestionnaires de modèles
// Import of model managers
import UsersManager from './Manager/UsersManager';
import OrganisersRatingsManager from './Manager/OrganiserRatingsManager';
import ActivityManager from './Manager/ActivityManager';
import ExpiredSessionTokenManager from './Manager/ExpiredSessionTokenManager';

// FR Connexion à la base de données MongoDB à l'aide de l'URL fournie dans les variables d'environnement
// GB Connection to the MongoDB database using the URL provided in the environment variables
// Define an interface that extends the existing NodeJS.ProcessEnv
// to include the DATABASE_URL environment variable
interface ProcessEnvExtended extends NodeJS.ProcessEnv {
  DATABASE_URL: string;
}

// Use a type assertion to tell TypeScript that process.env
// now matches the extended interface
const { DATABASE_URL }: ProcessEnvExtended = process.env as ProcessEnvExtended;

mongoose
  .connect(DATABASE_URL)
  .then(() => console.info('Connected to MongoDB'))
  // eslint-disable-next-line unicorn/prefer-top-level-await
  .catch((error) => console.error('Could not connect to MongoDB', error));

// FR Registre des gestionnaires de modèles
// GB Registry of model managers
interface Models {
  user: UsersManager;
  organisersRatings: OrganisersRatingsManager;
  activity: ActivityManager;
  expiredSessionToken: ExpiredSessionTokenManager;
}

// Initialisation des gestionnaires de modèles
// Initialization of model managers
const models: Models = {
  user: new UsersManager(),
  organisersRatings: new OrganisersRatingsManager(),
  activity: new ActivityManager(),
  expiredSessionToken: new ExpiredSessionTokenManager(),
};

// ... Ajoutez d'autres gestionnaires selon vos besoins ...
// ... Add other managers as needed ...

/**
 * 🇬🇧 Capitalize the first letter of a string.
 * 🇫🇷 Mettre en majuscule la première lettre d'une chaîne de caractères.
 *
 * @param str - The string to capitalize.
 *
 * @returns The string with the first letter capitalized.
 *
 * @example
 * firstLetterToUppercase('hello'); // Returns 'Hello'
 */
function firstLetterToUppercase(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * 🇬🇧 Proxy handler to customize error messages when accessing undefined models.
 * 🇫🇷 Gestionnaire de proxy pour personnaliser les messages d'erreur lors de l'accès à des modèles non définis.
 *
 * @param target - The target object.
 * @param property - The property to access.
 *
 * @returns The property value if it exists.
 *
 * @throws ReferenceError
 * If the property does not exist.
 */
const handler: ProxyHandler<Models> = {
  get(target: Models, property: string) {
    if (property in target) {
      return target[property as keyof Models];
    }

    throw new ReferenceError(
      `Model "${property}" is not defined. Did you create ${firstLetterToUppercase(
        property
      )}Manager.js and register it in backend/src/models/index.js?`
    );
  },
};

// Exportation d'un proxy pour gérer l'accès aux gestionnaires de modèles
// Export a proxy to handle access to model managers
export = new Proxy(models, handler);
