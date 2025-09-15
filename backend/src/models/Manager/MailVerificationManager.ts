import { ObjectId } from 'mongoose';
import {
  MailVerification,
  MailVerificationModel,
} from '../SchemaTable/MailVerificationModel';

/**
 * 🇬🇧 Manager class for mail verification entries. Contains CRUD static methods to manage mail verification entries.
 * 🇫🇷 Classe de gestion pour les entrées de vérification de courrier. Contient des méthodes statiques CRUD pour gérer les entrées de vérification de courrier.
 */
const MailVerificationManager = {
  /**
   * 🇬🇧 Create a new mail verification entry.
   * 🇫🇷 Crée une nouvelle entrée de vérification de courrier.
   *
   * @param email - The email address to verify.
   * @param verificationCode - The verification code to associate with the email.
   *
   * @returns The created mail verification entry.
   */
  async createVerificationEntry({
    email,
    verificationCode,
  }: {
    email: MailVerificationModel['email'];
    verificationCode: MailVerificationModel['verificationCode'];
  }): Promise<MailVerificationModel> {
    const expiresAt: Date = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours from now
    const verificationEntry = new MailVerification({
      email, // Ajout de l'email pour associer le code de vérification à l'utilisateur
      verificationCode,
      expiresAt,
    });
    await verificationEntry.save();
    return verificationEntry;
  },

  /**
   * 🇬🇧 Verify a user's email address using a verification code.
   * 🇫🇷 Vérifiez l'adresse e-mail d'un utilisateur en utilisant un code de vérification.
   *
   * @param verificationCode - The verification code to check.
   *
   * @returns The mail verification entry with the specified verification code, or null if not found or expired.
   */
  async verifyUser(
    verificationCode: string
  ): Promise<MailVerificationModel | null> {
    return MailVerification.findOne({
      verificationCode,
      expiresAt: { $gt: new Date() }, // Vérifier que le code n'a pas expiré
    });
  },

  /**
   * 🇬🇧 Delete a mail verification entry by its ID.
   * 🇫🇷 Supprime une entrée de vérification de courrier par son ID.
   *
   * @param id - The ID of the mail verification entry to delete.
   */
  async deleteVerificationEntry(id: ObjectId) {
    await MailVerification.findByIdAndDelete(id);
  },
};

export = MailVerificationManager;
