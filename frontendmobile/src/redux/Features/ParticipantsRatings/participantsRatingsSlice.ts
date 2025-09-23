import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PURGE } from 'redux-persist';
import { ParticipantsRatingsState, ParticipantRating } from './participantsRatingsTypes';
import {
  createParticipantRating,
  getParticipantRatingById,
  getAllParticipantRatings,
  updateParticipantRating,
  deleteParticipantRating,
  addRatingExtraReducers,
} from './features/ratingActions';

const initialState: ParticipantsRatingsState = {
  ratings: [],
  currentRating: null,
  loading: false,
  error: null,
  errorAction: null,
};

const participantsRatingsSlice = createSlice({
  name: 'participantsRatings',
  initialState,
  reducers: {
    setRatings(state, action: PayloadAction<ParticipantRating[]>) {
      state.ratings = action.payload;
    },
    setCurrentRating(state, action: PayloadAction<ParticipantRating | null>) {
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
} = participantsRatingsSlice.actions;

export {
  createParticipantRating,
  getParticipantRatingById,
  getAllParticipantRatings,
  updateParticipantRating,
  deleteParticipantRating,
};

export default participantsRatingsSlice.reducer;