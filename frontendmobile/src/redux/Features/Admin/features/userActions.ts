import { createAsyncThunk, ActionReducerMapBuilder } from '@reduxjs/toolkit';
import apiClient from '../../../../services/apiClient';
import {
  AdminState,
  DeleteUserPayload,
  ShadowBanUserPayload,
  UnShadowBanUserPayload,
  BanUserPayload,
  UnBanUserPayload,
  UpdateUserRolePayload,
  AdminUpdateUserPayload,
  DeleteResponse,
  ApiResponse,
  User,
} from '../adminTypes';

export const deleteUser = createAsyncThunk<
  ApiResponse<DeleteResponse>,
  DeleteUserPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'admin/deleteUser',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.delete<ApiResponse<DeleteResponse>>(
        `/admin/users/${payload.id}`
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la suppression de l’utilisateur',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const shadowBanUser = createAsyncThunk<
  ApiResponse<DeleteResponse>,
  ShadowBanUserPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'admin/shadowBanUser',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.put<
        ApiResponse<DeleteResponse>,
        { reason?: string }
      >(`/admin/users/${payload.id}/shadow-ban`, { reason: payload.reason });
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors du shadow-ban de l’utilisateur',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const unShadowBanUser = createAsyncThunk<
  ApiResponse<DeleteResponse>,
  UnShadowBanUserPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'admin/unShadowBanUser',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.put<
        ApiResponse<DeleteResponse>,
        { activityIds?: string[] }
      >(`/admin/users/${payload.id}/un-shadowban`, { activityIds: payload.activityIds });
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors du dé-shadow-ban de l’utilisateur',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const banUser = createAsyncThunk<
  ApiResponse<DeleteResponse>,
  BanUserPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'admin/banUser',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.put<
        ApiResponse<DeleteResponse>,
        { reason?: string }
      >(`/admin/users/${payload.id}/ban`, { reason: payload.reason });
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors du bannissement de l’utilisateur',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const unBanUser = createAsyncThunk<
  ApiResponse<DeleteResponse>,
  UnBanUserPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'admin/unBanUser',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.put<
        ApiResponse<DeleteResponse>,
        Record<string, never>
      >(`/admin/users/${payload.id}/un-ban`, {});
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors du dé-bannissement de l’utilisateur',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const updateUserRole = createAsyncThunk<
  ApiResponse<DeleteResponse>,
  UpdateUserRolePayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'admin/updateUserRole',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.put<
        ApiResponse<DeleteResponse>,
        Record<string, never>
      >(`/admin/users/${payload.id}/role/${payload.role}`, {});
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la mise à jour du rôle',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const adminUpdateUser = createAsyncThunk<
  ApiResponse<{ user: User; message: string }>,
  AdminUpdateUserPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'admin/adminUpdateUser',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.put<
        ApiResponse<{ user: User; message: string }>,
        typeof payload.updateData
      >(`/admin/users/${payload.id}/update`, payload.updateData);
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

export const selfDowngrade = createAsyncThunk<
  ApiResponse<DeleteResponse>,
  void,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'admin/selfDowngrade',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.put<
        ApiResponse<DeleteResponse>,
        Record<string, never>
      >('/admin/users/self/downgrade', {});
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors du downgrade de rôle',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const addUserExtraReducers = (builder: ActionReducerMapBuilder<AdminState>) => {
  builder
    .addCase(deleteUser.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(deleteUser.fulfilled, (state) => {
      state.loading = false;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(deleteUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'delete_user_failed';
    })
    .addCase(shadowBanUser.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(shadowBanUser.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data?.success) {
        state.bannedUsers = [
          ...state.bannedUsers.filter((user) => user.userId !== action.meta.arg.id),
          {
            _id: '',
            userId: action.meta.arg.id,
            banType: 'shadowBanned',
            adminId: '',
            reason: action.meta.arg.reason || 'Shadow-ban par admin',
            bannedAt: new Date().toISOString(),
          },
        ];
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(shadowBanUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'shadow_ban_user_failed';
    })
    .addCase(unShadowBanUser.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(unShadowBanUser.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data?.success) {
        state.bannedUsers = state.bannedUsers.filter(
          (user) => user.userId !== action.meta.arg.id || user.banType !== 'shadowBanned'
        );
        if (action.meta.arg.activityIds) {
          state.bannedActivities = state.bannedActivities.filter(
            (activity) =>
              !action.meta.arg.activityIds!.includes(activity.activityId) ||
              activity.banType !== 'shadowBanned'
          );
        }
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(unShadowBanUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'un_shadow_ban_user_failed';
    })
    .addCase(banUser.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(banUser.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data?.success) {
        state.bannedUsers = [
          ...state.bannedUsers.filter((user) => user.userId !== action.meta.arg.id),
          {
            _id: '',
            userId: action.meta.arg.id,
            banType: 'banned',
            adminId: '',
            reason: action.meta.arg.reason || 'Ban par admin',
            bannedAt: new Date().toISOString(),
          },
        ];
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(banUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'ban_user_failed';
    })
    .addCase(unBanUser.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(unBanUser.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data?.success) {
        state.bannedUsers = state.bannedUsers.filter(
          (user) => user.userId !== action.meta.arg.id || user.banType !== 'banned'
        );
        state.bannedActivities = state.bannedActivities.filter(
          (activity) => !activity.activityId || activity.banType !== 'banned'
        );
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(unBanUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'un_ban_user_failed';
    })
    .addCase(updateUserRole.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(updateUserRole.fulfilled, (state) => {
      state.loading = false;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(updateUserRole.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'update_user_role_failed';
    })
    .addCase(adminUpdateUser.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(adminUpdateUser.fulfilled, (state) => {
      state.loading = false;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(adminUpdateUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'admin_update_user_failed';
    })
    .addCase(selfDowngrade.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(selfDowngrade.fulfilled, (state) => {
      state.loading = false;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(selfDowngrade.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'self_downgrade_failed';
    });
};