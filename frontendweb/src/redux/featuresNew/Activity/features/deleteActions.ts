import { createAsyncThunk, ActionReducerMapBuilder } from '@reduxjs/toolkit';
import apiClient from '../../../../services/apiClient';
import {
  ActivityState,
  DeleteActivityPayload,
  DeleteRecurrentActivitiesPayload,
  DeleteActivityImagesPayload,
  ApiResponse,
} from '../activityTypes';

export const deleteActivity = createAsyncThunk<
  ApiResponse<{ success: boolean }>,
  DeleteActivityPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'activity/deleteActivity',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.delete<ApiResponse<{ success: boolean }>>(
        `/activities/${payload.id}`
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la suppression de l’activité',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const deleteActivitiesByRepeatGroupId = createAsyncThunk<
  ApiResponse<{ success: boolean }>,
  DeleteRecurrentActivitiesPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'activity/deleteActivitiesByRepeatGroupId',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.delete<ApiResponse<{ success: boolean }>>(
        `/activities/repeat/${payload.repeatGroupId}`
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la suppression des activités récurrentes',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const deleteActivityImages = createAsyncThunk<
  ApiResponse<{ success: boolean }>,
  DeleteActivityImagesPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'activity/deleteActivityImages',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.delete<ApiResponse<{ success: boolean }>>(
        `/activities/${payload.id}/images`,
        { data: { filenames: payload.filenames } }
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la suppression des images',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const addDeleteExtraReducers = (builder: ActionReducerMapBuilder<ActivityState>) => {
  builder
    .addCase(deleteActivity.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(deleteActivity.fulfilled, (state, action) => {
      state.loading = false;
      state.activities = state.activities.filter((act) => act._id !== action.meta.arg.id);
      if (state.currentActivity?._id === action.meta.arg.id) {
        state.currentActivity = null;
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(deleteActivity.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'delete_activity_failed';
    })
    .addCase(deleteActivitiesByRepeatGroupId.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(deleteActivitiesByRepeatGroupId.fulfilled, (state, action) => {
      state.loading = false;
      state.activities = state.activities.filter(
        (act) => act.schedule.repeatGroupId !== action.meta.arg.repeatGroupId
      );
      if (state.currentActivity?.schedule.repeatGroupId === action.meta.arg.repeatGroupId) {
        state.currentActivity = null;
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(deleteActivitiesByRepeatGroupId.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'delete_activities_by_repeat_group_id_failed';
    })
    .addCase(deleteActivityImages.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(deleteActivityImages.fulfilled, (state, action) => {
      state.loading = false;
      if (action.meta.arg.filenames) {
        state.activities = state.activities.map((act) =>
          act._id === action.meta.arg.id
            ? {
                ...act,
                features: {
                  ...act.features,
                  activityImages: act.features.activityImages.filter(
                    (url) => !action.meta.arg.filenames!.includes(url.split('/').pop()!)
                  ),
                },
              }
            : act
        );
        if (state.currentActivity?._id === action.meta.arg.id) {
          state.currentActivity = {
            ...state.currentActivity,
            features: {
              ...state.currentActivity.features,
              activityImages: state.currentActivity.features.activityImages.filter(
                (url) => !action.meta.arg.filenames!.includes(url.split('/').pop()!)
              ),
            },
          };
        }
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