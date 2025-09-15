export type ObjectIdString = string;

export default interface IUser {
    activitiesOrganising: number;
    activitiesAttending: number;
    activitiesCoOrganising: number;
    _id: ObjectIdString;
    userName: string;
    email: string;
    password: string;
    profileImage?: string;
    dateOfBirth?: string;
    firstName: string;
    lastName?: string;
    memberId: string; //? a quoi cela correspond
    notificationSettings?: Map<string, boolean>;
    role: 'diamondUser' | 'emeraldUser' | 'rubyUser' | 'goldUser' | 'basicUser' |'adminUser' | 'ambassadorUser' | undefined;
    city?: string;
    location?: {
        type: string;
        coordinates: number[];
    };
    locationType?: 'exact' | 'approximate' | 'null';
    friends?: ObjectIdString[];
    activities?: ObjectIdString[];
    activityInvitations?: ObjectIdString[];
    userColor?: string;
    appPoints?: number;
    sponsorId?: ObjectIdString;
    sponsoredUsers?: ObjectIdString[];
    sponsorshipCount?: number;
    status: 'online' | 'offline';
    university?: string;
    studies?: string;
    phone?: string;
    about?: string;
    useMyPhone?: boolean;
    useMyLastName?: boolean;
    useMyBirthday?: boolean;
    useMyEmail?: boolean;
    useMyAge?: boolean;
    friendRequests?: ObjectIdString[];
    blockList?: ObjectIdString[];
    usersBlockedMe?: ObjectIdString[];
    usersBlockedByMe?: ObjectIdString[];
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
    sexe: string;
    age?: number;
    evaluations?: ObjectIdString[];
    accountType?: 'personal' | 'professional';
    verifiedEmailCode?: boolean;
    rolePremium?:
    | 'noStarUser'
    | 'goldStarUser'
    | 'rubyStarUser'
    | 'emeraldStarUser'
    | 'diamondStarUser';
    roleApp: 'adminUser' | 'ambassadorUser' | 'basicUser' | 'moderatorUser';
    isShadowBanned: { type: boolean, default: false };
    lastActionTime?: Date;
    createdAt?: Date;
    updatedAt?: Date;
}

export type UserNetworkStatusProps = {
    [key: string]: 'online' | 'offline' 
}

export interface UserDataLog {
    authToken: string,
    user: IUser
}

export type LoginResponse = {
    request: boolean,
    loginData?: UserDataLog,
    action?: string,
    error?: unknown
}

export type CodeVerificationResponse = {
    request: boolean,
    verif?: boolean,
    data?: UserDataLog,
    action?: string,
    error?: string
}