export interface User {
  id: string;
  pseudo: string;
  email: string;
  profileImage?: string;
  city?: string;
  sponsorshipCode?: string;
  role?: 'admin' | 'ambassadorUser' | 'basicUser';
  sponsoredUsers?: User[];
}

export interface AuthState {
  isAuthenticated: boolean;
  authToken: string | null;
  refreshToken: string | null;
  user: User | null;
  preferredLanguage: string;
  loading: boolean;
  error: string | null;
  errorAction: string | null;
  passwordChangeSuccess: boolean;
  isVerified: boolean;
  verificationSuccess: boolean;
  resendCooldown: number;
  isInPasswordResetFlow: boolean;
}

export interface CombinedLoginPayload {
  email: string;
  password: string;
  sponsorshipCode?: string;
  language?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  email: string;
  verificationCode: string;
  firstName: string;
  lastName: string;
  accountType: string;
  sponsorshipCode?: string;
  city?: string;
  location?: { type: string; coordinates: [number, number] };
  locationType?: string;
  image?: File;
}

export interface SendVerificationCodePayload {
  email: string;
  password: string;
  language?: string;
}

export interface VerifyEmailPayload {
  email: string;
  verificationCode: string;
}

export interface ResetPasswordRequestPayload {
  email: string;
}

export interface ConfirmResetPasswordPayload {
  email: string;
  verificationCode: string;
  newPassword: string;
}

export interface ResetPasswordPayload {
  email: string;
  newPassword: string;
  language?: string;
}

export interface RefreshTokenPayload {
  refreshToken: string;
}

export interface LogoutPayload {
  userId: string;
  token: string;
}

export interface VerifySponsorshipPayload {
  userId: string;
  sponsorshipCode: string;
}

export interface SponsoredUsersPayload {
  userId: string;
}

export interface ApiResponse<T> {
  message: string;
  action: string;
  data?: T;
  error?: string;
  statusCode?: number;
}