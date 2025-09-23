import { createAsyncThunk, ActionReducerMapBuilder } from '@reduxjs/toolkit';
import apiClient from '../../../../services/apiClient';
import {
  UserState,
  UpdateUserPayload,
  UpdateProfileImagesPayload,
  SelectProfileImagePayload,
  UpdatePointsActivityPayload,
  User,
  ApiResponse,
} from '../userTypes';

export const updateUser = createAsyncThunk<
  ApiResponse<{ user: User }>,
  UpdateUserPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'user/updateUser',
  async (payload, { rejectWithValue }) => {
    try {
      const { id, ...updateData } = payload;
      const response = await apiClient.put<
        ApiResponse<{ user: User }>,
        typeof updateData
      >(`/users/${id}`, updateData);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la mise à jour de l’utilisateur',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const updateProfileImages = createAsyncThunk<
  ApiResponse<{ user: User }>,
  UpdateProfileImagesPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'user/updateProfileImages',
  async (payload, { rejectWithValue }) => {
    try {
      const { id, images, imagesToDelete, imageToUpdate, updateImage, selectedImage } = payload;
      const formData = new FormData();
      if (images) {
        images.forEach((image, index) => formData.append(`images[${index}]`, image));
      }
      if (imagesToDelete) {
        formData.append('imagesToDelete', JSON.stringify(imagesToDelete));
      }
      if (imageToUpdate) {
        formData.append('imageToUpdate', imageToUpdate);
      }
      if (updateImage) {
        formData.append('updateImage', updateImage);
      }
      if (selectedImage) {
        formData.append('selectedImage', selectedImage);
      }
      const response = await apiClient.put<
        ApiResponse<{ user: User }>,
        FormData
      >(`/users/${id}/profile-images`, formData);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la mise à jour des images de profil',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const selectProfileImage = createAsyncThunk<
  ApiResponse<{ user: User }>,
  SelectProfileImagePayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'user/selectProfileImage',
  async (payload, { rejectWithValue }) => {
    try {
      const { id, selectedImage } = payload;
      const response = await apiClient.put<
        ApiResponse<{ user: User }>,
        { selectedImage: string }
      >(`/users/${id}/select-profile-image`, { selectedImage });
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la sélection de l’image de profil',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const updatePointsActivity = createAsyncThunk<
  ApiResponse<{ points: number }>,
  UpdatePointsActivityPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'user/updatePointsActivity',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.post<
        ApiResponse<{ points: number }>,
        UpdatePointsActivityPayload
      >(`/users/${payload.userId}/update-points-activity`, payload);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la mise à jour des points',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const addUpdateExtraReducers = (builder: ActionReducerMapBuilder<UserState>) => {
  builder
    .addCase(updateUser.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(updateUser.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload.data?.user || {} as User;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(updateUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = action.payload?.action || 'update_user_failed';
    })
    .addCase(updateProfileImages.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(updateProfileImages.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload.data?.user || {} as User;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(updateProfileImages.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = action.payload?.action || 'update_profile_images_failed';
    })
    .addCase(selectProfileImage.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(selectProfileImage.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload.data?.user || {} as User;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(selectProfileImage.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = action.payload?.action || 'select_profile_image_failed';
    })
    .addCase(updatePointsActivity.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(updatePointsActivity.fulfilled, (state, action) => {
      state.loading = false;
      if (state.user && action.payload.data) {
        state.user.basicInfo.appPoints = action.payload.data.points;
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(updatePointsActivity.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = action.payload?.action || 'update_points_activity_failed';
    });
};