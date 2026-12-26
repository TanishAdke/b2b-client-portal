import { describe, expect, it } from 'vitest';
import { TRAINING_APPLICATION } from '../data/application';
import { ENGLISH_ITEM_NAMES, formatEnNumberFromKopecks } from '../data/englishInvoice';
import { buildSinglePageJpegPdf } from './englishInvoicePdf';

describe('Генератор английского PDF-счёта', () => {
  it('имеет английские переводы для всех 10 позиций заявки №853933', () => {
    for (const item of TRAINING_APPLICATION.items) {
      expect(ENGLISH_ITEM_NAMES[item.id]).toBeTruthy();
      expect(ENGLISH_ITEM_NAMES[item.id].length).toBeGreaterThan(3);
    }
  });

  it('корректно форматирует сумму в англоязычном виде', () => {
    expect(formatEnNumberFromKopecks(13178600)).toBe('131,786.00');
    expect(formatEnNumberFromKopecks(203800)).toBe('2,038.00');
  });

  it('собирает валидный одностраничный документ PDF 1.4 с точным xref', () => {
    // Minimal synthetic byte payload standing in for JPEG bytes
    const fakeJpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0xff, 0xd9]);
    const pdf = buildSinglePageJpegPdf(fakeJpeg, 1654, 2339);
    const text = new TextDecoder('latin1').decode(pdf);

    expect(text.startsWith('%PDF-1.4\n')).toBe(true);
    expect(text.trimEnd().endsWith('%%EOF')).toBe(true);
    expect(text).toContain('/Type /Catalog');
    expect(text).toContain('/MediaBox [0 0 595.28 841.89]');
    expect(text).toContain('/Filter /DCTDecode');
    expect(text).toContain(`/Length ${fakeJpeg.length}`);

    // Verify startxref points directly to "xref"
    const match = text.match(/startxref\n(\d+)\n%%EOF/);
    expect(match).not.toBeNull();
    const xrefPos = Number(match![1]);
    expect(text.slice(xrefPos, xrefPos + 5)).toBe('xref\n');

    // Verify every object offset points to "<n> 0 obj"
    const xrefSection = text.slice(xrefPos).split('\n');
    for (let objNum = 1; objNum <= 5; objNum += 1) {
      const entry = xrefSection[objNum + 2]; // skip "xref", "0 6", "0000000000 65535 f "
      const objOffset = Number(entry.slice(0, 10));
      expect(text.slice(objOffset, objOffset + 7)).toBe(`${objNum} 0 obj`);
    }
  });
});
