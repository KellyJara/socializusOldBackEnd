import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PURGE } from 'redux-persist';
import { ActivityState, Activity } from './activityTypes';
import {
  createActivity,
  createRecurrentActivities,
  addCreateExtraReducers,
} from './features/createActions';
import {
  getActivityById,
  getAllActivities,
  getNonShadowActivities,
  getAllActivityFeaturedImages,
  getActivityImages,
  isArchived,
  addGetExtraReducers,
} from './features/getActions';
import {
  updateActivity,
  updateActivityOne,
  updateActivitiesByRepeatGroupId,
  updateActivityImages,
  selectMainActivityImage,
  addUpdateExtraReducers,
} from './features/updateActions';
import {
  deleteActivity,
  deleteActivitiesByRepeatGroupId,
  deleteActivityImages,
  addDeleteExtraReducers,
} from './features/deleteActions';
import {
  joinActivity,
  leaveActivity,
  addCoOrganizer,
  approveCoOrganizers,
  approveWaitingListUsers,
  addParticipationExtraReducers,
} from './features/participationActions';
const initialState: ActivityState = {
  activities: [],
  currentActivity: null,
  currentImage: null,
  loading: false,
  error: null,
  errorAction: null,
};

const activitySlice = createSlice({
  name: 'activity',
  initialState,
  reducers: {
    setActivities(state, action: PayloadAction<Activity[]>) {
      state.activities = action.payload;
    },
    setCurrentActivity(state, action: PayloadAction<Activity | null>) {
      state.currentActivity = action.payload;
    },
    resetError(state) {
      state.error = null;
      state.errorAction = null;
    },
  },
  extraReducers: (builder) => {
    addCreateExtraReducers(builder);
    addGetExtraReducers(builder);
    addUpdateExtraReducers(builder);
    addDeleteExtraReducers(builder);
    addParticipationExtraReducers(builder);
    builder.addCase(PURGE, () => initialState);
  },
});

export const {
  setActivities,
  setCurrentActivity,
  resetError,
} = activitySlice.actions;

export {
  createActivity,
  createRecurrentActivities,
  getActivityById,
  getAllActivities,
  getNonShadowActivities,
  getAllActivityFeaturedImages,
  getActivityImages,
  isArchived,
  updateActivity,
  updateActivityOne,
  updateActivitiesByRepeatGroupId,
  updateActivityImages,
  selectMainActivityImage,
  deleteActivity,
  deleteActivitiesByRepeatGroupId,
  deleteActivityImages,
  joinActivity,
  leaveActivity,
  addCoOrganizer,
  approveCoOrganizers,
  approveWaitingListUsers,
};

export default activitySlice.reducer;