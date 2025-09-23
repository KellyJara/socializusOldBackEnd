import { createSlice } from '@reduxjs/toolkit';
import { PURGE } from 'redux-persist';
import { MapsState } from './mapsTypes';
import {
  getCoordinates,
  getAddressSuggestions,
  getAddressDetails,
  addMapsExtraReducers,
} from './features/mapsActions';

const initialState: MapsState = {
  coordinates: null,
  suggestions: [],
  details: null,
  loading: false,
  error: null,
  errorAction: null,
};

const mapsSlice = createSlice({
  name: 'maps',
  initialState,
  reducers: {
    resetError(state) {
      state.error = null;
      state.errorAction = null;
    },
  },
  extraReducers: (builder) => {
    addMapsExtraReducers(builder);
    builder.addCase(PURGE, () => initialState);
  },
});

export const { resetError } = mapsSlice.actions;

export { getCoordinates, getAddressSuggestions, getAddressDetails };

export default mapsSlice.reducer;