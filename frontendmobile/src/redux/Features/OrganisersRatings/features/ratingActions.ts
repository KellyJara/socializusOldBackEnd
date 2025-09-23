import { createAsyncThunk, ActionReducerMapBuilder } from '@reduxjs/toolkit';
import apiClient from '../../../../services/apiClient';
import {
  OrganisersRatingsState,
  CreateRatingPayload,
  UpdateRatingPayload,
  DeleteRatingPayload,
  ApiResponse,
  OrganiserRating,
} from '../organisersRatingsTypes';

export const createRating = createAsyncThunk<
  ApiResponse<{ rating: OrganiserRating }>,
  CreateRatingPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'organisersRatings/createRating',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.post<
        ApiResponse<{ rating: OrganiserRating }>,
        CreateRatingPayload
      >('/organisers-ratings', payload);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la création de l’évaluation',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const getRatingById = createAsyncThunk<
  ApiResponse<OrganiserRating>,
  string,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'organisersRatings/getRatingById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<ApiResponse<OrganiserRating>>(
        `/organisers-ratings/${id}`
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la récupération de l’évaluation',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const getAllRatings = createAsyncThunk<
  ApiResponse<OrganiserRating[]>,
  void,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'organisersRatings/getAllRatings',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<ApiResponse<OrganiserRating[]>>(
        '/organisers-ratings'
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la récupération des évaluations',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const updateRating = createAsyncThunk<
  ApiResponse<{ rating: OrganiserRating }>,
  UpdateRatingPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'organisersRatings/updateRating',
  async (payload, { rejectWithValue }) => {
    try {
      const { id, ...updateData } = payload;
      const response = await apiClient.put<
        ApiResponse<{ rating: OrganiserRating }>,
        typeof updateData
      >(`/organisers-ratings/${id}`, updateData);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la mise à jour de l’évaluation',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const deleteRating = createAsyncThunk<
  ApiResponse<{ message: string }>,
  DeleteRatingPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'organisersRatings/deleteRating',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.delete<ApiResponse<{ message: string }>>(
        `/organisers-ratings/${payload.id}`
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la suppression de l’évaluation',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const addRatingExtraReducers = (builder: ActionReducerMapBuilder<OrganisersRatingsState>) => {
  builder
    .addCase(createRating.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(createRating.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data?.rating) {
        state.ratings = [
          ...state.ratings.filter((rating) => rating._id !== action.payload.data!.rating._id),
          action.payload.data.rating,
        ];
        state.currentRating = action.payload.data.rating;
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(createRating.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'create_rating_failed';
    })
    .addCase(getRatingById.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getRatingById.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data) {
        state.currentRating = action.payload.data;
        state.ratings = [
          ...state.ratings.filter((rating) => rating._id !== action.payload.data!._id),
          action.payload.data,
        ];
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getRatingById.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'get_rating_by_id_failed';
    })
    .addCase(getAllRatings.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getAllRatings.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data) {
        state.ratings = action.payload.data;
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getAllRatings.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'get_all_ratings_failed';
    })
    .addCase(updateRating.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(updateRating.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data?.rating) {
        state.ratings = [
          ...state.ratings.filter((rating) => rating._id !== action.payload.data!.rating._id),
          action.payload.data.rating,
        ];
        state.currentRating = action.payload.data.rating;
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(updateRating.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'update_rating_failed';
    })
    .addCase(deleteRating.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(deleteRating.fulfilled, (state, action) => {
      state.loading = false;
      state.ratings = state.ratings.filter((rating) => rating._id !== action.meta.arg.id);
      if (state.currentRating?._id === action.meta.arg.id) {
        state.currentRating = null;
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(deleteRating.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'delete_rating_failed';
    });
};