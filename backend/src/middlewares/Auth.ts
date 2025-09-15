import argon2 from 'argon2';
import jwt, {
  JsonWebTokenError,
  JwtPayload,
  NotBeforeError,
  Secret,
  TokenExpiredError,
} from 'jsonwebtoken';
import { NextFunction, Request, Response } from 'express';
import ExpiredSessionTokenManager from '../models/Manager/ExpiredSessionTokenManager';
import validateExistence from '../utils/ValidateExistence';
import { ExpiredSessionTokenModel } from '../models/SchemaTable/ExpiredSessionTokenModel';
import { IUser } from '../models/SchemaTable/UsersModel';

/**
 * 🇬🇧 Interface for the custom request body. Contains the properties that can be present in the request body.
 * Should be updated as the same time as the CustomRequest interface.
 * 🇫🇷 Interface pour le corps de la requête personnalisée. Contient les propriétés qui peuvent être présentes dans le corps de la requête.
 * Doit être mis à jour en même temps que l'interface CustomRequest.
 */
interface CustomRequestBody {
  username?: string;
  password?: string;
  remember?: boolean;
  title?: string;
}

/**
 * 🇬🇧 Interface for the custom request. Extends the Express Request interface with the custom request body.
 * Should be updated as the same time as the CustomRequestBody interface.
 * 🇫🇷 Interface pour la requête personnalisée. Étend l'interface de requête Express avec le corps de requête personnalisé.
 * Doit être mis à jour en même temps que l'interface CustomRequestBody.
 */
interface CustomRequest extends Request {
  body: CustomRequestBody;
  user: CustomRequestBody & { _id?: string; role?: string };
}

const SECRET_KEY: jwt.Secret | undefined = process.env.SECRET_JWT;

/**
 * 🇬🇧 Options for password hashing with Argon2.
 * The raw option is set to false by default.
 * 🇫🇷 Options pour le hachage de mot de passe avec Argon2.
 * L'option raw est définie sur false par défaut.
 */
const hashingOptions: argon2.Options & { raw?: false | undefined } = {
  type: argon2.argon2id,
  memoryCost: 2 ** 16,
  timeCost: 5,
  parallelism: 1,
};

/**
 * 🇬🇧 Hash the password with Argon2 before creating a user.
 * 🇫🇷 Hachez le mot de passe avec Argon2 avant de créer un utilisateur.
 *
 * @remarks
 * 🇬🇧 This middleware hashes the password in the request body before creating a user.
 * The hashed password is then stored in the request body.
 * The next function in the middleware chain is called after the password is hashed.
 * If an error occurs during the hashing process, a 500 status code is sent in the response.
 * 🇫🇷 Ce middleware hache le mot de passe dans le corps de la requête avant de créer un utilisateur.
 * Le mot de passe haché est ensuite stocké dans le corps de la requête.
 * La fonction suivante dans la chaîne middleware est appelée après le hachage du mot de passe.
 * Si une erreur se produit pendant le processus de hachage, un code d'état 500 est envoyé dans la réponse.
 *
 * @param req - The request object.
 * @param res - The response object.
 * @param next - The next function in the middleware chain.
 */
const hashPassword = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    (req as CustomRequest).body.password = await argon2.hash(
      validateExistence((req as CustomRequest).body.password),
      hashingOptions
    );
    next();
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
  }
};

/**
 * 🇬🇧 Verify the password entered during login.
 * 🇫🇷 Vérifiez le mot de passe saisi lors de la connexion.
 *
 * @remarks
 * 🇬🇧 This middleware verifies the password entered in the request body during login.
 * It does so by comparing the entered password with the hashed password stored in the user object.
 * If the passwords match, a JWT token is created and sent in the response.
 * If the passwords do not match, a 401 status code is sent in the response.
 * If an error occurs during the verification process, a 500 status code is sent in the response.
 * 🇫🇷 Ce middleware vérifie le mot de passe saisi dans le corps de la requête lors de la connexion.
 * Il le fait en comparant le mot de passe saisi avec le mot de passe haché stocké dans l'objet utilisateur.
 * Si les mots de passe correspondent, un jeton JWT est créé et envoyé dans la réponse.
 * Si les mots de passe ne correspondent pas, un code d'état 401 est envoyé dans la réponse.
 * Si une erreur se produit pendant le processus de vérification, un code d'état 500 est envoyé dans la réponse.
 *
 * @param req - The request object.
 * @param res - The response object.
 */
const verifyPassword = async (req: Request, res: Response) => {
  try {
    const isVerified: boolean = await argon2.verify(
      validateExistence((req as CustomRequest).user.password),
      validateExistence((req as CustomRequest).body.password)
    );

    if (isVerified) {
      const payload: { sub: string | undefined } = {
        sub: (req as CustomRequest).user._id,
      };
      const token: string = jwt.sign(payload, validateExistence(SECRET_KEY), {
        expiresIn: '72h',
      });
      res.status(200).send({
        authToken: token,
        user: (req as CustomRequest).user,
        message: 'Connexion réussie',
      });
      console.info(token);
    } else {
      res.status(401).send('Mot de passe incorrect');
    }
  } catch (error) {
    console.error('Erreur lors de la vérification du mot de passe :', error);
    res.sendStatus(500);
  }
};

// FR Middleware pour vérifier le jeton JWT
// GB Middleware to verify the JWT token
/**
 * 🇬🇧 Verify the JWT token in the request header.
 * 🇫🇷 Vérifiez le jeton JWT dans l'en-tête de la requête.
 *
 * @remarks
 * 🇬🇧 This middleware verifies the JWT token in the request header.
 * If the token is valid, the user object is added to the request object.
 * The next function in the middleware chain is called after the token is verified.
 * If the token is invalid, a 401 status code is sent in the response.
 * If an error occurs during the verification process, a 500 status code is sent in the response.
 * If the token is expired, a 401 status code is sent in the response.
 * If the token is not of the 'Bearer' type, a 401 status code is sent in the response.
 * If the token is found in the expiredSessionToken table, a 401 status code is sent in the response.
 * 🇫🇷 Ce middleware vérifie le jeton JWT dans l'en-tête de la requête.
 * Si le jeton est valide, l'objet utilisateur est ajouté à l'objet de requête.
 * La fonction suivante dans la chaîne middleware est appelée après la vérification du jeton.
 * Si le jeton est invalide, un code d'état 401 est envoyé dans la réponse.
 * Si une erreur se produit pendant le processus de vérification, un code d'état 500 est envoyé dans la réponse.
 * Si le jeton est expiré, un code d'état 401 est envoyé dans la réponse.
 * Si le jeton n'est pas du type 'Bearer', un code d'état 401 est envoyé dans la réponse.
 * Si le jeton est trouvé dans la table expiredSessionToken, un code d'état 401 est envoyé dans la réponse.
 *
 * @param req - The request object.
 * @param res - The response object.
 * @param next - The next function in the middleware chain.
 *
 * @returns An empty object or the response object.
 */
const verifyToken = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // console.log('📡 verifyToken called, req :',req);
    // console.log('📡 verifyToken called, req.headers.authorization :',req.headers);
    const authHeader: string | undefined = req.headers.authorization;

    if (!authHeader) {
      return res
        .status(401)
        .send("Vous n'avez pas d'autorisation de voir cette ressource");
    }

    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).send({
        message: "Le header Authorization n'est pas du type 'Bearer'",
      });
    }

    const token: string = authHeader.replace(/^Bearer\s+/, '');

    const result: ExpiredSessionTokenModel | null =
      await ExpiredSessionTokenManager.getExpiredSessionTokenByToken(token);

    if (result) {
      // && result.length > 0??
      return res
        .status(401)
        .send('Session expirée. Veuillez vous reconnecter.');
    }

    await new Promise<void>((resolve, reject) => {
      jwt.verify(
        token,
        SECRET_KEY as Secret,
        (
          error: JsonWebTokenError | NotBeforeError | TokenExpiredError | null,
          decoded: JwtPayload | string | undefined
        ): void => {
          if (error) {
            console.error('Erreur de vérification du jeton JWT :', error);
            reject(new Error('Non autorisé'));
          } else if (decoded === undefined) {
            // Type guard to check if decoded is not undefined
            reject(new Error('Decoded token is undefined'));
          } else if (typeof decoded === 'object' && 'sub' in decoded) {
            // Ensure decoded is an object and has the property 'sub'
            (req as CustomRequest).user = {
              _id: decoded.sub,
              role: decoded.role as string,
            }; // Safely access properties
            resolve();
          } else {
            reject(new Error('Invalid token payload'));
          }
        }
      );
    });

    next();
    return {};
  } catch (error) {
    console.error(error);
    return res.status(500).send('Erreur lors de la vérification du jeton');
  }
};

/**
 * 🇬🇧 Check if the user has the required role.
 * 🇫🇷 Vérifiez si l'utilisateur a le rôle requis.
 *
 * @param requiredRole - The role required to access the resource.
 *
 * @returns A middleware function that checks if the user has the required role.
 */
const checkRole = (requiredRole: IUser['roleApp']) => {
  /**
   * 🇬🇧 Middleware function to check if the user has the required role.
   * 🇫🇷 Fonction middleware pour vérifier si l'utilisateur a le rôle requis.
   *
   * @param req - The request object.
   * @param res - The response object.
   * @param next - The next function in the middleware chain.
   *
   * @returns The next function in the middleware chain or a 403 status code in the response.
   */
  return (req: Request, res: Response, next: NextFunction) => {
    if (
      (req as CustomRequest).user &&
      (req as CustomRequest).user.role === requiredRole
    ) {
      next();
    } else {
      res
        .status(403)
        .send("Accès interdit: vous n'avez pas les permissions nécessaires.");
    }
  };
};

/**
 * 🇬🇧 Add the expired token to the expiredSessionToken table.
 * 🇫🇷 Ajoutez le jeton expiré à la table expiredSessionToken.
 *
 * @remarks
 * 🇬🇧 This middleware adds the token to the expiredSessionToken table.
 * The next function in the middleware chain is called after the token is added.
 * If an error occurs during the process, a 500 status code is sent in the response.
 * 🇫🇷 Ce middleware ajoute le jeton à la table expiredSessionToken.
 * La fonction suivante dans la chaîne middleware est appelée après l'ajout du jeton.
 * Si une erreur se produit pendant le processus, un code d'état 500 est envoyé dans la réponse.
 *
 * @param req - The request object.
 * @param res - The response object.
 * @param next - The next function in the middleware chain.
 */
const expiredSessionToken = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // FR Récupérer le jeton de l'en-tête de la requête
    // GB Retrieve the token from the request header
    const token: string = validateExistence(req.headers.authorization).replace(
      /^Bearer\s+/,
      ''
    );

    // FR Utiliser le gestionnaire pour créer le jeton dans la base de données
    // GB Use the manager to create the token in the database
    await ExpiredSessionTokenManager.createToken({ jwtToken: token });

    // FR Appeler la fonction suivante dans la chaîne middleware
    // GB Call the next function in the middleware chain
    next();
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
  }
};

export {
  hashPassword,
  verifyPassword,
  verifyToken,
  checkRole,
  expiredSessionToken,
};
