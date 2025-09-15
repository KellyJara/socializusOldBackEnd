import { createAsyncThunk, ActionReducerMapBuilder } from '@reduxjs/toolkit';
import apiClient from '../../../../services/apiClient';
import {
  ActivityState,
  UpdateActivityPayload,
  UpdateActivityImagesPayload,
  SelectMainActivityImagePayload,
  ApiResponse,
  Activity,
} from '../activityTypes';

export const updateActivity = createAsyncThunk<
  ApiResponse<{ activity: Activity }>,
  UpdateActivityPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'activity/updateActivity',
  async (payload, { rejectWithValue }) => {
    try {
      const { id, ...updateData } = payload;
      const response = await apiClient.put<
        ApiResponse<{ activity: Activity }>,
        typeof updateData
      >(`/activities/${id}`, updateData);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la mise à jour de l’activité',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const updateActivityOne = createAsyncThunk<
  ApiResponse<{ activity: Activity }>,
  UpdateActivityPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'activity/updateActivityOne',
  async (payload, { rejectWithValue }) => {
    try {
      const { id, ...updateData } = payload;
      const response = await apiClient.put<
        ApiResponse<{ activity: Activity }>,
        typeof updateData
      >(`/activities/activityOne/${id}`, updateData);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la mise à jour de l’activité unique',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const updateActivitiesByRepeatGroupId = createAsyncThunk<
  ApiResponse<{ updatedActivities: Activity[] }>,
  { id: string; repeatGroupId: string; updateData: UpdateActivityPayload },
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'activity/updateActivitiesByRepeatGroupId',
  async (payload, { rejectWithValue }) => {
    try {
      const { id, repeatGroupId, updateData } = payload;
      const { id: _, ...data } = updateData;
      const response = await apiClient.put<
        ApiResponse<{ updatedActivities: Activity[] }>,
        typeof data
      >(`/activities/${id}/repeat/${repeatGroupId}`, data);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la mise à jour des activités récurrentes',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const updateActivityImages = createAsyncThunk<
  ApiResponse<{ activity: Activity }>,
  UpdateActivityImagesPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'activity/updateActivityImages',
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
        ApiResponse<{ activity: Activity }>,
        FormData
      >(`/activities/${id}/update-images`, formData);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la mise à jour des images',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const selectMainActivityImage = createAsyncThunk<
  ApiResponse<{ activity: Activity }>,
  SelectMainActivityImagePayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'activity/selectMainActivityImage',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.put<
        ApiResponse<{ activity: Activity }>,
        { selectedImage: string }
      >(`/activities/${payload.id}/select-main-image`, { selectedImage: payload.selectedImage });
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la sélection de l’image principale',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const addUpdateExtraReducers = (builder: ActionReducerMapBuilder<ActivityState>) => {
  builder
    .addCase(updateActivity.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(updateActivity.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data?.activity) {
        state.activities = [
          ...state.activities.filter((act) => act._id !== action.payload.data!.activity._id),
          action.payload.data.activity,
        ];
        state.currentActivity = action.payload.data.activity;
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(updateActivity.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'update_activity_failed';
    })
    .addCase(updateActivityOne.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(updateActivityOne.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data?.activity) {
        state.activities = [
          ...state.activities.filter((act) => act._id !== action.payload.data!.activity._id),
          action.payload.data.activity,
        ];
        state.currentActivity = action.payload.data.activity;
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(updateActivityOne.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'update_activity_one_failed';
    })
    .addCase(updateActivitiesByRepeatGroupId.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(updateActivitiesByRepeatGroupId.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data?.updatedActivities) {
        state.activities = [
          ...state.activities.filter((act) => !action.payload.data!.updatedActivities.some((upd) => upd._id === act._id)),
          ...action.payload.data.updatedActivities,
        ];
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(updateActivitiesByRepeatGroupId.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'update_activities_by_repeat_group_id_failed';
    })
    .addCase(updateActivityImages.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(updateActivityImages.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data?.activity) {
        state.activities = [
          ...state.activities.filter((act) => act._id !== action.payload.data!.activity._id),
          action.payload.data.activity,
        ];
        state.currentActivity = action.payload.data.activity;
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(updateActivityImages.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'update_activity_images_failed';
    })
    .addCase(selectMainActivityImage.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(selectMainActivityImage.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data?.activity) {
        state.activities = [
          ...state.activities.filter((act) => act._id !== action.payload.data!.activity._id),
          action.payload.data.activity,
        ];
        state.currentActivity = action.payload.data.activity;
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(selectMainActivityImage.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'select_main_activity_image_failed';
    });
};