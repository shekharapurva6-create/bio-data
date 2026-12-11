import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

/**
 * Produces a geometrically matched cover-cropped data URL for html2canvas
 * so the portrait renders with exact object-fit: cover proportions (4:5)
 * without altering facial features, skin tone, or identity.
 */
export async function prepareCoverCroppedPhoto(
  src: string,
  targetWidth = 600,
  targetHeight = 750
): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(src);
          return;
        }

        const imgAspect = img.naturalWidth / img.naturalHeight;
        const targetAspect = targetWidth / targetHeight;

        let sx = 0;
        let sy = 0;
        let sw = img.naturalWidth;
        let sh = img.naturalHeight;

        if (imgAspect > targetAspect) {
          // Image is wider than target box: crop horizontally around 40% center
          sw = img.naturalHeight * targetAspect;
          sx = Math.max(0, Math.min(img.naturalWidth - sw, (img.naturalWidth - sw) * 0.4));
        } else {
          // Image is taller than target box: crop vertically around 16% from top
          sh = img.naturalWidth / targetAspect;
          sy = Math.max(0, Math.min(img.naturalHeight - sh, (img.naturalHeight - sh) * 0.16));
        }

        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, targetWidth, targetHeight);
        resolve(canvas.toDataURL('image/jpeg', 0.95));
      } catch {
        resolve(src);
      }
    };
    img.onerror = () => resolve(src);
    img.src = src;
  });
}

export async function generateBiodataPdf(
  element: HTMLElement,
  fileName = 'Shruti_Kumari_Verma_Matrimonial_Biodata.pdf'
): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  // Wait one animation frame for cropped image updates to flush into DOM
  await new Promise((r) => requestAnimationFrame(() => r(undefined)));

  const canvas = await html2canvas(element, {
    scale: 2.5,
    useCORS: true,
    allowTaint: true,
    backgroundColor: '#FFF8E9',
    logging: false,
  });

  const imgData = canvas.toDataURL('image/jpeg', 0.96);
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const imgProps = pdf.getImageProperties(imgData);
  const pdfHeight = (imgProps.height * pageWidth) / imgProps.width;

  const finalHeight = Math.min(pdfHeight, pageHeight);
  pdf.addImage(imgData, 'JPEG', 0, 0, pageWidth, finalHeight);
  pdf.save(fileName);
}
