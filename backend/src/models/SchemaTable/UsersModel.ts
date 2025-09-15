import mongoose, { Schema, Document, Model } from 'mongoose';
import validateExistence from '../../utils/ValidateExistence';

/**
 * Interface for the user schema. Contains every attribute of the schema along with Document methods and should be updated as the same time as the User schema.
 */
interface IUser extends Document {
  _id: mongoose.Types.ObjectId;
  userName: string;
  email: string;
  password: string;
  profileImage?: string;
  dateOfBirth?: Date;
  firstName?: string;
  lastName?: string;
  memberId: string;
  city?: string;
  location?: {
    type: string;
    coordinates: number[];
  };
  locationType?: 'exact' | 'approximate' | 'null';
  friends?: mongoose.Types.ObjectId[];
  activities?: mongoose.Types.ObjectId[];
  attendeesParticipant?: mongoose.Types.ObjectId[];
  activityInvitations?: mongoose.Types.ObjectId[];
  userColor?: string;
  appPoints?: number;
  sponsorId?: mongoose.Types.ObjectId;
  sponsoredUsers?: mongoose.Types.ObjectId[];
  sponsorshipCount?: number;
  status?: 'online' | 'offline';
  university?: string;
  studies?: string;
  phone?: string;
  about?: string;
  useMyPhone?: boolean;
  useMyLastName?: boolean;
  useMyBirthday?: boolean;
  useMyAge?: boolean;
  friendRequests?: mongoose.Types.ObjectId[];
  blockList?: mongoose.Types.ObjectId[];
  usersBlockedMe?: mongoose.Types.ObjectId[];
  usersBlockedByMe?: mongoose.Types.ObjectId[];
  nativeLanguage?: string;
  activitiesTopic?: string[];
  spokenLanguage?: string[];
  appDisplayLanguages?: string;
  hobbies?: string[];
  children?: "Don't Display" | 'Yes' | 'No';
  tobacco?:
    | "Don't Display"
    | 'Smoking'
    | 'No smoking'
    | 'For special occasions';
  alcohol?:
    | "Don't Display"
    | "I don't drink"
    | 'Sometimes'
    | 'For special occasions';
  sexe?: string;
  age?: number;
  evaluations?: mongoose.Types.ObjectId[];
  accountType?: 'personal' | 'professional';
  verifiedEmailCode?: boolean;
  rolePremium?:
    | 'noStarUser'
    | 'goldStarUser'
    | 'rubyStarUser'
    | 'emeraldStarUser'
    | 'diamondStarUser';
  roleApp?: 'adminUser' | 'ambassadorUser' | 'basicUser' | 'moderatorUser';
  lastActionTime?: Date;
  isShadowBanned?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

interface IUserMethods {}

interface UserModel extends Model<IUser, NonNullable<unknown>, IUserMethods> {
  incrementSponsorshipCount(userId: mongoose.Types.ObjectId): void;

  updateUserRole(userId: mongoose.Types.ObjectId): void;
}

/**
 * Schema for the user.
 */
const UserSchema: Schema<IUser, UserModel> = new Schema({
  userName: { type: String, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  profileImage: String,
  // TODO profilePictureGallery : [String], Tableau d'image pour l'utilisateur (non implémenté)
  dateOfBirth: Date,
  firstName: String,
  lastName: String,
  memberId: { type: String, unique: true },
  city: { type: String, index: true },
  location: {
    type: {
      type: String,
      enum: ['Point', 'approximate'], // 'location.type' doit être 'Point'
      required: true,
    },
    coordinates: {
      type: [Number],
      required: true,
      index: '2dsphere', // Permet des requêtes basées sur la géolocalisation
    },
  },
  locationType: {
    type: String,
    enum: ['exact', 'approximate', 'null'],
    default: 'null',
  },
  friends: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  activities: [{ type: Schema.Types.ObjectId, ref: 'Activity' }],
  attendeesParticipant: [{ type: Schema.Types.ObjectId, ref: 'Activity' }],
  activityInvitations: [{ type: Schema.Types.ObjectId, ref: 'Activity' }],
  userColor: String,
  appPoints: { type: Number, default: 0 },
  sponsorId: { type: Schema.Types.ObjectId, ref: 'User' },
  sponsoredUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  sponsorshipCount: { type: Number, default: 0 },
  status: {
    type: String,
    enum: ['online', 'offline'],
    default: 'offline',
  },
  university: { type: String, default: '' },
  studies: { type: String, default: '' },
  phone: String,
  about: String,
  useMyPhone: { type: Boolean, default: false },
  useMyLastName: { type: Boolean, default: false },
  useMyBirthday: { type: Boolean, default: false },
  useMyAge: { type: Boolean, default: false },
  friendRequests: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  blockList: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  usersBlockedMe: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  usersBlockedByMe: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  nativeLanguage: String,
  activitiesTopic: [{ type: String }],
  spokenLanguage: [{ type: String }],
  appDisplayLanguages: String,
  hobbies: [String],
  children: {
    type: String,
    enum: ["Don't Display", 'Yes', 'No'],
    default: "Don't Display",
  },
  tobacco: {
    type: String,
    enum: ["Don't Display", 'Smoking', 'No smoking', 'For special occasions'],
    default: "Don't Display",
  },
  alcohol: {
    type: String,
    enum: [
      "Don't Display",
      "I don't drink",
      'Sometimes',
      'For special occasions',
    ],
    default: "Don't Display",
  },
  sexe: String,
  age: Number,
  accountType: {
    type: String,
    enum: ['personal', 'professional'],
    default: 'personal',
  },
  verifiedEmailCode: { type: Boolean, default: false },
  rolePremium: {
    type: String,
    enum: [
      'noStarUser',
      'goldStarUser',
      'rubyStarUser',
      'emeraldStarUser',
      'diamondStarUser',
    ],
    default: 'noStarUser',
  },
  roleApp: {
    type: String,
    enum: ['adminUser', 'ambassadorUser', 'basicUser', 'moderatorUser'],
    default: 'basicUser',
  },
  isShadowBanned: { type: Boolean, default: false },
  lastActionTime: Date,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

// Méthode statique pour mettre à jour le rôle de l'utilisateur en fonction du nombre de parrainages
/**
 * Static method to increment the number of sponsorships of a user and update his role.
 * Méthode statique pour incrémenter le nombre de parrainages d'un utilisateur et mettre à jour son rôle.
 *
 * @param userId - The user ID.
 */
UserSchema.statics.incrementSponsorshipCount =
  async function incrementSponsorshipCount(
    userId: mongoose.Types.ObjectId
  ): Promise<void> {
    const user: IUser = validateExistence(
      await this.findById(userId),
      'Utilisateur non trouvé'
    );

    if (!user.sponsorshipCount) user.sponsorshipCount = 0;
    user.sponsorshipCount += 1;

    await user.save();
    this.updateUserRole(userId); // Met à jour le rôle de l'utilisateur
  };

/**
 * Static method to update the role of a user based on the number of sponsorships.
 * Méthode statique pour mettre à jour le rôle d'un utilisateur en fonction du nombre de parrainages.
 *
 * @param userId - The user ID.
 */
UserSchema.statics.updateUserRole = async function updateUserRole(
  userId: mongoose.Types.ObjectId
): Promise<void> {
  const user: IUser | null = await this.findById(userId);

  if (!user) throw new Error('Utilisateur non trouvé');

  if (!user.sponsorshipCount) {
    user.rolePremium = 'noStarUser';
  } else if (user.sponsorshipCount >= 100) {
    user.rolePremium = 'diamondStarUser';
  } else if (user.sponsorshipCount >= 50) {
    user.rolePremium = 'emeraldStarUser';
  } else if (user.sponsorshipCount >= 20) {
    user.rolePremium = 'rubyStarUser';
  } else if (user.sponsorshipCount >= 10) {
    user.rolePremium = 'goldStarUser';
  } else {
    user.rolePremium = 'noStarUser';
  }

  await user.save();
};

const User = mongoose.model<IUser, UserModel>('User', UserSchema);

export { User, UserModel, IUser, IUserMethods };
