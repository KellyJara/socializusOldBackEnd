import { UrlType } from "../../Activity/LocationsTypes";

export interface GoogleMapsAddressComponent {
    long_name: string;
    short_name: string;
    types: string[];
}

export interface GoogleMapsResult {
    formatted_address: string;
    geometry: {
        location: Coordinates;
    };
    address_components?: GoogleMapsAddressComponent[];  
    url?: string; 
}

export interface GoogleMapsSuggestion {
    description: string;
    place_id: string;
}


export interface GoogleMapsDetails {
    result: GoogleMapsResult;
    formatted_address: string;
    geometry: {
        location: Coordinates;
    };
    address_components:  GoogleMapsAddressComponent[];
    url: UrlType;
}

export interface GoogleMapsGeocode {
    results: GoogleMapsResult[];
}

export interface Coordinates {
    lat: number;
    lng: number;
}

export type SetterFunction = (_error: boolean) => void; // error = _error car utile dans un autre fichier mais détécté comme erreur par Eslint car pas utilisé ici