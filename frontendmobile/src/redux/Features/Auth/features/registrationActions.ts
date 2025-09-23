import { createAsyncThunk, ActionReducerMapBuilder } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiClient from '../../../../services/apiClient';
import { AuthState, RegisterPayload, SendVerificationCodePayload, ApiResponse, User } from '../authTypes';

export const completeRegistration = createAsyncThunk<
  ApiResponse<{ authToken: string; refreshToken: string; user: User }>,
  RegisterPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'auth/completeRegistration',
  async (payload, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append('data', JSON.stringify({
        email: payload.email,
        verificationCode: payload.verificationCode,
        firstName: payload.firstName,
        lastName: payload.lastName,
        accountType: payload.accountType,
        sponsorshipCode: payload.sponsorshipCode,
        city: payload.city,
        location: payload.location,
        locationType: payload.locationType,
      }));
      if (payload.image) {
        formData.append('image', payload.image);
      }
      const response = await apiClient.post<
        ApiResponse<{ authToken: string; refreshToken: string; user: User }>,
        FormData
      >('/auth/complete-registration', formData);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de l’inscription',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const sendVerificationCode = createAsyncThunk<
  ApiResponse<void>,
  SendVerificationCodePayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'auth/sendVerificationCode',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.post<
        ApiResponse<void>,
        SendVerificationCodePayload
      >('/auth/send-verification-code', payload);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de l’envoi du code',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const addRegistrationExtraReducers = (builder: ActionReducerMapBuilder<AuthState>) => {
  builder
    .addCase(completeRegistration.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(completeRegistration.fulfilled, (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.authToken = action.payload.data?.authToken || null;
      state.refreshToken = action.payload.data?.refreshToken || null;
      state.user = action.payload.data?.user || null;
      state.isVerified = true;
      state.verificationSuccess = true;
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
    .addCase(completeRegistration.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = action.payload?.action || 'complete_registration_failed';
    })
    .addCase(sendVerificationCode.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(sendVerificationCode.fulfilled, (state) => {
      state.loading = false;
      state.resendCooldown = 180; // 3 minutes
      state.error = null;
      state.errorAction = null;
    })
    .addCase(sendVerificationCode.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = action.payload?.action || 'send_verification_code_failed';
    });
};