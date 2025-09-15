import { createAsyncThunk, ActionReducerMapBuilder } from '@reduxjs/toolkit';
import apiClient from '../../../../services/apiClient';
import {
  AdminState,
  DeleteActivityPayload,
  ShadowBanActivityPayload,
  BanActivityPayload,
  UnBanActivityPayload,
  AdminUpdateActivityPayload,
  GetNonShadowedActivitiesPayload,
  DeleteResponse,
  ApiResponse,
  Activity,
} from '../adminTypes';

export const deleteActivity = createAsyncThunk<
  ApiResponse<DeleteResponse>,
  DeleteActivityPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'admin/deleteActivity',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.delete<ApiResponse<DeleteResponse>>(
        `/admin/activities/${payload.id}`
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

export const shadowBanActivity = createAsyncThunk<
  ApiResponse<DeleteResponse>,
  ShadowBanActivityPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'admin/shadowBanActivity',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.put<
        ApiResponse<DeleteResponse>,
        { reason?: string }
      >(`/admin/activities/${payload.id}/shadow-ban`, { reason: payload.reason });
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors du shadow-ban de l’activité',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const banActivity = createAsyncThunk<
  ApiResponse<DeleteResponse>,
  BanActivityPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'admin/banActivity',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.put<
        ApiResponse<DeleteResponse>,
        { reason?: string }
      >(`/admin/activities/${payload.id}/ban`, { reason: payload.reason });
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors du bannissement de l’activité',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const unBanActivity = createAsyncThunk<
  ApiResponse<DeleteResponse>,
  UnBanActivityPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'admin/unBanActivity',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.put<
        ApiResponse<DeleteResponse>,
        Record<string, never>
      >(`/admin/activities/${payload.id}/un-ban`, {});
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors du dé-bannissement de l’activité',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const adminUpdateActivity = createAsyncThunk<
  ApiResponse<{ activity: Activity; message: string }>,
  AdminUpdateActivityPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'admin/adminUpdateActivity',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.put<
        ApiResponse<{ activity: Activity; message: string }>,
        typeof payload.updateData
      >(`/admin/activities/${payload.id}/update`, payload.updateData);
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

export const getAllActivities = createAsyncThunk<
  ApiResponse<{ activities: Activity[] }>,
  void,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'admin/getAllActivities',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<ApiResponse<{ activities: Activity[] }>>(
        '/admin/activities'
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la récupération des activités',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const getShadowBannedActivities = createAsyncThunk<
  ApiResponse<{ activities: Activity[] }>,
  void,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'admin/getShadowBannedActivities',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<ApiResponse<{ activities: Activity[] }>>(
        '/admin/activities/shadow-banned'
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la récupération des activités shadow-banned',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const getNonShadowedActivities = createAsyncThunk<
  ApiResponse<{ activities: Activity[] }>,
  GetNonShadowedActivitiesPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'admin/getNonShadowedActivities',
  async (payload, { rejectWithValue }) => {
    try {
      const query = new URLSearchParams();
      if (payload.fields) query.append('fields', payload.fields);
      if (payload.skip !== undefined) query.append('skip', payload.skip.toString());
      if (payload.limit !== undefined) query.append('limit', payload.limit.toString());
      const response = await apiClient.get<ApiResponse<{ activities: Activity[] }>>(
        `/admin/activities/non-shadowed?${query.toString()}`
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la récupération des activités non shadow-banned',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const addActivityExtraReducers = (builder: ActionReducerMapBuilder<AdminState>) => {
  builder
    .addCase(deleteActivity.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(deleteActivity.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data?.success) {
        state.activities = state.activities.filter(
          (activity) => activity._id !== action.meta.arg.id
        );
        state.bannedActivities = state.bannedActivities.filter(
          (banned) => banned.activityId !== action.meta.arg.id
        );
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(deleteActivity.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'delete_activity_failed';
    })
    .addCase(shadowBanActivity.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(shadowBanActivity.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data?.success) {
        state.bannedActivities = [
          ...state.bannedActivities.filter(
            (activity) => activity.activityId !== action.meta.arg.id
          ),
          {
            _id: '',
            activityId: action.meta.arg.id,
            banType: 'shadowBanned',
            adminId: '',
            reason: action.meta.arg.reason || 'Shadow-ban par admin',
            bannedAt: new Date().toISOString(),
          },
        ];
        state.activities = state.activities.map((activity) =>
          activity._id === action.meta.arg.id
            ? { ...activity, basicInfo: { ...activity.basicInfo, isShadowBanned: true } }
            : activity
        );
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(shadowBanActivity.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'shadow_ban_activity_failed';
    })
    .addCase(banActivity.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(banActivity.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data?.success) {
        state.bannedActivities = [
          ...state.bannedActivities.filter(
            (activity) => activity.activityId !== action.meta.arg.id
          ),
          {
            _id: '',
            activityId: action.meta.arg.id,
            banType: 'banned',
            adminId: '',
            reason: action.meta.arg.reason || 'Ban par admin',
            bannedAt: new Date().toISOString(),
          },
        ];
        state.activities = state.activities.map((activity) =>
          activity._id === action.meta.arg.id
            ? { ...activity, basicInfo: { ...activity.basicInfo, isBanned: true } }
            : activity
        );
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(banActivity.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'ban_activity_failed';
    })
    .addCase(unBanActivity.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(unBanActivity.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data?.success) {
        state.bannedActivities = state.bannedActivities.filter(
          (activity) => activity.activityId !== action.meta.arg.id
        );
        state.activities = state.activities.map((activity) =>
          activity._id === action.meta.arg.id
            ? {
                ...activity,
                basicInfo: { ...activity.basicInfo, isBanned: false, isShadowBanned: false },
              }
            : activity
        );
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(unBanActivity.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'un_ban_activity_failed';
    })
    .addCase(adminUpdateActivity.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(adminUpdateActivity.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data?.activity) {
        state.activities = [
          ...state.activities.filter((act) => act._id !== action.payload.data!.activity._id),
          action.payload.data.activity,
        ];
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(adminUpdateActivity.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'admin_update_activity_failed';
    })
    .addCase(getAllActivities.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getAllActivities.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data?.activities) {
        state.activities = action.payload.data.activities;
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getAllActivities.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'get_all_activities_failed';
    })
    .addCase(getShadowBannedActivities.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getShadowBannedActivities.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data?.activities) {
        state.activities = action.payload.data.activities;
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getShadowBannedActivities.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'get_shadow_banned_activities_failed';
    })
    .addCase(getNonShadowedActivities.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getNonShadowedActivities.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data?.activities) {
        state.activities = action.payload.data.activities;
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getNonShadowedActivities.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'get_non_shadowed_activities_failed';
    });
};