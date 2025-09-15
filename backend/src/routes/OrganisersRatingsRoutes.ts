import express, { Router } from 'express';
import OrganisersRatingsController from '../controllers/OrganiserRatingsController';
import { verifyToken } from '../middlewares/Auth';

const router: Router = express.Router();

// FR Mur d'authentification - Tout ce qui suit nécessite un utilisateur authentifié
// GB Authentication wall - Everything below requires an authenticated user
router.use(verifyToken);

// FR Route pour créer une évaluation
// GB Route to create a rating
router.post('/organiserRatings', OrganisersRatingsController.createRating);

// FR Route pour obtenir toutes les évaluations
// GB Route to get all ratings
router.get('/organiserRatings', OrganisersRatingsController.getAllRatings);

// FR Route pour obtenir une évaluation spécifique par son ID
// GB Route to get a specific rating by its ID
router.get('/organiserRatings/:id', OrganisersRatingsController.getRating);

// FR Route pour mettre à jour une évaluation
// GB Route to update a rating
router.put('/organiserRatings/:id', OrganisersRatingsController.updateRating);

// FR Route pour supprimer une évaluation
// GB Route to delete a rating
router.delete(
  '/organiserRatings/:id',
  OrganisersRatingsController.deleteRating
);

export default router;
