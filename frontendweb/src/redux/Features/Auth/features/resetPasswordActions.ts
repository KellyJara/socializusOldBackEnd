import { createAsyncThunk, ActionReducerMapBuilder } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiClient from '../../../../services/apiClient';
import {
  AuthState,
  ResetPasswordRequestPayload,
  ConfirmResetPasswordPayload,
  ResetPasswordPayload,
  ApiResponse,
  User,
} from '../authTypes';

export const requestResetPassword = createAsyncThunk<
  ApiResponse<void>,
  ResetPasswordRequestPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'auth/requestResetPassword',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.post<
        ApiResponse<void>,
        ResetPasswordRequestPayload
      >('/auth/reset-password-request', payload);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la demande de réinitialisation',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const confirmResetPassword = createAsyncThunk<
  ApiResponse<{ authToken: string; refreshToken: string; user: User }>,
  ConfirmResetPasswordPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'auth/confirmResetPassword',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.post<
        ApiResponse<{ authToken: string; refreshToken: string; user: User }>,
        ConfirmResetPasswordPayload
      >('/auth/confirm-reset-password', payload);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la confirmation de réinitialisation',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const resetPassword = createAsyncThunk<
  ApiResponse<void>,
  ResetPasswordPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'auth/resetPassword',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.post<
        ApiResponse<void>,
        ResetPasswordPayload
      >('/auth/reset-password', payload);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la réinitialisation du mot de passe',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const addResetPasswordExtraReducers = (builder: ActionReducerMapBuilder<AuthState>) => {
  builder
    .addCase(requestResetPassword.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
      state.isInPasswordResetFlow = true;
    })
    .addCase(requestResetPassword.fulfilled, (state) => {
      state.loading = false;
      state.resendCooldown = 180; // 3 minutes
      state.error = null;
      state.errorAction = null;
    })
    .addCase(requestResetPassword.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = action.payload?.action || 'request_reset_password_failed';
    })
    .addCase(confirmResetPassword.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(confirmResetPassword.fulfilled, (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.authToken = action.payload.data?.authToken || null;
      state.refreshToken = action.payload.data?.refreshToken || null;
      state.user = action.payload.data?.user || null;
      state.passwordChangeSuccess = true;
      state.isInPasswordResetFlow = false;
      state.error = null;
      state.errorAction = null;
      // Utiliser AsyncStorage au lieu de localStorage
      AsyncStorage.setItem('authToken', action.payload.data?.authToken || '');
      AsyncStorage.setItem('refreshToken', action.payload.data?.refreshToken || '');
    })
    .addCase(confirmResetPassword.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = action.payload?.action || 'confirm_reset_password_failed';
    })
    .addCase(resetPassword.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
      state.isInPasswordResetFlow = true;
    })
    .addCase(resetPassword.fulfilled, (state) => {
      state.loading = false;
      state.resendCooldown = 180; // 3 minutes
      state.error = null;
      state.errorAction = null;
    })
    .addCase(resetPassword.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = action.payload?.action || 'reset_password_failed';
    });
};