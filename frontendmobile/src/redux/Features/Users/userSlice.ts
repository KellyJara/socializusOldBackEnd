import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PURGE } from 'redux-persist';
import { UserState, User } from './userTypes';
import {
  validateDeleteInfo,
  addValidateDeleteInfoExtraReducers,
} from './features/validateActions';
  import {
  verifyEmail,
  verifyPseudo,
  verifySponsorshipCode,
  getSimilarPseudos,
  addVerificationExtraReducers,
} from './features/verificationActions';
import {
  getUserById,
  getUsersByIds,
  getUserStatus,
  getPoints,
  getSponsorshipCount,
  getAllUsers,
  getBasicInfo,
  getMainProfileImage,
  addGetExtraReducers,
} from './features/getActions';
  import {
  updateUser,
  updateProfileImages,
  selectProfileImage,
  updatePointsActivity,
  addUpdateExtraReducers,
} from './features/updateActions';
import { deleteUser, addDeleteExtraReducers } from './features/deleteActions';

const initialState: UserState = {
  user: null,
  users: [],
  loading: false,
  error: null,
  errorAction: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<User>) {
      state.user = action.payload;
    },
    updateUserState(state, action: PayloadAction<Partial<User>>) {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
    resetError(state) {
      state.error = null;
      state.errorAction = null;
    },
  },
  extraReducers: (builder) => {
    addValidateDeleteInfoExtraReducers(builder);
    addVerificationExtraReducers(builder);
    addGetExtraReducers(builder);
    addUpdateExtraReducers(builder);
    addDeleteExtraReducers(builder);

    builder.addCase(PURGE, () => initialState);
  },
});

export const {
  setUser,
  updateUserState,
  resetError,
} = userSlice.actions;

export {
  validateDeleteInfo,
  verifyEmail,
  verifyPseudo,
  verifySponsorshipCode,
  getSimilarPseudos,
  getUserById,
  getUsersByIds,
  getUserStatus,
  getPoints,
  getSponsorshipCount,
  getAllUsers,
  getBasicInfo,
  getMainProfileImage,
  updateUser,
  updateProfileImages,
  selectProfileImage,
  updatePointsActivity,
  deleteUser,
};

export default userSlice.reducer;