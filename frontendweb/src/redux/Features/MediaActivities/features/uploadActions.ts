import { createAsyncThunk, ActionReducerMapBuilder } from '@reduxjs/toolkit';
import apiClient from '../../../../services/apiClient';
import {
  MediaActivitiesState,
  UploadActivityImagePayload,
  UploadMultiActivityImagesPayload,
  ApiResponse,
  UploadMultiResponse,
} from '../mediaActivitiesTypes';

export const uploadActivityImage = createAsyncThunk<
  ApiResponse<string>,
  UploadActivityImagePayload,
  { rejectValue: { message: string; status?: number; code?: string; details?: { name: string; error: { code: string; message: string; description?: string } }[] } }
>(
  'mediaActivities/uploadActivityImage',
  async (payload, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append('images', payload.image);
      formData.append('activityId', payload.activityId);
      const response = await apiClient.post<
        ApiResponse<string>,
        FormData
      >('/media-activities/upload', formData);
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

export const uploadMultiActivityImages = createAsyncThunk<
  ApiResponse<UploadMultiResponse>,
  UploadMultiActivityImagesPayload,
  { rejectValue: { message: string; status?: number; code?: string; details?: { name: string; error: { code: string; message: string; description?: string } }[] } }
>(
  'mediaActivities/uploadMultiActivityImages',
  async (payload, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      payload.images.forEach((image, index) => formData.append(`images[${index}]`, image));
      formData.append('activityId', payload.activityId);
      const response = await apiClient.post<
        ApiResponse<UploadMultiResponse>,
        FormData
      >('/media-activities/upload-multi', formData);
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

export const addUploadExtraReducers = (builder: ActionReducerMapBuilder<MediaActivitiesState>) => {
  builder
    .addCase(uploadActivityImage.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(uploadActivityImage.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data) {
        state.images = [
          ...state.images.filter((img) => img.activityId !== action.meta.arg.activityId),
          {
            _id: action.payload.data,
            activityId: action.meta.arg.activityId,
            urls: [action.payload.data],
            hashedId: '',
            status: 'permanent',
          },
        ];
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(uploadActivityImage.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'upload_activity_image_failed';
    })
    .addCase(uploadMultiActivityImages.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(uploadMultiActivityImages.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data?.results) {
        const newUrls = action.payload.data.results
          .filter((result) => result.link)
          .map((result) => result.link!);
        state.images = [
          ...state.images.filter((img) => img.activityId !== action.meta.arg.activityId),
          {
            _id: action.payload.data.results[0]?.id || '',
            activityId: action.meta.arg.activityId,
            urls: newUrls,
            hashedId: '',
            status: 'permanent',
          },
        ];
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(uploadMultiActivityImages.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'upload_multi_activity_images_failed';
    });
};