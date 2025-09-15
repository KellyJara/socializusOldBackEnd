import axios from 'axios';
import sharp from 'sharp';
import 'dotenv/config';
import validateExistence from '../utils/ValidateExistence';

/**
 * 🇬🇧 Interface for the image payload. Contains the name and base64 of the image.
 * 🇫🇷 Interface pour la charge utile de l'image. Contient le nom et le base64 de l'image.
 */
interface ImagePayload {
  name: string;
  base64: string;
}

/**
 * 🇬🇧 Helper method to compress and upload an image.
 * 🇫🇷 Méthode auxiliaire pour compresser et télécharger une image.
 *
 * @remarks
 * 🇬🇧 This method compresses and uploads an image to the server.
 * The middleware sends an error response if an error occurs during the compression or upload of the image.
 * It is used by the {@link compressAndUploadProfileImage} and {@link compressAndUploadActivityImage} middlewares.
 * 🇫🇷 Cette méthode compresse et télécharge une image sur le serveur.
 * Le middleware envoie une réponse d'erreur si une erreur se produit lors de la compression ou du téléchargement de l'image.
 * Elle est utilisée par les middlewares {@link compressAndUploadProfileImage} et {@link compressAndUploadActivityImage}.
 *
 * @param file - The file to compress and upload.
 * @param name - The name of the image.
 *
 * @returns The link of the uploaded image.
 */
export const compressAndUploadImage = async (
  file: Express.Multer.File,
  name: string
): Promise<string> => {
  // Compression de l'image
  const compressedBuffer = await sharp(file.buffer)
    .resize(500) // Redimensionner à 500px de largeur
    .jpeg({ quality: 20 }) // Définir la qualité à 20%
    .toBuffer();

  // Conversion de l'image compressée en base64
  const imageBase64: string = compressedBuffer.toString('base64');
  // Construction du nom de l'image
  const imageName: string = `${name}-${Date.now()}-${file.originalname}`;
  // Préparation de la payload de l'image
  const imagePayload: ImagePayload = {
    name: imageName,
    base64: `data:image/jpeg;base64,${imageBase64}`,
  };
  // Envoi de l'image compressée à l'API de téléchargement
  const response: axios.AxiosResponse<
    Record<string, string>,
    string
  > = await axios.post(
    validateExistence(process.env.IMAGE_UPLOAD_URL),
    imagePayload
  );

  return response.data.link as string;
};
