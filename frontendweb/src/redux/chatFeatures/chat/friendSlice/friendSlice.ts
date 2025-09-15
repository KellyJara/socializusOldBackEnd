import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { AddFriendPayload, FollowDto, FollowRequest, ErrorResponse,UserDto } from './friendChatType';
import chatApiClient from '../../../../socketsServices/chatApiClient';

interface FriendState {
  friends: string[];
  followedUsers: string[];
  followers: string[];
  loading: boolean;
  error: string | null;
}

const initialState: FriendState = {
  friends: [],
  followedUsers: [],
  followers: [],
  loading: false,
  error: null,
};

export const fetchFriends = createAsyncThunk<
  string[],
  string,
  { rejectValue: ErrorResponse }
>('friends/fetchFriends', async (userId: string, { rejectWithValue }) => {
  try {
    const response = await chatApiClient.getFriendsByUserId(userId);
    console.log('friendSlice: fetchFriends response:', response);
    return response.map((user: UserDto) => user.userId);
  } catch (error: unknown) {
    const errorResponse: ErrorResponse = {
      error: error instanceof Error ? error.message : 'Échec de la récupération des amis',
      action: 'Veuillez réessayer.',
    };
    return rejectWithValue(errorResponse);
  }
});

export const fetchFollowedUsers = createAsyncThunk<
  string[],
  string,
  { rejectValue: ErrorResponse }
>('friends/fetchFollowedUsers', async (followerId: string, { rejectWithValue }) => {
  try {
    const response = await chatApiClient.getFollowedUsers(followerId);
    return response;
  } catch (error: unknown) {
    const errorResponse: ErrorResponse = {
      error: error instanceof Error ? error.message : 'Échec de la récupération des utilisateurs suivis',
      action: 'Veuillez réessayer.',
    };
    return rejectWithValue(errorResponse);
  }
});

export const fetchFollowers = createAsyncThunk<
  string[],
  string,
  { rejectValue: ErrorResponse }
>('friends/fetchFollowers', async (userId: string, { rejectWithValue }) => {
  try {
    const response = await chatApiClient.getFollowers(userId);
    return response;
  } catch (error: unknown) {
    const errorResponse: ErrorResponse = {
      error: error instanceof Error ? error.message : 'Échec de la récupération des followers',
      action: 'Veuillez réessayer.',
    };
    return rejectWithValue(errorResponse);
  }
});

export const addFriendAsync = createAsyncThunk<
  void,
  AddFriendPayload,
  { rejectValue: ErrorResponse }
>('friends/addFriendAsync', async (payload: AddFriendPayload, { dispatch, rejectWithValue }) => {
  try {
    await chatApiClient.addFriend(payload);
    dispatch(fetchFriends(payload.userId));
  } catch (error: unknown) {
    const errorResponse: ErrorResponse = {
      error: error instanceof Error ? error.message : 'Échec de l’ajout de l’ami',
      action: 'Veuillez réessayer.',
    };
    return rejectWithValue(errorResponse);
  }
});

export const removeFriendAsync = createAsyncThunk<
  void,
  { userId: string; friendId: string },
  { rejectValue: ErrorResponse }
>('friends/removeFriendAsync', async ({ userId, friendId }, { dispatch, rejectWithValue }) => {
  try {
    dispatch(removeFriendOptimistic({ userId, friendId }));
    await chatApiClient.removeFriend(userId, friendId);
    dispatch(fetchFriends(userId));
  } catch (error: unknown) {
    const errorResponse: ErrorResponse = {
      error: error instanceof Error ? error.message : 'Échec de la suppression de l’ami',
      action: 'Veuillez réessayer.',
    };
    return rejectWithValue(errorResponse);
  }
});

export const followUserAsync = createAsyncThunk<
  void,
  FollowRequest,
  { rejectValue: ErrorResponse }
>('friends/followUserAsync', async (followRequest, { dispatch, rejectWithValue }) => {
  try {
    dispatch(addFollowOptimistic(followRequest.followedId));
    await chatApiClient.followUser(followRequest);
  } catch (error: unknown) {
    dispatch(removeTempFollow(followRequest.followedId));
    const errorResponse: ErrorResponse = {
      error: error instanceof Error ? error.message : 'Échec du suivi de l’utilisateur',
      action: 'Veuillez réessayer.',
    };
    return rejectWithValue(errorResponse);
  }
});

export const unfollowUserAsync = createAsyncThunk<
  void,
  FollowRequest,
  { rejectValue: ErrorResponse }
>('friends/unfollowUserAsync', async (followRequest, { rejectWithValue }) => {
  try {
    await chatApiClient.unfollowUser(followRequest);
  } catch (error: unknown) {
    const errorResponse: ErrorResponse = {
      error: error instanceof Error ? error.message : 'Échec de l’arrêt du suivi de l’utilisateur',
      action: 'Veuillez réessayer.',
    };
    return rejectWithValue(errorResponse);
  }
});

const friendSlice = createSlice({
  name: 'friends',
  initialState,
  reducers: {
    addFollowOptimistic(state, action: PayloadAction<string>) {
      const followedId = action.payload;
      if (!state.followedUsers.includes(followedId)) {
        state.followedUsers.push(followedId);
      }
    },
    removeTempFollow(state, action: PayloadAction<string>) {
      const followedId = action.payload;
      state.followedUsers = state.followedUsers.filter((id) => id !== followedId);
    },
    removeFriendOptimistic(state, action: PayloadAction<{ userId: string; friendId: string }>) {
      const { friendId } = action.payload;
      state.friends = state.friends.filter((id) => id !== friendId);
    },
    receiveFriendAdded(state, action: PayloadAction<AddFriendPayload>) {
      const { userId } = action.payload;
      console.log('friendSlice: Received friend added:', action.payload);
    },
    receiveFriendAddedSuccess(state, action: PayloadAction<AddFriendPayload>) {
      console.log('friendSlice: Received friend added success:', action.payload);
    },
    receiveFriendRemoved(state, action: PayloadAction<{ userId: string; friendId: string }>) {
      const { friendId } = action.payload;
      state.friends = state.friends.filter((id) => id !== friendId);
      console.log('friendSlice: Received friend removed:', action.payload);
    },
    receiveFriendRemovedSuccess(state, action: PayloadAction<{ userId: string; friendId: string }>) {
      const { friendId } = action.payload;
      state.friends = state.friends.filter((id) => id !== friendId);
      console.log('friendSlice: Received friend removed success:', action.payload);
    },
    receiveFollowUser(state, action: PayloadAction<FollowDto>) {
      const follow = action.payload;
      if (!state.followedUsers.includes(follow.followedId)) {
        state.followedUsers.push(follow.followedId);
      }
      if (!state.followers.includes(follow.followerId)) {
        state.followers.push(follow.followerId);
      }
      console.log('friendSlice: Received follow user:', follow);
    },
    receiveFollowUserSuccess(state, action: PayloadAction<FollowDto>) {
      const follow = action.payload;
      if (!state.followedUsers.includes(follow.followedId)) {
        state.followedUsers.push(follow.followedId);
      }
      if (!state.followers.includes(follow.followerId)) {
        state.followers.push(follow.followerId);
      }
      console.log('friendSlice: Received follow user success:', follow);
    },
    receiveUnfollowUser(state, action: PayloadAction<FollowRequest>) {
      const { followerId, followedId } = action.payload;
      state.followedUsers = state.followedUsers.filter((id) => id !== followedId);
      state.followers = state.followers.filter((id) => id !== followerId);
      console.log('friendSlice: Received unfollow user:', { followerId, followedId });
    },
    receiveUnfollowUserSuccess(state, action: PayloadAction<FollowRequest>) {
      const { followerId, followedId } = action.payload;
      state.followedUsers = state.followedUsers.filter((id) => id !== followedId);
      state.followers = state.followers.filter((id) => id !== followerId);
      console.log('friendSlice: Received unfollow user success:', { followerId, followedId });
    },
    updateFriendConnectionStatus(state, action: PayloadAction<{ friendId: string; isOnline: boolean; lastConnectedAt: string }>) {
      console.log('friendSlice: Updated connection status for friend:', action.payload);
    },
    socketError(state, action: PayloadAction<string>) {
      state.error = action.payload;
      state.loading = false;
    },
    clearFriendsError(state) {
      state.error = null;
      state.loading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFriends.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFriends.fulfilled, (state, action) => {
        state.loading = false;
        state.friends = action.payload;
        console.log('friendSlice: Updated state after fetchFriends:', { friends: state.friends });
      })
      .addCase(fetchFriends.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error || 'Échec de la récupération des amis';
      })
      .addCase(fetchFollowedUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFollowedUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.followedUsers = action.payload;
      })
      .addCase(fetchFollowedUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error || 'Échec de la récupération des utilisateurs suivis';
      })
      .addCase(fetchFollowers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFollowers.fulfilled, (state, action) => {
        state.loading = false;
        state.followers = action.payload;
      })
      .addCase(fetchFollowers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error || 'Échec de la récupération des followers';
      })
      .addCase(addFriendAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addFriendAsync.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(addFriendAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error || 'Échec de l’ajout de l’ami';
      })
      .addCase(removeFriendAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeFriendAsync.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(removeFriendAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error || 'Échec de la suppression de l’ami';
      })
      .addCase(followUserAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(followUserAsync.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(followUserAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error || 'Échec du suivi de l’utilisateur';
      })
      .addCase(unfollowUserAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(unfollowUserAsync.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(unfollowUserAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.error || 'Échec de l’arrêt du suivi de l’utilisateur';
      });
  },
});

export const {
  addFollowOptimistic,
  removeTempFollow,
  removeFriendOptimistic,
  receiveFriendAdded,
  receiveFriendAddedSuccess,
  receiveFriendRemoved,
  receiveFriendRemovedSuccess,
  receiveFollowUser,
  receiveFollowUserSuccess,
  receiveUnfollowUser,
  receiveUnfollowUserSuccess,
  updateFriendConnectionStatus,
  socketError,
  clearFriendsError,
} = friendSlice.actions;

export default friendSlice.reducer;