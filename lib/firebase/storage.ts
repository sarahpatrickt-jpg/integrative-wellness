import { adminStorage } from "./admin";

/**
 * Upload a buffer to Firebase Cloud Storage.
 * Returns the storage path (not a public URL).
 */
export async function uploadToStorage(
  userId: string,
  fileName: string,
  buffer: Buffer,
  contentType: string
): Promise<string> {
  const storagePath = `users/${userId}/uploads/${fileName}`;
  const bucket = adminStorage.bucket();
  const file = bucket.file(storagePath);

  await file.save(buffer, {
    metadata: { contentType },
    resumable: false,
  });

  return storagePath;
}

/**
 * Get a signed download URL for a stored file.
 * URL expires after the specified duration (default 1 hour).
 */
export async function getSignedUrl(
  storagePath: string,
  expiresInMinutes = 60
): Promise<string> {
  const bucket = adminStorage.bucket();
  const file = bucket.file(storagePath);

  const [url] = await file.getSignedUrl({
    action: "read",
    expires: Date.now() + expiresInMinutes * 60 * 1000,
  });

  return url;
}
