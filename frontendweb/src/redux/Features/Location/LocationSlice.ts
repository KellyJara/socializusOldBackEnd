import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { WritableDraft } from 'immer';

interface LocationActionPayload {
    id: string;
    value: {
        location: WritableDraft<Location>;
        locationType: string;
    }
    | boolean;
};

interface Location {
    latitude: number;
    longitude: number;
}

interface LocationState {
    location: Location | null;
    locationType: string;
    showModal: boolean;
}


const initialState: LocationState = {
    location: null,
    locationType: 'exact',
    showModal: true,

};

const LocationSlice = createSlice({
    name: 'location',
    initialState,
    reducers: {

        setLocation: (state, action: PayloadAction<LocationActionPayload>) => {
            if (typeof action.payload.value === 'object' && action.payload.value !== null) {
                state.location = action.payload.value.location;
                state.locationType = action.payload.value.locationType;
            }
        },

        setShowModal: (state, action: PayloadAction<LocationActionPayload>) => {
            if (typeof action.payload.value === 'boolean') {
                state.showModal = action.payload.value;
            }
        },

    }
})


export default LocationSlice