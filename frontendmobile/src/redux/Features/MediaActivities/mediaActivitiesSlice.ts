import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PURGE } from 'redux-persist';
import { MediaActivitiesState, ActivityImage } from './mediaActivitiesTypes';
import {
  uploadActivityImage,
  uploadMultiActivityImages,
  addUploadExtraReducers,
} from './features/uploadActions';
import {
  getActivityImages,
  addGetExtraReducers,
} from './features/getActions';
import {
  updateActivityImage,
  addUpdateExtraReducers,
} from './features/updateActions';
import {
  deleteActivityImages,
  addDeleteExtraReducers,
} from './features/deleteActions';

const initialState: MediaActivitiesState = {
  images: [],
  currentImage: null,
  loading: false,
  error: null,
  errorAction: null,
};

const mediaActivitiesSlice = createSlice({
  name: 'mediaActivities',
  initialState,
  reducers: {
    setImages(state, action: PayloadAction<ActivityImage[]>) {
      state.images = action.payload;
    },
    resetError(state) {
      state.error = null;
      state.errorAction = null;
    },
  },
  extraReducers: (builder) => {
    addUploadExtraReducers(builder);
    addGetExtraReducers(builder);
    addUpdateExtraReducers(builder);
    addDeleteExtraReducers(builder);
    builder.addCase(PURGE, () => initialState);
  },
});

export const {
  setImages,
  resetError,
} = mediaActivitiesSlice.actions;

export {
  uploadActivityImage,
  uploadMultiActivityImages,
  getActivityImages,
  updateActivityImage,
  deleteActivityImages,
};

export default mediaActivitiesSlice.reducer;