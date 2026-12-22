import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { auth, storage } from './firebase';

export interface UploadResult {
  url: string;
  via: 'storage' | 'compressed';
}

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

function compressImageToDataUrl(file: File, maxDim: number, quality: number): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file format.'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable for image optimization.'));
          return;
        }
        ctx.fillStyle = '#FAF9F6';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        let dataUrl = canvas.toDataURL('image/jpeg', quality);
        if (dataUrl.length > 260000) {
          dataUrl = canvas.toDataURL('image/jpeg', Math.max(0.42, quality - 0.22));
        }
        if (dataUrl.length > 290000) {
          const smallerCanvas = document.createElement('canvas');
          const ratio = 0.7;
          smallerCanvas.width = Math.round(width * ratio);
          smallerCanvas.height = Math.round(height * ratio);
          const sCtx = smallerCanvas.getContext('2d');
          if (sCtx) {
            sCtx.fillStyle = '#FAF9F6';
            sCtx.fillRect(0, 0, smallerCanvas.width, smallerCanvas.height);
            sCtx.drawImage(img, 0, 0, smallerCanvas.width, smallerCanvas.height);
            dataUrl = smallerCanvas.toDataURL('image/jpeg', 0.58);
          }
        }
        resolve(dataUrl);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Uploads an image file for portfolio items, testimonials, or inquiry references.
 * Uses Firebase Storage when authenticated and permitted; falls back smoothly
 * to an optimized JPEG data URI strictly within Firestore's field size limits.
 */
export async function processImageUpload(
  file: File,
  folder: 'artworks' | 'references' | 'testimonials' | 'services',
  maxChars = 280000,
): Promise<UploadResult> {
  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new Error('Please upload a JPG, PNG, WebP, or GIF image.');
  }
  if (file.size > 12 * 1024 * 1024) {
    throw new Error('Image must be smaller than 12 MB.');
  }

  // Try Firebase Storage only if the user is authenticated (typical storage security rules).
  if (auth.currentUser && file.size <= 8 * 1024 * 1024) {
    try {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 60);
      const storageRef = ref(storage, `mukix-art/${folder}/${Date.now()}_${safeName}`);
      await uploadBytes(storageRef, file, { contentType: file.type });
      const url = await getDownloadURL(storageRef);
      return { url, via: 'storage' };
    } catch {
      // Storage bucket rules may not be provisioned yet; optimize client-side so upload succeeds.
    }
  }

  const maxDim = folder === 'testimonials' ? 420 : 880;
  const compressed = await compressImageToDataUrl(file, maxDim, 0.72);
  if (compressed.length > maxChars) {
    const tighter = await compressImageToDataUrl(file, 640, 0.52);
    if (tighter.length > maxChars) {
      throw new Error('Image is still too large after compression. Please choose a smaller photo or paste an image URL.');
    }
    return { url: tighter, via: 'compressed' };
  }
  return { url: compressed, via: 'compressed' };
}
