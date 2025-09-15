import { createAsyncThunk, ActionReducerMapBuilder } from '@reduxjs/toolkit';
import apiClient from '../../../../services/apiClient';
import {
  ActivityState,
  GetActivityByIdPayload,
  GetAllActivitiesPayload,
  GetActivityImagesPayload,
  ApiResponse,
  Activity,
} from '../activityTypes';

export const getActivityById = createAsyncThunk<
  ApiResponse<Activity>,
  GetActivityByIdPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'activity/getActivityById',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<ApiResponse<Activity>>(
        `/activities/${payload.id}${payload.fields ? `?fields=${payload.fields}` : ''}`
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la récupération de l’activité',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const getAllActivities = createAsyncThunk<
  ApiResponse<Activity[]>,
  GetAllActivitiesPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'activity/getAllActivities',
  async (payload, { rejectWithValue }) => {
    try {
      const query = new URLSearchParams();
      if (payload.fields) query.append('fields', payload.fields);
      if (payload.skip !== undefined) query.append('skip', payload.skip.toString());
      if (payload.limit !== undefined) query.append('limit', payload.limit.toString());
      const response = await apiClient.get<ApiResponse<Activity[]>>(
        `/activities?${query.toString()}`
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la récupération des activités',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const getNonShadowActivities = createAsyncThunk<
  ApiResponse<Activity[]>,
  GetAllActivitiesPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'activity/getNonShadowActivities',
  async (payload, { rejectWithValue }) => {
    try {
      const query = new URLSearchParams();
      if (payload.fields) query.append('fields', payload.fields);
      if (payload.skip !== undefined) query.append('skip', payload.skip.toString());
      if (payload.limit !== undefined) query.append('limit', payload.limit.toString());
      const response = await apiClient.get<ApiResponse<Activity[]>>(
        `/activities/non-shadowed?${query.toString()}`
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la récupération des activités non shadow-banned',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const getAllActivityFeaturedImages = createAsyncThunk<
  ApiResponse<{ activityId: string; featuredImage: string | null }[]>,
  GetAllActivitiesPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'activity/getAllActivityFeaturedImages',
  async (payload, { rejectWithValue }) => {
    try {
      const query = new URLSearchParams();
      if (payload.skip !== undefined) query.append('skip', payload.skip.toString());
      if (payload.limit !== undefined) query.append('limit', payload.limit.toString());
      const response = await apiClient.get<
        ApiResponse<{ activityId: string; featuredImage: string | null }[]>
      >(`/activities/featured-images?${query.toString()}`);
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la récupération des images principales',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const getActivityImages = createAsyncThunk<
  ApiResponse<string | string[]>,
  GetActivityImagesPayload,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'activity/getActivityImages',
  async (payload, { rejectWithValue }) => {
    try {
      const query = payload.filename ? `?filename=${encodeURIComponent(payload.filename)}` : '';
      const response = await apiClient.get<ApiResponse<string | string[]>>(
        `/activities/${payload.id}/images${query}`
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la récupération des images',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const isArchived = createAsyncThunk<
  ApiResponse<boolean>,
  string,
  { rejectValue: { message: string; status?: number; action?: string } }
>(
  'activity/isArchived',
  async (id, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<ApiResponse<boolean>>(
        `/activities/${id}/is-archived`
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; action?: string } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la vérification de l’archivage',
        status: err.response?.status,
        action: err.response?.data.action,
      });
    }
  }
);

export const addGetExtraReducers = (builder: ActionReducerMapBuilder<ActivityState>) => {
  builder
    .addCase(getActivityById.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getActivityById.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data) {
        state.currentActivity = action.payload.data;
        state.activities = [
          ...state.activities.filter((act) => act._id !== action.payload.data!._id),
          action.payload.data,
        ];
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getActivityById.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'get_activity_by_id_failed';
    })
    .addCase(getAllActivities.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getAllActivities.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data) {
        state.activities = action.payload.data;
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getAllActivities.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'get_all_activities_failed';
    })
    .addCase(getNonShadowActivities.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getNonShadowActivities.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data) {
        state.activities = action.payload.data;
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getNonShadowActivities.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'get_non_shadow_activities_failed';
    })
    .addCase(getAllActivityFeaturedImages.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getAllActivityFeaturedImages.fulfilled, (state) => {
      state.loading = false;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getAllActivityFeaturedImages.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'get_all_activity_featured_images_failed';
    })
    .addCase(getActivityImages.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getActivityImages.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data && typeof action.payload.data === 'string') {
        state.currentImage = action.payload.data;
      } else if (action.payload.data && Array.isArray(action.payload.data)) {
        state.activities = state.activities.map((act) =>
          act._id === action.meta.arg.id
            ? {
                ...act,
                features: {
                  ...act.features,
                  activityImages: Array.isArray(action.payload.data)
                    ? action.payload.data
                    : typeof action.payload.data === 'string'
                    ? [action.payload.data]
                    : [],
                },
              }
            : act
        );
        if (state.currentActivity?._id === action.meta.arg.id) {
          state.currentActivity = {
            ...state.currentActivity,
            features: { ...state.currentActivity.features, activityImages: action.payload.data },
          };
        }
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getActivityImages.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'get_activity_images_failed';
    })
    .addCase(isArchived.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(isArchived.fulfilled, (state) => {
      state.loading = false;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(isArchived.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'is_archived_failed';
    });
};