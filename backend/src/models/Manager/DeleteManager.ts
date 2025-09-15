import { User } from '../SchemaTable/UsersModel';
import { Activity } from '../SchemaTable/ActivityModel';

/**
 * 🇬🇧 Manager class for deletion. Contains static methods to manage deletion of users, or activities.
 * 🇫🇷 Classe de gestion pour les suppressions. Contient des méthodes statiques pour gérer la suppression d'utilisateurs ou d'activités..
 */
const DeleteManager = {
  /**
   * 🇬🇧 Delete a user by their ID.
   * 🇫🇷 Supprime un utilisateur par son ID.
   *
   * @param userId - The ID of the user to delete.
   *
   * @throws Error
   * If an error occurs while deleting the user.
   */
  async deleteUser(userId: string) {
    try {
      await User.findByIdAndDelete(userId);
    } catch (error) {
      throw new Error(
        `Erreur lors de la suppression de l'utilisateur: ${
          (error as Error).message
        }`
      );
    }
  },

  /**
   * 🇬🇧 Delete an activity by its ID.
   * 🇫🇷 Supprime une activité par son ID.
   *
   * @param activityId - The ID of the activity to delete.
   *
   * @throws Error
   * If an error occurs while deleting the activity.
   */
  async deleteActivity(activityId: string) {
    try {
      await Activity.findByIdAndDelete(activityId);
    } catch (error) {
      throw new Error(
        `Erreur lors de la suppression de l'activité: ${
          (error as Error).message
        }`
      );
    }
  },

  /**
   * 🇬🇧 Delete a participant by their ID.
   * 🇫🇷 Supprime un participant par son ID.
   *
   * @param participantId - The ID of the participant to delete.
   *
   * @throws Error
   * If an error occurs while deleting the participant.
   */
  async deleteParticipant(participantId: string) {
    try {
      await Activity.updateMany({}, { $pull: { participants: participantId } });
    } catch (error) {
      throw new Error(
        `Erreur lors de la suppression du participant: ${
          (error as Error).message
        }`
      );
    }
  },
};

export = DeleteManager;
