import { createAsyncThunk, ActionReducerMapBuilder } from '@reduxjs/toolkit';
import apiClient from '../../../../services/apiClient';
import {
  ActivityState,
  JoinActivityPayload,
  AddCoOrganizerPayload,
  ApproveCoOrganizersPayload,
  ApproveWaitingListUsersPayload,
  ApiResponse,
  Activity,
} from '../activityTypes';

export const joinActivity = createAsyncThunk<
  ApiResponse<{ activity: Activity }>,
  JoinActivityPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'activity/joinActivity',
  async (payload, { rejectWithValue }) => {
    try {
      const { id, ...joinData } = payload;
      const response = await apiClient.post<
        ApiResponse<{ activity: Activity }>,
        typeof joinData
      >(`/activities/${id}/join`, joinData);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de l’inscription à l’activité',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const leaveActivity = createAsyncThunk<
  ApiResponse<{ activity: Activity }>,
  JoinActivityPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'activity/leaveActivity',
  async (payload, { rejectWithValue }) => {
    try {
      const { id, ...joinData } = payload;
      const response = await apiClient.post<
        ApiResponse<{ activity: Activity }>,
        typeof joinData
      >(`/activities/${id}/leave`, joinData);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la désinscription de l’activité',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const addCoOrganizer = createAsyncThunk<
  ApiResponse<{ activity: Activity }>,
  AddCoOrganizerPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'activity/addCoOrganizer',
  async (payload, { rejectWithValue }) => {
    try {
      const { id, userId } = payload;
      const response = await apiClient.post<
        ApiResponse<{ activity: Activity }>,
        { userId: string }
      >(`/activities/${id}/add-co-organizer`, { userId });
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de l’ajout du co-organisateur',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const approveCoOrganizers = createAsyncThunk<
  ApiResponse<{ activity: Activity }>,
  ApproveCoOrganizersPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'activity/approveCoOrganizers',
  async (payload, { rejectWithValue }) => {
    try {
      const { id, approved } = payload;
      const response = await apiClient.post<
        ApiResponse<{ activity: Activity }>,
        { approved: Record<string, string> }
      >(`/activities/${id}/approve-co-organizers`, { approved });
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de l’approbation des co-organisateurs',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const approveWaitingListUsers = createAsyncThunk<
  ApiResponse<{ activity: Activity }>,
  ApproveWaitingListUsersPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'activity/approveWaitingListUsers',
  async (payload, { rejectWithValue }) => {
    try {
      const { id, approved } = payload;
      const response = await apiClient.post<
        ApiResponse<{ activity: Activity }>,
        { approved: Record<string, string> }
      >(`/activities/${id}/approve-waiting-list`, { approved });
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de l’approbation des utilisateurs en liste d’attente',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const addParticipationExtraReducers = (builder: ActionReducerMapBuilder<ActivityState>) => {
  builder
    .addCase(joinActivity.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(joinActivity.fulfilled, (state, action) => {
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
    .addCase(joinActivity.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'join_activity_failed';
    })
    .addCase(leaveActivity.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(leaveActivity.fulfilled, (state, action) => {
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
    .addCase(leaveActivity.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'leave_activity_failed';
    })
    .addCase(addCoOrganizer.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(addCoOrganizer.fulfilled, (state, action) => {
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
    .addCase(addCoOrganizer.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'add_co_organizer_failed';
    })
    .addCase(approveCoOrganizers.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(approveCoOrganizers.fulfilled, (state, action) => {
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
    .addCase(approveCoOrganizers.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'approve_co_organizers_failed';
    })
    .addCase(approveWaitingListUsers.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(approveWaitingListUsers.fulfilled, (state, action) => {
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
    .addCase(approveWaitingListUsers.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'approve_waiting_list_users_failed';
    });
};