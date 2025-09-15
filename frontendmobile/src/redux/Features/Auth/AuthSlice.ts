import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type AuthUserActionPayload = {
    id: string
    value: AuthUser
};

type AuthUser = {
    isLoggedIn: boolean,
    user: object | null,
    userId: string,
    profileImage: string,
    userName: string,
    userToken: string,
    authToken: string,
    loginTimestamp: string,
    token: string,
    userData: object | null
};

const initialState: AuthUser = {
    isLoggedIn: false,
    user: null,
    userId: '',
    profileImage: '',
    userName: '',
    userToken: '',
    authToken: '',
    loginTimestamp: '',
    token : '',
    userData: null
};

const AuthSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        login: (state, action: PayloadAction<AuthUserActionPayload>) => {
            state.loginTimestamp = new Date().getTime().toString();
            state.userToken = action.payload.value.token;
            state.isLoggedIn = true;
            state.user = action.payload.value.user;
            state.userId = action.payload.value.userId;
            state.profileImage = action.payload.value.profileImage;
            state.userName = action.payload.value.userName;
        },

        logout: (state) => {
            state.isLoggedIn = false;
            state.user = null;
            state.userId = '';
            state.profileImage = '';
            state.userName = '';
            state.userToken = '';
            state.authToken = '';
        }

    }
});

console.log("AuthSlice", AuthSlice);

export const { login, logout } = AuthSlice.actions; 
export default AuthSlice; 