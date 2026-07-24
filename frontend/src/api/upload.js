const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

/**
 * Uploads a file directly to Cloudinary using their unsigned upload API.
 * This does NOT go through our backend — it hits Cloudinary's public endpoint directly.
 * No API key/secret needed, only cloud_name and an unsigned upload preset.
 *
 * @param {File} file - The file to upload
 * @param {string} [folder] - Optional destination folder on Cloudinary
 * @returns {Promise<{ url: string, public_id: string }>} The upload result
 */
export const uploadFile = async (file, folder = 'zymio_recipes') => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', UPLOAD_PRESET);
  formData.append('folder', folder);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/auto/upload`,
    {
      method: 'POST',
      body: formData
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData?.error?.message || `Upload failed with status ${response.status}`);
  }

  const data = await response.json();

  return {
    url: data.secure_url,
    public_id: data.public_id,
    bytes: data.bytes,
    format: data.format
  };
};
