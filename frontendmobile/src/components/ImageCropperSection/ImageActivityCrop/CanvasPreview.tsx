import React, { useEffect } from "react";

const TO_RADIANS = Math.PI / 180;

interface CanvasPreviewProps {
    image: HTMLImageElement;
    canvas: HTMLCanvasElement;
    crop: { x: number, y: number, width: number, height: number };
    scale?: number;
    rotate?: number;
    aspect?: number;
}

const CanvasPreview: React.FC<CanvasPreviewProps> = ({
                                                         image,
                                                         canvas,
                                                         crop,
                                                         scale = 1,
                                                         rotate = 0,
                                                         aspect,
                                                     }) => {
    useEffect(() => {
        const ctx = canvas.getContext('2d');

        if (!ctx) {
            throw new Error('No 2d context');
        }

        const scaleX = image.naturalWidth / image.width;
        const scaleY = image.naturalHeight / image.height;
        // devicePixelRatio slightly increases sharpness on retina devices
        // at the expense of slightly slower render times and needing to
        // size the image back down if you want to download/upload and be
        // true to the images natural size.
        const pixelRatio = window.devicePixelRatio;
        // const pixelRatio = 1

        canvas.width = Math.floor(crop.width * scaleX * pixelRatio);
        canvas.height = Math.floor(crop.height * scaleY * pixelRatio);

        ctx.scale(pixelRatio, pixelRatio);
        ctx.imageSmoothingQuality = 'high';

        const cropX = crop.x * scaleX;
        const cropY = crop.y * scaleY;

        const rotateRads = rotate * TO_RADIANS;
        const centerX = image.naturalWidth / 2;
        const centerY = image.naturalHeight / 2;

        ctx.save();

        // 5) Move the crop origin to the canvas origin (0,0)
        ctx.translate(-cropX, -cropY);
        // 4) Move the origin to the center of the original position
        ctx.translate(centerX, centerY);
        // 3) Rotate around the origin
        ctx.rotate(rotateRads);
        // 2) Scale the image
        ctx.scale(scale, scale);
        // 1) Move the center of the image to the origin (0,0)
        ctx.translate(-centerX, -centerY);
        ctx.drawImage(
            image,
            0,
            0,
            image.naturalWidth,
            image.naturalHeight,
            0,
            0,
            image.naturalWidth,
            image.naturalHeight
        );

        ctx.restore();

        if (aspect && aspect !== 16 / 9) {
            // If the aspect ratio is not 16/9, adjust the canvas to fit the crop area
            const adjustCanvas = async () => {
                const targetAspectRatio = 16 / 9;
                const targetWidth = canvas.width;
                const targetHeight = targetWidth / targetAspectRatio;

                const finalCanvas = new OffscreenCanvas(targetWidth, targetHeight);
                const finalCtx = finalCanvas.getContext('2d');
                if (!finalCtx) {
                    throw new Error('No 2d context');
                }

                finalCtx.fillStyle = 'white';
                finalCtx.fillRect(0, 0, finalCanvas.width, finalCanvas.height);

                const offsetX = (finalCanvas.width - canvas.width) / 2;
                const offsetY = (finalCanvas.height - canvas.height) / 2;

                finalCtx.drawImage(canvas, offsetX, offsetY);

                canvas.width = targetWidth;
                canvas.height = targetHeight;

                const finalBlob = await finalCanvas.convertToBlob({ type: 'image/jpeg' });
                const finalImageUrl = URL.createObjectURL(finalBlob);

                return { blob: finalBlob, imageUrl: finalImageUrl };
            };

            adjustCanvas().catch((error) => {
                console.error('Error adjusting canvas:', error);
            });
        }
    }, [image, canvas, crop, scale, rotate, aspect]);

    return null;
};

export default CanvasPreview;
