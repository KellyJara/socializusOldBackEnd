export interface OrganiserRating {
  _id: string;
  ratedBy: string;
  organizer: string;
  activity: string;
  rating: number;
  comment?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrganisersRatingsState {
  ratings: OrganiserRating[];
  currentRating: OrganiserRating | null;
  loading: boolean;
  error: string | null;
  errorAction: string | null;
}

export interface CreateRatingPayload {
  ratedBy: string;
  organizer: string;
  activity: string;
  rating: number;
  comment?: string;
}

export interface UpdateRatingPayload {
  id: string;
  rating?: number;
  comment?: string;
}

export interface DeleteRatingPayload {
  id: string;
}

export interface ApiResponse<T> {
  message: string;
  action?: string;
  data?: T;
  error?: string;
  statusCode?: number;
}