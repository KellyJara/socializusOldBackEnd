import express, { Router } from 'express';

import { verifyToken, checkRole } from '../middlewares/Auth';
import DeleteController from '../controllers/DeleteController';

const router: Router = express.Router();

// Routes pour l'admin
router.delete(
  '/users/:id',
  verifyToken,
  checkRole('adminUser'),
  DeleteController.deleteUser
);
router.delete(
  '/activities/:id',
  verifyToken,
  checkRole('adminUser'),
  DeleteController.deleteActivity
);
router.delete(
  '/participants/:id',
  verifyToken,
  checkRole('adminUser'),
  DeleteController.deleteParticipant
);

// Routes pour l'ambassadeur
router.delete(
  '/activities/:id',
  verifyToken,
  checkRole('ambassadorUser'),
  DeleteController.deleteActivity
);
router.delete(
  '/participants/:id',
  verifyToken,
  checkRole('ambassadorUser'),
  DeleteController.deleteParticipant
);

export default router;
