/**
 * Analyzes a media file (Image or Video) to extract dimensions and orientation.
 * Returns a promise that resolves to an object containing metadata.
 * 
 * @param {File} file 
 * @param {string} previewUrl 
 * @returns {Promise<{ width: number, height: number, aspectRatio: number, orientation: string, type: string }>}
 */
export const analyzeMedia = (file, previewUrl) => {
  return new Promise((resolve, reject) => {
    const isVideo = file.type.startsWith('video/') || file.name.match(/\.(mp4|mov|webm|avi|mkv)$/i);

    if (isVideo) {
      const video = document.createElement('video');
      video.src = previewUrl;
      video.onloadedmetadata = () => {
        const { videoWidth: width, videoHeight: height } = video;
        const aspectRatio = width / height;
        
        let orientation = 'square';
        if (aspectRatio > 1.1) orientation = 'landscape';
        else if (aspectRatio < 0.9) orientation = 'portrait';
        
        resolve({
          width,
          height,
          aspectRatio,
          orientation,
          type: 'video'
        });
      };
      video.onerror = () => reject(new Error('Failed to load video metadata'));
    } else {
      const img = new Image();
      img.src = previewUrl;
      img.onload = () => {
        const { width, height } = img;
        const aspectRatio = width / height;
        
        let orientation = 'square';
        if (aspectRatio > 1.1) orientation = 'landscape';
        else if (aspectRatio < 0.9) orientation = 'portrait';

        resolve({
          width,
          height,
          aspectRatio,
          orientation,
          type: 'image'
        });
      };
      img.onerror = () => reject(new Error('Failed to load image metadata'));
    }
  });
};
