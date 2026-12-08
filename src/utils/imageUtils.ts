/**
 * Utilitários para processamento e otimização segura de imagens no cliente
 */

import { isSafeRasterImageFile } from './security';

/**
 * Converte um arquivo de imagem raster (PNG, JPG, WebP) para WebP de alta performance.
 * Bloqueia SVG e sempre re-codifica via Canvas para higienização.
 */
export function convertImageToWebP(
  file: File,
  maxWidth = 600,
  maxHeight = 250,
  quality = 0.85
): Promise<string> {
  if (!isSafeRasterImageFile(file)) {
    return Promise.reject(
      new Error('Formato de imagem inválido. Utilize apenas PNG, JPG ou WebP.')
    );
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        if (height > maxHeight) {
          width = Math.round((width * maxHeight) / height);
          height = maxHeight;
        }

        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, width);
        canvas.height = Math.max(1, height);

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Falha ao inicializar processamento de imagem.'));
          return;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        try {
          const webpDataUrl = canvas.toDataURL('image/webp', quality);
          resolve(webpDataUrl);
        } catch {
          resolve(canvas.toDataURL('image/png'));
        }
      };
      img.onerror = () => reject(new Error('Erro ao carregar a imagem para processamento.'));
      img.src = e.target?.result as string;
    };
    reader.onerror = () => reject(new Error('Erro ao ler arquivo de imagem.'));
    reader.readAsDataURL(file);
  });
}
