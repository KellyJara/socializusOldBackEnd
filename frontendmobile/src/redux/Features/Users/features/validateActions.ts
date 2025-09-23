import { createAsyncThunk, ActionReducerMapBuilder } from '@reduxjs/toolkit';
import apiClient from '../../../../services/apiClient';
import { UserState, ValidateDeleteInfoPayload, ApiResponse } from '../userTypes';

export const validateDeleteInfo = createAsyncThunk<
  ApiResponse<void>,
  ValidateDeleteInfoPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'user/validateDeleteInfo',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.post<
        ApiResponse<void>,
        ValidateDeleteInfoPayload
      >('/users/validate-delete-info', payload);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la validation des informations',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const addValidateDeleteInfoExtraReducers = (builder: ActionReducerMapBuilder<UserState>) => {
  builder
    .addCase(validateDeleteInfo.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(validateDeleteInfo.fulfilled, (state) => {
      state.loading = false;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(validateDeleteInfo.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = action.payload?.action || 'validate_delete_info_failed';
    });
};