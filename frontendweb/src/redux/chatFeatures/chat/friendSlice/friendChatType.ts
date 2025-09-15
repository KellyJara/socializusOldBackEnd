export interface AddFriendPayload {
  userId: string;
  identifier: {
    email?: string;
    phone?: string;
    lastName?: string;
    dateOfBirth?: string;
    sponsorId?: string;
  };
}

export interface FollowDto {
  _id: string;
  followerId: string;
  followedId: string;
  createdAt: string;
  updatedAt: string;
}

export interface FollowRequest {
  followerId: string;
  followedId: string;
}

export interface ErrorResponse {
  error: string;
  action?: string;
}

export interface UserDto {
  userId: string;
  email: string;
  firstName: string;
  lastName?: string;
  role?: 'adminUser' | 'ambassadorUser' | 'basicUser' | 'moderatorUser';
  conversations: string[];
  friends: string[];
  posts: string[];
  likes: string[];
  dislikes: string[];
  notifications: string[];
  followers: string[];
  blockedUsers: string[];
  isOnline: boolean;
  lastConnectedAt: string | null;
  phone?: string;
  dateOfBirth?: string;
  sponsorId?: string;
}