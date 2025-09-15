import axios from 'axios';
import 'dotenv/config';
import validateExistence from '../utils/ValidateExistence';

// Fonction pour supprimer une image du serveur de stockage
/**
 * 🇬🇧 Middleware to delete an image from the storage server.
 * 🇫🇷 Middleware pour supprimer une image du serveur de stockage.
 *
 * @param imageUrl - The URL of the image to delete.
 *
 * @returns The response from the server.
 */
export const deleteImage = async (imageUrl: string) => {
  try {
    // Envoyer la requête de suppression à l'API
    await axios.post(validateExistence(process.env.IMAGE_DELETE_URL), {
      imageUrl,
    });
    console.info('Image précédente supprimée avec succès.');
  } catch (error) {
    console.error(
      "Erreur lors de la suppression de l'image précédente :",
      error
    );
  }
};
