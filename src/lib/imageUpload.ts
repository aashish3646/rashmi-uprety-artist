import { CollectionPhoto } from '../types/admin';

/**
 * Compresses and resizes user-selected image files in the browser so uploaded
 * moment photos stay crisp while remaining lightweight for local persistence.
 */
export async function processUploadedPhoto(file: File): Promise<CollectionPhoto> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Invalid image format'));
    image.src = dataUrl;
  });

  const maxDimension = 1400;
  let width = img.naturalWidth || img.width;
  let height = img.naturalHeight || img.height;

  const orientation: CollectionPhoto['orientation'] =
    width > height * 1.08 ? 'landscape' : height > width * 1.08 ? 'portrait' : 'square';

  if (width > maxDimension || height > maxDimension) {
    if (width >= height) {
      height = Math.round((height * maxDimension) / width);
      width = maxDimension;
    } else {
      width = Math.round((width * maxDimension) / height);
      height = maxDimension;
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return {
      id: `photo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      src: dataUrl,
      caption: file.name.replace(/\.[^/.]+$/, ''),
      orientation,
      addedAt: new Date().toISOString().slice(0, 10),
    };
  }

  ctx.drawImage(img, 0, 0, width, height);
  const compressed = canvas.toDataURL('image/webp', 0.82);

  return {
    id: `photo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    src: compressed.startsWith('data:image/webp')
      ? compressed
      : canvas.toDataURL('image/jpeg', 0.84),
    caption: file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' '),
    orientation,
    addedAt: new Date().toISOString().slice(0, 10),
  };
}
