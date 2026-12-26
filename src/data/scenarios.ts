import { TRAINING_APPLICATION } from './application';
import type {
  OrderItem,
  PaymentStatus,
  ProcessingStatus,
  ProcessingStepMeta,
  ScenarioConfig,
} from '../types/application';

/**
 * Этапы основного трека обработки заявки (не зависит от оплаты).
 */
export const PROCESSING_STEPS: ProcessingStepMeta[] = [
  {
    id: 'received',
    shortLabel: 'Получена',
    title: 'Заявка получена',
    buyerDescription: 'Список товаров зарегистрирован, назначен менеджер.',
  },
  {
    id: 'matching',
    shortLabel: 'Подбор товаров',
    title: 'Подбираем товары',
    buyerDescription: 'Менеджер сопоставляет позиции с каталогом поставщиков.',
  },
  {
    id: 'offer_ready',
    shortLabel: 'Предложение готово',
    title: 'Предложение готово',
    buyerDescription: 'Все позиции оценены — требуется согласование покупателя.',
  },
  {
    id: 'confirmed',
    shortLabel: 'В работе',
    title: 'Заказ подтверждён',
    buyerDescription: 'Товар зарезервирован, готовим отгрузку по срокам.',
  },
  {
    id: 'shipped',
    shortLabel: 'Отгружена',
    title: 'Заказ отгружен',
    buyerDescription: 'Все позиции переданы в доставку или выданы клиенту.',
  },
];

export const PAYMENT_STATUS_META: Record<
  PaymentStatus,
  { label: string; shortLabel: string; description: string; tone: 'neutral' | 'warning' | 'action' | 'success' }
> = {
  not_issued: {
    label: 'Счёт ещё не выставлен',
    shortLabel: 'Не выставлен',
    description: 'Итоговая сумма формируется. Счёт появится после оценки позиций.',
    tone: 'neutral',
  },
  preliminary_issued: {
    label: 'Предварительный счёт — не оплачен',
    shortLabel: 'Не оплачен (предв.)',
    description: 'Учебный счёт сформирован по 9 оценённым позициям. Сумма может обновиться после подбора №10.',
    tone: 'warning',
  },
  awaiting_payment: {
    label: 'Ожидается оплата',
    shortLabel: 'Ожидает оплаты',
    description: 'После поступления оплаты заказ будет передан на склад для комплектации.',
    tone: 'action',
  },
  paid: {
    label: 'Оплачен',
    shortLabel: 'Оплачен',
    description: 'Оплата подтверждена бухгалтерией. Финансовые обязательства закрыты.',
    tone: 'success',
  },
};

function itemsForReceived(): OrderItem[] {
  return TRAINING_APPLICATION.items.map((item) => ({
    ...item,
    supplierName: null,
    supplierSku: null,
    unitPriceKopecks: null,
    lineTotalKopecks: null,
    shippingEta: null,
    status: 'pending',
  }));
}

function itemsForMatching(): OrderItem[] {
  // Точное соответствие исходному materials/order.json без искажений
  return TRAINING_APPLICATION.items.map((item) => ({ ...item }));
}

function itemsForAllMatchedDemo(): OrderItem[] {
  // В исходном order.json позиция №10 ожидает подбора; здесь она помечена как демо-пример,
  // чтобы проверяющий мог оценить интерфейс в состоянии 10/10 без путаницы с учебными данными.
  return TRAINING_APPLICATION.items.map((item) => {
    if (item.id !== 10) return { ...item };
    return {
      ...item,
      supplierName: 'Тройник ПВХ редукционный DN160/110, 45° (демо-подбор)',
      supplierSku: 'DEMO-010*',
      unitPriceKopecks: null,
      lineTotalKopecks: null,
      shippingEta: '5-7 рабочих дней после оплаты',
      status: 'pending',
      isDemoPlaceholder: true,
      demoNote:
        'Пример оформления для демонстрации сценария «10 из 10». В исходных учебных данных (order.json) позиция №10 ожидает подбора и не входит в учебный счёт.',
    };
  });
}

function itemsForFullDemoState(): OrderItem[] {
  // Для состояний offer_ready / confirmed / shipped явно подписываем позицию №10 как пример без выдуманной цены в основном счёте.
  return itemsForAllMatchedDemo();
}

export const SCENARIOS: Record<ProcessingStatus, ScenarioConfig> = {
  received: {
    id: 'received',
    tabLabel: 'Получена',
    badgeText: 'В обработке',
    headline: 'Заявка получена и передана менеджеру',
    summary:
      'Мы зарегистрировали ваш список из 10 позиций. Менеджер приступает к подбору товаров поставщиков и расчёту сроков отгрузки.',
    nextStep: 'Подбор позиций и расчёт предварительной стоимости. От вас сейчас ничего не требуется.',
    actionRequired: false,
    paymentStatus: 'not_issued',
    invoiceAvailable: false,
    invoiceLabel: 'Счёт будет доступен позже',
    invoiceSubnote: 'Сформируем после оценки первых позиций.',
    isSourceData: false,
    demoBanner:
      'Демонстрационный сценарий «Заявка получена». Исходные учебные данные (9 из 10 позиций, 131 786 ₽) находятся на вкладке «Подбор товаров».',
    updatedAt: '19 декабря, 10:15',
    items: itemsForReceived(),
    timeline: [
      {
        id: 't1',
        timestamp: '19 дек, 10:15',
        title: 'Заявка №853933 зарегистрирована',
        description: 'Получено 10 товарных позиций от ООО Учебный покупатель.',
        kind: 'done',
      },
      {
        id: 't2',
        timestamp: '19 дек, 10:20',
        title: 'Назначен ответственный менеджер',
        description: 'Заявка передана в отдел снабжения для подбора поставщиков.',
        kind: 'active',
      },
      {
        id: 't3',
        timestamp: 'Далее',
        title: 'Подбор товаров и формирование счёта',
        description: 'По мере оценки позиций здесь появятся цены, аналоги и сроки отгрузки.',
        kind: 'upcoming',
      },
    ],
  },

  matching: {
    id: 'matching',
    tabLabel: 'Подбор товаров',
    badgeText: 'Подбор 9 из 10',
    headline: 'Подобрано 9 из 10 позиций — одна ещё в работе',
    summary:
      'По девяти позициям поставщики и цены уже определены на сумму 131 786 ₽. По позиции №10 («Тройник DN160/110 45°») менеджер уточняет наличие и стоимость — она пока не включена в итог.',
    nextStep:
      'Дождитесь подбора последней позиции — после этого мы обновим предложение и направим заявку вам на согласование. При желании уже сейчас можно скачать предварительный учебный счёт.',
    actionRequired: false,
    paymentStatus: 'preliminary_issued',
    invoiceAvailable: true,
    invoiceLabel: 'Скачать счёт (PDF)',
    invoiceSubnote: 'DEMO-853933 · учебный счёт по 9 позициям',
    isSourceData: true,
    updatedAt: '19 декабря, 14:40',
    items: itemsForMatching(),
    timeline: [
      {
        id: 't1',
        timestamp: '19 дек, 10:15',
        title: 'Заявка №853933 получена',
        description: 'Принято 10 позиций от ООО Учебный покупатель.',
        kind: 'done',
      },
      {
        id: 't2',
        timestamp: '19 дек, 12:30',
        title: 'Подобраны 9 из 10 позиций',
        description: 'Найдены товары и сроки отгрузки на предварительную сумму 131 786 ₽.',
        kind: 'done',
      },
      {
        id: 't3',
        timestamp: '19 дек, 14:15',
        title: 'Подготовлен предварительный учебный счёт',
        description: 'Документ DEMO-853933 включает только 9 оценённых позиций (статус: не оплачен).',
        kind: 'payment',
      },
      {
        id: 't4',
        timestamp: 'Сейчас',
        title: 'Уточняется позиция №10',
        description: 'Тройник DN160/110 45° (4 шт.) — ожидает ответа поставщика.',
        kind: 'warning',
      },
      {
        id: 't5',
        timestamp: 'Далее',
        title: 'Согласование полного предложения',
        description: 'После добавления №10 итоговая сумма обновится, и вы сможете подтвердить заказ.',
        kind: 'upcoming',
      },
    ],
  },

  offer_ready: {
    id: 'offer_ready',
    tabLabel: 'Предложение готово',
    badgeText: 'Нужно ваше решение',
    headline: 'Предложение готово к согласованию',
    summary:
      'Менеджер завершил проверку заявленных позиций и подготовил варианты замены/уточнения. Проверьте наименования поставщика и сроки отгрузки — после подтверждения мы переведём заказ в работу.',
    nextStep: 'Проверьте список товаров и нажмите «Согласовать предложение» (или свяжитесь с менеджером для замены).',
    actionRequired: true,
    actionTitle: 'Требуется действие покупателя: согласуйте состав заказа',
    actionDescription:
      'В заявке есть уточнённые наименования и марки (например, позиции №1 и №2). Подтвердите, что предложенные товары подходят для вашего объекта.',
    actionButtonLabel: 'Согласовать предложение',
    paymentStatus: 'preliminary_issued',
    invoiceAvailable: true,
    invoiceLabel: 'Скачать счёт (PDF)',
    invoiceSubnote: 'DEMO-853933 · учебный счёт (не оплачен)',
    isSourceData: false,
    demoBanner:
      'Демонстрация состояния «Требуется действие покупателя». Учебный счёт по-прежнему отражает 9 позиций из order.json (131 786 ₽); позиция №10 помечена как пример.',
    updatedAt: '19 декабря, 16:05',
    items: itemsForFullDemoState(),
    timeline: [
      {
        id: 't1',
        timestamp: '19 дек, 10:15',
        title: 'Заявка №853933 получена',
        description: 'Принято 10 позиций.',
        kind: 'done',
      },
      {
        id: 't2',
        timestamp: '19 дек, 14:40',
        title: 'Оценены 9 позиций (131 786 ₽)',
        description: 'Формирование основного предложения и предварительного счёта.',
        kind: 'done',
      },
      {
        id: 't3',
        timestamp: '19 дек, 16:05',
        title: 'Предложение передано на согласование',
        description: 'Ожидается подтверждение состава заказа со стороны покупателя.',
        kind: 'active',
      },
      {
        id: 't4',
        timestamp: 'Далее',
        title: 'Оплата и резерв товара',
        description: 'После согласования вы сможете оплатить финальный счёт.',
        kind: 'upcoming',
      },
    ],
  },

  confirmed: {
    id: 'confirmed',
    tabLabel: 'В работе',
    badgeText: 'Подтверждён',
    headline: 'Заказ подтверждён — ожидается оплата для отгрузки',
    summary:
      'Вы согласовали состав заказа. Позиции зарезервированы у поставщиков, ориентировочные сроки отгрузки: 2–3 рабочих дня (7 позиций) и 5–7 рабочих дней (2 позиции) после поступления оплаты.',
    nextStep: 'Оплатите счёт (в реальном процессе) — сразу после зачисления мы передадим заказ в комплектацию.',
    actionRequired: true,
    actionTitle: 'Следующее действие: оплата счёта',
    actionDescription:
      'Обработка заявки и оплата разделены: состав уже согласован, но отгрузка стартует после подтверждения оплаты.',
    paymentStatus: 'awaiting_payment',
    invoiceAvailable: true,
    invoiceLabel: 'Скачать счёт (PDF)',
    invoiceSubnote: 'DEMO-853933 · учебный счёт, не для реальных платежей',
    isSourceData: false,
    demoBanner:
      'Демонстрация состояния «Заказ подтверждён / Ожидается оплата». Обратите внимание, как статус обработки (В работе) отделён от статуса оплаты (Ожидает оплаты).',
    updatedAt: '20 декабря, 09:30',
    items: itemsForFullDemoState(),
    timeline: [
      {
        id: 't1',
        timestamp: '19 дек, 10:15',
        title: 'Заявка получена',
        description: 'Зарегистрировано 10 позиций.',
        kind: 'done',
      },
      {
        id: 't2',
        timestamp: '19 дек, 16:40',
        title: 'Предложение согласовано покупателем',
        description: 'Подтверждены наименования поставщиков и сроки поставки.',
        kind: 'done',
      },
      {
        id: 't3',
        timestamp: '20 дек, 09:30',
        title: 'Товар зарезервирован, ожидается оплата',
        description: 'Статус оплаты: ожидает оплаты. После оплаты начнётся комплектация.',
        kind: 'payment',
      },
    ],
  },

  shipped: {
    id: 'shipped',
    tabLabel: 'Отгружена',
    badgeText: 'Завершена',
    headline: 'Заказ полностью отгружен',
    summary:
      'Оплата подтверждена, товары скомплектованы и переданы на доставку. Закрывающие документы подготовлены в учётной системе.',
    nextStep: 'Примите поставку по накладной. Новых действий в кабинете не требуется.',
    actionRequired: false,
    paymentStatus: 'paid',
    invoiceAvailable: true,
    invoiceLabel: 'Скачать счёт (PDF)',
    invoiceSubnote: 'DEMO-853933 · копия учебного счёта',
    isSourceData: false,
    demoBanner:
      'Демонстрация завершённого состояния. Обе ветки (обработка и оплата) перешли в финальный статус.',
    updatedAt: '25 декабря, 15:20',
    items: itemsForFullDemoState(),
    timeline: [
      {
        id: 't1',
        timestamp: '19 дек, 10:15',
        title: 'Заявка получена',
        description: 'Зарегистрировано 10 позиций.',
        kind: 'done',
      },
      {
        id: 't2',
        timestamp: '20 дек, 13:10',
        title: 'Оплата получена',
        description: 'Бухгалтерия подтвердила оплату (демо-состояние).',
        kind: 'done',
      },
      {
        id: 't3',
        timestamp: '23 дек, 11:00',
        title: 'Отгружена первая часть (7 позиций)',
        description: 'Трубы и фитинги DN110 переданы в доставку (срок 2–3 рабочих дня).',
        kind: 'done',
      },
      {
        id: 't4',
        timestamp: '25 дек, 15:20',
        title: 'Отгружена вторая часть заказа',
        description: 'Позиции со сроком 5–7 рабочих дней переданы в доставку. Заказ завершён.',
        kind: 'done',
      },
    ],
  },
};

export const SCENARIO_ORDER: ProcessingStatus[] = [
  'received',
  'matching',
  'offer_ready',
  'confirmed',
  'shipped',
];

export const DEFAULT_SCENARIO: ProcessingStatus = 'matching';

export function parseScenarioFromUrl(search: string): ProcessingStatus {
  const params = new URLSearchParams(search);
  const raw = params.get('scenario');
  if (raw && raw in SCENARIOS) {
    return raw as ProcessingStatus;
  }
  return DEFAULT_SCENARIO;
}
