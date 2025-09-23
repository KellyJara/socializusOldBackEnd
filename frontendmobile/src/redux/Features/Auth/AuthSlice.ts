import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PURGE } from 'redux-persist';
import { AuthState, User } from './authTypes';
import {
  combinedLogin,
  login,
  addLoginExtraReducers,
} from './features/loginActions';
import {
  completeRegistration,
  sendVerificationCode,
  addRegistrationExtraReducers,
} from './features/registrationActions';
import {
  resetPassword,
  confirmResetPassword,
  requestResetPassword,
  addResetPasswordExtraReducers,
} from './features/resetPasswordActions';
import {
  refreshToken,
  logout,
  addTokenExtraReducers,
} from './features/tokenActions';
import {
  verifyEmail,
  sendVerificationEmail,
  verifySponsorshipCode,
  getSponsoredUsers,
  addVerificationExtraReducers,
} from './features/verificationActions';

const initialState: AuthState = {
  isAuthenticated: false,
  authToken: null,
  refreshToken: null,
  user: null,
  preferredLanguage: 'fr',
  loading: false,
  error: null,
  errorAction: null,
  passwordChangeSuccess: false,
  isVerified: false,
  verificationSuccess: false,
  resendCooldown: 0,
  isInPasswordResetFlow: false,
};

const normalizeRole = (role: string | undefined): 'admin' | 'ambassadorUser' | 'basicUser' | undefined => {
  if (!role) return undefined;
  return role.toLowerCase() as 'admin' | 'ambassadorUser' | 'basicUser';
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logoutAfterVerification(state) {
      state.isAuthenticated = false;
      state.authToken = null;
      state.refreshToken = null;
      state.user = null;
      state.error = null;
      state.errorAction = null;
      state.passwordChangeSuccess = false;
      state.isVerified = false;
      state.verificationSuccess = false;
      state.resendCooldown = 0;
      state.isInPasswordResetFlow = false;
      // Retiré les appels à storage du réducteur (mauvaise pratique, à gérer dans les thunks)
    },
    setUser(state, action: PayloadAction<User>) {
      state.user = {
        ...action.payload,
        role: normalizeRole(action.payload.role),
      };
    },
    updateUser(state, action: PayloadAction<Partial<User>>) {
      if (state.user) {
        state.user = {
          ...state.user,
          ...action.payload,
          role: normalizeRole(action.payload.role || state.user.role),
        };
      }
    },
    clearPasswordChangeSuccess(state) {
      state.passwordChangeSuccess = false;
    },
    clearVerificationSuccess(state) {
      state.verificationSuccess = false;
    },
    decrementResendCooldown(state) {
      if (state.resendCooldown > 0) {
        state.resendCooldown -= 1;
      }
    },
    resetError(state) {
      state.error = null;
      state.errorAction = null;
    },
  },
  extraReducers: (builder) => {
    addLoginExtraReducers(builder);
    addRegistrationExtraReducers(builder);
    addResetPasswordExtraReducers(builder);
    addTokenExtraReducers(builder);
    addVerificationExtraReducers(builder);
    builder.addCase(PURGE, () => initialState);
  },
});

export const {
  logoutAfterVerification,
  setUser,
  updateUser,
  clearPasswordChangeSuccess,
  clearVerificationSuccess,
  decrementResendCooldown,
  resetError,
} = authSlice.actions;

export {
  combinedLogin,
  login,
  completeRegistration,
  sendVerificationCode,
  resetPassword,
  confirmResetPassword,
  requestResetPassword,
  refreshToken,
  logout,
  verifyEmail,
  sendVerificationEmail,
  verifySponsorshipCode,
  getSponsoredUsers,
};

export default authSlice.reducer;