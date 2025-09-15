
export interface User {
    _id: string;
    firstName: string;
    role: string;
    profileImage: string;
    userName: string;
    useMyAge: boolean;
    dateOfBirth: string;
    city: string;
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
    children?: string;
    studies?: string;
    university?: string;
    alcohol?: string;
    tobacco?: string;
    nativeLanguage?: string;
    spokenLanguage?: string[];
    activitiesTopic?: string[];
    // Add other profile-specific properties
  }