import express, { Router } from 'express';
import PhoneVerificationController from '../controllers/PhoneVerificationController';

const router: Router = express.Router();

// Route to send a verification code to the user's phone
router.post(
  '/sendVerificationPhone',
  PhoneVerificationController.sendVerification
);

// Route to verify the phone with the code
router.post('/verifyPhone', PhoneVerificationController.verifyPhone);

// Route to send a verification code for existing users (password reset)
router.post(
  '/sendVerificationExistingUserPhone',
  PhoneVerificationController.sendVerificationExistingUser
);

// Route to verify the phone with the code for existing users (password reset)
router.post(
  '/verifyPhoneExistingUser',
  PhoneVerificationController.verifyPhoneExistingUser
);

export default router;
