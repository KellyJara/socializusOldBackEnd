export interface ImagePicked {
    file?: File, imageUrl: string, source: 'unsplash' | 'file'
}

export interface ImageUrlProps {
    file?: File, imageUrl: string, mime?: string
}

export interface CropperImage {
    imageUrl: string,
    mime?: string,
    file?: {
      base64: string;
      mime: string;
  }
  }