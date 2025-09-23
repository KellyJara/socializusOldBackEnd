import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PURGE } from 'redux-persist';
import { OrganisersRatingsState, OrganiserRating } from './organisersRatingsTypes';
import {
  createRating,
  getRatingById,
  getAllRatings,
  updateRating,
  deleteRating,
  addRatingExtraReducers,
} from './features/ratingActions';

const initialState: OrganisersRatingsState = {
  ratings: [],
  currentRating: null,
  loading: false,
  error: null,
  errorAction: null,
};

const organisersRatingsSlice = createSlice({
  name: 'organisersRatings',
  initialState,
  reducers: {
    setRatings(state, action: PayloadAction<OrganiserRating[]>) {
      state.ratings = action.payload;
    },
    setCurrentRating(state, action: PayloadAction<OrganiserRating | null>) {
      state.currentRating = action.payload;
    },
    resetError(state) {
      state.error = null;
      state.errorAction = null;
    },
  },
  extraReducers: (builder) => {
    addRatingExtraReducers(builder);
    builder.addCase(PURGE, () => initialState);
  },
});

export const {
  setRatings,
  setCurrentRating,
  resetError,
} = organisersRatingsSlice.actions;

export {
  createRating,
  getRatingById,
  getAllRatings,
  updateRating,
  deleteRating,
};

export default organisersRatingsSlice.reducer;