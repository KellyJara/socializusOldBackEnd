export interface CroppedImage {
    file: File;
    imageUrl: string;
}

export interface ImageProfileCropProps {
    file?: File;
    handleCroppedImage: () => void;
}
