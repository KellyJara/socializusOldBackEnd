import { createAsyncThunk, ActionReducerMapBuilder } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiClient from '../../../../services/apiClient';
import { AuthState, CombinedLoginPayload, LoginPayload, ApiResponse, User } from '../authTypes';

export const combinedLogin = createAsyncThunk<
  ApiResponse<{ authToken: string; refreshToken: string; user: User }>,
  CombinedLoginPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'auth/combinedLogin',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.post<
        ApiResponse<{ authToken: string; refreshToken: string; user: User }>,
        CombinedLoginPayload
      >('/auth/combined-login', payload);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la connexion combinée',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const login = createAsyncThunk<
  ApiResponse<{ authToken: string; refreshToken: string; user: User }>,
  LoginPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'auth/login',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.post<
        ApiResponse<{ authToken: string; refreshToken: string; user: User }>,
        LoginPayload
      >('/auth/login', payload);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la connexion',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const addLoginExtraReducers = (builder: ActionReducerMapBuilder<AuthState>) => {
  builder
    .addCase(combinedLogin.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(combinedLogin.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.action === 'login') {
        state.isAuthenticated = true;
        state.authToken = action.payload.data?.authToken || null;
        state.refreshToken = action.payload.data?.refreshToken || null;
        state.user = action.payload.data?.user || null;
        state.error = null;
        state.errorAction = null;
        // Utiliser AsyncStorage de manière asynchrone
        (async () => {
          if (action.payload.data?.authToken) {
            await AsyncStorage.setItem('authToken', action.payload.data.authToken);
          }
          if (action.payload.data?.refreshToken) {
            await AsyncStorage.setItem('refreshToken', action.payload.data.refreshToken);
          }
        })();
      } else if (action.payload.action === 'register' || action.payload.action === 'reset_password_request') {
        state.isInPasswordResetFlow = action.payload.action === 'reset_password_request';
        state.resendCooldown = 180; // 3 minutes
      }
    })
    .addCase(combinedLogin.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = action.payload?.action || 'combined_login_failed';
    })
    .addCase(login.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(login.fulfilled, (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.authToken = action.payload.data?.authToken || null;
      state.refreshToken = action.payload.data?.refreshToken || null;
      state.user = action.payload.data?.user || null;
      state.error = null;
      state.errorAction = null;
      // Utiliser AsyncStorage de manière asynchrone
      (async () => {
        if (action.payload.data?.authToken) {
          await AsyncStorage.setItem('authToken', action.payload.data.authToken);
        }
        if (action.payload.data?.refreshToken) {
          await AsyncStorage.setItem('refreshToken', action.payload.data.refreshToken);
        }
      })();
    })
    .addCase(login.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = action.payload?.action || 'login_failed';
    });
};