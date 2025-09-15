import argon2 from 'argon2';
import mongoose from 'mongoose';
import { Document, ObjectId, Types, UpdateQuery } from 'mongoose';
import { IUser, User } from '../SchemaTable/UsersModel';
import { AbstractManager, ObjectIdString } from './AbstractManager';
import {
  DeletedAccount,
  DeletedAccountModel,
} from '../SchemaTable/DeletedAccountModel';
import validateExistence from '../../utils/ValidateExistence';
import { stringToObjectId } from '../../utils/ObjectIdUtils';
import ActivityManager from './ActivityManager';

/**
 * 🇬🇧 Generates a random 3 digits number.
 * 🇫🇷 Génère un nombre aléatoire à 3 chiffres.
 *
 * @returns 3 digits random number.
 *
 * @example
 * generateRandomNumber(); // 284
 */
const generateRandomNumber = () => Math.floor(100 + Math.random() * 900);

/**
 * 🇬🇧 Generates 2 random uppercase letters.
 * 🇫🇷 Génère 2 lettres majuscules aléatoires.
 *
 * @returns 2 random uppercase letters.
 *
 * @example
 * generateRandomLetters(); // 'JB'
 */
const generateRandomLetters = () =>
  String.fromCodePoint(65 + Math.floor(Math.random() * 26)) +
  String.fromCodePoint(65 + Math.floor(Math.random() * 26));

/**
 * 🇬🇧 Manager class for users. Contains static methods to manage users.
 * 🇫🇷 Classe de gestion pour les utilisateurs. Contient des méthodes statiques pour gérer les utilisateurs.
 */
class UsersManager extends AbstractManager<IUser> {
  constructor() {
    super(User);
  }

  /**
   * 🇬🇧 Create a new user. Increments the sponsor count of the user who sponsored the new user if a sponsor ID is provided.
   * 🇫🇷 Crée un nouvel utilisateur. Incrémente le nombre de parrainages de l'utilisateur qui a parrainé le nouvel utilisateur si un ID de parrain est fourni.
   *
   * @param userData - The data for the user to create.
   *
   * @returns The created user.
   *
   * @throws Error
   * If an error occurs while creating the user.
   */
  static async createUser(userData: Omit<IUser, keyof Document>) {
    try {
      const memberId: string = await this.generateMemberId();

      const userPayload = {
        ...userData,
        memberId,
        roleApp: userData.roleApp || 'basicUser',
      };

      // Création du nouvel utilisateur
      let newUser: IUser = new User(userPayload);
      newUser = await newUser.save();

      // Traitement du parrainage
      if (userData.sponsorId) {
        const pointSponsorship = 250;

        // Mise à jour atomique du parrain
        const updatedSponsor = await User.findByIdAndUpdate(
          userData.sponsorId,
          {
            $push: { sponsoredUsers: newUser._id },
            $inc: { sponsorshipCount: 1, appPoints: pointSponsorship },
          },
          { new: true } // pour obtenir la version mise à jour si besoin
        );

        if (updatedSponsor) {
          console.log(`✅ Sponsor mis à jour :`);
          console.log(
            `- Nouveau compteur de parrainages : ${updatedSponsor.sponsorshipCount}`
          );
          console.log(`- Nouveaux appPoints : ${updatedSponsor.appPoints}`);
        } else {
          console.warn(
            `❌ Sponsor avec l'ID ${userData.sponsorId} introuvable`
          );
        }
      }

      return newUser;
    } catch (error) {
      throw new Error(
        `Erreur lors de la création de l'utilisateur: ${
          (error as Error).message
        }`
      );
    }
  }

  /**
   * 🇬🇧 Get the number of sponsorships for a user.
   * 🇫🇷 Récupère le nombre de parrainages pour un utilisateur.
   *
   * @param userId - L'ID de l'utilisateur.
   *
   * @returns Le nombre de parrainages.
   *
   * @throws Error
   * Si l'utilisateur est introuvable.
   */
  static async getSponsorshipCount(userId: string): Promise<number> {
    try {
      // Recherche de l'utilisateur
      const user = await User.findById(userId).select('sponsorshipCount');

      if (!user) {
        console.error(`Utilisateur avec l'ID ${userId} introuvable`);
        throw new Error(`Utilisateur avec l'ID ${userId} introuvable`);
      }

      console.log(
        `Sponsorship count for user ${userId}: ${user.sponsorshipCount}`
      );
      return user.sponsorshipCount || 0;
    } catch (error) {
      console.error(
        `Erreur lors de la récupération du nombre de parrainages pour ${userId}: ${
          (error as Error).message
        }`
      );
      throw new Error(
        `Erreur lors de la récupération du nombre de parrainages : ${
          (error as Error).message
        }`
      );
    }
  }

  /**
   * 🇬🇧 Fetch the details of multiple users by their IDs.
   * 🇫🇷 Récupère les détails de plusieurs utilisateurs par leurs IDs.
   *
   * @param userIds - The IDs of the users to fetch.
   *
   * @returns The details of the users with the specified IDs.
   *
   * @throws Error
   * If an error occurs while fetching the user details.
   */
  static async getUserDetailsByIds(userIds: ObjectIdString[]) {
    try {
      //GB, take the only necessary details about user and avoid the sensitive data
      //FR, Récuperer que les details necessaire de l'utilisateur et eviter l'envoi de données sensible
      return await User.find({ _id: { $in: userIds } }).select('-password');
    } catch (error) {
      console.error('Error fetching user details:', error);
      throw error;
    }
  }

  /**
   * 🇬🇧 Get the details of a user by their ID.
   * 🇫🇷 Obtenez les détails d'un utilisateur par son ID.
   *
   * @param userId - The ID of the user to fetch.
   *
   * @returns The details of the user with the specified ID.
   */
  static async getUserById(userId: ObjectIdString) {
    return User.findById(userId);
  }

  /**
   * 🇬🇧 Fetches basic info of a user such as their names.
   * 🇫🇷 Récupère les informations de base d'un utilisateur telles que leurs noms.
   *
   * @param userId - The ID of the user to fetch basic info for.
   *
   * @returns The basic info of the user.
   */
  static async getBasicInfo(userId: ObjectIdString) {
    return User.findById(userId).select(
      'userName lastName firstName profileImage status sexe'
    );
  }

  /**
   * 🇬🇧 Find a user by their email.
   * 🇫🇷 Trouvez un utilisateur par son email.
   *
   * @param email - The email of the user to find.
   *
   * @returns The user with the specified email, or null if not found.
   */
  static async findUserByEmail(email: IUser['email']) {
    console.log('Finding user by email:', email);
    const user = await User.findOne({ email });
    console.log('User found:', user);
    return user;
  }

  /**
   * 🇬🇧 Update a user by their email.
   * 🇫🇷 Mettre à jour un utilisateur par son email.
   *
   * @param email - The email of the user to update.
   * @param updateData - The data to update the user with.
   *
   * @returns The updated user.
   */
  static async updateUserByEmail(
    email: IUser['email'],
    updateData: UpdateQuery<IUser>
  ) {
    console.log('Updating user by email:', email, updateData);
    const updatedUser = await User.findOneAndUpdate({ email }, updateData, {
      new: true,
    });
    console.log('User updated:', updatedUser);
    return updatedUser;
  }


  /**
   * 🇬🇧 Check if a user has any friend birthdays today.
   * 🇫🇷 Vérifiez si un utilisateur a des anniversaires d'amis aujourd'hui.
   *
   * @remarks
   * 🇬🇧 First, we get the user's friends with birthdays added using {@link getUserFriendsWithBirthdays}. Then we filter the friends whose birthday is today. We return an array of friends with birthdays today.
   * 🇫🇷 D'abord, nous obtenons les amis de l'utilisateur avec les anniversaires ajoutés en utilisant {@link getUserFriendsWithBirthdays}. Ensuite, nous filtrons les amis dont l'anniversaire est aujourd'hui. Nous retournons un tableau d'amis avec des anniversaires aujourd'hui.
   *
   * @param userId - The ID of the user to check friend birthdays for.
   *
   * @returns An array of friends with birthdays today.
   */
  static async checkFriendBirthdays(userId: ObjectIdString) {
    const today = new Date();
    const user = await this.getUserFriendsWithBirthdays(userId);

    if (!user.friends) return [];

    const friendsWithBirthday = user.friends.filter(async (friendId) => {
      const friend = await User.findById(friendId);

      if (!friend || !friend.dateOfBirth) return false;

      const birthDate = new Date(friend.dateOfBirth);
      return (
        birthDate.getDate() === today.getDate() &&
        birthDate.getMonth() === today.getMonth()
      );
    });

    return friendsWithBirthday.map(async (friendId) => {
      const friend = await User.findById(friendId);

      return {
        id: friend!._id,
        userName: friend!.userName,
        dateOfBirth: friend!.dateOfBirth,
      };
    });
  }

  /**
   * 🇬🇧 Get the friends of a user with their birthdays.
   * 🇫🇷 Obtenez les amis d'un utilisateur avec leurs anniversaires.
   *
   * @param userId - The ID of the user to get friends with birthdays for.
   *
   * @returns The user with their friends and birthdays.
   *
   * @throws ReferenceError
   * If the user is not found.
   */
  static async getUserFriendsWithBirthdays(userId: ObjectIdString) {
    const user = await User.findById(userId).populate({
      path: 'friends',
      select: 'userName dateOfBirth',
    });

    if (!user) {
      throw new ReferenceError('User not found');
    }

    return user;
  }

  /**
   * 🇬🇧 Check if the provided email already exists in the database.
   * 🇫🇷 Vérifiez si l'email fourni existe déjà dans la base de données.
   *
   * @param email - The email to check for uniqueness.
   *
   * @returns The user with the specified email, or null if not found.
   *
   * @throws Error
   * If an error occurs while verifying the existing user.
   */
  static async verifyExistingEmail(email: string) {
    try {
      return await User.findOne({ email });
    } catch (error) {
      console.error(
        "Erreur lors de la vérification de l'utilisateur existant :",
        error
      );
      throw error;
    }
  }

  /**
   * 🇬🇧 Check if the provided sponsor ID exists in the database.
   * 🇫🇷 Vérifiez si l'ID de parrainage fourni existe dans la base de données.
   *
   * @param memberId - The sponsor ID to check for existence.
   *
   * @returns The user with the specified sponsor ID, or null if not found.
   *
   * @throws Error
   * If an error occurs while verifying the sponsor ID.
   */
  static async verifySponsorshipCode(memberId: ObjectIdString) {
    try {
      return await User.findOne({ memberId });
    } catch (error) {
      console.error(
        'Erreur lors de la vérification du code de parrainage :',
        error
      );
      throw error;
    }
  }

  /**
   * 🇬🇧 Check if the provided username already exists in the database.
   * 🇫🇷 Vérifiez si le nom d'utilisateur fourni existe déjà dans la base de données.
   *
   * @param userName - The username to check for uniqueness.
   *
   * @returns The user with the specified username, or null if not found.
   *
   * @throws Error
   * If an error occurs while verifying the existing username.
   */
  static async verifyExistingUserName(userName: string) {
    try {
      return await User.findOne({ userName });
    } catch (error) {
      console.error(
        'Erreur lors de la vérification de userName existant :',
        error
      );
      throw error;
    }
  }

  /**
   * 🇬🇧 Retrieve all usernames from the database that share the same base as the given username,
   * ignoring any numeric suffix at the end
   *
   * 🇫🇷 Récupère tous les noms d'utilisateur dans la base de données qui partagent la même base
   * que le nom d'utilisateur fourni, sans tenir compte du suffixe numérique à la fin
   *
   * @param userName - The username to use as a base for the search.
   *
   * @returns An array of usernames that match the same base, with or without numeric suffixes.
   *
   * @throws Error
   * If an error occurs while retrieving similar usernames from the database.
   */
  static async getUsersWithSameBaseUsername(userName: string) {
    try {
      const base = userName.replace(/\d+$/, '');
      const regex = new RegExp(`^${base}\\d*$`, 'i');
      const users = await User.find({ userName: { $regex: regex } }).select(
        'userName'
      );
      return users.map((u) => u.userName.trim());
    } catch (error) {
      console.error(
        'Erreur lors de la recuperation des userNames existants :',
        error
      );
      throw error;
    }
  }

  /**
   * 🇬🇧 Login a user.
   * 🇫🇷 Connectez un utilisateur.
   *
   * @param email - The email of the user to login.
   *
   * @returns The user and their password, or an empty object if the user is not found.
   */
  static async login(email: string) {
    const user = await User.findOne({ email });

    if (!user) {
      return {}; // FR Utilisateur non trouvé // GB User not found
    }

    return { user, password: user.password };
  }

  /**
   * 🇬🇧 Logout a user.
   * 🇫🇷 Déconnectez un utilisateur.
   *
   * @remarks
   * 🇬🇧 This method is a placeholder for logging out a user. It can be used to clear the user's token or perform other logout operations.
   * However it seems useless as it accesses the user token which is not stored in the user model.
   * 🇫🇷 Cette méthode est un espace réservé pour la déconnexion d'un utilisateur. Elle peut être utilisée pour effacer le token de l'utilisateur ou effectuer d'autres opérations de déconnexion.
   * Cependant, elle semble inutile car elle accède au token de l'utilisateur qui n'est pas stocké dans le modèle de l'utilisateur.
   *
   * @param userId - The ID of the user to logout.
   *
   * @returns A message indicating that the logout was successful.
   */
  // eslint-disable-next-line @typescript-eslint/require-await
  static async logout(userId: ObjectIdString | Types.ObjectId) {
    // const user: IUser | null = await User.findById(userId);
    /* if (user) {
      if (user.token)
        user.token = undefined; // FR Effacez le token // GB Clear the token
      await user.save();
    } */ // Seems useless?
    return { message: 'Déconnexion réussie', deleteLater: userId };
  }

  /**
   * 🇬🇧 Reset a user's password.
   * 🇫🇷 Réinitialisez le mot de passe d'un utilisateur.
   *
   * @remarks
   * 🇬🇧 This method uses the {@link argon2} library to hash the new password before saving it to the user.
   * 🇫🇷 Cette méthode utilise la bibliothèque {@link argon2} pour hacher le nouveau mot de passe avant de le sauvegarder dans l'utilisateur.
   *
   * @param email - The email of the user to reset the password for.
   * @param newPassword - The new password to set for the user.
   *
   * @returns The updated user with the new password, or undefined if the user is not found.
   */
  static async resetPassword(
    email: string,
    newPassword: string
  ): Promise<IUser | undefined> {
    console.log('Resetting password for email:', email);
    const user = await User.findOne({ email });

    if (!user) {
      console.log('User not found for email:', email);
      return undefined;
    }

    const newHashPassword = await argon2.hash(newPassword, {
      type: argon2.argon2id,
      memoryCost: 2 ** 16,
      timeCost: 5,
      parallelism: 1,
    });

    const updatedUser = await User.findByIdAndUpdate(
      user._id,
      { $set: { password: newHashPassword } },
      { new: true }
    );
    console.log('Password updated successfully for email:', email);
    return updatedUser as IUser;
  }

  /**
   * 🇬🇧 Set the status of a user (e.g., online, offline).
   * 🇫🇷 Définir le statut d'un utilisateur (par exemple, en ligne, hors ligne).
   *
   * @param userId - The ID of the user to set the status for.
   * @param status - The new status to set for the user.
   *
   * @returns The updated user with the new status.
   *
   * @throws Error
   * If an error occurs while updating the user status.
   */
  static async setUserStatus(userId: ObjectIdString, status: IUser['status']) {
    try {
      // Assurez-vous d'avoir un champ 'status' dans votre schéma d'utilisateur pour stocker ce statut
      const updatedUser = await User.findByIdAndUpdate(
        userId,
        { $set: { status: status } },
        { new: true }
      );
      console.log(
        `Statut manager mis à jour pour l'utilisateur ${userId} : ${status}`
      );
      return updatedUser;
    } catch (error) {
      console.error(
        "Erreur lors de la mise à jour du statut de l'utilisateur :",
        error
      );
      throw error;
    }
  }

  /**
   * 🇬🇧 Generate a unique memberId for the new user.
   * 🇫🇷 Génère un memberId unique pour le nouvel utilisateur.
   *
   * @remarks
   * 🇬🇧 This method generates a random memberId by combining random numbers and letters.
   * It then checks if the memberId already exists in the database. If it does, it generates a new memberId until a unique one is found.
   * 🇫🇷 Cette méthode génère un memberId aléatoire en combinant des nombres et des lettres aléatoires.
   * Elle vérifie ensuite si le memberId existe déjà dans la base de données. Si c'est le cas, elle génère un nouveau memberId jusqu'à en trouver un unique.
   *
   * @returns A unique memberId for the new user.
   */
  static async generateMemberId(): Promise<string> {
    let memberId: string = `${generateRandomNumber()}${generateRandomLetters()}`;
    let existingUser: IUser | null = await User.findOne({ memberId });

    // Vérifier l'unicité du memberId et régénérer si nécessaire
    while (existingUser) {
      memberId = `${generateRandomNumber()}${generateRandomLetters()}`;
      // eslint-disable-next-line no-await-in-loop
      existingUser = await User.findOne({ memberId });
    }

    return memberId;
  }

  /**
   * 🇬🇧 Get all users in the database.
   * 🇫🇷 Récupérer tous les utilisateurs de la base de données.
   */
  static async getAllUsers() {
    return User.find({});
  }

  /**
   * 🇬🇧 Get a list of users in the database with IDs in the provided list.
   * 🇫🇷 Obtenez une liste d'utilisateurs dans la base de données avec des IDs dans la liste fournie.
   *
   * @param userIds - The list of user IDs to fetch.
   *
   * @returns The list of users with the specified IDs.
   */
  static async getUsersByIds(userIds: ObjectIdString[] | Types.ObjectId[]) {
    const users = await User.find({ _id: { $in: userIds } });
    return users.map((user) => ({
      userId: user._id,
      username: user.userName,
      profileImage: user.profileImage, // Ajoutez d'autres champs au besoin
    }));
  }

  /**
   * 🇬🇧 Update a user by their ID.
   * 🇫🇷 Mettre à jour un utilisateur par son ID.
   *
   * @param userId - The ID of the user to update.
   * @param updateData - The data to update the user with.
   *
   * @returns The updated user.
   */
  static async updateUserById(
    userId: ObjectIdString | ObjectId,
    updateData: UpdateQuery<IUser>
  ) {
    return User.findByIdAndUpdate(userId, updateData, {
      new: true,
    });
  }

  /**
   * 🇬🇧 Update the points of a user by their ID.
   * 🇫🇷 Mettre à jour les points d'un utilisateur par son ID.
   *
   * @param userId - The ID of the user to update.
   *
   * @returns The updated points of the user.
   *
   * @throws Error
   * If an error occurs while updating the user points.
   */
  static async updatePoints(userId: ObjectIdString) {
    try {
      console.log(`Fetching user ${userId} for points update`);
      const user: IUser = validateExistence(
        await User.findById(userId),
        'User not found'
      );

      user.appPoints = await UsersManager.calculatePoints(user);
      await user.save();
      console.log(`Updated points for user ${userId} to ${user.appPoints}`);
      return user.appPoints;
    } catch (error) {
      console.error(`Error updating points for user ${userId}:`, error);
      throw error;
    }
  }

  static async getPoints(userId: ObjectIdString): Promise<number> {
    try {
      const user: IUser = validateExistence(
        await User.findById(userId),
        'User not found'
      );

      return user.appPoints || 0;
    } catch (error) {
      console.error(`Error getting points for user ${userId}:`, error);
      throw error;
    }
  }

  static async calculatePoints(user: IUser): Promise<number> {
    // User related
    const userFriends = user.friends?.length ?? 0;
    const userSponsoredUsers = user.sponsoredUsers?.length ?? 0;

    // Activity related
    const allActivities = await ActivityManager.getAllActivities();
    const activitiesOrganising = allActivities.filter(
      (activity) => activity.author === user._id
    ).length;
    const activitiesAttending = allActivities.filter((activity) =>
      activity.attendees.includes(user._id)
    ).length;
    const activitiesCoOrganising = allActivities.filter((activity) =>
      activity.coOrganizers.includes(user._id)
    ).length;

    return (
      userFriends * 20 +
      activitiesOrganising * 100 +
      activitiesAttending * 25 +
      activitiesCoOrganising * 50 +
      userSponsoredUsers * 250
    );
  }

   static async addFriend(userId: string, friendId: string) {
    try {
      const user = await User.findById(userId);
      const friend = await User.findById(friendId);

      if (!user || !friend) return null;

      if (!user.friends) user.friends = [];
      if (!friend.friends) friend.friends = [];

      const addFriendPoint = 20;

      if (!user.friends.includes(friend._id)) {
        user.friends.push(new Types.ObjectId(friend._id));
        user.appPoints = (user.appPoints || 0) + addFriendPoint;
      }

      if (!friend.friends.includes(user._id)) {
        friend.friends.push(new Types.ObjectId(user._id));
        friend.appPoints = (friend.appPoints || 0) + addFriendPoint;
      }
      await friend.save();
      if (user.location?.type === 'approximate') {
        user.location.type = 'Point';
      }
      await user.save();
      return { user, friend };
    } catch (error) {
      if (error instanceof mongoose.Error.ValidationError) {
        console.error('❌ Validation Error on save:', error.errors);
      } else {
        console.error('❌ Error adding friend:', error);
      }
      throw error;
    }
  }

  /**
   * 🇬🇧 Delete a user based on the provided ID.
   * 🇫🇷 Supprimez un utilisateur en fonction de l'ID fourni.
   *
   * @remarks
   * 🇬🇧 This method deletes the user with the specified ID from the database. It also saves the user's email in the deletedAccounts collection.
   * 🇫🇷 Cette méthode supprime l'utilisateur avec l'ID spécifié de la base de données. Elle enregistre également l'email de l'utilisateur dans la collection deletedAccounts.
   *
   * @param userId - The ID of the user to delete.
   * @param deleteOptions - The options to use when deleting the user.
   *
   * @returns The deleted user.
   */
  static async deleteUserById(
    userId: ObjectIdString,
    deleteOptions: DeletedAccountModel['collection']
  ) {
    const user = await User.findById(userId);
    if (!user) {
      return {}; // Si l'utilisateur n'existe pas, renvoyez null
    }

    // Sauvegarde de l'email dans deletedAccounts
    const deletedAccount = new DeletedAccount({
      email: user.email,
      ...deleteOptions,
    });
    await deletedAccount.save();

    // Suppression de l'utilisateur
    await User.findByIdAndDelete(userId);

    return user; // Renvoyez l'utilisateur supprimé
  }

  static async shadowBanUser(userId: ObjectIdString) {
    return User.findByIdAndUpdate(
      userId,
      { $set: { isShadowBanned: true } },
      { new: true }
    );
  }

  static async unBanUser(userId: ObjectIdString) {
    return User.findByIdAndUpdate(
      userId,
      { $set: { isShadowBanned: false } },
      { new: true }
    );
  }
  /**
   * 🇫🇷 Met à jour les points de l'utilisateur lorsqu'il participe à une activité.
   * 🇬🇧 Updates the user's points when they participate in an activity.
   */
  static async updateUserPointsActivity(
    userId: ObjectIdString,
    updatePoints: ObjectIdString
  ) {
    const user = await User.findById(userId);
    const addParticipationActivityPoint = 25;
    const addParticipationActivityCoOrganisateurPoint = 50;

    if (!user) {
      throw new Error('User not found');
    }

    if (updatePoints === 'Delete') {
      (user.appPoints = (user.appPoints || 0) - addParticipationActivityPoint),
        0;
    } else if (updatePoints === 'Add') {
      user.appPoints = (user.appPoints || 0) + addParticipationActivityPoint;
    } else if (updatePoints === 'AddOrganisateur') {
      user.appPoints =
        (user.appPoints || 0) + addParticipationActivityCoOrganisateurPoint;
    } else if (updatePoints === 'DeleteCoOrga') {
      user.appPoints =
        (user.appPoints || 0) - addParticipationActivityCoOrganisateurPoint;
    } else {
      throw new Error(`Invalid updatePoints value: ${updatePoints}`);
    }

    await user.save();

    console.log(`🟢 Points updated: ${user.appPoints}`);
  }

  static async blockOrUnblockUser(
    action: string,
    userId: string,
    otherUserId: string
  ) {
    const user = await User.findById(userId);
    const otherUser = await User.findById(otherUserId);

    if (!user || !otherUser) {
      throw new Error('Users not found');
    }

    user.blockList = user.blockList || [];
    otherUser.blockList = otherUser.blockList || [];

    user.usersBlockedByMe = user.usersBlockedByMe || [];
    otherUser.usersBlockedByMe = otherUser.usersBlockedByMe || [];

    user.usersBlockedMe = user.usersBlockedMe || [];
    otherUser.usersBlockedMe = otherUser.usersBlockedMe || [];

    const userObjectId = new Types.ObjectId(userId);
    const otherUserObjectId = new Types.ObjectId(otherUserId);

    if (action === 'block') {
      user.blockList.push(otherUserObjectId);
      user.usersBlockedByMe.push(otherUserObjectId);
      otherUser.blockList.push(userObjectId);
      otherUser.usersBlockedMe.push(userObjectId);
    } else if (action === 'unblock') {
      user.blockList = user.blockList.filter(
        (id) => !id.equals(otherUserObjectId)
      );
      user.usersBlockedByMe = user.usersBlockedByMe.filter(
        (id) => !id.equals(otherUserObjectId)
      );
      otherUser.blockList = otherUser.blockList.filter(
        (id) => !id.equals(userObjectId)
      );
      otherUser.usersBlockedMe = otherUser.usersBlockedMe.filter(
        (id) => !id.equals(userObjectId)
      );
    } else {
      throw new Error('Invalid action');
    }

    await user.save();
    await otherUser.save();

    return { success: true, action, userId, otherUserId };
  }
}


export = UsersManager;
