import { createAsyncThunk, ActionReducerMapBuilder } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiClient from '../../../../services/apiClient';
import {
  AuthState,
  VerifyEmailPayload,
  VerifySponsorshipPayload,
  SponsoredUsersPayload,
  ApiResponse,
  User,
} from '../authTypes';

export const verifyEmail = createAsyncThunk<
  ApiResponse<void>,
  VerifyEmailPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'auth/verifyEmail',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.post<
        ApiResponse<void>,
        VerifyEmailPayload
      >('/auth/verify-email', payload);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la vérification de l’email',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const sendVerificationEmail = createAsyncThunk<
  ApiResponse<void>,
  string,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'auth/sendVerificationEmail',
  async (email, { rejectWithValue }) => {
    try {
      const response = await apiClient.post<
        ApiResponse<void>,
        { email: string }
      >('/auth/send-verification-email', { email });
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de l’envoi du code de vérification',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const verifySponsorshipCode = createAsyncThunk<
  ApiResponse<void>,
  VerifySponsorshipPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'auth/verifySponsorshipCode',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.post<
        ApiResponse<void>,
        VerifySponsorshipPayload
      >('/auth/verify-sponsorship', payload);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la vérification du code de parrainage',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const getSponsoredUsers = createAsyncThunk<
  ApiResponse<{ sponsoredUsers: User[] }>,
  SponsoredUsersPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'auth/getSponsoredUsers',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.post<
        ApiResponse<{ sponsoredUsers: User[] }>,
        Record<string, never>
      >(`/auth/sponsored-users/${payload.userId}`, {});
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la récupération des utilisateurs parrainés',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const addVerificationExtraReducers = (builder: ActionReducerMapBuilder<AuthState>) => {
  builder
    .addCase(verifyEmail.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(verifyEmail.fulfilled, (state) => {
      state.loading = false;
      state.isVerified = true;
      state.verificationSuccess = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(verifyEmail.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = action.payload?.action || 'verify_email_failed';
    })
    .addCase(sendVerificationEmail.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(sendVerificationEmail.fulfilled, (state) => {
      state.loading = false;
      state.resendCooldown = 180; // 3 minutes
      state.error = null;
      state.errorAction = null;
    })
    .addCase(sendVerificationEmail.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = action.payload?.action || 'send_verification_email_failed';
    })
    .addCase(verifySponsorshipCode.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(verifySponsorshipCode.fulfilled, (state) => {
      state.loading = false;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(verifySponsorshipCode.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = action.payload?.action || 'verify_sponsorship_code_failed';
    })
    .addCase(getSponsoredUsers.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getSponsoredUsers.fulfilled, (state, action) => {
      state.loading = false;
      state.error = null;
      state.errorAction = null;
      if (state.user) {
        state.user = {
          ...state.user,
          sponsoredUsers: action.payload.data?.sponsoredUsers || [],
        };
      }
    })
    .addCase(getSponsoredUsers.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = action.payload?.action || 'get_sponsored_users_failed';
    });
};