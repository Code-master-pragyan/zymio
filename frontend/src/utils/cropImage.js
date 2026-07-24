export async function getCroppedImage(imageSrc, aspectRatio) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = imageSrc;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      let width = img.width;
      let height = img.height;
      let imgAspectRatio = width / height;

      let cropWidth, cropHeight, offsetX = 0, offsetY = 0;

      if (imgAspectRatio > aspectRatio) {
        // Image is wider than target
        cropHeight = height;
        cropWidth = height * aspectRatio;
        offsetX = (width - cropWidth) / 2;
      } else {
        // Image is taller than target
        cropWidth = width;
        cropHeight = width / aspectRatio;
        offsetY = (height - cropHeight) / 2;
      }

      canvas.width = cropWidth;
      canvas.height = cropHeight;

      ctx.drawImage(
        img,
        offsetX, offsetY, cropWidth, cropHeight,
        0, 0, cropWidth, cropHeight
      );

      canvas.toBlob((blob) => {
        if (!blob) {
          reject(new Error('Canvas is empty'));
          return;
        }
        resolve({
          file: new File([blob], "cropped.jpg", { type: "image/jpeg" }),
          preview: URL.createObjectURL(blob)
        });
      }, "image/jpeg", 1);
    };
    img.onerror = () => reject(new Error('Image failed to load'));
  });
}
