import { createAsyncThunk, ActionReducerMapBuilder } from '@reduxjs/toolkit';
import apiClient from '../../../../services/apiClient';
import {
  AdminState,
  BannedUser,
  BannedActivity,
  ApiResponse,
} from '../adminTypes';

export const getBannedUsers = createAsyncThunk<
  ApiResponse<{ bannedUsers: BannedUser[] }>,
  void,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'admin/getBannedUsers',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<ApiResponse<{ bannedUsers: BannedUser[] }>>(
        '/admin/banned-users'
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la récupération des utilisateurs bannis',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const getBannedActivities = createAsyncThunk<
  ApiResponse<{ bannedActivities: BannedActivity[] }>,
  void,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'admin/getBannedActivities',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<ApiResponse<{ bannedActivities: BannedActivity[] }>>(
        '/admin/banned-activities'
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la récupération des activités bannies',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const addListExtraReducers = (builder: ActionReducerMapBuilder<AdminState>) => {
  builder
    .addCase(getBannedUsers.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getBannedUsers.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data?.bannedUsers) {
        state.bannedUsers = action.payload.data.bannedUsers;
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getBannedUsers.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'get_banned_users_failed';
    })
    .addCase(getBannedActivities.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getBannedActivities.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data?.bannedActivities) {
        state.bannedActivities = action.payload.data.bannedActivities;
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getBannedActivities.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'get_banned_activities_failed';
    });
};