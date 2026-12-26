import {
  ENGLISH_INVOICE_META,
  ENGLISH_ITEM_NAMES,
  formatEnNumberFromKopecks,
} from '../data/englishInvoice';
import type { ApplicationData } from '../types/application';
import { calculateAssessedTotalKopecks } from './calculations';

const A4_PT_WIDTH = 595.28;
const A4_PT_HEIGHT = 841.89;

// 200 DPI A4 canvas for crisp printing and sharp on-screen rendering
const CANVAS_W = 1654;
const CANVAS_H = 2339;

const encoder = new TextEncoder();

function asciiBytes(str: string): Uint8Array {
  return encoder.encode(str);
}

/**
 * Pure, dependency-free PDF 1.4 builder that wraps a JPEG image into a single A4 page
 * with exact byte-accurate xref offsets.
 */
export function buildSinglePageJpegPdf(
  jpegBytes: Uint8Array,
  imgWidthPx: number,
  imgHeightPx: number
): Uint8Array {
  const chunks: Uint8Array[] = [];
  let offset = 0;
  const objOffsets: number[] = [0]; // index 0 reserved for free object 0

  const push = (bytes: Uint8Array) => {
    chunks.push(bytes);
    offset += bytes.length;
  };

  const pushStr = (s: string) => push(asciiBytes(s));

  // Header + binary marker
  pushStr('%PDF-1.4\n');
  push(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));

  // Obj 1: Catalog
  objOffsets.push(offset);
  pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  // Obj 2: Pages
  objOffsets.push(offset);
  pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

  // Obj 3: Page
  objOffsets.push(offset);
  pushStr(
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${A4_PT_WIDTH} ${A4_PT_HEIGHT}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`
  );

  // Obj 4: JPEG Image XObject
  objOffsets.push(offset);
  pushStr(
    `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${imgWidthPx} /Height ${imgHeightPx} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`
  );
  push(jpegBytes);
  pushStr('\nendstream\nendobj\n');

  // Obj 5: Content stream placing image edge-to-edge on A4
  const contentStream = `q\n${A4_PT_WIDTH} 0 0 ${A4_PT_HEIGHT} 0 0 cm\n/Im0 Do\nQ\n`;
  objOffsets.push(offset);
  pushStr(
    `5 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}endstream\nendobj\n`
  );

  // xref table
  const xrefOffset = offset;
  pushStr(`xref\n0 ${objOffsets.length}\n`);
  pushStr('0000000000 65535 f \n');
  for (let i = 1; i < objOffsets.length; i += 1) {
    pushStr(`${String(objOffsets[i]).padStart(10, '0')} 00000 n \n`);
  }

  pushStr(
    `trailer\n<< /Size ${objOffsets.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`
  );

  const out = new Uint8Array(offset);
  let cursor = 0;
  for (const chunk of chunks) {
    out.set(chunk, cursor);
    cursor += chunk.length;
  }
  return out;
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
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

function dataUrlToBytes(dataUrl: string): Uint8Array {
  const base64 = dataUrl.split(',')[1];
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

/**
 * Generates a real downloadable English PDF invoice (with original Russian names preserved
 * underneath each line) using native browser Unicode/Cyrillic font rendering.
 */
export async function generateEnglishInvoicePdfBlob(
  application: ApplicationData
): Promise<Blob> {
  // Wait for loaded webfonts (Inter / IBM Plex Mono) if available
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    await document.fonts.ready;
  }

  const canvas = document.createElement('canvas');
  canvas.width = CANVAS_W;
  canvas.height = CANVAS_H;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context is not available');
  }

  const fontSans = '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
  const fontMono = '"IBM Plex Mono", ui-monospace, Consolas, monospace';

  const padX = 112;
  const contentW = CANVAS_W - padX * 2;
  const rightX = CANVAS_W - padX;

  // White paper background
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Subtle top editorial accent bar (matches portal pine green #1b4636)
  ctx.fillStyle = '#1B4636';
  ctx.fillRect(0, 0, CANVAS_W, 14);

  let y = 116;

  // Title
  ctx.fillStyle = '#171717';
  ctx.font = `700 56px ${fontSans}`;
  ctx.textAlign = 'left';
  ctx.fillText(ENGLISH_INVOICE_META.title, padX, y);

  y += 46;
  ctx.fillStyle = '#3F3E3A';
  ctx.font = `600 28px ${fontMono}`;
  ctx.fillText(
    ENGLISH_INVOICE_META.subtitle(application.invoice.number, application.number),
    padX,
    y
  );

  // Warning Banner
  y += 50;
  const bannerH = 74;
  ctx.fillStyle = '#FBF5E8';
  ctx.fillRect(padX, y, contentW, bannerH);
  ctx.strokeStyle = '#D9BE89';
  ctx.lineWidth = 2;
  ctx.strokeRect(padX, y, contentW, bannerH);

  ctx.fillStyle = '#171717';
  ctx.font = `700 26px ${fontSans}`;
  ctx.fillText(ENGLISH_INVOICE_META.warningBanner, padX + 28, y + 46);

  // Supplier & Payer block
  y += bannerH + 64;
  const writeDetail = (label: string, value: string, mono = false) => {
    ctx.textAlign = 'left';
    if (label) {
      ctx.fillStyle = '#171717';
      ctx.font = `600 25px ${fontSans}`;
      ctx.fillText(label, padX, y);
      const labelW = ctx.measureText(label).width + 12;
      ctx.fillStyle = '#3F3E3A';
      ctx.font = mono ? `400 23px ${fontMono}` : `400 25px ${fontSans}`;
      ctx.fillText(value, padX + labelW, y);
    } else {
      ctx.fillStyle = '#3F3E3A';
      ctx.font = mono ? `400 23px ${fontMono}` : `400 25px ${fontSans}`;
      ctx.fillText(value, padX, y);
    }
    y += 40;
  };

  writeDetail(ENGLISH_INVOICE_META.supplierLabel, ENGLISH_INVOICE_META.supplierValue);
  writeDetail(ENGLISH_INVOICE_META.payerLabel, ENGLISH_INVOICE_META.payerValue);
  writeDetail('', ENGLISH_INVOICE_META.taxIds(application.payer.inn, application.payer.kpp), true);
  writeDetail('', ENGLISH_INVOICE_META.addressLine(application.payer.email));
  writeDetail('', ENGLISH_INVOICE_META.noBankDetails);

  // Table geometry
  y += 38;
  const colNumX = padX + 12;
  const colProdX = padX + 78;
  const colProdMaxW = 735;
  const colQtyRight = padX + 950;
  const colPriceRight = padX + 1190;
  const colSumRight = rightX - 12;

  // Header row
  const headerH = 58;
  ctx.fillStyle = '#F5F4F0';
  ctx.fillRect(padX, y, contentW, headerH);
  ctx.strokeStyle = '#171717';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(padX, y);
  ctx.lineTo(rightX, y);
  ctx.moveTo(padX, y + headerH);
  ctx.lineTo(rightX, y + headerH);
  ctx.stroke();

  ctx.fillStyle = '#3F3E3A';
  ctx.font = `600 20px ${fontMono}`;
  ctx.textAlign = 'left';
  ctx.fillText(ENGLISH_INVOICE_META.columns.num, colNumX, y + 36);
  ctx.fillText(ENGLISH_INVOICE_META.columns.product, colProdX, y + 36);
  ctx.textAlign = 'right';
  ctx.fillText(ENGLISH_INVOICE_META.columns.qty, colQtyRight, y + 36);
  ctx.fillText(ENGLISH_INVOICE_META.columns.unitPrice, colPriceRight, y + 36);
  ctx.fillText(ENGLISH_INVOICE_META.columns.lineTotal, colSumRight, y + 36);
  y += headerH;

  const matchedItems = application.items.filter(
    (item) =>
      item.status === 'matched' &&
      item.unitPriceKopecks !== null &&
      item.lineTotalKopecks !== null
  );
  const pendingItems = application.items.filter((item) => item.status !== 'matched');
  const totalKopecks = calculateAssessedTotalKopecks(matchedItems);

  // Table body rows
  for (const item of matchedItems) {
    const enName = ENGLISH_ITEM_NAMES[item.id] ?? item.supplierName ?? item.clientName;
    const ruName = item.supplierName ?? item.clientName;
    const skuPrefix = item.supplierSku ? `${item.supplierSku} · ` : '';

    ctx.font = `600 23px ${fontSans}`;
    const enLines = wrapText(ctx, enName, colProdMaxW);

    ctx.font = `400 18px ${fontSans}`;
    const ruLines = wrapText(ctx, `${skuPrefix}${ruName}`, colProdMaxW);

    const rowH = Math.max(82, 26 + enLines.length * 30 + ruLines.length * 24 + 18);

    const textStartY = y + 38;
    ctx.textAlign = 'left';
    ctx.fillStyle = '#57554F';
    ctx.font = `500 21px ${fontMono}`;
    ctx.fillText(String(item.id), colNumX, textStartY);

    let lineY = textStartY;
    ctx.fillStyle = '#171717';
    ctx.font = `600 23px ${fontSans}`;
    for (const line of enLines) {
      ctx.fillText(line, colProdX, lineY);
      lineY += 30;
    }

    ctx.fillStyle = '#57554F';
    ctx.font = `400 18px ${fontSans}`;
    lineY -= 4;
    for (const line of ruLines) {
      ctx.fillText(line, colProdX, lineY);
      lineY += 24;
    }

    ctx.textAlign = 'right';
    ctx.fillStyle = '#171717';
    ctx.font = `500 22px ${fontMono}`;
    ctx.fillText(`${item.quantity} ${ENGLISH_INVOICE_META.unitShort}`, colQtyRight, textStartY);

    ctx.fillStyle = '#3F3E3A';
    ctx.font = `400 23px ${fontSans}`;
    ctx.fillText(formatEnNumberFromKopecks(item.unitPriceKopecks!), colPriceRight, textStartY);

    ctx.fillStyle = '#171717';
    ctx.font = `600 23px ${fontSans}`;
    ctx.fillText(formatEnNumberFromKopecks(item.lineTotalKopecks!), colSumRight, textStartY);

    y += rowH;
    ctx.strokeStyle = '#E5E2DB';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(padX, y);
    ctx.lineTo(rightX, y);
    ctx.stroke();
  }

  // Total section
  y += 2;
  ctx.strokeStyle = '#171717';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(padX, y);
  ctx.lineTo(rightX, y);
  ctx.stroke();

  y += 66;
  ctx.textAlign = 'right';
  ctx.fillStyle = '#171717';
  ctx.font = `700 40px ${fontSans}`;
  ctx.fillText(
    `${ENGLISH_INVOICE_META.totalLabel} ${formatEnNumberFromKopecks(totalKopecks)} RUB`,
    rightX,
    y
  );

  y += 42;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#3F3E3A';
  ctx.font = `400 23px ${fontSans}`;
  ctx.fillText(ENGLISH_INVOICE_META.vatNote, padX, y);

  // Pending item footnote box
  y += 46;
  ctx.strokeStyle = '#D8D5CD';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(padX, y);
  ctx.lineTo(rightX, y);
  ctx.stroke();

  y += 42;
  ctx.fillStyle = '#7A460B';
  ctx.font = `600 21px ${fontSans}`;
  for (const item of pendingItems) {
    const enName = ENGLISH_ITEM_NAMES[item.id] ?? item.clientName;
    const text = ENGLISH_INVOICE_META.pendingPrefix(item.id, enName, item.clientName, item.quantity);
    for (const line of wrapText(ctx, text, contentW)) {
      ctx.fillText(line, padX, y);
      y += 30;
    }
  }

  y += 10;
  ctx.fillStyle = '#3F3E3A';
  ctx.font = `400 21px ${fontSans}`;
  for (const line of wrapText(ctx, ENGLISH_INVOICE_META.footerSummary(matchedItems.length), contentW)) {
    ctx.fillText(line, padX, y);
    y += 30;
  }

  // Footer
  const footerY = CANVAS_H - 96;
  ctx.strokeStyle = '#D8D5CD';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(padX, footerY - 34);
  ctx.lineTo(rightX, footerY - 34);
  ctx.stroke();

  ctx.fillStyle = '#57554F';
  ctx.font = `400 18px ${fontMono}`;
  ctx.textAlign = 'left';
  ctx.fillText(ENGLISH_INVOICE_META.pageFooterLeft, padX, footerY);
  ctx.textAlign = 'right';
  ctx.fillText(ENGLISH_INVOICE_META.pageFooterRight, rightX, footerY);

  const dataUrl = canvas.toDataURL('image/jpeg', 0.93);
  const jpegBytes = dataUrlToBytes(dataUrl);
  const pdfBytes = buildSinglePageJpegPdf(jpegBytes, CANVAS_W, CANVAS_H);

  return new Blob([pdfBytes.slice()], { type: 'application/pdf' });
}

export async function downloadEnglishInvoicePdf(application: ApplicationData): Promise<void> {
  const blob = await generateEnglishInvoicePdfBlob(application);
  const url = URL.createObjectURL(blob);
  try {
    const link = document.createElement('a');
    link.href = url;
    link.download = ENGLISH_INVOICE_META.outputFilename;
    document.body.appendChild(link);
    link.click();
    link.remove();
  } finally {
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
