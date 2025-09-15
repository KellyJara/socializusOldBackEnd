import { createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import chatApiClient from '../../../../../socketsServices/chatApiClient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ErrorResponse, DecodedToken, decodeJwt, UserDto, UserChatState } from '../userChatTypes';

export const fetchChatUser = createAsyncThunk<
  UserDto,
  string,
  { rejectValue: ErrorResponse }
>(
  'userChat/fetchChatUser',
  async (userId: string, { rejectWithValue }) => {
    try {
      console.log('chatActions: Fetching chat user data for userId:', userId);
      const response = await chatApiClient.getUser(userId);
      console.log('chatActions: Chat user data response:', response);
      const user: UserDto = {
        ...response,
        lastConnectedAt: response.lastConnectedAt
          ? typeof response.lastConnectedAt === 'string' && response.lastConnectedAt.includes('T')
            ? response.lastConnectedAt
            : new Date(response.lastConnectedAt).toISOString()
          : null,
      };
      return user;
    } catch (error: any) {
      console.error('chatActions: Fetch chat user error:', error);
      const errorResponse: ErrorResponse = {
        error: error.message || 'Échec de la récupération des données utilisateur',
        action: error.action || 'Veuillez vérifier votre connexion et réessayer.',
      };
      return rejectWithValue(errorResponse);
    }
  }
);

export const fetchBlockedUsers = createAsyncThunk<
  { blockedUsers: string[]; blockedBy: string[] },
  string,
  { rejectValue: ErrorResponse }
>(
  'userChat/fetchBlockedUsers',
  async (userId, { rejectWithValue }) => {
    try {
      console.log('chatActions: Fetching blocked users for userId:', userId);
      const response = await chatApiClient.getBlockedUsers(userId);
      console.log('chatActions: Blocked users response:', response);
      return response;
    } catch (error: any) {
      console.error('chatActions: Fetch blocked users error:', error);
      const errorResponse: ErrorResponse = {
        error: error.message || 'Échec de la récupération des utilisateurs bloqués',
        action: error.action || 'Veuillez vérifier votre connexion et réessayer.',
      };
      return rejectWithValue(errorResponse);
    }
  }
);

export const saveChatUser = createAsyncThunk<
  UserDto,
  Partial<UserDto>,
  { rejectValue: ErrorResponse }
>(
  'userChat/saveChatUser',
  async (userData, { rejectWithValue }) => {
    try {
      console.log('chatActions: Saving chat user:', userData);
      const response = await chatApiClient.saveUser(userData);
      console.log('chatActions: Chat user save response:', response);
      const user: UserDto = {
        ...response,
        lastConnectedAt: response.lastConnectedAt
          ? typeof response.lastConnectedAt === 'string' && response.lastConnectedAt.includes('T')
            ? response.lastConnectedAt
            : new Date(response.lastConnectedAt).toISOString()
          : null,
      };
      return user;
    } catch (error: any) {
      console.error('chatActions: Save chat user error:', error);
      const errorResponse: ErrorResponse = {
        error: error.message || 'Échec de la sauvegarde de l’utilisateur',
        action: error.action || 'Veuillez réessayer.',
      };
      return rejectWithValue(errorResponse);
    }
  }
);

export const fetchOrSaveChatUser = createAsyncThunk<
  UserDto,
  Partial<UserDto>,
  { rejectValue: ErrorResponse }
>(
  'userChat/fetchOrSaveChatUser',
  async (userData: Partial<UserDto>, { rejectWithValue }) => {
    try {
      const token = await AsyncStorage.getItem('authToken');
      console.log('chatActions: Token retrieved:', token ? 'Valid token' : 'No token');
      if (!token) {
        console.error('chatActions: No token found');
        return rejectWithValue({
          error: 'No token found',
          action: 'Veuillez vous reconnecter.',
        });
      }
      let tokenUserId: string;
      try {
        const decodedToken: DecodedToken = decodeJwt(token);
        tokenUserId = decodedToken.sub;
        console.log('chatActions: Decoded token userId:', tokenUserId);
      } catch (error) {
        console.error('chatActions: Failed to decode JWT token:', error);
        return rejectWithValue({
          error: 'Failed to decode JWT token',
          action: 'Veuillez vous reconnecter.',
        });
      }
      if (tokenUserId !== userData.userId) {
        console.error('chatActions: Token userId does not match provided userId');
        return rejectWithValue({
          error: 'Token mismatch',
          action: 'Veuillez vous reconnecter.',
        });
      }
      if (!userData.email) {
        console.error('chatActions: Email is required');
        return rejectWithValue({
          error: 'Email is required',
          action: 'Veuillez fournir un email valide.',
        });
      }
      console.log('chatActions: Fetching or saving user with email:', userData.email, 'userData:', userData);
      let existingUser: UserDto | null = null;
      try {
        const response = await chatApiClient.getUserByEmail(userData.email);
        existingUser = {
          ...response,
          lastConnectedAt: response.lastConnectedAt
            ? typeof response.lastConnectedAt === 'string' && response.lastConnectedAt.includes('T')
              ? response.lastConnectedAt
              : new Date(response.lastConnectedAt).toISOString()
            : null,
        };
        console.log('chatActions: User exists:', existingUser);
      } catch (error: any) {
        console.error('chatActions: Error checking user by email:', error);
        if (error.status === 404) {
          existingUser = null;
        } else {
          throw error;
        }
      }
      if (existingUser) {
        if (
          userData.firstName === existingUser.firstName &&
          userData.lastName === existingUser.lastName &&
          userData.pseudo === existingUser.pseudo &&
          userData.role === existingUser.role
        ) {
          console.log('chatActions: No changes detected for user:', existingUser.userId);
          return existingUser;
        }
        const updateData: Partial<UserDto> = {
          userId: userData.userId || existingUser.userId,
          email: existingUser.email,
          firstName: userData.firstName || existingUser.firstName,
          lastName: userData.lastName || existingUser.lastName,
          pseudo: userData.pseudo || existingUser.pseudo,
          role: userData.role || existingUser.role || 'basicUser',
          likes: userData.likes || existingUser.likes || [],
          dislikes: userData.dislikes || existingUser.dislikes || [],
          blockedBy: userData.blockedBy || existingUser.blockedBy || [],
          blockedUsers: userData.blockedUsers || existingUser.blockedUsers || [],
          reports: userData.reports || existingUser.reports || [],
          conversations: userData.conversations || existingUser.conversations || [],
          friendRequests: userData.friendRequests || existingUser.friendRequests || [],
          sentFriendRequests: userData.sentFriendRequests || existingUser.sentFriendRequests || [],
          posts: userData.posts || existingUser.posts || [],
          notifications: userData.notifications || existingUser.notifications || [],
          followers: userData.followers || existingUser.followers || [],
          isActive: userData.isActive ?? existingUser.isActive ?? true,
        };
        console.log('chatActions: Updating user with:', updateData);
        const updatedUser = await chatApiClient.saveUser(updateData);
        console.log('chatActions: User updated:', updatedUser);
        return {
          ...updatedUser,
          lastConnectedAt: updatedUser.lastConnectedAt
            ? typeof updatedUser.lastConnectedAt === 'string' && updatedUser.lastConnectedAt.includes('T')
              ? updatedUser.lastConnectedAt
              : new Date(updatedUser.lastConnectedAt).toISOString()
            : null,
        };
      } else {
        if (!userData.userId) {
          console.error('chatActions: User ID is required for new user');
          return rejectWithValue({
            error: 'User ID is required for new user',
            action: 'Veuillez fournir un ID utilisateur valide.',
          });
        }
        const newUserData: Partial<UserDto> = {
          userId: userData.userId,
          email: userData.email,
          firstName: userData.firstName,
          lastName: userData.lastName,
          pseudo: userData.pseudo || '',
          role: userData.role || 'basicUser',
          likes: userData.likes || [],
          dislikes: userData.dislikes || [],
          blockedBy: userData.blockedBy || [],
          blockedUsers: userData.blockedUsers || [],
          reports: userData.reports || [],
          conversations: userData.conversations || [],
          friendRequests: userData.friendRequests || [],
          sentFriendRequests: userData.sentFriendRequests || [],
          posts: userData.posts || [],
          notifications: userData.notifications || [],
          followers: userData.followers || [],
          isActive: userData.isActive ?? true,
        };
        console.log('chatActions: Creating new user with:', newUserData);
        const response = await chatApiClient.saveUser(newUserData);
        console.log('chatActions: Chat user save response:', response);
        return {
          ...response,
          lastConnectedAt: response.lastConnectedAt
            ? typeof response.lastConnectedAt === 'string' && response.lastConnectedAt.includes('T')
              ? response.lastConnectedAt
              : new Date(response.lastConnectedAt).toISOString()
            : null,
        };
      }
    } catch (error: any) {
      console.error('chatActions: Error in fetchOrSaveChatUser:', error);
      const errorResponse: ErrorResponse = {
        error: error.message || 'Échec de la récupération ou sauvegarde de l’utilisateur',
        action: error.action || 'Veuillez réessayer.',
      };
      return rejectWithValue(errorResponse);
    }
  }
);

export const deactivateChatUser = createAsyncThunk<
  void,
  string,
  { rejectValue: ErrorResponse }
>(
  'userChat/deactivateChatUser',
  async (userId, { rejectWithValue }) => {
    try {
      await chatApiClient.deactivateUser(userId);
      console.log(`deactivateChatUser: Successfully deactivated user with ID ${userId}`);
    } catch (error: any) {
      console.error('Deactivate Chat User Error:', error);
      const errorResponse: ErrorResponse = {
        error: error.message || 'Échec de la désactivation de l’utilisateur',
        action: error.action || 'Veuillez réessayer.',
      };
      return rejectWithValue(errorResponse);
    }
  }
);

export const reactivateChatUser = createAsyncThunk<
  void,
  string,
  { rejectValue: ErrorResponse }
>(
  'userChat/reactivateChatUser',
  async (userId, { rejectWithValue }) => {
    try {
      await chatApiClient.reactivateUser(userId);
      console.log(`reactivateChatUser: Successfully reactivated user with ID ${userId}`);
    } catch (error: any) {
      console.error('Reactivate Chat User Error:', error);
      const errorResponse: ErrorResponse = {
        error: error.message || 'Échec de la réactivation de l’utilisateur',
        action: error.action || 'Veuillez réessayer.',
      };
      return rejectWithValue(errorResponse);
    }
  }
);

export const deleteChatUser = createAsyncThunk<
  void,
  string,
  { rejectValue: ErrorResponse }
>(
  'userChat/deleteChatUser',
  async (userId, { rejectWithValue }) => {
    try {
      await chatApiClient.deleteUser(userId);
      console.log(`deleteChatUser: Successfully deleted user with ID ${userId}`);
    } catch (error: any) {
      console.error('Delete Chat User Error:', error);
      const errorResponse: ErrorResponse = {
        error: error.message || 'Échec de la suppression de l’utilisateur',
        action: error.action || 'Veuillez réessayer.',
      };
      return rejectWithValue(errorResponse);
    }
  }
);

export const addChatActionsExtraReducers = (builder: any) => {
  builder
    .addCase(fetchChatUser.pending, (state: UserChatState) => {
      state.loading = true;
      state.error = null;
      console.log('chatActions: fetchChatUser pending');
    })
    .addCase(fetchChatUser.fulfilled, (state: UserChatState, action: PayloadAction<UserDto>) => {
      state.loading = false;
      state.users[action.payload.userId] = {
        ...action.payload,
        lastConnectedAt: action.payload.lastConnectedAt ? String(action.payload.lastConnectedAt) : null,
      };
      if (!state.user) {
        state.user = {
          ...action.payload,
          lastConnectedAt: action.payload.lastConnectedAt ? String(action.payload.lastConnectedAt) : null,
        };
      }
      if (!state.fetchedUsers.includes(action.payload.userId)) {
        state.fetchedUsers.push(action.payload.userId);
      }
      console.log('chatActions: fetchChatUser fulfilled:', action.payload);
    })
    .addCase(fetchChatUser.rejected, (state: UserChatState, action: PayloadAction<ErrorResponse | undefined>) => {
      state.loading = false;
      state.error = action.payload ? action.payload.error : 'Échec de la récupération de l’utilisateur';
      console.error('chatActions: fetchChatUser rejected:', action.payload);
    })
    .addCase(fetchBlockedUsers.pending, (state: UserChatState) => {
      state.loading = true;
      state.error = null;
      console.log('chatActions: fetchBlockedUsers pending');
    })
    .addCase(fetchBlockedUsers.fulfilled, (state: UserChatState, action: PayloadAction<{ blockedUsers: string[]; blockedBy: string[] }>) => {
      state.loading = false;
      state.blockedInfo = action.payload;
      console.log('chatActions: fetchBlockedUsers fulfilled:', action.payload);
    })
    .addCase(fetchBlockedUsers.rejected, (state: UserChatState, action: PayloadAction<ErrorResponse | undefined>) => {
      state.loading = false;
      state.error = action.payload ? action.payload.error : 'Échec de la récupération des utilisateurs bloqués';
      console.error('chatActions: fetchBlockedUsers rejected:', action.payload);
    })
    .addCase(saveChatUser.pending, (state: UserChatState) => {
      state.loading = true;
      state.error = null;
      console.log('chatActions: saveChatUser pending');
    })
    .addCase(saveChatUser.fulfilled, (state: UserChatState, action: PayloadAction<UserDto>) => {
      state.loading = false;
      state.user = {
        ...action.payload,
        lastConnectedAt: action.payload.lastConnectedAt ? String(action.payload.lastConnectedAt) : null,
      };
      state.users[action.payload.userId] = {
        ...action.payload,
        lastConnectedAt: action.payload.lastConnectedAt ? String(action.payload.lastConnectedAt) : null,
      };
      console.log('chatActions: saveChatUser fulfilled:', action.payload);
    })
    .addCase(saveChatUser.rejected, (state: UserChatState, action: PayloadAction<ErrorResponse | undefined>) => {
      state.loading = false;
      state.error = action.payload ? action.payload.error : 'Échec de la sauvegarde de l’utilisateur';
      console.error('chatActions: saveChatUser rejected:', action.payload);
    })
    .addCase(fetchOrSaveChatUser.pending, (state: UserChatState) => {
      state.loading = true;
      state.error = null;
      console.log('chatActions: fetchOrSaveChatUser pending');
    })
    .addCase(fetchOrSaveChatUser.fulfilled, (state: UserChatState, action: PayloadAction<UserDto>) => {
      state.loading = false;
      state.user = {
        ...action.payload,
        lastConnectedAt: action.payload.lastConnectedAt ? String(action.payload.lastConnectedAt) : null,
      };
      state.users[action.payload.userId] = {
        ...action.payload,
        lastConnectedAt: action.payload.lastConnectedAt ? String(action.payload.lastConnectedAt) : null,
      };
      console.log('chatActions: fetchOrSaveChatUser fulfilled:', action.payload);
    })
    .addCase(fetchOrSaveChatUser.rejected, (state: UserChatState, action: PayloadAction<ErrorResponse | undefined>) => {
      state.loading = false;
      state.error = action.payload ? action.payload.error : 'Échec de la récupération ou sauvegarde de l’utilisateur';
      console.error('chatActions: fetchOrSaveChatUser rejected:', action.payload);
    })
    .addCase(deactivateChatUser.pending, (state: UserChatState) => {
      state.loading = true;
      state.error = null;
      console.log('chatActions: deactivateChatUser pending');
    })
    .addCase(deactivateChatUser.fulfilled, (state: UserChatState, action: PayloadAction<void, string, { arg: string }>) => {
      state.loading = false;
      const userId = action.meta.arg;
      if (state.user && state.user.userId === userId) {
        state.user.isActive = false;
      }
      if (state.users[userId]) {
        state.users[userId].isActive = false;
      }
      console.log('chatActions: deactivateChatUser fulfilled for userId:', userId);
    })
    .addCase(deactivateChatUser.rejected, (state: UserChatState, action: PayloadAction<ErrorResponse | undefined>) => {
      state.loading = false;
      state.error = action.payload ? action.payload.error : 'Échec de la désactivation de l’utilisateur';
      console.error('chatActions: deactivateChatUser rejected:', action.payload);
    })
    .addCase(reactivateChatUser.pending, (state: UserChatState) => {
      state.loading = true;
      state.error = null;
      console.log('chatActions: reactivateChatUser pending');
    })
    .addCase(reactivateChatUser.fulfilled, (state: UserChatState, action: PayloadAction<void, string, { arg: string }>) => {
      state.loading = false;
      const userId = action.meta.arg;
      if (state.user && state.user.userId === userId) {
        state.user.isActive = true;
      }
      if (state.users[userId]) {
        state.users[userId].isActive = true;
      }
      console.log('chatActions: reactivateChatUser fulfilled for userId:', userId);
    })
    .addCase(reactivateChatUser.rejected, (state: UserChatState, action: PayloadAction<ErrorResponse | undefined>) => {
      state.loading = false;
      state.error = action.payload ? action.payload.error : 'Échec de la réactivation de l’utilisateur';
      console.error('chatActions: reactivateChatUser rejected:', action.payload);
    })
    .addCase(deleteChatUser.pending, (state: UserChatState) => {
      state.loading = true;
      state.error = null;
      console.log('chatActions: deleteChatUser pending');
    })
    .addCase(deleteChatUser.fulfilled, (state: UserChatState, action: PayloadAction<void, string, { arg: string }>) => {
      state.loading = false;
      const userId = action.meta.arg;
      delete state.users[userId];
      state.fetchedUsers = state.fetchedUsers.filter(id => id !== userId);
      if (state.user && state.user.userId === userId) {
        state.user = null;
      }
      console.log('chatActions: deleteChatUser fulfilled for userId:', userId);
    })
    .addCase(deleteChatUser.rejected, (state: UserChatState, action: PayloadAction<ErrorResponse | undefined>) => {
      state.loading = false;
      state.error = action.payload ? action.payload.error : 'Échec de la suppression de l’utilisateur';
      console.error('chatActions: deleteChatUser rejected:', action.payload);
    });
};