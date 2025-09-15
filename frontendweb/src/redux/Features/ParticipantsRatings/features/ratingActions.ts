import { createAsyncThunk, ActionReducerMapBuilder } from '@reduxjs/toolkit';
import apiClient from '../../../../services/apiClient';
import {
  ParticipantsRatingsState,
  CreateParticipantRatingPayload,
  UpdateParticipantRatingPayload,
  DeleteParticipantRatingPayload,
  ApiResponse,
  ParticipantRating,
} from '../participantsRatingsTypes';

export const createParticipantRating = createAsyncThunk<
  ApiResponse<{ rating: ParticipantRating }>,
  CreateParticipantRatingPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'participantsRatings/createParticipantRating',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.post<
        ApiResponse<{ rating: ParticipantRating }>,
        CreateParticipantRatingPayload
      >('/participants-ratings', payload);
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

export const getParticipantRatingById = createAsyncThunk<
  ApiResponse<ParticipantRating>,
  string,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'participantsRatings/getParticipantRatingById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<ApiResponse<ParticipantRating>>(
        `/participants-ratings/${id}`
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

export const getAllParticipantRatings = createAsyncThunk<
  ApiResponse<ParticipantRating[]>,
  void,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'participantsRatings/getAllParticipantRatings',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<ApiResponse<ParticipantRating[]>>(
        '/participants-ratings'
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

export const updateParticipantRating = createAsyncThunk<
  ApiResponse<{ rating: ParticipantRating }>,
  UpdateParticipantRatingPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'participantsRatings/updateParticipantRating',
  async (payload, { rejectWithValue }) => {
    try {
      const { id, ...updateData } = payload;
      const response = await apiClient.put<
        ApiResponse<{ rating: ParticipantRating }>,
        typeof updateData
      >(`/participants-ratings/${id}`, updateData);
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

export const deleteParticipantRating = createAsyncThunk<
  ApiResponse<{ message: string }>,
  DeleteParticipantRatingPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'participantsRatings/deleteParticipantRating',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.delete<ApiResponse<{ message: string }>>(
        `/participants-ratings/${payload.id}`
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

export const addRatingExtraReducers = (builder: ActionReducerMapBuilder<ParticipantsRatingsState>) => {
  builder
    .addCase(createParticipantRating.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(createParticipantRating.fulfilled, (state, action) => {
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
    .addCase(createParticipantRating.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'create_participant_rating_failed';
    })
    .addCase(getParticipantRatingById.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getParticipantRatingById.fulfilled, (state, action) => {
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
    .addCase(getParticipantRatingById.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'get_participant_rating_by_id_failed';
    })
    .addCase(getAllParticipantRatings.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getAllParticipantRatings.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data) {
        state.ratings = action.payload.data;
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getAllParticipantRatings.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'get_all_participant_ratings_failed';
    })
    .addCase(updateParticipantRating.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(updateParticipantRating.fulfilled, (state, action) => {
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
    .addCase(updateParticipantRating.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'update_participant_rating_failed';
    })
    .addCase(deleteParticipantRating.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(deleteParticipantRating.fulfilled, (state, action) => {
      state.loading = false;
      state.ratings = state.ratings.filter((rating) => rating._id !== action.meta.arg.id);
      if (state.currentRating?._id === action.meta.arg.id) {
        state.currentRating = null;
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(deleteParticipantRating.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'delete_participant_rating_failed';
    });
};