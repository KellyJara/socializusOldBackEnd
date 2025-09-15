import express, { Router } from 'express';
import multer from 'multer';
import UsersController from '../controllers/UsersControllers';
import compressAndUploadProfileImage from '../middlewares/CompressAndUploadProfileImage';

import {
  hashPassword,
  verifyPassword,
  verifyToken,
  expiredSessionToken,
} from '../middlewares/Auth';

// Utilisation de memoryStorage pour stocker les fichiers en mémoire
const storage: multer.StorageEngine = multer.memoryStorage();
const upload: multer.Multer = multer({ storage });
const router: Router = express.Router();

// Routes accessibles sans authentification
router.post('/verifyExistingEmail', UsersController.verifyExistingEmail);
router.post('/verifySponsorshipCode', UsersController.verifySponsorshipCode);
router.post('/verifyUserName', UsersController.verifyExistingUserName);
router.post('/getUsersWithSameUsername', UsersController.getUsersWithSameBaseUsername)
router.post('/login', UsersController.login, verifyPassword);

// Route pour la création d'un utilisateur, nécessitant potentiellement des étapes spécifiques avant l'authentification
router.post(
  '/users',
  upload.single('profileImage'),
  compressAndUploadProfileImage,
  hashPassword,
  UsersController.createUser
);

router.post('/reset-password', UsersController.resetPassword);
router.get('/users/:userId/status', verifyToken, UsersController.getUserStatus);

// Appliquer le middleware d'authentification seulement aux routes nécessitant une authentification
router.get('/users', verifyToken, UsersController.getAllUsers);
router.get('/users/:id', verifyToken, UsersController.getUser);
router.get('/users/:userId/details', verifyToken, UsersController.getDetails);
router.get('/users/:userId/basics', verifyToken, UsersController.getBasics);

// post pour récupérer tous les details attendees plus rapidement
router.post('/users/details', verifyToken, UsersController.getUserDetailsByIds);

router.post('/users/:id/addFriend', verifyToken, UsersController.addFriend);

router.get(
  '/users/:userId/friendBirthdays',
  verifyToken,
  UsersController.checkFriendBirthdays
);

router.post(
  '/users/:id/updatePoints',
  verifyToken,
  UsersController.updatePoints
);

router.put(
  '/users/:id',
  verifyToken,
  upload.single('profileImage'),
  compressAndUploadProfileImage,
  UsersController.updateUser
);
router.put(
  '/users/:id/profileImage',
  verifyToken,
  upload.single('profileImage'),
  compressAndUploadProfileImage,
  UsersController.updateUserProfileImage
);
router.delete('/users/:id', verifyToken, UsersController.deleteUser);

// Route pour récupérer les points d'un utilisateur
router.get('/users/:id/points', UsersController.getPoints);

router.get('/users/:id/sponsorshipCount', UsersController.getSponsorshipCount);

// Pour la route logout, vous pourriez vouloir vérifier l'authentification avant de traiter la déconnexion
router.get('/logout', verifyToken, expiredSessionToken, UsersController.logout);

// Routes pour gérer le shadow ban
router.put(`/users/shadow-ban/:id`, UsersController.shadowBanUser);
router.put(`/users/un-ban/:id`, UsersController.unBanUser);
// Fr Route pour mettre à jour les points d'un utilisateur en fonction de sa participation à une activité
// Gb Route to update user points based on activity participation
router.post('/users/:userId/:updatePoints', UsersController.updateUserPointsActivity);

router.post(
  '/users/:action/:userId/:otherUserId',
  verifyToken,
  UsersController.blockOrUnblockUser
);



export default router;
