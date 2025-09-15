import 'dotenv/config';
import { Request, Response, NextFunction } from 'express';
import { deleteImage } from './DeleteImage';
import { compressAndUploadImage } from './CompressAndUploadImage';

/**
 * 🇬🇧 Extend the Express Request interface to include the profileImage property.
 * 🇫🇷 Étendre l'interface de requête Express pour inclure la propriété profileImage.
 */
interface CustomRequest extends Request {
  user: {
    profileImage: string;
  };
  body: {
    profileImage: string;
    [key: string]: string; // For other properties that might be present in the body
  };
}

/**
 * 🇬🇧 Middleware to compress and upload a profile image.
 * 🇫🇷 Middleware pour compresser et télécharger une image de profil.
 *
 * @param req - The request object.
 * @param res - The response object.
 * @param next - The next middleware function in the stack.
 *
 * @returns The link of the uploaded image.
 */
const compressAndUploadProfileImage = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (req.file) {
    try {
      // Suppression de l'ancienne image si l'utilisateur en avait une
      if (
        (req as CustomRequest).user &&
        (req as CustomRequest).user.profileImage
      ) {
        await deleteImage((req as CustomRequest).user.profileImage);
      }

      // Mise à jour de l'image de profil dans la requête pour les traitements ultérieurs
      (req as CustomRequest).body.profileImage = await compressAndUploadImage(
        req.file,
        'socializus'
      );
      next();
    } catch (error) {
      console.error(
        "Erreur lors de la compression ou du téléchargement de l'image :",
        error
      );
      res.status(500).send("Erreur lors du traitement de l'image");
    }
  } else {
    next(); // Passer au middleware suivant si aucun fichier n'est présent
  }
};

export = compressAndUploadProfileImage;
