import { createAsyncThunk, ActionReducerMapBuilder } from '@reduxjs/toolkit';
import apiClient from '../../../../services/apiClient';
import {
  MapsState,
  GetCoordinatesPayload,
  GetAddressSuggestionsPayload,
  GetAddressDetailsPayload,
  ApiResponse,
  PlacePrediction,
  PlaceDetails,
} from '../mapsTypes';

export const getCoordinates = createAsyncThunk<
  ApiResponse<{ lat: string; lng: string }>,
  GetCoordinatesPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'maps/getCoordinates',
  async (payload, { rejectWithValue }) => {
    try {
      const query = new URLSearchParams({ url: payload.url }).toString();
      const response = await apiClient.get<ApiResponse<{ lat: string; lng: string }>>(
        `/api/maps?${query}`
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la récupération des coordonnées',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const getAddressSuggestions = createAsyncThunk<
  ApiResponse<PlacePrediction[]>,
  GetAddressSuggestionsPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'maps/getAddressSuggestions',
  async (payload, { rejectWithValue }) => {
    try {
      const query = new URLSearchParams({ input: payload.input }).toString();
      const response = await apiClient.get<ApiResponse<PlacePrediction[]>>(
        `/api/maps/suggestions?${query}`
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la récupération des suggestions d’adresse',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const getAddressDetails = createAsyncThunk<
  ApiResponse<PlaceDetails>,
  GetAddressDetailsPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'maps/getAddressDetails',
  async (payload, { rejectWithValue }) => {
    try {
      const query = new URLSearchParams({ placeid: payload.placeId }).toString();
      const response = await apiClient.get<ApiResponse<PlaceDetails>>(
        `/api/maps/details?${query}`
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la récupération des détails d’adresse',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const addMapsExtraReducers = (builder: ActionReducerMapBuilder<MapsState>) => {
  builder
    .addCase(getCoordinates.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getCoordinates.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data) {
        state.coordinates = action.payload.data;
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getCoordinates.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'get_coordinates_failed';
    })
    .addCase(getAddressSuggestions.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getAddressSuggestions.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data) {
        state.suggestions = action.payload.data;
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getAddressSuggestions.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'get_address_suggestions_failed';
    })
    .addCase(getAddressDetails.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getAddressDetails.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data) {
        state.details = action.payload.data;
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getAddressDetails.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'get_address_details_failed';
    });
};