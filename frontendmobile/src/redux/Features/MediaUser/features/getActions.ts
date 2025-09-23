import { createAsyncThunk, ActionReducerMapBuilder } from '@reduxjs/toolkit';
import apiClient from '../../../../services/apiClient';
import {
  MediaUserState,
  GetUserImagePayload,
  GetAllUserImagesPayload,
  ApiResponse,
} from '../mediaUserTypes';

export const getUserImage = createAsyncThunk<
  ApiResponse<string>,
  GetUserImagePayload,
  { rejectValue: { message: string; status?: number; code?: string; details?: { name: string; error: { code: string; message: string; description?: string } }[] } }
>(
  'mediaUser/getUserImage',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<ApiResponse<string>>(
        `/media-user/image/${payload.userId}/${payload.filename}`
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; code?: string; details?: { name: string; error: { code: string; message: string; description?: string } }[] } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la récupération de l’image',
        status: err.response?.status,
        code: err.response?.data.code,
        details: err.response?.data.details,
      });
    }
  }
);

export const getAllUserImages = createAsyncThunk<
  ApiResponse<string[]>,
  GetAllUserImagesPayload,
  { rejectValue: { message: string; status?: number; code?: string; details?: { name: string; error: { code: string; message: string; description?: string } }[] } }
>(
  'mediaUser/getAllUserImages',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.get<ApiResponse<string[]>>(
        `/media-user/images/${payload.userId}`
      );
      return response;
    } catch (error) {
      const err = error as { response?: { status: number; data: { message: string; code?: string; details?: { name: string; error: { code: string; message: string; description?: string } }[] } } };
      return rejectWithValue({
        message: err.response?.data.message || 'Erreur lors de la récupération des images',
        status: err.response?.status,
        code: err.response?.data.code,
        details: err.response?.data.details,
      });
    }
  }
);

export const addGetExtraReducers = (builder: ActionReducerMapBuilder<MediaUserState>) => {
  builder
    .addCase(getUserImage.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getUserImage.fulfilled, (state, action) => {
      state.loading = false;
      state.currentImage = action.payload.data || null;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getUserImage.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'get_user_image_failed';
    })
    .addCase(getAllUserImages.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getAllUserImages.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.data) {
        state.images = [
          ...state.images.filter((img) => img.userId !== action.meta.arg.userId),
          {
            _id: '',
            userId: action.meta.arg.userId,
            urls: action.payload.data,
            hashedId: '',
            status: 'permanent',
          },
        ];
      }
      state.error = null;
      state.errorAction = null;
    })
    .addCase(getAllUserImages.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || 'Erreur inconnue';
      state.errorAction = 'get_all_user_images_failed';
    });
};