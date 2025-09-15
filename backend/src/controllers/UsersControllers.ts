import jwt from 'jsonwebtoken';
import { NextFunction, Request, Response } from 'express';
import { ParamsDictionary, Query } from 'express-serve-static-core';
import { Document, Types } from 'mongoose';
import UsersManager from '../models/Manager/UsersManager';
import ExpiredSessionTokenManager from '../models/Manager/ExpiredSessionTokenManager';
import validateExistence from '../utils/ValidateExistence';
import { DeletedAccountModel } from '../models/SchemaTable/DeletedAccountModel';
import { IUser } from '../models/SchemaTable/UsersModel';
import { stringToObjectId } from '../utils/ObjectIdUtils';
import { ObjectIdString } from '../models/Manager/AbstractManager';
import mongoose from 'mongoose';

interface RequestUserBody extends IUser {
  newPassword?: string;
  userIds?: string[];
  visitorId?: string;
  friendId?: string;
  deleteOptions?: DeletedAccountModel['collection'];
}

interface RequestUserQuery extends Query {}

interface RequestUserParams extends ParamsDictionary {
  userId: string;
}

interface RequestUser
  extends Request<RequestUserParams, RequestUserQuery, RequestUserBody> {
  user?: {
    _id?: Types.ObjectId;
    password?: string;
  };
}

const UsersController = {
  verifyExistingEmail: async (req: RequestUser, res: Response) => {
    try {
      const verifyExistingEmail = await UsersManager.verifyExistingEmail(
        req.body.email
      );
      if (verifyExistingEmail) {
        res.status(200).json({ conflict: true });
      } else {
        res.status(200).json({ conflict: false });
      }
    } catch (error) {
      console.error(
        "Erreur lors de la vérification de l'utilisateur existant :",
        error
      );
      res.status(500).json({ message: 'Internal Server Error' });
    }
  },

  verifyExistingUserName: async (req: RequestUser, res: Response) => {
    try {
      const existingUser = await UsersManager.verifyExistingUserName(
        req.body.userName
      );

      if (existingUser) {
        // Si le nom d'utilisateur existe déjà, renvoie une réponse appropriée
        res.status(400).json({ message: "Le nom d'utilisateur existe déjà." });
      } else {
        // Si le nom d'utilisateur n'existe pas, renvoie une réponse indiquant que c'est bon
        res.status(200).json({ message: "Nom d'utilisateur disponible." });
      }
    } catch (error) {
      console.error(
        "Erreur lors de la vérification de l'utilisateur existant :",
        error
      );
      res.status(500).json({ message: 'Internal Server Error' });
    }
  },

  getUsersWithSameBaseUsername: async (req: RequestUser, res: Response) => {
    try {
      const userNames = await UsersManager.getUsersWithSameBaseUsername(
        req.body.userName
      );
      if (userNames) {
        res
          .status(200)
          .json({ message: "Les noms d'utilisateur ", userNames: userNames });
      } else {
        res.status(400).json({ message: 'Aucun nom trouver' });
      }
    } catch (error) {
      console.error(
        "Erreur lors de la recuperation de l'utilisateur existant :",
        error
      );
      res.status(500).json({ message: 'Internal Server Error' });
    }
  },

  getSponsorshipCount: async (req: Request, res: Response) => {
    try {
      const userId = req.params.id || req.body.memberId;

      if (!userId) {
        return res.status(400).json({ error: 'User ID is required' });
      }

      // Appel à la méthode pour récupérer le nombre de parrainages
      const count = await UsersManager.getSponsorshipCount(userId);

      if (count === undefined) {
        return res.status(404).json({ error: 'User not found' });
      }

      // Retourner le nombre de parrainages
      return res.status(200).json({ sponsorshipCount: count });
    } catch (error) {
      console.error(
        `Error fetching sponsorship count: ${(error as Error).message}`
      );
      return res.status(500).json({ error: 'Internal server error' });
    }
  },

  verifySponsorshipCode: async (req: RequestUser, res: Response) => {
    try {
      const userWithSponsorshipCode = await UsersManager.verifySponsorshipCode(
        req.body.memberId
      );

      if (userWithSponsorshipCode) {
        console.log('User found with memberId:', req.body.memberId);
        // Si un utilisateur avec ce memberId existe, renvoyer isValid: true et l'ID du parrain
        return res
          .status(200)
          .json({ isValid: true, sponsorId: userWithSponsorshipCode._id });
      }

      console.log('No user found with memberId:', req.body.memberId);
      // Si aucun utilisateur avec ce memberId n'existe, renvoyer isValid: false
      return res.status(200).json({ isValid: false });
    } catch (error) {
      console.error(
        'Erreur lors de la vérification du code de parrainage :',
        error
      );
      return res.status(500).json({ message: 'Internal Server Error' });
    }
  },

  login: async (req: RequestUser, res: Response, next: NextFunction) => {
    try {
      const { email } = req.body;
      const { user, password: hashedPassword } = await UsersManager.login(
        email
      );

      if (!user || !hashedPassword) {
        res.status(401).json({ authenticationFailed: true });
        return;
      }

      req.user = user;
      req.user.password = hashedPassword;

      next();
    } catch (error) {
      console.error('Erreur lors de la connexion :', error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  },

  resetPassword: async (req: RequestUser, res: Response) => {
    try {
      const { email, newPassword } = req.body;
      console.log('Received reset password request for:', email);
      const updatedUser = await UsersManager.resetPassword(
        email,
        validateExistence(newPassword)
      );
      if (updatedUser) {
        const payload = { sub: updatedUser._id };
        const token = jwt.sign(
          payload,
          validateExistence(process.env.SECRET_JWT),
          {
            expiresIn: '40h',
          }
        );
        res.status(200).send({
          success: true,
          authToken: token,
          user: updatedUser,
          message: 'Mot de passe réinitialisé avec succès',
        });
      } else {
        res
          .status(404)
          .json({ success: false, message: 'Utilisateur non trouvé' });
      }
    } catch (error) {
      console.error(
        'Erreur lors de la réinitialisation du mot de passe :',
        error
      );
      res
        .status(500)
        .json({ success: false, message: 'Erreur interne du serveur' });
    }
  },

  getUserStatus: async (req: Request, res: Response) => {
    try {
      const { userId } = req.params;
      const user = await UsersManager.getUserById(validateExistence(userId));
      if (!user) {
        return res.status(404).send({ message: 'Utilisateur non trouvé' });
      }
      return res.send({
        userId: user._id,
        status: user.status,
        userName: user.userName,
        lastName: user.lastName,
        firstName: user.firstName,
        profileImage: user.profileImage,
      });
    } catch {
      return res.status(500).send({
        message: "Erreur lors de la récupération du statut de l'utilisateur",
      });
    }
  },

  checkFriendBirthdays: async (req: Request, res: Response) => {
    try {
      const { userId } = req.params;
      const friendsWithBirthday = await UsersManager.checkFriendBirthdays(
        validateExistence(userId)
      );

      if (friendsWithBirthday.length === 0) {
        return res.status(200).json({ message: 'No birthdays today.' });
      }

      return res.status(200).json(friendsWithBirthday);
    } catch (error) {
      console.error('Error checking friend birthdays:', error);
      return res.status(500).json({ message: 'Internal Server Error' });
    }
  },

  createUser: async (req: RequestUser, res: Response) => {
    console.log('Received sponsorId:', req.body.sponsorId);
    try {
      const profileImageUrl = req.body.profileImage || '';

      const userPayload: Omit<IUser, keyof Document> = {
        ...req.body,
        profileImage: profileImageUrl,
        roleApp: 'basicUser',
      };

      const newUser: IUser = await UsersManager.createUser(userPayload);

      const payload = { sub: newUser._id };
      const token = jwt.sign(
        payload,
        validateExistence(process.env.SECRET_JWT),
        {
          expiresIn: '40h',
        }
      );

      return res.status(201).send({
        user: {
          _id: newUser._id,
          email: newUser.email,
          userName: newUser.userName,
          profileImage: profileImageUrl,
        },
        token,
        message: 'Utilisateur créé avec succès et authentifié',
      });
    } catch (error) {
      console.error('Create user error:', error);
      return res.status(400).send((error as Error).message);
    }
  },

  getUser: async (req: RequestUser, res: Response) => {
    try {
      const user = await UsersManager.getUserById(
        validateExistence(req.params.id)
      );

      if (!user) {
        return res.status(404).send();
      }
      return res.send(user);
    } catch (error) {
      return res.status(500).send(error);
    }
  },

  getUserDetailsByIds: async (req: RequestUser, res: Response) => {
    const { userIds } = req.body; // `userIds` devrait être un tableau d'IDs

    try {
      const users = await UsersManager.getUserDetailsByIds(
        validateExistence(userIds)
      );
      res.status(200).json(users);
    } catch (error) {
      console.error('Error fetching user details:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  },

  getDetails: async (req: Request, res: Response) => {
    try {
      const { userId: rawUserId } = req.params;
      const userId = validateExistence(rawUserId);
      const user = await UsersManager.getUserById(userId);

      if (!user) {
        return res.status(404).send('User not found');
      }

      const userDetails = {
        user,
      };

      return res.status(200).json(userDetails);
    } catch (error) {
      console.error('Error fetching user details:', error);
      return res.status(500).send(error);
    }
  },

  getBasics: async (req: Request, res: Response) => {
    try {
      const { userId: rawUserId } = req.params;
      const userId = validateExistence(rawUserId);
      const userBasics = await UsersManager.getBasicInfo(userId);

      if (!userBasics) {
        return res.status(404).send('User not found');
      }

      return res.status(200).json(userBasics);
    } catch (error) {
      console.error('Error fetching user basics:', error);
      return res.status(500).send(error);
    }
  },

  getAllUsers: async (_req: Request, res: Response) => {
    try {
      const users = await UsersManager.getAllUsers();
      res.send(users);
    } catch (error) {
      res.status(500).send(error);
    }
  },

  getUsersInfoForWebSocket: async (
    userIds: ObjectIdString[] | Types.ObjectId[]
  ) => {
    try {
      return await UsersManager.getUsersByIds(userIds); // Ceci est un tableau des infos utilisateurs
    } catch (error) {
      console.error(
        'Erreur lors de la récupération des informations utilisateur :',
        error
      );
      return []; // Retourner un tableau vide ou gérer l'erreur comme nécessaire
    }
  },

  updateUser: async (req: RequestUser, res: Response) => {
    try {
      // Vérifier si l'image a été traitée et mise à jour dans req.body par le middleware
      // const profileImageUrl = req.body.profileImage || '';
      // Exclure l'image de profil des données de mise à jour pour éviter la duplication
      const { profileImage, ...updateData } = req.body;

      // Mise à jour de l'utilisateur avec les nouvelles données
      const updatedUser = await UsersManager.updateUserById(
        validateExistence(req.params.id),
        updateData
      );
      if (!updatedUser) {
        return res.status(404).send('User not found');
      }

      // Réponse avec l'utilisateur mis à jour
      return res.send({
        message: 'User updated successfully',
        user: updatedUser,
      });
    } catch (error) {
      console.error('Error updating user:', error);
      return res.status(500).send('Internal server error');
    }
  },

  getPoints: async (req: RequestUser, res: Response) => {
    try {
      const userPoints = await UsersManager.getPoints(
        validateExistence(req.params.id)
      );

      if (!userPoints) {
        return res.status(404).send('User not found');
      }

      return res.status(200).json(userPoints);
    } catch (error) {
      console.error('Error fetching user points:', error);
      return res.status(500).send('Internal server error');
    }
  },

  updatePoints: async (req: RequestUser, res: Response) => {
    try {
      console.log(`Updating points for user ${req.params.id}`);

      const user = await UsersManager.updatePoints(
        validateExistence(req.params.id, 'User ID not provided.')
      );

      if (!user) {
        console.error(`User not found: ${req.params.id}`);
        return res.status(404).send('User not found');
      }

      console.log(`Points updated successfully for user ${req.params.id}`);
      return res.status(200).send('Points Updated Successfully');
    } catch (error) {
      console.error('Error in updatePoints:', error);
      return res.status(500).send((error as Error).message); // Send the error message
    }
  },

  updateUserProfileImage: async (req: RequestUser, res: Response) => {
    try {
      // Assurez-vous que le middleware a bien traité l'image et mis à jour req.body
      const profileImageUrl = req.body.profileImage;
      if (!profileImageUrl) {
        return res.status(400).send('No profile image provided');
      }

      // Mise à jour spécifique de l'image de profil de l'utilisateur
      const updatedUser = await UsersManager.updateUserById(
        validateExistence(req.params.id),
        {
          profileImage: profileImageUrl,
        }
      );
      if (!updatedUser) {
        return res.status(404).send('User not found');
      }

      // Réponse avec l'utilisateur mis à jour
      return res.send({
        message: 'Profile image updated successfully',
        user: updatedUser,
      });
    } catch (error) {
      console.error('Error updating profile image:', error);
      return res.status(500).send('Internal server error');
    }
  },

  deleteUser: async (req: RequestUser, res: Response) => {
    try {
      const { deleteOptions: rawDeleteOptions } = req.body;
      const deleteOptions = validateExistence(rawDeleteOptions);

      const deletedUser = await UsersManager.deleteUserById(
        validateExistence(req.params.id as string),
        deleteOptions
      );
      if (!deletedUser) {
        return res.status(404).send({ message: 'User not found' });
      }
      // Vous pourriez vouloir personnaliser le message de retour
      return res.status(200).send({ message: 'Account deleted successfully' });
    } catch (error) {
      console.error('Error deleting user account:', error);
      return res.status(500).send({ message: 'Failed to delete account' });
    }
  },

  logout: async (req: RequestUser, res: Response) => {
    try {
      // Vérifiez si req.user est défini
      if (!req.user) {
        return res.status(401).send('Non autorisé');
      }

      // Vérifiez si req.user._id est défini avant d'accéder à la propriété '_id'
      const userId = validateExistence(req.user._id);

      // Assurez-vous que req.headers.authorization est défini avant de l'utiliser
      const userToken: string | undefined = validateExistence(
        req.headers.authorization
      ).replace(/^Bearer\s+/, '');

      if (!userToken) {
        return res.status(401).send('Token non fourni');
      }

      await ExpiredSessionTokenManager.createToken({ jwtToken: userToken });
      const result = await UsersManager.logout(userId);
      return res.status(200).json(result);
    } catch (error) {
      console.error(error);
      return res.status(500).send('Erreur lors de la déconnexion');
    }
  },

  addFriend: async (req: RequestUser, res: Response) => {
    try {
      const userId = req.params.id;
      const { friendId } = req.body;

      const result = await UsersManager.addFriend(
        validateExistence(userId),
        validateExistence(friendId)
      );

      if (!result) {
        return res.status(404).json({ message: 'Utilisateur non trouvé' });
      }

      return res
        .status(200)
        .json({ message: 'AddFriend enregistrée avec succès' });
    } catch (error) {
      console.error('Erreur AddFriend:', error);
      return res.status(500).json({ message: 'Erreur serveur' });
    }
  },

  shadowBanUser: async (req: RequestUser, res: Response) => {
    try {
      const userId = validateExistence(req.params.id, 'User ID not provided.');
      const activity = await UsersManager.shadowBanUser(userId);
      res.status(200).json(activity);
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  },

  unBanUser: async (req: RequestUser, res: Response) => {
    try {
      const userId = validateExistence(req.params.id, 'User ID not provided.');
      const activity = await UsersManager.unBanUser(userId);
      res.status(200).json(activity);
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  },

  /**
   * 🇫🇷 Met à jour les points de l'utilisateur lorsqu'il participe à une activité.
   * 🇬🇧 Updates the user's points when they participate in an activity.
   */
  updateUserPointsActivity: async (req: RequestUser, res: Response) => {
    try {
      console.log('🔍 Params received in controller:', req.params);
      const userId = validateExistence(
        req.params.userId,
        'User ID not provided.'
      );
      const updatePoints = validateExistence(
        req.params.updatePoints,
        'User ID not provided.'
      );
      const result = await UsersManager.updateUserPointsActivity(
        userId,
        updatePoints
      );
      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  },

  blockOrUnblockUser: async (req: RequestUser, res: Response) => {
    try {
      console.log('🔍 Params received in controller:', req.params);
      const action = validateExistence(
        req.params.action,
        'Action not provided.'
      );
      const userId = validateExistence(
        req.params.userId,
        'User ID not provided.'
      );
      const otherUserId = validateExistence(
        req.params.otherUserId,
        'OtherUser ID not provided.'
      );
      console.log(
        `Action: ${action}, UserId: ${userId}, OtherUserId: ${otherUserId}`
      );
      const result = await UsersManager.blockOrUnblockUser(
        action,
        userId,
        otherUserId
      );
      console.log('Action result:', result);
      res.status(200).json(result);
    } catch (error) {
      console.error('Error in blockOrUnblockUser controller:', error);
      res.status(400).json({ error: (error as Error).message });
    }
  },
};

export = UsersController;
