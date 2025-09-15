import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type AuthUserActionPayload = {
  id: string;
  value: AuthUser;
};

type AuthUser = {
  isAuthenticated: boolean;
  user: object | null;
  userId: string;
  profileImage: string;
  userName: string;
  userToken: string;
  authToken: string;
  loginTimestamp: string;
  token: string;
  userData: object | null;
  role: string; // Added role field
};

const initialState: AuthUser = {
  isAuthenticated: false,
  user: null,
  userId: '',
  profileImage: '',
  userName: '',
  userToken: '',
  authToken: '',
  loginTimestamp: '',
  token: '',
  userData: null,
  role: '', // Initialize role as empty string
};

const AuthSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<AuthUserActionPayload>) => {
      state.loginTimestamp = new Date().getTime().toString();
      state.userToken = action.payload.value.token;
      state.isAuthenticated = true;
      state.user = action.payload.value.user;
      state.userId = action.payload.value.userId;
      state.profileImage = action.payload.value.profileImage;
      state.userName = action.payload.value.userName;
      state.authToken = action.payload.value.authToken;
      state.userData = action.payload.value.userData;
      state.token = action.payload.value.token;
      state.role = action.payload.value.role || 'USER'; 
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.userId = '';
      state.profileImage = '';
      state.userName = '';
      state.userToken = '';
      state.authToken = '';
      state.userData = null;
      state.token = '';
      state.role = ''; // Reset role on logout
    },
  },
});

console.log("AuthSlice", AuthSlice);
export const { login, logout } = AuthSlice.actions;
export default AuthSlice;