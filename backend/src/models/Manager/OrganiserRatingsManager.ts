/**
 * 🇬🇧 The OrganisersRatingsManager.js file is a dedicated manager for handling organiser ratings. It serves as an interface
 * between the application and the MongoDB database, providing generic methods to perform CRUD operations (Create, Read, Update, Delete)
 * on the OrganiserRating entity. By using this manager, the application code can create, retrieve, update, and delete organiser ratings
 * without manually writing each MongoDB query. This simplifies the code, enhances readability, and offers an abstraction that facilitates
 * maintenance and scalability of the application.
 *
 * 🇫🇷 Le fichier OrganisersRatingsManager.js est un gestionnaire (manager) dédié à la manipulation des évaluations
 * d'organisateurs. Il sert d'interface entre l'application et la base de données MongoDB, fournissant des méthodes
 * génériques pour effectuer des opérations CRUD (Create, Read, Update, Delete) sur l'entité OrganiserRating.
 * En utilisant ce gestionnaire, le code de l'application peut créer, récupérer, mettre à jour et supprimer des évaluations
 * d'organisateurs sans avoir à écrire manuellement chaque requête MongoDB. Cela simplifie le code, améliore la lisibilité,
 * et offre une abstraction qui facilite la maintenance et l'évolutivité de l'application.
 */

import { UpdateQuery } from 'mongoose';
import {
  OrganiserRating,
  OrganisersRatingsModel,
} from '../SchemaTable/OrganisersRatingsModel';
import { AbstractManager, ObjectIdString } from './AbstractManager';

/**
 * 🇬🇧 Manager class for organiser ratings. Contains CRUD static methods to manage organiser ratings.
 * 🇫🇷 Classe de gestion pour les évaluations d'organisateurs. Contient des méthodes statiques CRUD pour gérer les évaluations d'organisateurs.
 */
class OrganisersRatingsManager extends AbstractManager<OrganisersRatingsModel> {
  constructor() {
    super(OrganiserRating);
  }

  /**
   * 🇬🇧 Create a new organiser rating.
   * 🇫🇷 Crée une nouvelle évaluation d'organisateur.
   *
   * @param ratingData - The data for the organiser rating.
   *
   * @returns The created organiser rating.
   */
  static async createRating(ratingData: OrganisersRatingsModel) {
    const newRating = new OrganiserRating(ratingData);
    await newRating.save();
    return newRating;
  }

  /**
   * 🇬🇧 Get an organiser rating by its ID.
   * 🇫🇷 Obtenez une évaluation d'organisateur par son ID.
   *
   * @param ratingId - The ID of the organiser rating to get.
   *
   * @returns The organiser rating with the specified ID.
   */
  static async getRatingById(ratingId: ObjectIdString) {
    return OrganiserRating.findById(ratingId);
  }

  /**
   * 🇬🇧 Get all organiser ratings.
   * 🇫🇷 Obtenez toutes les évaluations d'organisateurs.
   *
   * @returns All organiser ratings.
   */
  static async getAllRatings() {
    return OrganiserRating.find({});
  }

  /**
   * 🇬🇧 Update an organiser rating by its ID.
   * 🇫🇷 Mettre à jour une évaluation d'organisateur par son ID.
   *
   * @param ratingId - The ID of the organiser rating to update.
   * @param updateData - The data to update in the organiser rating.
   *
   * @returns The updated organiser rating.
   */
  static async updateRatingById(
    ratingId: ObjectIdString,
    updateData: UpdateQuery<OrganisersRatingsModel>
  ) {
    return OrganiserRating.findByIdAndUpdate(ratingId, updateData, {
      new: true,
    });
  }

  /**
   * 🇬🇧 Delete an organiser rating by its ID.
   * 🇫🇷 Supprime une évaluation d'organisateur par son ID.
   *
   * @param ratingId - The ID of the organiser rating to delete.
   *
   * @returns The deleted organiser rating.
   */
  static async deleteRatingById(ratingId: ObjectIdString) {
    return OrganiserRating.findByIdAndDelete(ratingId);
  }
}

export = OrganisersRatingsManager;
