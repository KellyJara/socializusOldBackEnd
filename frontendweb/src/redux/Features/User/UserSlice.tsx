import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import IUser from '../../../types/User/IUser';

type UserActionPayload<T> = {
  id: string;
  value: T;
};

interface UserStateType {
  user: IUser;
  userIdStorage: string;
  isUserIdAvailable: boolean;
  isLoading: boolean;
  allUsers: IUser[];
  visitId: string;
  isRead: boolean;
  notificationId: string;
}

const initialState: UserStateType = {
  user: {} as IUser,
  userIdStorage: '',
  isUserIdAvailable: false,
  isLoading: false,
  allUsers: [],
  visitId: '',
  isRead: false,
  notificationId: '',
};

const UserSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<UserActionPayload<IUser>>) => {
      state.user = action.payload.value;
      state.userIdStorage = action.payload.value._id || '';
      state.isUserIdAvailable = !!action.payload.value._id;
    },
    setUserRole: (
      state,
      action: PayloadAction<UserActionPayload<'adminUser' | 'ambassadorUser' | 'basicUser' | 'moderatorUser'>>
    ) => {
      state.user.roleApp = action.payload.value;
    },
    setAllUsers: (state, action: PayloadAction<UserActionPayload<IUser[]>>) => {
      console.log("Avant:", state.allUsers);
      state.allUsers = action.payload.value;
      console.log("Après:", state.allUsers);
    },
    updateUser: (state, action: PayloadAction<UserActionPayload<IUser>>) => {
      state.user = action.payload.value;
      state.userIdStorage = action.payload.value._id || '';
      state.isUserIdAvailable = !!action.payload.value._id;
    },
    updateUserProperties: (state, action: PayloadAction<UserActionPayload<Partial<IUser>>>) => {
      state.user = { ...state.user, ...action.payload.value };
    },
    updateUserProfileImage: (state, action: PayloadAction<UserActionPayload<string>>) => {
      state.user!.profileImage = action.payload.value;
    },
    getUserbyId: (_state, _action: PayloadAction<UserActionPayload<IUser>>) => {
      // fonction à implémenter
    },
    logout: (state) => {
      state.user = {} as IUser;
      state.userIdStorage = '';
      state.isLoading = false;
      state.allUsers = [];
      state.visitId = '';
      state.isRead = false;
      state.notificationId = '';
    },
    getAllUsers: () => {
      // Cette fonction est à implémenter
    },
    fetchUserFromAllUsers: (_allUsers) => {
      // Cette fonction est à implémenter
    },
  },
});

export default UserSlice;