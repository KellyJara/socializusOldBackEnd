export interface PlacePrediction {
  description: string;
  place_id: string;
  main_text?: string;
  secondary_text?: string;
}

export interface PlaceDetails {
  formatted_address: string;
  geometry: {
    location: { lat: number; lng: number };
  };
  address_components: { long_name: string; short_name: string; types: string[] }[];
  url?: string;
}

export interface MapsState {
  coordinates: { lat: string; lng: string } | null;
  suggestions: PlacePrediction[];
  details: PlaceDetails | null;
  loading: boolean;
  error: string | null;
  errorAction: string | null;
}

export interface GetCoordinatesPayload {
  url: string;
}

export interface GetAddressSuggestionsPayload {
  input: string;
}

export interface GetAddressDetailsPayload {
  placeId: string;
}

export interface ApiResponse<T> {
  message: string;
  action?: string;
  data?: T;
  error?: string;
  statusCode?: number;
}