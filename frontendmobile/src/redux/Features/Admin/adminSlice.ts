import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PURGE } from 'redux-persist';
import { AdminState, BannedUser, BannedActivity, Activity } from './adminTypes';
import {
  deleteUser,
  shadowBanUser,
  unShadowBanUser,
  banUser,
  unBanUser,
  updateUserRole,
  adminUpdateUser,
  selfDowngrade,
  addUserExtraReducers,
} from './features/userActions';
import {
  deleteActivity,
  shadowBanActivity,
  banActivity,
  unBanActivity,
  adminUpdateActivity,
  getAllActivities,
  getShadowBannedActivities,
  getNonShadowedActivities,
  addActivityExtraReducers,
} from './features/activityActions';
import { deleteParticipant, addParticipantExtraReducers } from './features/participantActions';
import { getBannedUsers, getBannedActivities, addListExtraReducers } from './features/listActions';

const initialState: AdminState = {
  bannedUsers: [],
  bannedActivities: [],
  activities: [],
  loading: false,
  error: null,
  errorAction: null,
};

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    setBannedUsers(state, action: PayloadAction<BannedUser[]>) {
      state.bannedUsers = action.payload;
    },
    setBannedActivities(state, action: PayloadAction<BannedActivity[]>) {
      state.bannedActivities = action.payload;
    },
    setActivities(state, action: PayloadAction<Activity[]>) {
      state.activities = action.payload;
    },
    resetError(state) {
      state.error = null;
      state.errorAction = null;
    },
  },
  extraReducers: (builder) => {
    addUserExtraReducers(builder);
    addActivityExtraReducers(builder);
    addParticipantExtraReducers(builder);
    addListExtraReducers(builder);
    builder.addCase(PURGE, () => initialState);
  },
});

export const {
  setBannedUsers,
  setBannedActivities,
  setActivities,
  resetError,
} = adminSlice.actions;

export {
  deleteUser,
  shadowBanUser,
  unShadowBanUser,
  banUser,
  unBanUser,
  updateUserRole,
  adminUpdateUser,
  selfDowngrade,
  deleteActivity,
  shadowBanActivity,
  banActivity,
  unBanActivity,
  adminUpdateActivity,
  getAllActivities,
  getShadowBannedActivities,
  getNonShadowedActivities,
  deleteParticipant,
  getBannedUsers,
  getBannedActivities,
};

export default adminSlice.reducer;