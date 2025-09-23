import { createAsyncThunk, ActionReducerMapBuilder } from '@reduxjs/toolkit';
import apiClient from '../../../../services/apiClient';
import {
  MediaUserState,
  UploadUserImagePayload,
  UploadMultiUserImagesPayload,
  ApiResponse,
  UploadMultiResponse,
} from '../mediaUserTypes';

export const uploadUserImage = createAsyncThunk<
  ApiResponse<string>,
  UploadUserImagePayload,
  { rejectValue: { message: string; status?: number; code?: string; details?: { name: string; error: { code: string; message: string; description?: string } }[] } }
>(
  'mediaUser/uploadUserImage',
  async (payload, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append('image', payload.image);
      const response = await apiClient.post<
        ApiResponse<string>,
        FormData
      >('/media-user/upload', formData);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; code?: string; details?: { name: string; error: { code: string; message: string; description?: string } }[] } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de l’upload de l’image',
        status: err.response?.status,
        code: err.response?.data.code,
        details: err.response?.data.details,
      });
    }
  }
);

export const uploadMultiUserImages = createAsyncThunk<
  ApiResponse<UploadMultiResponse>,
  UploadMultiUserImagesPayload,
  { rejectValue: { message: string; status?: number; code?: string; details?: { name: string; error: { code: string; message: string; description?: string } }[] } }
>(
  'mediaUser/uploadMultiUserImages',
  async (payload, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      payload.images.forEach((image, index) => formData.append(`images[${index}]`, image));
      const response = await apiClient.post<
        ApiResponse<UploadMultiResponse>,
        FormData
      >('/media-user/upload-multi', formData);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; code?: string; details?: { name: string; error: { code: string; message: string; description?: string } }[] } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de l’upload des images multiples',
        status: err.response?.status,
        code: err.response?.data.code,
        details: err.response?.data.details,
      });
    }
  }
);

export const addUploadExtraReducers = (builder: ActionReducerMapBuilder<MediaUserState>) => {
  builder
    .addCase(uploadUserImage.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(uploadUserImage.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data) {
        state.images = [
          ...state.images.filter((img) => img.userId !== action.meta.arg.userId),
          {
            _id: action.payload.data,
            userId: action.meta.arg.userId,
            urls: [action.payload.data],
            hashedId: '',
            status: 'permanent',
          },
        ];
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(uploadUserImage.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'upload_user_image_failed';
    })
    .addCase(uploadMultiUserImages.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(uploadMultiUserImages.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data?.results) {
        const newUrls = action.payload.data.results
          .filter((result) => result.link)
          .map((result) => result.link!);
        state.images = [
          ...state.images.filter((img) => img.userId !== action.meta.arg.userId),
          {
            _id: action.payload.data.results[0]?.id || '',
            userId: action.meta.arg.userId,
            urls: newUrls,
            hashedId: '',
            status: 'permanent',
          },
        ];
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(uploadMultiUserImages.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'upload_multi_user_images_failed';
    });
};