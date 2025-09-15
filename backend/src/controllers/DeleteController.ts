import { Request, Response } from 'express';
import DeleteManager from '../models/Manager/DeleteManager';
import validateExistence from '../utils/ValidateExistence';

/**
 * 🇬🇧 The DeleteController is responsible for handling requests related to roles.
 * 🇫🇷 Le DeleteController est responsable de la gestion des requêtes liées aux rôles.
 */
const DeleteController = {
  /**
   * 🇬🇧 Delete a user.
   * 🇫🇷 Supprimer un utilisateur.
   *
   * @param req - The request object.
   * @param res - The response object.
   *
   * @returns A message indicating the success of the operation.
   */
  deleteUser: async (req: Request, res: Response) => {
    try {
      const userId: string = validateExistence(req.params.id);
      await DeleteManager.deleteUser(userId);
      res.status(200).send({ message: 'Utilisateur supprimé avec succès.' });
    } catch (error) {
      console.error("Erreur lors de la suppression de l'utilisateur :", error);
      res.status(500).send({ message: 'Erreur interne du serveur.' });
    }
  },

  /**
   * 🇬🇧 Delete an activity.
   * 🇫🇷 Supprimer une activité.
   *
   * @param req - The request object.
   * @param res - The response object.
   *
   * @returns A message indicating the success of the operation (error code 200 if successful, 500 otherwise).
   */
  deleteActivity: async (req: Request, res: Response) => {
    try {
      const activityId: string = validateExistence(req.params.id);
      await DeleteManager.deleteActivity(activityId);
      res.status(200).send({ message: 'Activité supprimée avec succès.' });
    } catch (error) {
      console.error("Erreur lors de la suppression de l'activité :", error);
      res.status(500).send({ message: 'Erreur interne du serveur.' });
    }
  },

  /**
   * 🇬🇧 Delete a participant.
   * 🇫🇷 Supprimer un participant.
   *
   * @param req - The request object.
   * @param res - The response object.
   *
   * @returns A message indicating the success of the operation.
   */
  deleteParticipant: async (req: Request, res: Response) => {
    try {
      const participantId: string = validateExistence(req.params.id);
      await DeleteManager.deleteParticipant(participantId);
      res.status(200).send({ message: 'Participant supprimé avec succès.' });
    } catch (error) {
      console.error('Erreur lors de la suppression du participant :', error);
      res.status(500).send({ message: 'Erreur interne du serveur.' });
    }
  },
};

export = DeleteController;
