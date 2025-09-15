import 'dotenv/config';
import { Request, Response, NextFunction } from 'express';
import { deleteImage } from './DeleteImage';
import { compressAndUploadImage } from './CompressAndUploadImage';

/**
 * Extend the Express Request interface to include the previousActivityImage property.
 */
interface CustomRequest extends Request {
  body: {
    previousActivityImage: string;
    [key: string]: string; // For other properties that might be present in the body
  };
}

// Fonction pour supprimer une image du serveur de stockage
/**
 * 🇬🇧 Middleware to compress and upload an activity image.
 * 🇫🇷 Middleware pour compresser et télécharger une image d'activité.
 *
 * @remarks
 * 🇬🇧 This middleware compresses and uploads an activity image to the server.
 * If the request contains a file, the previous activity image is deleted if it exists and is provided.
 * The activity image is updated in the request for further processing. The middleware passes to the next middleware if no file is present.
 * The middleware sends an error response if an error occurs during the compression or upload of the activity image.
 * 🇫🇷 Ce middleware compresse et télécharge une image d'activité sur le serveur.
 * Si la requête contient un fichier, l'ancienne image d'activité est supprimée si elle existe et est fournie.
 * L'image de l'activité est mise à jour dans la requête pour un traitement ultérieur.
 * Le middleware passe au middleware suivant si aucun fichier n'est présent. Le middleware envoie une réponse d'erreur si une erreur se produit lors de la compression ou du téléchargement de l'image d'activité.
 *
 * @param req - The request object.
 * @param res - The response object.
 * @param next - The next middleware function in the stack.
 */
const compressAndUploadActivityImage = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (req.file) {
    console.log('Uploaded file:', req.file);
    try {
      // Suppression de l'ancienne image d'activité si elle existe et est fournie
      if ((req as CustomRequest).body.previousActivityImage) {
        await deleteImage((req as CustomRequest).body.previousActivityImage);
      }

      // Mise à jour de l'image de l'activité dans la requête pour les traitements ultérieurs
      (req as CustomRequest).body.activityImage = await compressAndUploadImage(
        req.file,
        'activity'
      );
      next();
    } catch (error) {
      console.error(
        "Erreur lors de la compression ou du téléchargement de l'image d'activité :",
        error
      );
      res.status(500).send("Erreur lors du traitement de l'image d'activité");
    }
  } else {
    next(); // Passer au middleware suivant si aucun fichier n'est présent
  }
};

export = compressAndUploadActivityImage;
