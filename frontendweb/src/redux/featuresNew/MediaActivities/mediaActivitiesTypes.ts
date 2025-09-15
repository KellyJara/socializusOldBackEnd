export interface ActivityImage {
  _id: string;
  activityId: string;
  urls: string[];
  hashedId: string;
  status: 'temporary' | 'permanent';
  expiresAt?: string;
}

export interface MediaActivitiesState {
  images: ActivityImage[];
  currentImage: string | null; // Base64 string for single image retrieval
  loading: boolean;
  error: string | null;
  errorAction: string | null;
}

export interface UploadActivityImagePayload {
  activityId: string;
  image: File;
}

export interface UploadMultiActivityImagesPayload {
  activityId: string;
  images: File[];
}

export interface GetActivityImagesPayload {
  activityId: string;
  filename?: string;
}

export interface UpdateActivityImagePayload {
  activityId: string;
  filename: string;
  image: File;
}

export interface DeleteActivityImagesPayload {
  activityId: string;
  filenames?: string[];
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