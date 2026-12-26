import { describe, expect, it } from 'vitest';
import { TRAINING_APPLICATION } from '../data/application';
import {
  calculateAssessedTotalKopecks,
  classifyMatchRelation,
  formatRubFromKopecks,
  getItemCounts,
  getShippingGroups,
  isLineMathValid,
} from './calculations';

describe('Учебная заявка №853933 — проверка данных и расчётов', () => {
  it('содержит 10 позиций: 9 подобранных и 1 ожидающую подбора', () => {
    const counts = getItemCounts(TRAINING_APPLICATION.items);
    expect(counts.total).toBe(10);
    expect(counts.matched).toBe(9);
    expect(counts.pending).toBe(1);
    expect(counts.hasDemoItems).toBe(false);
  });

  it('корректно считает сумму по 9 оценённым позициям = 131 786,00 ₽ (13 178 600 коп.)', () => {
    const total = calculateAssessedTotalKopecks(TRAINING_APPLICATION.items);
    expect(total).toBe(13178600);
    expect(total).toBe(TRAINING_APPLICATION.totalKopecks);
  });

  it('проверяет умножение количества на цену в каждой строке', () => {
    for (const item of TRAINING_APPLICATION.items) {
      expect(isLineMathValid(item)).toBe(true);
    }
  });

  it('не превращает ожидающую позицию (№10) в бесплатную или с ценой 0', () => {
    const pendingItem = TRAINING_APPLICATION.items.find((i) => i.id === 10);
    expect(pendingItem).toBeDefined();
    expect(pendingItem?.status).toBe('pending');
    expect(pendingItem?.supplierName).toBeNull();
    expect(pendingItem?.unitPriceKopecks).toBeNull();
    expect(pendingItem?.lineTotalKopecks).toBeNull();
    expect(pendingItem?.shippingEta).toBeNull();
    expect(classifyMatchRelation(pendingItem!).relation).toBe('pending');
  });

  it('выделяет 2 группы сроков отгрузки (7 и 2 позиции)', () => {
    const groups = getShippingGroups(TRAINING_APPLICATION.items);
    expect(groups).toHaveLength(2);
    expect(groups[0].count).toBe(7);
    expect(groups[1].count).toBe(2);
  });

  it('корректно форматирует рубли с неразрывным пробелом и знаком ₽', () => {
    const formatted = formatRubFromKopecks(13178600, { hideZeroDecimals: true });
    expect(formatted.replace(/\u00a0/g, ' ')).toBe('131 786 ₽');

    const withKop = formatRubFromKopecks(13178600);
    expect(withKop.replace(/\u00a0/g, ' ')).toBe('131 786,00 ₽');
  });

  it('различает уточнённые наименования и аналоги поставщика', () => {
    const item1 = TRAINING_APPLICATION.items[0];
    expect(classifyMatchRelation(item1).relation).toBe('analog');

    const item3 = TRAINING_APPLICATION.items[2];
    expect(classifyMatchRelation(item3).relation).toBe('normalized');
  });
});
