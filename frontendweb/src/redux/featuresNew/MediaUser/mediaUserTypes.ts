export interface UserImage {
  _id: string;
  userId: string;
  urls: string[];
  hashedId: string;
  status: 'temporary' | 'permanent';
  expiresAt?: string;
}

export interface MediaUserState {
  images: UserImage[];
  currentImage: string | null; // Base64 string for single image retrieval
  loading: boolean;
  error: string | null;
  errorAction: string | null;
}

export interface UploadUserImagePayload {
  userId: string;
  image: File;
}

export interface UploadMultiUserImagesPayload {
  userId: string;
  images: File[];
}

export interface GetUserImagePayload {
  userId: string;
  filename: string;
}

export interface GetAllUserImagesPayload {
  userId: string;
}

export interface UpdateUserImagePayload {
  userId: string;
  filename: string;
  image: File;
}

export interface DeleteUserImagePayload {
  userId: string;
  filename: string;
}

export interface DeleteSelectedUserImagesPayload {
  userId: string;
  filenames: string[];
}

export interface DeleteAllUserImagesPayload {
  userId: string;
}

export interface ImageUploadResult {
  name: string;
  link?: string;
  id?: string;
  error?: { code: string; message: string; description?: string };
}

export interface UploadMultiResponse {
  results: ImageUploadResult[];
  remainingImages: number;
}

export interface DeleteImagesResponse {
  results: { name: string; message?: string; error?: { code: string; message: string; description?: string } }[];
}

export interface DeleteAllImagesResponse {
  message: string;
  deleted_files: string[];
  results: { name: string; message?: string; error?: { code: string; message: string; description?: string } }[];
}

export interface ApiResponse<T> {
  message: string;
  action?: string;
  data?: T;
  error?: string;
  statusCode?: number;
  details?: { name: string; error: { code: string; message: string; description?: string } }[];
  code?: string;
}