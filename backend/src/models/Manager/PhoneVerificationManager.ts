import {
  PhoneVerification,
  PhoneVerificationModel,
} from '../SchemaTable/PhoneVerificationModel';
import { ObjectIdString } from './AbstractManager';

/**
 * 🇬🇧 Manager class for phone verifications. Contains CRUD static methods to manage phone verifications.
 * 🇫🇷 Classe de gestion pour les vérifications de téléphone. Contient des méthodes statiques CRUD pour gérer les vérifications de téléphone.
 */
const PhoneVerificationManager = {
  /**
   * 🇬🇧 Create a new phone verification entry.
   * 🇫🇷 Crée une nouvelle entrée de vérification de téléphone.
   *
   * @param phoneNumber - The phone number to verify.
   * @param verificationCode - The verification code to associate with the phone number.
   *
   * @returns The created phone verification entry.
   */
  async createVerificationEntry({
    phoneNumber,
    verificationCode,
  }: {
    phoneNumber: PhoneVerificationModel['phoneNumber'];
    verificationCode: PhoneVerificationModel['verificationCode'];
  }) {
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours from now
    const verificationEntry = new PhoneVerification({
      phoneNumber,
      verificationCode,
      expiresAt,
    });

    await verificationEntry.save();
    return verificationEntry;
  },

  /**
   * 🇬🇧 Verify a user's phone number using a verification code.
   * 🇫🇷 Vérifiez le numéro de téléphone d'un utilisateur en utilisant un code de vérification.
   *
   * @param verificationCode - The verification code to check.
   *
   * @returns The phone verification entry with the specified verification code, or null if not found or expired.
   */
  async verifyUser(
    verificationCode: Pick<PhoneVerificationModel, 'verificationCode'>
  ) {
    return PhoneVerification.findOne({
      verificationCode,
      expiresAt: { $gt: new Date() },
    });
  },

  /**
   * 🇬🇧 Delete a phone verification entry by its ID.
   * 🇫🇷 Supprime une entrée de vérification de téléphone par son ID.
   *
   * @param id - The ID of the phone verification entry to delete.
   */
  async deleteVerificationEntry(id: ObjectIdString) {
    await PhoneVerification.findByIdAndDelete(id);
  },
};

export = PhoneVerificationManager;
