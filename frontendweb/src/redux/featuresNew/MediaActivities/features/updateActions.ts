import { createAsyncThunk, ActionReducerMapBuilder } from '@reduxjs/toolkit';
import apiClient from '../../../../services/apiClient';
import {
  MediaActivitiesState,
  UpdateActivityImagePayload,
  ApiResponse,
} from '../mediaActivitiesTypes';

export const updateActivityImage = createAsyncThunk<
  ApiResponse<string>,
  UpdateActivityImagePayload,
  { rejectValue: { message: string; status?: number; code?: string; details?: { name: string; error: { code: string; message: string; description?: string } }[] } }
>(
  'mediaActivities/updateActivityImage',
  async (payload, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append('image', payload.image);
      const response = await apiClient.put<
        ApiResponse<string>,
        FormData
      >(`/media-activities/update/${payload.activityId}/${payload.filename}`, formData);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; code?: string; details?: { name: string; error: { code: string; message: string; description?: string } }[] } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la mise à jour de l’image',
        status: err.response?.status,
        code: err.response?.data.code,
        details: err.response?.data.details,
      });
    }
  }
);

export const addUpdateExtraReducers = (builder: ActionReducerMapBuilder<MediaActivitiesState>) => {
  builder
    .addCase(updateActivityImage.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(updateActivityImage.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data) {
        state.images = state.images.map((img) =>
          img.activityId === action.meta.arg.activityId
            ? {
                ...img,
                urls: img.urls.map((url) =>
                  url.includes(action.meta.arg.filename) ? action.payload.data! : url
                ),
              }
            : img
        );
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(updateActivityImage.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'update_activity_image_failed';
    });
};