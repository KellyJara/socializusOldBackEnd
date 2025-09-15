import { createSlice, PayloadAction } from '@reduxjs/toolkit';


import IUser from '../../../types/User/IUser';

type UserActionPayload<T> = {
    id: string
    value: T;
};

interface UserStateType {
    user: IUser,

    userIdStorage: string,

    isUserIdAvailable: boolean,

    isLoading: false,

    allUsers: IUser[],
}
  

const initialState: UserStateType = {
    user: {} as IUser,

    userIdStorage: '',

    isUserIdAvailable: false,
    isLoading: false,
    allUsers: [],

}

const UserSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setUser: (state, action: PayloadAction<UserActionPayload<IUser>>) => {
            state.user = action.payload.value;
        },        

        setAllUsers: (state, action: PayloadAction<UserActionPayload<IUser[]>>) => {
            console.log("Avant:", state.allUsers);
            state.allUsers = action.payload.value; 
            console.log("Après:", state.allUsers); 
        },

        updateUser: (state, action: PayloadAction<UserActionPayload<IUser>>) => {
            state.user = action.payload.value;
        },

        updateUserProperties: (state, action: PayloadAction<UserActionPayload<Partial<IUser>>>) => {
            state.user = { ...state.user, ...action.payload.value };
        },

        updateUserProfileImage: (state, action: PayloadAction<UserActionPayload<string>>) => {
            state.user!.profileImage = action.payload.value;
        },


        logout: (state) => {
            state.user = {} as IUser;
            state.userIdStorage = '';
            state.isLoading = false;
            state.allUsers = [];
        },
    }
});

export default UserSlice;