import { post, get, del } from "./httpMethods";
import { UserDto, FollowDto, FollowRequest, AddFriendPayload } from "../socket/types";

export const getFriendsByUserId = async (userId: string): Promise<UserDto[]> => {
  console.log("friendMethods: Fetching friends for userId:", userId);
  const response = await get<UserDto[]>(`/users/${userId}/friends`);
  return response;
};

export const getFollowedUsers = async (followerId: string): Promise<string[]> => {
  console.log("friendMethods: Fetching followed users for followerId:", followerId);
  const response = await get<string[]>(`/friends/followed/${followerId}`);
  return response;
};

export const getFollowers = async (userId: string): Promise<string[]> => {
  console.log("friendMethods: Fetching followers for userId:", userId);
  const response = await get<string[]>(`/friends/followers/${userId}`);
  return response;
};

export const addFriend = async (payload: AddFriendPayload): Promise<void> => {
  console.log("friendMethods: Adding friend with payload:", payload);
  await post<void>("/friends/add", payload);
};

export const removeFriend = async (userId: string, friendId: string): Promise<void> => {
  console.log("friendMethods: Removing friend:", { userId, friendId });
  await post<void>("/friends/remove", { userId, friendId });
};

export const followUser = async (followRequest: FollowRequest): Promise<FollowDto> => {
  console.log("friendMethods: Following user:", followRequest);
  const response = await post<FollowDto>("/friends/follow", followRequest);
  if (!response._id) {
    console.error("friendMethods: Invalid response: _id missing");
    throw new Error("Invalid response: _id missing");
  }
  return response;
};

export const unfollowUser = async (followRequest: FollowRequest): Promise<void> => {
  console.log("friendMethods: Unfollowing user:", followRequest);
  await del<void>("/friends/unfollow", { data: followRequest });
};