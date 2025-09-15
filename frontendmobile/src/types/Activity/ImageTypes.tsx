export interface CroppedImage {
    file: File;
    imageUrl: string;
}

export interface ImageProfileCropProps {
    file?: File;
    handleCroppedImage: () => void;
}


export interface CroppedImageMobile {
    file: File;
    imageUrl: string;
}

export interface ImageProfileCropMobileProps {
    uri: string;
    handleCroppedImage: (_croppedImage: CroppedImage) => void;
}
