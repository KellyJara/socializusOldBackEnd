export interface ParticipantRating {
  _id: string;
  ratedBy: string;
  participant: string;
  activity: string;
  present: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ParticipantsRatingsState {
  ratings: ParticipantRating[];
  currentRating: ParticipantRating | null;
  loading: boolean;
  error: string | null;
  errorAction: string | null;
}

export interface CreateParticipantRatingPayload {
  ratedBy: string;
  participant: string;
  activity: string;
  present: boolean;
}

export interface UpdateParticipantRatingPayload {
  id: string;
  present?: boolean;
}

export interface DeleteParticipantRatingPayload {
  id: string;
}

export interface ApiResponse<T> {
  message: string;
  action?: string;
  data?: T;
  error?: string;
  statusCode?: number;
}