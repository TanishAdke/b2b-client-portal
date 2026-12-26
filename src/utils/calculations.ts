import type { MatchRelation, OrderItem } from '../types/application';

const rubWithDecimals = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const rubWhole = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

/**
 * Форматирует сумму в копейках в строку вида `131 786,00 ₽` или `131 786 ₽`.
 */
export function formatRubFromKopecks(
  kopecks: number,
  options?: { hideZeroDecimals?: boolean }
): string {
  const rubles = kopecks / 100;
  if (options?.hideZeroDecimals && kopecks % 100 === 0) {
    return rubWhole.format(rubles);
  }
  return rubWithDecimals.format(rubles);
}

/**
 * Считает сумму только по подобранным (оценённым) позициям в копейках.
 * Необработанные позиции (null) не учитываются и не трактуются как 0 ₽.
 */
export function calculateAssessedTotalKopecks(items: OrderItem[]): number {
  return items.reduce((sum, item) => {
    if (item.status !== 'matched' || item.lineTotalKopecks === null) {
      return sum;
    }
    return sum + item.lineTotalKopecks;
  }, 0);
}

export interface ItemCounts {
  total: number;
  matched: number;
  pending: number;
  hasDemoItems: boolean;
}

export function getItemCounts(items: OrderItem[]): ItemCounts {
  let matched = 0;
  let pending = 0;
  let hasDemoItems = false;

  for (const item of items) {
    if (item.status === 'matched') {
      matched += 1;
    } else {
      pending += 1;
    }
    if (item.isDemoPlaceholder) {
      hasDemoItems = true;
    }
  }

  return {
    total: items.length,
    matched,
    pending,
    hasDemoItems,
  };
}

/**
 * Группирует уникальные сроки отгрузки по подобранным позициям.
 */
export function getShippingGroups(
  items: OrderItem[]
): Array<{ eta: string; count: number; itemIds: number[] }> {
  const map = new Map<string, number[]>();

  for (const item of items) {
    if (item.status !== 'matched' || !item.shippingEta) continue;
    const list = map.get(item.shippingEta) ?? [];
    list.push(item.id);
    map.set(item.shippingEta, list);
  }

  return Array.from(map.entries()).map(([eta, itemIds]) => ({
    eta,
    count: itemIds.length,
    itemIds,
  }));
}

/**
 * Возвращает диапазон сроков отгрузки в коротком виде для KPI-карточки.
 */
export function getShippingSummaryLabel(items: OrderItem[]): string {
  const groups = getShippingGroups(items);
  if (groups.length === 0) {
    return 'Уточняется';
  }

  const normalized = groups.map((g) => g.eta.replace(/\s+после оплаты/i, '').replace('-', '–'));

  if (normalized.length === 1) {
    return normalized[0];
  }

  return `${normalized[0]} и ${normalized[1]}`;
}

/**
 * Определяет тип связи между исходным названием клиента и предложением поставщика,
 * чтобы явно подсветить уточнённые наименования и замены/аналоги.
 */
export function classifyMatchRelation(item: OrderItem): {
  relation: MatchRelation;
  label: string;
  hint: string;
} {
  if (item.status !== 'matched' || !item.supplierName) {
    return {
      relation: 'pending',
      label: 'Ожидает подбора',
      hint: 'Поставщик ещё не выбран, цена и срок уточняются.',
    };
  }

  const c = item.clientName.toLowerCase().trim();
  const s = item.supplierName.toLowerCase().trim();

  if (c === s) {
    return {
      relation: 'exact',
      label: 'Точное совпадение',
      hint: 'Наименование поставщика совпадает с позицией в вашей заявке.',
    };
  }

  // Явный пример с другим материалом/брендом/маркировкой (Ду110 vs DN110, НПВХ vs ПВХ, Sinikon)
  const hasBrandOrMaterialDiff =
    (c.includes('нпвх') && !s.includes('нпвх')) ||
    (c.includes('ду') && s.includes('dn')) ||
    s.includes('sinikon');

  if (hasBrandOrMaterialDiff) {
    return {
      relation: 'analog',
      label: 'Аналог / уточнена марка',
      hint: 'Подобран товар с уточнённым производителем, материалом или маркировкой размеров.',
    };
  }

  return {
    relation: 'normalized',
    label: 'Уточнено наименование',
    hint: 'Полное номенклатурное название поставщика соответствует запрошенной позиции.',
  };
}

/**
 * Форматирует срок отгрузки с типографическим тире.
 */
export function formatShippingEta(eta: string): string {
  return eta.replace(/(\d)-(\d)/g, '$1–$2');
}

/**
 * Проверяет корректность арифметики в строке: quantity * unitPriceKopecks === lineTotalKopecks.
 */
export function isLineMathValid(item: OrderItem): boolean {
  if (item.status !== 'matched') {
    return item.unitPriceKopecks === null && item.lineTotalKopecks === null;
  }
  if (item.unitPriceKopecks === null || item.lineTotalKopecks === null) {
    return false;
  }
  return item.quantity * item.unitPriceKopecks === item.lineTotalKopecks;
}

/**
 * Правильное русское склонение для слова «позиция».
 */
export function pluralizePositions(count: number): string {
  const mod100 = count % 100;
  const mod10 = count % 10;
  if (mod100 >= 11 && mod100 <= 14) return 'позиций';
  if (mod10 === 1) return 'позиция';
  if (mod10 >= 2 && mod10 <= 4) return 'позиции';
  return 'позиций';
}
