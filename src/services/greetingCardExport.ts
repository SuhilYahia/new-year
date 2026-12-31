import { GIFT_CONTENT } from '../content/giftContent';

function drawPaintedRose(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  petalColor: string,
  innerColor: string,
  alpha = 0.9,
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.globalAlpha = alpha;

  const layers = 4;
  for (let l = layers; l >= 0; l--) {
    const count = 5 + l * 2;
    const r = radius * (0.28 + (l / layers) * 0.72);
    const petalSize = r * 0.56;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + l * 0.6;
      const px = Math.cos(angle) * r * 0.42;
      const py = Math.sin(angle) * r * 0.42;

      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(angle);

      const grad = ctx.createRadialGradient(0, 0, petalSize * 0.1, 0, 0, petalSize);
      if (l <= 1) {
        grad.addColorStop(0, innerColor);
        grad.addColorStop(1, petalColor);
      } else {
        grad.addColorStop(0, petalColor);
        grad.addColorStop(0.7, innerColor);
        grad.addColorStop(1, 'rgba(66,15,32,0.18)');
      }

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(0, 0, petalSize * 0.62, petalSize * 0.85, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  ctx.restore();
}

function wrapArabicText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export async function generateGreetingCardBlob(): Promise<Blob> {
  if (typeof document === 'undefined') {
    throw new Error('Canvas export requires a browser environment');
  }

  if ('fonts' in document) {
    await document.fonts.ready;
  }

  const width = 1200;
  const height = 1600;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('2D canvas context unavailable');
  }

  // Deep luxury nocturnal gradient background
  const bg = ctx.createRadialGradient(width * 0.5, height * 0.34, 80, width * 0.5, height * 0.5, 1100);
  bg.addColorStop(0, '#420F20');
  bg.addColorStop(0.45, '#1D0812');
  bg.addColorStop(1, '#080609');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Delicate golden stardust field
  for (let i = 0; i < 160; i++) {
    const sx = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    const sy = (Math.sin(i * 78.233) * 43758.5453) % 1;
    const x = Math.abs(sx) * width;
    const y = Math.abs(sy) * height;
    const r = 0.8 + (i % 4) * 0.65;
    ctx.fillStyle = `rgba(212, 180, 131, ${0.14 + (i % 5) * 0.08})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Outer & inner champagne gold ornamental frames
  ctx.strokeStyle = 'rgba(212, 180, 131, 0.55)';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(54, 54, width - 108, height - 108);

  ctx.strokeStyle = 'rgba(212, 180, 131, 0.25)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(72, 72, width - 144, height - 144);

  // Decorative watercolor-like roses framing top & bottom corners
  drawPaintedRose(ctx, 180, 195, 108, '#A6193C', '#560B21', 0.88);
  drawPaintedRose(ctx, 290, 135, 62, '#E8B4C2', '#A65571', 0.82);
  drawPaintedRose(ctx, width - 180, 195, 108, '#A6193C', '#560B21', 0.88);
  drawPaintedRose(ctx, width - 290, 135, 62, '#FFF5E8', '#D9B69A', 0.78);

  drawPaintedRose(ctx, 185, height - 190, 102, '#A6193C', '#4D0A1E', 0.86);
  drawPaintedRose(ctx, width - 185, height - 190, 102, '#E8B4C2', '#9E4B68', 0.82);

  // Warm soft glow behind 2027
  const halo = ctx.createRadialGradient(width / 2, 415, 20, width / 2, 415, 280);
  halo.addColorStop(0, 'rgba(212, 180, 131, 0.24)');
  halo.addColorStop(0.55, 'rgba(166, 25, 60, 0.14)');
  halo.addColorStop(1, 'rgba(8, 6, 9, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(width / 2 - 280, 135, 560, 560);

  // Set RTL alignment for crisp Arabic typography
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.direction = 'rtl';

  // Eyebrow
  ctx.fillStyle = '#D4B483';
  ctx.font = '500 30px "IBM Plex Sans Arabic", sans-serif';
  ctx.fillText(GIFT_CONTENT.cardExport.eyebrow, width / 2, 290);

  // Year 2027
  const yearGrad = ctx.createLinearGradient(width / 2 - 140, 0, width / 2 + 140, 0);
  yearGrad.addColorStop(0, '#FFF5E8');
  yearGrad.addColorStop(0.5, '#D4B483');
  yearGrad.addColorStop(1, '#FFF5E8');
  ctx.fillStyle = yearGrad;
  ctx.font = '700 132px "Aref Ruqaa", "Noto Naskh Arabic", serif';
  ctx.fillText(GIFT_CONTENT.cardExport.year, width / 2, 418);

  // Gold divider with heart dot
  ctx.strokeStyle = 'rgba(212, 180, 131, 0.45)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 190, 520);
  ctx.lineTo(width / 2 - 28, 520);
  ctx.moveTo(width / 2 + 28, 520);
  ctx.lineTo(width / 2 + 190, 520);
  ctx.stroke();

  ctx.fillStyle = '#E8B4C2';
  ctx.beginPath();
  ctx.arc(width / 2, 520, 6, 0, Math.PI * 2);
  ctx.fill();

  // Headline
  ctx.fillStyle = '#FFF5E8';
  ctx.font = '700 56px "Aref Ruqaa", "Noto Naskh Arabic", serif';
  ctx.fillText(GIFT_CONTENT.cardExport.headline, width / 2, 625);

  // Subline
  ctx.fillStyle = '#E8B4C2';
  ctx.font = '500 40px "Noto Naskh Arabic", serif';
  ctx.fillText(GIFT_CONTENT.cardExport.subline, width / 2, 718);

  // Recipient name centerpiece
  ctx.fillStyle = '#D4B483';
  ctx.font = '700 72px "Aref Ruqaa", "Noto Naskh Arabic", serif';
  ctx.fillText(GIFT_CONTENT.cardExport.recipient, width / 2, 855);

  // Prayer box
  ctx.fillStyle = 'rgba(255, 245, 232, 0.92)';
  ctx.font = '400 33px "Noto Naskh Arabic", serif';
  const prayerLines = wrapArabicText(ctx, GIFT_CONTENT.cardExport.prayer, 820);
  let py = 1005;
  for (const line of prayerLines) {
    ctx.fillText(line, width / 2, py);
    py += 62;
  }

  // Closing line
  ctx.fillStyle = '#E8CFA6';
  ctx.font = '500 30px "Noto Naskh Arabic", serif';
  ctx.fillText(GIFT_CONTENT.cardExport.footer, width / 2, 1245);

  // Signature
  ctx.fillStyle = '#FFF5E8';
  ctx.font = '700 54px "Aref Ruqaa", "Noto Naskh Arabic", serif';
  ctx.fillText(GIFT_CONTENT.cardExport.sender, width / 2, 1345);

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error('Failed to export greeting card image'));
        }
      },
      'image/png',
      1.0,
    );
  });
}

export async function downloadOrShareGreetingCard(): Promise<'shared' | 'downloaded'> {
  const blob = await generateGreetingCardBlob();
  const filename = GIFT_CONTENT.finale.exportFilename;

  // Prefer native share sheet on touch devices that support file sharing
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      const file = new File([blob], filename, { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: GIFT_CONTENT.pageTitle,
          text: `${GIFT_CONTENT.finale.greetingLine1} — ${GIFT_CONTENT.finale.year}`,
        });
        return 'shared';
      }
    } catch {
      // Fallback to direct download if user dismisses share or it isn't permitted
    }
  }

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 2500);
  return 'downloaded';
}
