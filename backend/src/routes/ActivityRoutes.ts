import express, { Router } from 'express';
import multer from 'multer';
import compressAndUploadActivityImage from '../middlewares/CompressAndUploadActivityImage';
import ActivityController from '../controllers/ActivityController';
import { verifyToken } from '../middlewares/Auth';

const storage: multer.StorageEngine = multer.memoryStorage();
const upload: multer.Multer = multer({ storage });

const router: Router = express.Router();

router.use(verifyToken);

router.post(
  '/activities',
  upload.single('activityImage'),
  compressAndUploadActivityImage,
  ActivityController.createActivity
);

router.put(
  '/activitieOne/:id',
  upload.single('activityImage'),
  compressAndUploadActivityImage,
  ActivityController.updateActivityOne
);

router.put('/activities/recurring/:id/:repeatGroupId', 
  upload.single('activityImage'),
  compressAndUploadActivityImage,
  ActivityController.updateRepeatActivity);

router.get('/activities', ActivityController.getAllActivities);
router.get('/activities/non-shadow', ActivityController.getNonShadowActivities);
router.get('/activities/:id', ActivityController.getActivity);
router.put('/activities/:id', ActivityController.updateActivity);
router.delete('/activities/:id', ActivityController.deleteActivity);
router.delete('/activities/recurring/:id',ActivityController.deleteAllRecurringActivities);

// Route pour gerer le participation
router.post('/activities/:id/participate', ActivityController.joinActivity);
router.delete('/activities/:id/participate', ActivityController.leaveActivity);

// Route pour gerer les Co Organisers
router.post('/activities/:id/co-organizers', ActivityController.addCoOrganizer);
router.post(
  '/activities/:id/co-organizers/approve',
  ActivityController.approveCoOrganizers
);

router.post(
  '/activities/:id/waiting-list/approve',
  ActivityController.approveWaitingListUsers
);

// Routes pour gérer le shadow ban
router.put(`/activities/shadow-ban/:id`, ActivityController.shadowBanActivity);
router.put(`/activities/un-ban/:id`, ActivityController.unBanActivity);



export default router;
