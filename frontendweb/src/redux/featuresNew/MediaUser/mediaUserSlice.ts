import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PURGE } from 'redux-persist';
import { MediaUserState, UserImage } from './mediaUserTypes';
import {
  uploadUserImage,
  uploadMultiUserImages,
  addUploadExtraReducers,
} from './features/uploadActions';
import {
  getUserImage,
  getAllUserImages,
  addGetExtraReducers,
} from './features/getActions';
import {
  updateUserImage,
  addUpdateExtraReducers,
} from './features/updateActions';
import {
  deleteUserImage,
  deleteSelectedUserImages,
  deleteAllUserImages,
  addDeleteExtraReducers,
} from './features/deleteActions';

const initialState: MediaUserState = {
  images: [],
  currentImage: null,
  loading: false,
  error: null,
  errorAction: null,
};

const mediaUserSlice = createSlice({
  name: 'mediaUser',
  initialState,
  reducers: {
    setImages(state, action: PayloadAction<UserImage[]>) {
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
} = mediaUserSlice.actions;

export {
  uploadUserImage,
  uploadMultiUserImages,
  getUserImage,
  getAllUserImages,
  updateUserImage,
  deleteUserImage,
  deleteSelectedUserImages,
  deleteAllUserImages,
};

export default mediaUserSlice.reducer;