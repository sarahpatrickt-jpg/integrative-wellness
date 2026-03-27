/**
 * Client-side image preprocessing.
 *
 * Uses the Canvas API to downscale images to max 600px on the longest side
 * and compress to JPEG (quality 0.85) before sending to the API.
 *
 * This prevents:
 * 1. Exceeding Firestore's 1MB document limit
 * 2. Sending unnecessarily large payloads to Claude Vision
 * 3. Slow uploads on mobile connections
 */

const MAX_DIMENSION = 600;
const JPEG_QUALITY = 0.85;

/**
 * Downscale and compress an image file to a base64 JPEG string.
 * Returns the base64 data (without the data:image/jpeg;base64, prefix).
 */
export async function preprocessImage(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file);

  const { width, height } = calculateDimensions(
    bitmap.width,
    bitmap.height,
    MAX_DIMENSION
  );

  const canvas = new OffscreenCanvas(width, height);
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Failed to get canvas 2D context");
  }

  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  const blob = await canvas.convertToBlob({
    type: "image/jpeg",
    quality: JPEG_QUALITY,
  });

  return blobToBase64(blob);
}

/**
 * Calculate new dimensions maintaining aspect ratio.
 * Scales down so the longest side is at most maxDimension.
 */
function calculateDimensions(
  originalWidth: number,
  originalHeight: number,
  maxDimension: number
): { width: number; height: number } {
  if (originalWidth <= maxDimension && originalHeight <= maxDimension) {
    return { width: originalWidth, height: originalHeight };
  }

  const ratio = Math.min(
    maxDimension / originalWidth,
    maxDimension / originalHeight
  );

  return {
    width: Math.round(originalWidth * ratio),
    height: Math.round(originalHeight * ratio),
  };
}

/**
 * Convert a Blob to a base64 string (without the data URL prefix).
 */
function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      // Strip the "data:image/jpeg;base64," prefix
      const base64 = result.split(",")[1];
      if (!base64) {
        reject(new Error("Failed to convert blob to base64"));
        return;
      }
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}
