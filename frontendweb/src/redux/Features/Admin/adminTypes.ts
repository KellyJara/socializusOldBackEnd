import { Activity } from '../Activity/activityTypes';
import { User } from '../Users/userTypes';

// Exportation explicite de User et Activity pour résoudre l'erreur TS2459
export type { User, Activity };

export interface BannedUser {
  _id: string;
  userId: string;
  banType: 'shadowBanned' | 'banned';
  adminId: string;
  reason: string;
  bannedAt: string;
  unbannedAt?: string;
}

export interface BannedActivity {
  _id: string;
  activityId: string;
  banType: 'shadowBanned' | 'banned';
  adminId: string;
  reason: string;
  bannedAt: string;
  unbannedAt?: string;
}

export interface AdminState {
  bannedUsers: BannedUser[];
  bannedActivities: BannedActivity[];
  activities: Activity[];
  loading: boolean;
  error: string | null;
  errorAction: string | null;
}

export interface DeleteUserPayload {
  id: string;
}

export interface DeleteActivityPayload {
  id: string;
}

export interface DeleteParticipantPayload {
  id: string;
}

export interface ShadowBanUserPayload {
  id: string;
  reason?: string;
}

export interface UnShadowBanUserPayload {
  id: string;
  activityIds?: string[];
}

export interface BanUserPayload {
  id: string;
  reason?: string;
}

export interface UnBanUserPayload {
  id: string;
}

export interface UpdateUserRolePayload {
  id: string;
  role: 'basicUser' | 'admin' | 'ambassadorUser';
}

export interface AdminUpdateUserPayload {
  id: string;
  updateData: Partial<{
    email: string;
    pseudo: string;
    firstName: string;
    lastName: string;
    city: string;
    location: { type: string; coordinates: [number, number] };
    locationType: 'exact' | 'approximate' | 'null';
    userColor: string;
    university: string;
    studies: string;
    phone: string;
    about: string;
    sexe: string;
    accountType: 'personal' | 'professional';
    dateOfBirth: string;
    age: number;
    rolePremium: string;
    isShadowBanned: boolean;
    isBanned: boolean;
    roleApp: 'admin' | 'ambassadorUser' | 'basicUser';
    appPoints: number;
    status: 'online' | 'offline';
    sponsorshipCount: number;
    children: "Don't Display" | 'Yes' | 'No';
    tobacco: "Don't Display" | 'Smoking' | 'No smoking' | 'For special occasions';
    alcohol: "Don't Display" | "I don't drink" | 'Sometimes' | 'For special occasions';
    useMyPhone: boolean;
    useMyLastName: boolean;
    useMyBirthday: boolean;
    useMyAge: boolean;
    spokenLanguage: string[];
    nativeLanguage: string;
    hobbies: string[];
    appDisplayLanguages: string;
  }>;
}

export interface ShadowBanActivityPayload {
  id: string;
  reason?: string;
}

export interface BanActivityPayload {
  id: string;
  reason?: string;
}

export interface UnBanActivityPayload {
  id: string;
}

export interface AdminUpdateActivityPayload {
  id: string;
  updateData: Partial<{
    basicInfo: Partial<{
      title: string;
      description: string;
      author: string;
      isShadowBanned: boolean;
      isBanned: boolean;
    }>;
    schedule: Partial<{
      date: string;
      startTime: { hour: number; minute: number };
      endTime?: { hour: number; minute: number };
      repeatEvent: boolean;
      repeatEventFrequency?: string;
      repeatEventDays?: string[];
      repeatEventEndDate?: string;
      repeatEventDate?: string;
    }>;
    location: Partial<{
      address: string;
      latitude: number;
      longitude: number;
      latitudeDelta: number;
      longitudeDelta: number;
      postalCode: string;
      locality: string;
      metroStation: string;
      googleUrl: string;
      myPosition: boolean;
      communityMeDistance: number;
      communityMeetingPointDistance: number;
    }>;
    social: Partial<{
      coOrganizers: string[];
      unApprovedCoOrganizers: string[];
      coOrganizerRequests: string[];
      coOrganizerOffers: string[];
      attendees: string[];
      waitingList: string[];
      unApprovedUsers: string[];
      interested: string[];
      communityOptionIsSelected: boolean;
    }>;
    restrictions: Partial<{
      ages: string[];
      ageRestriction: boolean;
      attendeeLimit: number;
      hasPrice: boolean;
      price: number;
      ticketLink: string;
      friendsOnly: boolean;
      selectPeople: boolean;
      allowGuests: boolean;
      allowPhoneNumberDisplay: boolean;
      manageParityIsSelected: boolean;
      manageParityMalePercentage: number;
      manageParityInfoLine: string;
      manageParityFriendsAllowed: number;
    }>;
    links: Partial<{
      buyTicketsLink: string;
      whatsappLink: string;
      fbPageLink: string;
      fbGroupLink: string;
      meetupLink: string;
      telegramLink: string;
      otherLink: string;
    }>;
    features: Partial<{
      createActivityType: string;
      activityImages: string[];
      infoLine: string;
      howToFind: string;
      topic: number;
      activityTopicTitle: string;
      isOnline: boolean;
      requestCoOrga: boolean;
      coOrganizerGifts: string[];
      coOrganizerConditions: string[];
      helpForOrganizers: boolean;
      peopleMetNotif: boolean;
      peopleMetAsOrgaNotif: boolean;
      peopleWhoLoveMyTopicNotif: boolean;
      peopleLanguageIsSelected: boolean;
      peopleLanguageOptions: string[];
      optionalFeaturesIsSelected: boolean;
      optionalFeaturesOptions: string[];
      mainActivityImageUrl: string;
    }>;
    addressOnlyForAttendees: boolean;
    inviteCommunity: boolean;
    friendsNumber: number;
  }>;
}

export interface GetNonShadowedActivitiesPayload {
  fields?: string;
  skip?: number;
  limit?: number;
}

export interface DeleteResponse {
  success: boolean;
  message: string;
}

export interface ApiResponse<T> {
  message: string;
  action?: string;
  data?: T;
  error?: string;
  statusCode?: number;
}