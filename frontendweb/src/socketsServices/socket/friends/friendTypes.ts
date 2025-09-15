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