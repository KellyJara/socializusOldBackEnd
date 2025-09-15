import { createAsyncThunk, ActionReducerMapBuilder } from '@reduxjs/toolkit';
import apiClient from '../../../../services/apiClient';
import {
  UserState,
  VerifyEmailPayload,
  VerifyPseudoPayload,
  VerifySponsorshipPayload,
  GetSimilarPseudosPayload,
  ApiResponse,
} from '../userTypes';

export const verifyEmail = createAsyncThunk<
  ApiResponse<{ conflict: boolean }>,
  VerifyEmailPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'user/verifyEmail',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.post<
        ApiResponse<{ conflict: boolean }>,
        VerifyEmailPayload
      >('/users/verify-email', payload);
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

export const verifyPseudo = createAsyncThunk<
  ApiResponse<{ exists: boolean; message: string }>,
  VerifyPseudoPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'user/verifyPseudo',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.post<
        ApiResponse<{ exists: boolean; message: string }>,
        VerifyPseudoPayload
      >('/users/verify-pseudo', payload);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la vérification du pseudo',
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
  'user/verifySponsorshipCode',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.post<
        ApiResponse<void>,
        VerifySponsorshipPayload
      >('/users/verify-sponsorship', payload);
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

export const getSimilarPseudos = createAsyncThunk<
  ApiResponse<string[]>,
  GetSimilarPseudosPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'user/getSimilarPseudos',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.post<
        ApiResponse<string[]>,
        GetSimilarPseudosPayload
      >('/users/get-similar-pseudos', payload);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la récupération des pseudos similaires',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const addVerificationExtraReducers = (builder: ActionReducerMapBuilder<UserState>) => {
  builder
    .addCase(verifyEmail.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(verifyEmail.fulfilled, (state) => {
      state.loading = false;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(verifyEmail.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = action.payload?.action || 'verify_email_failed';
    })
    .addCase(verifyPseudo.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(verifyPseudo.fulfilled, (state) => {
      state.loading = false;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(verifyPseudo.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = action.payload?.action || 'verify_pseudo_failed';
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
    .addCase(getSimilarPseudos.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getSimilarPseudos.fulfilled, (state) => {
      state.loading = false;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getSimilarPseudos.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = action.payload?.action || 'get_similar_pseudos_failed';
    });
};