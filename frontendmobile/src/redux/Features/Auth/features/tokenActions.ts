import { createAsyncThunk, ActionReducerMapBuilder } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiClient from '../../../../services/apiClient';
import { AuthState, RefreshTokenPayload, LogoutPayload, ApiResponse } from '../authTypes';

export const refreshToken = createAsyncThunk<
  ApiResponse<{ authToken: string }>,
  RefreshTokenPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'auth/refreshToken',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.post<
        ApiResponse<{ authToken: string }>,
        RefreshTokenPayload
      >('/auth/refresh-token', payload);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors du rafraîchissement du token',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const logout = createAsyncThunk<
  ApiResponse<void>,
  LogoutPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'auth/logout',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.post<
        ApiResponse<void>,
        LogoutPayload
      >('/auth/logout', payload);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la déconnexion',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const addTokenExtraReducers = (builder: ActionReducerMapBuilder<AuthState>) => {
  builder
    .addCase(refreshToken.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(refreshToken.fulfilled, (state, action) => {
      state.loading = false;
      state.authToken = action.payload.data?.authToken || null;
      state.error = null;
      state.errorAction = null;
      // Utiliser AsyncStorage au lieu de localStorage
      AsyncStorage.setItem('authToken', action.payload.data?.authToken || '');
    })
    .addCase(refreshToken.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = action.payload?.action || 'refresh_token_failed';
    })
    .addCase(logout.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(logout.fulfilled, (state) => {
      state.loading = false;
      state.isAuthenticated = false;
      state.authToken = null;
      state.refreshToken = null;
      state.user = null;
      state.error = null;
      state.errorAction = null;
      state.isInPasswordResetFlow = false;
      // Utiliser AsyncStorage au lieu de localStorage
      AsyncStorage.removeItem('authToken');
      AsyncStorage.removeItem('refreshToken');
    })
    .addCase(logout.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = action.payload?.action || 'logout_failed';
    });
};