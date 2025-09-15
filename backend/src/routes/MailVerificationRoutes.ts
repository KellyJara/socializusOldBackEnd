import express, { Router } from 'express';
import MailVerificationController from '../controllers/MailVerificationController';

const router: Router = express.Router();

// Route to send a verification code to the user's email
router.post('/sendVerification', MailVerificationController.sendVerification);

// Route to verify the email with the code
router.post('/verifyEmail', MailVerificationController.verifyEmail);

// Route to send a verification code for existing users (password reset)
router.post(
  '/sendVerificationExistingUser',
  MailVerificationController.sendVerificationExistingUser
);

// Route to verify the email with the code for existing users (password reset)
router.post(
  '/verifyEmailExistingUser',
  MailVerificationController.verifyEmailExistingUser
);

export default router;
