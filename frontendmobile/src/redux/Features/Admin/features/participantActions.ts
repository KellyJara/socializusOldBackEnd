import { createAsyncThunk, ActionReducerMapBuilder } from '@reduxjs/toolkit';
import apiClient from '../../../../services/apiClient';
import {
  AdminState,
  DeleteParticipantPayload,
  DeleteResponse,
  ApiResponse,
} from '../adminTypes';

export const deleteParticipant = createAsyncThunk<
  ApiResponse<DeleteResponse>,
  DeleteParticipantPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'admin/deleteParticipant',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.delete<ApiResponse<DeleteResponse>>(
        `/admin/participants/${payload.id}`
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la suppression du participant',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const addParticipantExtraReducers = (builder: ActionReducerMapBuilder<AdminState>) => {
  builder
    .addCase(deleteParticipant.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(deleteParticipant.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data?.success) {
        state.activities = state.activities.map((activity) => ({
          ...activity,
          social: {
            ...activity.social,
            attendees: activity.social.attendees.filter(
              (id) => id !== action.meta.arg.id
            ),
            waitingList: activity.social.waitingList.filter(
              (id) => id !== action.meta.arg.id
            ),
            unApprovedUsers: activity.social.unApprovedUsers.filter(
              (id) => id !== action.meta.arg.id
            ),
          },
        }));
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(deleteParticipant.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'delete_participant_failed';
    });
};