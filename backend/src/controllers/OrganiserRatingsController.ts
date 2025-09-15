/**
 * 🇬🇧 The OrganisersRatingsController.js file acts as a controller for handling requests related to organiser ratings.
 * It uses OrganisersRatingsManager, which is responsible for coordinating CRUD (Create, Read, Update, Delete) operations
 * on the OrganiserRating entity in the database.
 * The methods in this controller are associated with different actions that the application can perform in relation to
 * organiser ratings, such as creating a new rating, retrieving all ratings, fetching a specific rating by its ID, updating a rating,
 * and deleting a rating.
 * The use of this controller simplifies the management of organiser ratings at the API level by providing clear entry points
 * and delegating business logic to OrganisersRatingsManager. This improves code modularity and facilitates application maintenance.
 *
 * 🇫🇷 Le fichier OrganisersRatingsController.js agit en tant que contrôleur pour la gestion des requêtes liées aux évaluations
 * d'organisateurs. Il utilise le OrganisersRatingsManager, qui est responsable de la coordination des opérations CRUD
 * (Create, Read, Update, Delete) sur l'entité OrganiserRating dans la base de données.
 * Les méthodes de ce contrôleur sont associées aux différentes actions que l'application peut effectuer en relation avec
 * les évaluations d'organisateurs, telles que la création d'une nouvelle évaluation, la récupération de toutes les évaluations,
 * la récupération d'une évaluation spécifique par son ID, la mise à jour d'une évaluation et la suppression d'une évaluation.
 * L'utilisation de ce contrôleur simplifie la gestion des évaluations d'organisateurs au niveau de l'API, en fournissant
 * des points d'entrée clairs et en déléguant la logique métier à OrganisersRatingsManager. Cela améliore la modularité du code
 * et facilite la maintenance de l'application.
 */

import { Request, Response } from 'express';
import OrganisersRatingsManager from '../models/Manager/OrganiserRatingsManager';
import validateExistence from '../utils/ValidateExistence';
import { OrganisersRatingsModel } from '../models/SchemaTable/OrganisersRatingsModel';

/**
 * 🇬🇧 The OrganisersRatingsController is responsible for handling requests related to organiser ratings.
 * 🇫🇷 L'OrganisersRatingsController est responsable pour la gestion des requêtes liées aux évaluations d'organisateurs.
 */
const OrganisersRatingsController = {
  /**
   * 🇬🇧 Create a new organiser rating.
   * 🇫🇷 Crée une nouvelle évaluation d'organisateur.
   *
   * @param req - The request object.
   * @param res - The response object.
   *
   * @returns The new organiser rating.
   */
  createRating: async (req: Request, res: Response) => {
    try {
      const newRating = await OrganisersRatingsManager.createRating(
        req.body as OrganisersRatingsModel
      );
      res.status(201).json(newRating);
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  },

  /**
   * 🇬🇧 Get all organiser ratings.
   * 🇫🇷 Obtient toutes les évaluations d'organisateur.
   *
   * @param _req - The request object.
   * @param res - The response object.
   *
   * @returns All organiser ratings.
   */
  getAllRatings: async (_req: Request, res: Response) => {
    try {
      const ratings = await OrganisersRatingsManager.getAllRatings();
      res.json(ratings);
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  },

  /**
   * 🇬🇧 Get a specific organiser rating by its ID.
   * 🇫🇷 Obtient une évaluation d'organisateur spécifique par son ID.
   *
   * @param req - The request object.
   * @param res - The response object.
   *
   * @returns The organiser rating.
   */
  getRating: async (req: Request, res: Response) => {
    try {
      const rating = await OrganisersRatingsManager.getRatingById(
        validateExistence(req.params.id)
      );
      if (!rating) {
        return res.status(404).json({ error: 'Rating not found' });
      }
      return res.json(rating); // Ajout d'un return ici // Added a return statement here
    } catch (error) {
      return res.status(500).json({ error: (error as Error).message }); // Ajout d'un return ici // Added a return statement here
    }
  },

  /**
   * 🇬🇧 Update an organiser rating.
   * 🇫🇷 Met à jour une évaluation d'organisateur.
   *
   * @param req - The request object.
   * @param res - The response object.
   *
   * @returns The updated organiser rating.
   */
  updateRating: async (req: Request, res: Response) => {
    try {
      const updatedRating = await OrganisersRatingsManager.updateRatingById(
        validateExistence(req.params.id),
        req.body as OrganisersRatingsModel
      );
      res.json(updatedRating);
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  },

  /**
   * 🇬🇧 Delete an organiser rating by its ID.
   * 🇫🇷 Supprime une évaluation d'organisateur par son ID.
   *
   * @param req - The request object.
   * @param res - The response object.
   *
   * @returns A 204 status code if it was successful, else a 500 error code.
   */
  deleteRating: async (req: Request, res: Response) => {
    try {
      await OrganisersRatingsManager.deleteRatingById(
        validateExistence(req.params.id)
      );
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  },
};

export = OrganisersRatingsController;
