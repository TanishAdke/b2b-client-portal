import { describe, expect, it } from 'vitest';
import { TRAINING_APPLICATION } from '../data/application';
import {
  buildLineMailtoHref,
  buildPlainTextSummary,
  buildPositionsCsv,
  groupItemsByShipping,
  sortOrderItems,
} from './exports';

describe('Утилиты экспорта, сортировки и группировки позиций', () => {
  it('сортирует по сумме, сохраняя ожидающую позицию №10 внизу', () => {
    const desc = sortOrderItems(TRAINING_APPLICATION.items, 'sum_desc');
    expect(desc[0].id).toBe(8); // 48 700 ₽
    expect(desc[1].id).toBe(2); // 28 960 ₽
    expect(desc[desc.length - 1].id).toBe(10); // pending stays last

    const asc = sortOrderItems(TRAINING_APPLICATION.items, 'sum_asc');
    expect(asc[0].id).toBe(7); // 1 520 ₽
    expect(asc[asc.length - 1].id).toBe(10); // pending stays last even in asc
  });

  it('группирует 10 позиций в 2 партии отгрузки и 1 ожидающую группу', () => {
    const batches = groupItemsByShipping(TRAINING_APPLICATION.items, 'ru');
    expect(batches).toHaveLength(3);
    expect(batches[0].items).toHaveLength(7);
    expect(batches[1].items).toHaveLength(2);
    expect(batches[2].isPending).toBe(true);
    expect(batches[2].items).toHaveLength(1);
    expect(batches[0].subtotalKopecks + batches[1].subtotalKopecks).toBe(13178600);
  });

  it('формирует UTF-8 BOM CSV с 11 строками и пустыми ценами для №10', () => {
    const csv = buildPositionsCsv(TRAINING_APPLICATION.items, 'ru');
    expect(csv.startsWith('\uFEFF')).toBe(true);
    const lines = csv.trim().split('\r\n');
    expect(lines).toHaveLength(11);
    const lastLine = lines[10];
    expect(lastLine).toContain('Тройник DN160/110 45°');
    expect(lastLine).toContain('ожидает подбора');
    expect(lastLine).not.toContain(',0.00,');
  });

  it('формирует читаемую текстовую сводку и mailto-ссылку для позиции', () => {
    const summary = buildPlainTextSummary(TRAINING_APPLICATION, TRAINING_APPLICATION.items, 'ru');
    expect(summary).toContain('Заявка №853933');
    expect(summary).toContain('131 786,00 ₽');
    expect(summary).toContain('ожидает подбора');

    const href = buildLineMailtoHref(TRAINING_APPLICATION, TRAINING_APPLICATION.items[0], 'ru');
    expect(href.startsWith('mailto:sales@example.com?')).toBe(true);
    expect(decodeURIComponent(href)).toContain('DEMO-001');
  });
});
