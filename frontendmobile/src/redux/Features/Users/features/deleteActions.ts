import { createAsyncThunk, ActionReducerMapBuilder } from '@reduxjs/toolkit';
import apiClient from '../../../../services/apiClient';
import { UserState, DeleteUserPayload, ApiResponse } from '../userTypes';

export const deleteUser = createAsyncThunk<
  ApiResponse<void>,
  DeleteUserPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'user/deleteUser',
  async (payload, { rejectWithValue }) => {
    try {
      const { id, ...deleteData } = payload;
      const response = await apiClient.delete<ApiResponse<void>>(
        `/users/${id}`,
        { data: deleteData }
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

export const addDeleteExtraReducers = (builder: ActionReducerMapBuilder<UserState>) => {
  builder
    .addCase(deleteUser.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(deleteUser.fulfilled, (state) => {
      state.loading = false;
      state.user = null;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(deleteUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = action.payload?.action || 'delete_user_failed';
    });
};