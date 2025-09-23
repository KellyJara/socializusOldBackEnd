import { createAsyncThunk, ActionReducerMapBuilder } from '@reduxjs/toolkit';
import apiClient from '../../../../services/apiClient';
import {
  MediaActivitiesState,
  GetActivityImagesPayload,
  ApiResponse,
} from '../mediaActivitiesTypes';

export const getActivityImages = createAsyncThunk<
  ApiResponse<string | string[]>,
  GetActivityImagesPayload,
  { rejectValue: { message: string; status?: number; code?: string; details?: { name: string; error: { code: string; message: string; description?: string } }[] } }
>(
  'mediaActivities/getActivityImages',
  async (payload, { rejectWithValue }) => {
    try {
      const query = payload.filename ? `?filename=${encodeURIComponent(payload.filename)}` : '';
      const response = await apiClient.get<ApiResponse<string | string[]>>(
        `/media-activities/images/${payload.activityId}${query}`
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; code?: string; details?: { name: string; error: { code: string; message: string; description?: string } }[] } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la récupération des images',
        status: err.response?.status,
        code: err.response?.data.code,
        details: err.response?.data.details,
      });
    }
  }
);

export const addGetExtraReducers = (builder: ActionReducerMapBuilder<MediaActivitiesState>) => {
  builder
    .addCase(getActivityImages.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getActivityImages.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data && typeof action.payload.data === 'string') {
        state.currentImage = action.payload.data;
      } else if (action.payload.data && Array.isArray(action.payload.data)) {
        state.images = [
          ...state.images.filter((img) => img.activityId !== action.meta.arg.activityId),
          {
            _id: '',
            activityId: action.meta.arg.activityId,
            urls: action.payload.data,
            hashedId: '',
            status: 'permanent',
          },
        ];
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getActivityImages.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'get_activity_images_failed';
    });
};