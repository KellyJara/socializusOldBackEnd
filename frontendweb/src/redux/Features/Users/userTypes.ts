export interface BasicInfo {
  pseudo: string;
  email: string;
  memberId: string;
  roleApp: 'admin' | 'ambassadorUser' | 'basicUser' | 'moderatorUser';
  status: 'online' | 'offline';
  appPoints: number;
  isShadowBanned: boolean;
  isBanned: boolean;
}

export interface Profile {
  firstName: string;
  lastName: string;
  accountType: 'personal' | 'professional';
  city?: string;
  profileImages: string[];
  mainProfileImageUrl?: string;
  verifiedEmailCode: boolean;
  dateOfBirth?: string;
  age?: number;
  about?: string;
  hobbies?: string[];
  sexe?: string;
  university?: string;
  studies?: string;
  phone?: string;
  location?: { type: string; coordinates: [number, number] };
  locationType?: 'exact' | 'approximate' | 'null';
  userColor?: string;
}

export interface Preferences {
  children?: "Don't Display" | 'Yes' | 'No';
  tobacco?: "Don't Display" | 'Smoking' | 'No smoking' | 'For special occasions';
  alcohol?: "Don't Display" | "I don't drink" | 'Sometimes' | 'For special occasions';
  useMyPhone?: boolean;
  useMyLastName?: boolean;
  useMyBirthday?: boolean;
  useMyAge?: boolean;
  spokenLanguage?: string[];
  nativeLanguage?: string;
  appDisplayLanguages?: string;
  hobbies?: string[];
  rolePremium?: 'diamondStarUser' | 'emeraldStarUser' | 'rubyStarUser' | 'goldStarUser';
}

export interface Social {
  sponsorId?: string;
  sponsoredUsers: string[];
  sponsorshipCount: number;
  sponsorshipCode?: string;
}

export interface Media {
  activities?: string[];
  attendeesParticipant?: string[];
  activityInvitations?: string[];
  evaluations?: string[];
}

export interface User {
  _id: string;
  basicInfo: BasicInfo;
  profile: Profile;
  social: Social;
  preferences: Preferences;
  media: Media;
}

export interface UserState {
  user: User | null;
  users: User[];
  loading: boolean;
  error: string | null;
  errorAction: string | null;
}

export interface ValidateDeleteInfoPayload {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
}

export interface VerifyEmailPayload {
  email: string;
}

export interface VerifyPseudoPayload {
  pseudo: string;
}

export interface VerifySponsorshipPayload {
  userId: string;
  sponsorshipCode: string;
}

export interface GetSimilarPseudosPayload {
  pseudo: string;
}

export interface GetUserByIdPayload {
  id: string;
}

export interface GetUsersByIdsPayload {
  userIds: string[];
}

export interface UpdateUserPayload {
  id: string;
  pseudo?: string;
  city?: string;
  dateOfBirth?: string;
  about?: string;
  hobbies?: string[];
  children?: "Don't Display" | 'Yes' | 'No';
  tobacco?: "Don't Display" | 'Smoking' | 'No smoking' | 'For special occasions';
  alcohol?: "Don't Display" | "I don't drink" | 'Sometimes' | 'For special occasions';
}

export interface UpdateProfileImagesPayload {
  id: string;
  images?: File[];
  imagesToDelete?: string[];
  imageToUpdate?: string;
  updateImage?: File;
  selectedImage?: string;
}

export interface SelectProfileImagePayload {
  id: string;
  selectedImage: string;
}

export interface UpdatePointsActivityPayload {
  userId: string;
  updatePoints: 'Add' | 'Delete' | 'AddOrganisateur' | 'DeleteCoOrga';
}

export interface DeleteUserPayload {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  feedback?: string;
  subscribe?: 'yes' | 'no';
  issuesFeedback?: string[];
}

export interface ApiResponse<T> {
  message: string;
  action?: string;
  data?: T;
  error?: string;
  statusCode?: number;
}