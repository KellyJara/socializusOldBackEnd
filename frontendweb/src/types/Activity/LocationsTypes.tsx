export interface CoordsType {
    lat: number;
    lng: number;
}

export interface AddressType {
    length: string;
    address: string;
    trim: () => string;
}

export interface PostalCodeType {
    postalCode: string;
}

export interface LocationType {
    address: string;
    latitude: number | null;
    longitude: number | null;
    postalCode: string;
}

export interface UrlType {
    [key: string]: [string] | string | null;
}

export interface GoogleMapsSuggestion {
    description: string;
    place_id: string;
}

export interface AddressAutoPickerActivityProps {
    onPlaceSelected?: (_placeName: string, _fullAddress: string) => void;
    placeholder: string;
    query: string | number | boolean;
    setQuery: (_query: string | number | boolean) => void;
    selectedButtonRef: string;
    address: string;
    setAddress: (_address: string) => void;
    handleAddressChange: (_query: string) => void;
    googleUrl: UrlType;
    setGoogleUrl: (_googleUrl: UrlType) => void;
    googleUrlRef: UrlType;
    handleGoogleUrlChange: (_queryUrl: UrlType) => void;
    isGoogleUrlResponseOnError: boolean;
    setIsGoogleUrlResponseOnError: (_isGoogleUrlResponseOnError: boolean) => void;
    setCoords: (_coords: CoordsType) => void;
    isNewAddress: boolean;
    setIsNewAddress: (_isNewAddress: boolean) => void;
    myPositionRef: boolean;
    myPositionGoogleUrl: UrlType;
    setMyPositionGoogleUrl: (_googleUrl: UrlType) => void;
    cb: () => void | undefined;
    validateGoogleUrl: (_googleUrl: UrlType) => boolean;
    error: string;
    errorContent: string;
    setError: (_error: string) => void;
    validateConditionNeed: () => boolean;
    setPostalCode: (_postalCode: PostalCodeType) => void;
    setConditionNeed?: (_value: boolean) => void;
    // On ajoute les props manquantes pour la gestion de l'adresse manuscrite
    // We add the missing accessories for the management of the handwritten address
    addressRef : string;
    
}
