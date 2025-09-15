import { createAsyncThunk, ActionReducerMapBuilder } from '@reduxjs/toolkit';
import apiClient from '../../../../services/apiClient';
import {
  MediaUserState,
  DeleteUserImagePayload,
  DeleteSelectedUserImagesPayload,
  DeleteAllUserImagesPayload,
  ApiResponse,
  DeleteImagesResponse,
  DeleteAllImagesResponse,
} from '../mediaUserTypes';

export const deleteUserImage = createAsyncThunk<
  ApiResponse<void>,
  DeleteUserImagePayload,
  { rejectValue: { message: string; status?: number; code?: string; details?: { name: string; error: { code: string; message: string; description?: string } }[] } }
>(
  'mediaUser/deleteUserImage',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.delete<ApiResponse<void>>(
        `/media-user/delete/${payload.userId}/${payload.filename}`
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; code?: string; details?: { name: string; error: { code: string; message: string; description?: string } }[] } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la suppression de l’image',
        status: err.response?.status,
        code: err.response?.data.code,
        details: err.response?.data.details,
      });
    }
  }
);

export const deleteSelectedUserImages = createAsyncThunk<
  ApiResponse<DeleteImagesResponse>,
  DeleteSelectedUserImagesPayload,
  { rejectValue: { message: string; status?: number; code?: string; details?: { name: string; error: { code: string; message: string; description?: string } }[] } }
>(
  'mediaUser/deleteSelectedUserImages',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.delete<ApiResponse<DeleteImagesResponse>>(
        `/media-user/delete-selected/${payload.userId}`,
        { data: { filenames: payload.filenames } }
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; code?: string; details?: { name: string; error: { code: string; message: string; description?: string } }[] } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la suppression des images sélectionnées',
        status: err.response?.status,
        code: err.response?.data.code,
        details: err.response?.data.details,
      });
    }
  }
);

export const deleteAllUserImages = createAsyncThunk<
  ApiResponse<DeleteAllImagesResponse>,
  DeleteAllUserImagesPayload,
  { rejectValue: { message: string; status?: number; code?: string; details?: { name: string; error: { code: string; message: string; description?: string } }[] } }
>(
  'mediaUser/deleteAllUserImages',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.delete<ApiResponse<DeleteAllImagesResponse>>(
        `/media-user/delete-all/${payload.userId}`
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; code?: string; details?: { name: string; error: { code: string; message: string; description?: string } }[] } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la suppression de toutes les images',
        status: err.response?.status,
        code: err.response?.data.code,
        details: err.response?.data.details,
      });
    }
  }
);

export const addDeleteExtraReducers = (builder: ActionReducerMapBuilder<MediaUserState>) => {
  builder
    .addCase(deleteUserImage.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(deleteUserImage.fulfilled, (state, action) => {
      state.loading = false;
      state.images = state.images.map((img) =>
        img.userId === action.meta.arg.userId
          ? {
              ...img,
              urls: img.urls.filter((url) => !url.includes(action.meta.arg.filename)),
            }
          : img
      );
      state.error = null;
      state.errorAction = null;
    })
    .addCase(deleteUserImage.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'delete_user_image_failed';
    })
    .addCase(deleteSelectedUserImages.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(deleteSelectedUserImages.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data?.results) {
        const deletedFilenames = action.payload.data.results
          .filter((result) => result.message && !result.error)
          .map((result) => result.name);
        state.images = state.images.map((img) =>
          img.userId === action.meta.arg.userId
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
    .addCase(deleteSelectedUserImages.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'delete_selected_user_images_failed';
    })
    .addCase(deleteAllUserImages.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(deleteAllUserImages.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data?.deleted_files) {
        state.images = state.images.map((img) =>
          img.userId === action.meta.arg.userId
            ? {
                ...img,
                urls: img.urls.filter(
                  (url) => !action.payload.data!.deleted_files.includes(url.split('/').pop()!)
                ),
              }
            : img
        );
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(deleteAllUserImages.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'delete_all_user_images_failed';
    });
};