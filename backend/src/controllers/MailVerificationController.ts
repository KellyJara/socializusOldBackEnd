import fs from 'node:fs/promises';
import path from 'node:path';
import jwt from 'jsonwebtoken';
import { Request, Response } from 'express';
import mongoose, { ObjectId } from 'mongoose';
import MailVerificationManager from '../models/Manager/MailVerificationManager';
import UserManager from '../models/Manager/UsersManager';
import { generateVerificationCode } from '../utils/VerifiedMailCode';
import { sendEmail } from '../utils/RequestMailVerification';
import { MailVerificationModel } from '../models/SchemaTable/MailVerificationModel';
import validateExistence from '../utils/ValidateExistence';

interface RequestVerificationBody {
  verificationCode: string;
}

interface RequestMailBody {
  email: string;
}

/**
 * 🇬🇧 Controller for managing email verification.
 * Contains methods for sending and verifying email verification codes.
 * 🇫🇷 Contrôleur pour gérer la vérification d'email.
 * Contient des méthodes pour envoyer et vérifier les codes de vérification d'email.
 */
const MailVerificationController = {
  /**
   * 🇬🇧 Handle the response after sending the email verification code.
   * 🇫🇷 Gère la réponse après l'envoi du code de vérification par email.
   *
   * @remarks
   * 🇬🇧 This method is used to handle the response after sending the email verification code.
   * It creates a verification entry in the database and sends a response to the client.
   * 🇫🇷 Cette méthode est utilisée pour gérer la réponse après l'envoi du code de vérification par email.
   * Elle crée une entrée de vérification dans la base de données et envoie une réponse au client.
   *
   * @param emailSent - The status of the email sent.
   * @param email - The email address to send the verification code.
   * @param verificationCode - The verification code sent to the email address.
   * @param res - The response object.
   *
   * @returns The response to the client.
   */
  async mailSentConfirmation(
    emailSent: boolean,
    email: string,
    verificationCode: string,
    res: Response
  ) {
    console.log('Email sent status:', emailSent);

    if (!emailSent) {
      console.log('Failed to send email');
      return res
        .status(500)
        .json({ error: 'Failed to send verification email.' });
    }

    await MailVerificationManager.createVerificationEntry({
      email,
      verificationCode,
    });
    console.log('Verification entry created');

    return res
      .status(200)
      .json({ message: 'Verification code sent successfully.' });
  },

  /**
   * 🇬🇧 Send a verification code to the user's email address.
   * 🇫🇷 Envoie un code de vérification à l'adresse email de l'utilisateur.
   *
   * @remarks
   * 🇬🇧 This method is used to send a verification code to the user's email address.
   * It generates a verification code, sends an email to the user, and sends a response to the client.
   * 🇫🇷 Cette méthode est utilisée pour envoyer un code de vérification à l'adresse email de l'utilisateur.
   * Elle génère un code de vérification, envoie un email à l'utilisateur et envoie une réponse au client.
   *
   * @param req - The request object.
   * @param res - The response object.
   *
   * @returns The response to the client.
   */
  async sendVerification(req: Request, res: Response) {
    try {
      const { email } = (
        req as Request<
          NonNullable<unknown>,
          NonNullable<unknown>,
          RequestMailBody
        >
      ).body;

      console.log('Received email for verification:', email);
      if (!email) {
        console.log('No email provided');
        return res.status(400).json({ error: 'Email is required.' });
      }

      // Génération du code de vérification
      const verificationCode = generateVerificationCode();
      console.log('Generated verification code:', verificationCode);

      const template = await fs.readFile(
        path.join(
          // eslint-disable-next-line unicorn/prefer-module
          __dirname,
          '/../utils/templates/VerificationCodeEmailTemplate.html'
        ),
        { encoding: 'utf8' }
      );
      console.log('Loaded email template');

      const html: string = template.replace('{{CODE}}', verificationCode);
      const emailSent: boolean = await sendEmail({
        to: email,
        subject: 'Email verification',
        text: `Here is your email verification code: ${verificationCode}`,
        html,
      });

      return await MailVerificationController.mailSentConfirmation(
        emailSent,
        email,
        verificationCode,
        res
      );
    } catch (error) {
      console.error(
        'Error sending verification email for verification:',
        error
      );
      return res.status(500).json({ error: (error as Error).message });
    }
  },

  /**
   * 🇬🇧 Check the verification entry in the database.
   * 🇫🇷 Vérifie l'entrée de vérification dans la base de données.
   *
   * @remarks
   * 🇬🇧 This method is used to check the verification entry in the database.
   * It verifies the user based on the verification code and returns the verification entry.
   * 🇫🇷 Cette méthode est utilisée pour vérifier l'entrée de vérification dans la base de données.
   * Elle vérifie l'utilisateur en fonction du code de vérification et renvoie l'entrée de vérification.
   *
   * @param req - The request object.
   *
   * @returns The verification entry from the database.
   */
  async verificationEntryCheck(
    req: Request<
      NonNullable<unknown>,
      NonNullable<unknown>,
      RequestVerificationBody
    >
  ): Promise<MailVerificationModel | null> {
    const { verificationCode }: { verificationCode: string } = req.body;

    console.log('Received verification code:', verificationCode);
    const verificationEntry: MailVerificationModel | null =
      await MailVerificationManager.verifyUser(verificationCode);
    console.log('Verification entry found:', verificationEntry);

    return verificationEntry;
  },

  /**
   * 🇬🇧 Verify the user's email address.
   * 🇫🇷 Vérifie l'adresse email de l'utilisateur.
   *
   * @remarks
   * 🇬🇧 This method is used to verify the user's email address.
   * It updates the user to be verified and deletes the verification entry from the database.
   * 🇫🇷 Cette méthode est utilisée pour vérifier l'adresse email de l'utilisateur.
   * Elle met à jour l'utilisateur pour qu'il soit vérifié et supprime l'entrée de vérification de la base de données.
   *
   * @param req - The request object.
   * @param res - The response object.
   *
   * @returns The response to the client.
   */
  async verifyEmail(req: Request, res: Response) {
    try {
      const verificationEntry: MailVerificationModel | null =
        await MailVerificationController.verificationEntryCheck(
          req as Request<
            NonNullable<unknown>,
            NonNullable<unknown>,
            RequestVerificationBody
          >
        );

      if (!verificationEntry) {
        console.log('Verification code is invalid or has expired');
        return res
          .status(404)
          .json({ message: 'Verification code is invalid or has expired.' });
      }

      // Mettre à jour l'utilisateur pour qu'il soit vérifié
      await UserManager.updateUserByEmail(verificationEntry.email, {
        isVerified: true,
      });
      console.log('User updated to verified');

      await MailVerificationManager.deleteVerificationEntry(
        verificationEntry._id as ObjectId
      );
      console.log('Verification entry deleted');

      return res.status(200).json({ message: 'Email verified successfully.' });
    } catch (error) {
      console.error('Error while verifying email:', error);
      return res.status(500).json({ error: (error as Error).message });
    }
  },

  /**
   * 🇬🇧 Send a verification code to the user's email address for existing users.
   * 🇫🇷 Envoie un code de vérification à l'adresse email de l'utilisateur pour les utilisateurs existants.
   *
   * @remarks
   * 🇬🇧 This method is used to send a verification code to the user's email address for existing users.
   * It generates a verification code, sends an email to the user, and sends a response to the client.
   * 🇫🇷 Cette méthode est utilisée pour envoyer un code de vérification à l'adresse email de l'utilisateur pour les utilisateurs existants.
   * Elle génère un code de vérification, envoie un email à l'utilisateur et envoie une réponse au client.
   *
   * @param req - The request object.
   * @param res - The response object.
   *
   * @returns The response to the client.
   */
  async sendVerificationExistingUser(req: Request, res: Response) {
    try {
      const { email } = (
        req as Request<
          NonNullable<unknown>,
          NonNullable<unknown>,
          RequestMailBody
        >
      ).body;
      console.log('Received email for existing user verification:', email);

      if (!email) {
        console.log('No email provided');
        return res.status(400).json({ error: 'Email is required.' });
      }

      // Vérifier si l'utilisateur existe
      const user = await UserManager.findUserByEmail(email);
      console.log('User found:', user);

      if (!user) {
        console.log('User not found');
        return res.status(404).json({ error: 'User not found.' });
      }

      const verificationCode = generateVerificationCode();
      console.log('Generated verification code:', verificationCode);

      const template = await fs.readFile(
        path.join(
          // eslint-disable-next-line unicorn/prefer-module
          __dirname,
          '/../utils/templates/VerificationCodeEmailTemplate.html'
        ),
        { encoding: 'utf8' }
      );
      console.log('Loaded email template');

      const html = template.replace('{{CODE}}', verificationCode);
      const emailSent = await sendEmail({
        to: email,
        subject: 'Email verification for password reset',
        text: `Here is your email verification code: ${verificationCode}`,
        html,
      });

      return await MailVerificationController.mailSentConfirmation(
        emailSent,
        email,
        verificationCode,
        res
      );
    } catch (error) {
      console.error(
        'Error sending verification email for existing user:',
        error
      );
      return res.status(500).json({ error: (error as Error).message });
    }
  },

  /**
   * 🇬🇧 Verify the user's email address for existing users.
   * 🇫🇷 Vérifie l'adresse email de l'utilisateur pour les utilisateurs existants.
   *
   * @remarks
   * 🇬🇧 This method is used to verify the user's email address for existing users.
   * It verifies the user based on the verification code, generates a JWT token, and sends a response to the client.
   * 🇫🇷 Cette méthode est utilisée pour vérifier l'adresse email de l'utilisateur pour les utilisateurs existants.
   * Elle vérifie l'utilisateur en fonction du code de vérification, génère un jeton JWT et envoie une réponse au client.
   *
   * @param req - The request object.
   * @param res - The response object.
   *
   * @returns The response to the client.
   */
  async verifyEmailExistingUser(req: Request, res: Response) {
    try {
      const verificationEntry =
        await MailVerificationController.verificationEntryCheck(
          req as Request<
            NonNullable<unknown>,
            NonNullable<unknown>,
            RequestVerificationBody
          >
        );

      if (!verificationEntry) {
        console.log('Verification code is invalid or has expired');
        return res
          .status(404)
          .json({ message: 'Verification code is invalid or has expired.' });
      }

      const user = await UserManager.findUserByEmail(verificationEntry.email);
      console.log('User found:', user);

      if (!user) {
        console.log('User not found');
        return res.status(404).json({ message: 'User not found' });
      }

      const payload: { sub: mongoose.Types.ObjectId } = { sub: user._id };
      const secret: jwt.Secret = validateExistence(process.env.SECRET_JWT);
      const token: string = jwt.sign(payload, secret, {
        expiresIn: '40h',
      });
      console.log('Generated JWT token:', token);

      await MailVerificationManager.deleteVerificationEntry(
        verificationEntry._id as ObjectId
      );
      console.log('Verification entry deleted');

      return res.status(200).json({
        success: true,
        authToken: token,
        user,
        message: 'Email verified successfully.',
      });
    } catch (error) {
      console.error('Error while verifying email:', error);
      return res.status(500).json({ error: (error as Error).message });
    }
  },
};

export = MailVerificationController;
