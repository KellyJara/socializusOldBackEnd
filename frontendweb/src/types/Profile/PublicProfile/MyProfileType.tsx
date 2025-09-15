import IUser from "../../User/IUser";

// types.ts
export interface User extends IUser {
    isShadowBanned: { type: boolean, default: false };
    _id: string;
    firstName: string;
    lastName: string;
    role: 'diamondUser' | 'emeraldUser' | 'rubyUser' | 'goldUser' | 'basicUser' |'adminUser' | 'ambassadorUser' | undefined;
    profileImage: string;
    userName: string;
    useMyAge: boolean;
    // dateOfBirth: string;
    city: string;
    friends: string[];
    sexe:string;
    // Add other necessary properties
  }
  
  export interface Activity {
    _id: string;
    date: string;
    title: string;
    author: string;
    attendees: string[];
    attendeeLimit: number;
    topic: number;
    // Add other necessary properties
  }
  
  export interface ProfileOwner extends User {
    friends: string[];
    about?: string;
    // children?: string;
    studies?: string;
    university?: string;
    // alcohol?: string;
    // tobacco?: string;
    nativeLanguage?: string;
    spokenLanguage?: string[];
    activitiesTopic?: string[];
    isShadowBanned: { type: boolean, default: false };
    // Add other profile-specific properties
  }