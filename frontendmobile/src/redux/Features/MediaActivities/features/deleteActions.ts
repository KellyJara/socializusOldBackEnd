import { createAsyncThunk, ActionReducerMapBuilder } from '@reduxjs/toolkit';
import apiClient from '../../../../services/apiClient';
import {
  MediaActivitiesState,
  DeleteActivityImagesPayload,
  ApiResponse,
  DeleteImagesResponse,
} from '../mediaActivitiesTypes';

export const deleteActivityImages = createAsyncThunk<
  ApiResponse<DeleteImagesResponse>,
  DeleteActivityImagesPayload,
  { rejectValue: { message: string; status?: number; code?: string; details?: { name: string; error: { code: string; message: string; description?: string } }[] } }
>(
  'mediaActivities/deleteActivityImages',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.delete<ApiResponse<DeleteImagesResponse>>(
        `/media-activities/${payload.activityId}/images`,
        { data: { filenames: payload.filenames } }
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; code?: string; details?: { name: string; error: { code: string; message: string; description?: string } }[] } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la suppression des images',
        status: err.response?.status,
        code: err.response?.data.code,
        details: err.response?.data.details,
      });
    }
  }
);

export const addDeleteExtraReducers = (builder: ActionReducerMapBuilder<MediaActivitiesState>) => {
  builder
    .addCase(deleteActivityImages.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(deleteActivityImages.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data?.results) {
        const deletedFilenames = action.payload.data.results
          .filter((result) => result.message && !result.error)
          .map((result) => result.name);
        state.images = state.images.map((img) =>
          img.activityId === action.meta.arg.activityId
            ? {
                ...img,
                urls: img.urls.filter((url) => !deletedFilenames.includes(url.split('/').pop()!)),
              }
            : img
        );
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(deleteActivityImages.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'delete_activity_images_failed';
    });
};