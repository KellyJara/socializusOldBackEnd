import { Socket } from "socket.io-client";
import { SocketConnection } from "../../socketService";
import { AddFriendPayload, FollowDto, FollowRequest } from "./friendTypes";
import { AppDispatch } from "../../../redux/Store";
import { fetchFriends } from "../../../redux/chatFeatures/chat/friendSlice/friendSlice";

interface EventHandler {
  event: "friendAdded" | "friendAddedSuccess" | "friendRemoved" | "friendRemovedSuccess" | "followUser" | "followUserSuccess" | "unfollowUser" | "unfollowUserSuccess";
  action: (data: any) => void; // On va typer précisément dans chaque gestionnaire
}

export class FriendService {
  private connection: SocketConnection;
  private dispatch: AppDispatch;
  private socket: Socket | null;

  constructor(connection: SocketConnection, dispatch: AppDispatch) {
    this.connection = connection;
    this.dispatch = dispatch;
    this.socket = this.connection.getSocket();
    console.log("FriendService: Initialized with dispatch:", !!dispatch);
  }

  async emit(event: string, data: AddFriendPayload | FollowRequest | { userId: string; friendId: string }): Promise<void> {
    if (!this.connection.isConnected()) {
      console.log(`FriendService: Socket not connected, attempting to reconnect for ${event}`);
      const state = this.connection.getState();
      if (!state.userId || !state.email || !state.role) {
        console.error("FriendService: User credentials missing");
        throw new Error("User credentials missing");
      }
      await this.connection.initialize(
        state.userId,
        state.email ?? '',
        state.firstName ?? '',
        state.lastName ?? '',
        state.role
      );
      this.socket = this.connection.getSocket();
    }
    if (!this.socket || !this.socket.connected) {
      console.error(`FriendService: Cannot emit ${event}, socket is not connected`);
      throw new Error("Socket is not connected");
    }
    const payload = { ...data };
    console.log(`FriendService: Emitting event: ${event}`, payload);
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        console.error(`FriendService: Timeout waiting for ${event} response`);
        reject(new Error(`Timeout waiting for ${event} response`));
      }, 10000);
      this.socket!.emit(event, payload, (response: { error?: string }) => {
        clearTimeout(timeout);
        console.log(`FriendService: Received callback response for ${event}:`, response);
        if (response?.error) {
          console.error(`FriendService: Failed to emit ${event}:`, response.error);
          reject(new Error(response.error));
        } else {
          console.log(`FriendService: Successfully emitted ${event} via callback`);
          resolve();
        }
      });
      if (event === "friendAdded") {
        this.socket!.once("friendAddedSuccess", (data: AddFriendPayload) => {
          clearTimeout(timeout);
          if ('userId' in data && 'identifier' in data && 'userId' in payload && data.userId === payload.userId) {
            console.log(`FriendService: friendAddedSuccess received for ${event}, resolving promise`);
            resolve();
          }
        });
      } else if (event === "friendRemoved") {
        this.socket!.once("friendRemovedSuccess", (data: { userId: string; friendId: string }) => {
          clearTimeout(timeout);
          if ('userId' in payload && 'friendId' in payload && data.userId === payload.userId && data.friendId === payload.friendId) {
            console.log(`FriendService: friendRemovedSuccess received for ${event}, resolving promise`);
            resolve();
          }
        });
      } else if (event === "followUser") {
        this.socket!.once("followUserSuccess", (data: FollowDto) => {
          clearTimeout(timeout);
          if ('followerId' in payload && 'followedId' in payload && data.followerId === payload.followerId && data.followedId === payload.followedId) {
            console.log(`FriendService: followUserSuccess received for ${event}, resolving promise`);
            resolve();
          }
        });
      } else if (event === "unfollowUser") {
        this.socket!.once("unfollowUserSuccess", (data: FollowRequest) => {
          clearTimeout(timeout);
          if ('followerId' in payload && 'followedId' in payload && data.followerId === payload.followerId && data.followedId === payload.followedId) {
            console.log(`FriendService: unfollowUserSuccess received for ${event}, resolving promise`);
            resolve();
          }
        });
      }
    });
  }

  async addFriend(payload: AddFriendPayload): Promise<void> {
    console.log("FriendService: Adding friend via WebSocket:", payload);
    await this.emit("friendAdded", payload);
  }

  async removeFriend(userId: string, friendId: string): Promise<void> {
    console.log("FriendService: Removing friend via WebSocket:", { userId, friendId });
    await this.emit("friendRemoved", { userId, friendId });
  }

  async followUser(followerId: string, followedId: string): Promise<void> {
    console.log("FriendService: Following user via WebSocket:", { followerId, followedId });
    await this.emit("followUser", { followerId, followedId });
  }

  async unfollowUser(followerId: string, followedId: string): Promise<void> {
    console.log("FriendService: Unfollowing user via WebSocket:", { followerId, followedId });
    await this.emit("unfollowUser", { followerId, followedId });
  }

  setupEventHandlers() {
    this.socket = this.connection.getSocket();
    if (!this.socket) {
      console.error("FriendService: Socket is not initialized");
      return;
    }
    const eventHandlers: EventHandler[] = [
      {
        event: "friendAdded",
        action: (data: AddFriendPayload) => {
          if ('userId' in data && 'identifier' in data && data.userId) {
            console.log("FriendService: Received friendAdded event:", data);
            this.dispatch({ type: "friends/receiveFriendAdded", payload: data });
            console.log("FriendService: Dispatched receiveFriendAdded:", data);
            this.dispatch(fetchFriends(data.userId));
          } else {
            console.error("FriendService: Invalid friendAdded event, missing userId or identifier:", data);
            return;
          }
        },
      },
      {
        event: "friendAddedSuccess",
        action: (data: AddFriendPayload) => {
          if ('userId' in data && 'identifier' in data && data.userId) {
            console.log("FriendService: Received friendAddedSuccess event:", data);
            this.dispatch({ type: "friends/receiveFriendAddedSuccess", payload: data });
            console.log("FriendService: Dispatched receiveFriendAddedSuccess:", data);
            this.dispatch(fetchFriends(data.userId));
          } else {
            console.error("FriendService: Invalid friendAddedSuccess event, missing userId or identifier:", data);
            return;
          }
        },
      },
      {
        event: "friendRemoved",
        action: (data: { userId: string; friendId: string }) => {
          if ('userId' in data && 'friendId' in data && data.userId && data.friendId) {
            console.log("FriendService: Received friendRemoved event:", data);
            this.dispatch({ type: "friends/receiveFriendRemoved", payload: data });
            console.log("FriendService: Dispatched receiveFriendRemoved:", data);
            this.dispatch(fetchFriends(data.userId));
          } else {
            console.error("FriendService: Invalid friendRemoved event, missing userId or friendId:", data);
            return;
          }
        },
      },
      {
        event: "friendRemovedSuccess",
        action: (data: { userId: string; friendId: string }) => {
          if ('userId' in data && 'friendId' in data && data.userId && data.friendId) {
            console.log("FriendService: Received friendRemovedSuccess event:", data);
            this.dispatch({ type: "friends/receiveFriendRemovedSuccess", payload: data });
            console.log("FriendService: Dispatched receiveFriendRemovedSuccess:", data);
            this.dispatch(fetchFriends(data.userId));
          } else {
            console.error("FriendService: Invalid friendRemovedSuccess event, missing userId or friendId:", data);
            return;
          }
        },
      },
      {
        event: "followUser",
        action: (data: FollowDto | FollowRequest) => {
          if ('followerId' in data && 'followedId' in data && data.followerId && data.followedId) {
            console.log("FriendService: Received followUser event:", data);
            this.dispatch({ type: "friends/receiveFollowUser", payload: data });
            console.log("FriendService: Dispatched receiveFollowUser:", data);
          } else {
            console.error("FriendService: Invalid followUser event, missing followerId or followedId:", data);
            return;
          }
        },
      },
      {
        event: "followUserSuccess",
        action: (data: FollowDto | FollowRequest) => {
          if ('followerId' in data && 'followedId' in data && data.followerId && data.followedId) {
            console.log("FriendService: Received followUserSuccess event:", data);
            this.dispatch({ type: "friends/receiveFollowUserSuccess", payload: data });
            console.log("FriendService: Dispatched receiveFollowUserSuccess:", data);
          } else {
            console.error("FriendService: Invalid followUserSuccess event, missing followerId or followedId:", data);
            return;
          }
        },
      },
      {
        event: "unfollowUser",
        action: (data: FollowDto | FollowRequest) => {
          if ('followerId' in data && 'followedId' in data && data.followerId && data.followedId) {
            console.log("FriendService: Received unfollowUser event:", data);
            this.dispatch({ type: "friends/receiveUnfollowUser", payload: data });
            console.log("FriendService: Dispatched receiveUnfollowUser:", data);
          } else {
            console.error("FriendService: Invalid unfollowUser event, missing followerId or followedId:", data);
            return;
          }
        },
      },
      {
        event: "unfollowUserSuccess",
        action: (data: FollowDto | FollowRequest) => {
          if ('followerId' in data && 'followedId' in data && data.followerId && data.followedId) {
            console.log("FriendService: Received unfollowUserSuccess event:", data);
            this.dispatch({ type: "friends/receiveUnfollowUserSuccess", payload: data });
            console.log("FriendService: Dispatched receiveUnfollowUserSuccess:", data);
          } else {
            console.error("FriendService: Invalid unfollowUserSuccess event, missing followerId or followedId:", data);
            return;
          }
        },
      },
    ];
    eventHandlers.forEach(({ event, action }) => {
      this.socket!.off(event);
      this.socket!.on(event, action);
      console.log(`FriendService: Registered event handler for ${event}`);
    });
  }
}