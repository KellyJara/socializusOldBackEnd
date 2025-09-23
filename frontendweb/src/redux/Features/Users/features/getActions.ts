import { createAsyncThunk, ActionReducerMapBuilder } from '@reduxjs/toolkit';
import apiClient from '../../../../services/apiClient';
import {
  UserState,
  GetUserByIdPayload,
  GetUsersByIdsPayload,
  User,
  ApiResponse,
} from '../userTypes';

export const getUserById = createAsyncThunk<
  ApiResponse<User>,
  GetUserByIdPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'user/getUserById',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<ApiResponse<User>>(
        `/users/${payload.id}`
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la récupération de l’utilisateur',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const getUsersByIds = createAsyncThunk<
  ApiResponse<{ userId: string; pseudo: string; profileImages: string[] }[]>,
  GetUsersByIdsPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'user/getUsersByIds',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.post<
        ApiResponse<{ userId: string; pseudo: string; profileImages: string[] }[]>,
        GetUsersByIdsPayload
      >('/users/details', payload);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la récupération des utilisateurs',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const getUserStatus = createAsyncThunk<
  ApiResponse<{ userId: string; status: string; pseudo: string; firstName: string; lastName: string; profileImages: string[] }>,
  GetUserByIdPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'user/getUserStatus',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<
        ApiResponse<{ userId: string; status: string; pseudo: string; firstName: string; lastName: string; profileImages: string[] }>
      >(`/users/${payload.id}/status`);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la récupération du statut',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const getPoints = createAsyncThunk<
  ApiResponse<{ points: number }>,
  GetUserByIdPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'user/getPoints',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<ApiResponse<{ points: number }>>(
        `/users/${payload.id}/points`
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la récupération des points',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const getSponsorshipCount = createAsyncThunk<
  ApiResponse<{ sponsorshipCount: number }>,
  GetUserByIdPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'user/getSponsorshipCount',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<ApiResponse<{ sponsorshipCount: number }>>(
        `/users/${payload.id}/sponsorship-count`
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la récupération du nombre de parrainages',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const getAllUsers = createAsyncThunk<
  ApiResponse<User[]>,
  void,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'user/getAllUsers',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<ApiResponse<User[]>>('/users');
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la récupération de tous les utilisateurs',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const getBasicInfo = createAsyncThunk<
  ApiResponse<{ basicInfo: { pseudo: string; status: string }; profile: { firstName: string; lastName: string; profileImages: string[]; sexe?: string } }>,
  GetUserByIdPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'user/getBasicInfo',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<
        ApiResponse<{ basicInfo: { pseudo: string; status: string }; profile: { firstName: string; lastName: string; profileImages: string[]; sexe?: string } }>
      >(`/users/${payload.id}/basics`);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la récupération des infos de base',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const getMainProfileImage = createAsyncThunk<
  ApiResponse<{ mainProfileImageUrl: string }>,
  GetUserByIdPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'user/getMainProfileImage',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<
        ApiResponse<{ mainProfileImageUrl: string }>
      >(`/users/${payload.id}/main-profile-image`);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la récupération de l’image de profil principale',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const addGetExtraReducers = (builder: ActionReducerMapBuilder<UserState>) => {
  builder
    .addCase(getUserById.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getUserById.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload.data || {} as User;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getUserById.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = action.payload?.action || 'get_user_by_id_failed';
    })
    .addCase(getUsersByIds.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getUsersByIds.fulfilled, (state) => {
      state.loading = false;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getUsersByIds.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = action.payload?.action || 'get_users_by_ids_failed';
    })
    .addCase(getUserStatus.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getUserStatus.fulfilled, (state) => {
      state.loading = false;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getUserStatus.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = action.payload?.action || 'get_user_status_failed';
    })
    .addCase(getPoints.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getPoints.fulfilled, (state, action) => {
      state.loading = false;
      if (state.user && action.payload.data) {
        state.user.basicInfo.appPoints = action.payload.data.points;
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getPoints.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = action.payload?.action || 'get_points_failed';
    })
    .addCase(getSponsorshipCount.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getSponsorshipCount.fulfilled, (state, action) => {
      state.loading = false;
      if (state.user && action.payload.data) {
        state.user.social.sponsorshipCount = action.payload.data.sponsorshipCount;
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getSponsorshipCount.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = action.payload?.action || 'get_sponsorship_count_failed';
    })
    .addCase(getAllUsers.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getAllUsers.fulfilled, (state, action) => {
      state.loading = false;
      state.users = action.payload.data || [];
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getAllUsers.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = action.payload?.action || 'get_all_users_failed';
    })
    .addCase(getBasicInfo.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getBasicInfo.fulfilled, (state) => {
      state.loading = false;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getBasicInfo.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = action.payload?.action || 'get_basic_info_failed';
    })
    .addCase(getMainProfileImage.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getMainProfileImage.fulfilled, (state, action) => {
      state.loading = false;
      if (state.user && action.payload.data) {
        state.user.profile.mainProfileImageUrl = action.payload.data.mainProfileImageUrl;
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getMainProfileImage.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = action.payload?.action || 'get_main_profile_image_failed';
    });
};