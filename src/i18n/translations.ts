export type Locale = 'ru' | 'en';

import type { PaymentStatus, ProcessingStatus } from '../types/application';

export interface Translations {
  htmlLang: string;
  pageTitle: string;
  header: {
    trainingBadge: string;
    print: string;
    printTitle: string;
    previewPdf: string;
    previewPdfShort: string;
    downloadInvoice: string;
    invoiceNotIssued: string;
    navLabel: string;
    orderPrefix: string;
  };
  switcher: {
    label: string;
    ariaSection: string;
    ariaTablist: string;
    sourceDataTitle: string;
    copyLink: string;
    copiedLink: string;
    copyLinkError: string;
  };
  steps: Record<ProcessingStatus, { shortLabel: string; title: string; buyerDescription: string }>;
  stepState: {
    done: string;
    current: string;
    next: string;
    trackHeading: string;
  };
  payment: Record<
    PaymentStatus,
    { label: string; shortLabel: string; description: string; tone: 'neutral' | 'warning' | 'action' | 'success' }
  >;
  paymentCard: {
    ariaLabel: string;
    heading: string;
    assessedLabel: string;
    totalLabel: string;
    preliminaryNote: (pending: number) => string;
    priceLockLabel: string;
    priceLockNote: string;
    openPreview: string;
    downloadEnPdf: string;
    generatingEnPdf: string;
    enPdfError: string;
    trainingNote: string;
  };
  scenarios: Record<
    ProcessingStatus,
    {
      tabLabel: string;
      badgeText: string;
      headline: string;
      summary: string;
      nextStep: string;
      actionTitle?: string;
      actionDescription?: string;
      actionButtonLabel?: string;
      invoiceLabel: string;
      invoiceSubnote: string;
      demoBanner?: string;
      updatedAt: string;
    }
  >;
  hero: {
    ariaLabel: string;
    orderLabel: string;
    trainingMark: string;
    updatedLabel: string;
    actionHeading: string;
    nextHeading: string;
    approvalBanner: string;
    undoApproval: string;
    undoneBanner: string;
  };
  approveDialog: {
    title: string;
    description: string;
    consequences: string[];
    preliminaryNote: string;
    cancel: string;
    confirm: string;
  };
  kpis: {
    ariaLabel: string;
    totalHeadingAssessed: string;
    totalHeadingFinal: string;
    totalSubZero: string;
    totalSubPreliminary: string;
    totalSubFinal: string;
    matchedHeading: string;
    progressLabel: string;
    pendingHeading: string;
    pendingDemo: string;
    pendingHint: string;
    pendingDone: string;
    shippingHeading: string;
    shippingSubActive: string;
    shippingSubEmpty: string;
  };
  details: {
    ariaLabel: string;
    mobileToggleLabel: string;
    buyerHeading: string;
    inn: string;
    kpp: string;
    address: string;
    email: string;
    requestHeading: string;
    order: string;
    invoice: string;
    created: string;
    updated: string;
    supplier: string;
    supplierNote: string;
    manager: string;
    managerName: string;
    payerNote: string;
    copyTitle: (label: string) => string;
    copied: string;
    copyError: string;
    createdAt: string;
  };
  positions: {
    heading: string;
    subtitle: string;
    originalDataNote?: string;
    searchPlaceholder: string;
    searchAria: string;
    clearSearch: string;
    filtersAria: string;
    filterAll: string;
    filterMatched: string;
    filterPending: string;
    filterAnalogs: string;
    viewGroupAria: string;
    viewList: string;
    viewGrouped: string;
    sortLabel: string;
    sortDefault: string;
    sortSumDesc: string;
    sortSumAsc: string;
    sortPriceDesc: string;
    sortQtyDesc: string;
    sortEtaAsc: string;
    toolsToggle: string;
    exportCsv: string;
    copySummary: string;
    copiedSummary: string;
    copySummaryError: string;
    askLine: string;
    askLineAria: (id: number) => string;
    batchSubtotal: string;
    batchNotPriced: string;
    partialQuoteLabel: (matched: number, pendingId: number) => string;
    partialQuoteActive: (matched: number, totalStr: string, pendingName: string) => string;
    tableCaption: string;
    colNum: string;
    colClient: string;
    colLink: string;
    colSupplier: string;
    colQty: string;
    colPrice: string;
    colSum: string;
    colEta: string;
    cardClient: string;
    cardSupplier: string;
    cardQty: string;
    cardPrice: string;
    cardSum: string;
    cardEtaPrefix: string;
    cardEtaPending: string;
    pendingBadge: string;
    pendingBody: string;
    demoBadge: string;
    demoNote: string;
    analogBadge: string;
    diffNotes: Record<number, string>;
    normalizedBadge: string;
    exactBadge: string;
    pricePending: string;
    sumPending: string;
    etaPending: string;
    emptyTitle: string;
    resetFilters: string;
    preliminaryTitle: string;
    preliminaryZero: string;
    preliminaryOne: (itemText: string) => string;
    preliminaryDemo: string;
    preliminaryMany: (count: number) => string;
    allAssessedNote: string;
    footerAssessedLabel: (matched: number, total: number) => string;
    footerTotalLabel: string;
    footerPendingValue: string;
    downloadInvoiceBtn: (num: string) => string;
  };
  timeline: {
    heading: string;
    subLabel: string;
    showAll: (count: number) => string;
    hideAll: string;
    events: Record<
      ProcessingStatus,
      Array<{ id: string; timestamp: string; title: string; description: string; kind: 'done' | 'active' | 'warning' | 'payment' | 'upcoming' }>
    >;
  };
  pdfModal: {
    subtitle: string;
    print: string;
    download: string;
    downloadEn: string;
    generatingEn: string;
    enError: string;
    langRu: string;
    langEn: string;
    langGroupAria: string;
    closeAria: string;
    iframeTitle: (num: string) => string;
    fallbackHint: string;
    enFallbackHint: string;
  };
  documents: {
    heading: string;
    subLabel: string;
    ruInvoiceTitle: string;
    ruInvoiceMeta: string;
    enInvoiceTitle: string;
    enInvoiceMeta: string;
    csvTitle: string;
    csvMeta: (count: number) => string;
    closingTitle: string;
    closingMetaReady: string;
    closingMetaPending: string;
    preview: string;
    download: string;
    generateEn: string;
    generatingEn: string;
    unavailable: string;
    enError: string;
  };
  footer: {
    disclaimerBefore: string;
    disclaimerAfter: string;
    prototypeLabel: string;
    languageLabel: string;
    mobileBarPrelim: string;
    mobileBarDownload: string;
  };
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  ru: {
    htmlLang: 'ru',
    pageTitle: 'Заявка №853933 — Кабинет покупателя',
    header: {
      trainingBadge: 'учебные данные',
      print: 'Печать',
      printTitle: 'Распечатать страницу заявки',
      previewPdf: 'Просмотр PDF',
      previewPdfShort: 'PDF',
      downloadInvoice: 'Скачать счёт',
      invoiceNotIssued: 'счёт не выставлен',
      navLabel: 'Действия с заявкой и счётом',
      orderPrefix: '№',
    },
    switcher: {
      label: 'Просмотр этапа (демо):',
      ariaSection: 'Переключатель состояний заявки для проверки',
      ariaTablist: 'Этапы обработки заявки',
      sourceDataTitle: 'Точные учебные данные (order.json)',
      copyLink: 'Ссылка',
      copiedLink: 'Скопировано',
      copyLinkError: 'Не удалось скопировать ссылку',
    },
    steps: {
      received: {
        shortLabel: 'Получена',
        title: 'Заявка получена',
        buyerDescription: 'Список товаров зарегистрирован, назначен менеджер.',
      },
      matching: {
        shortLabel: 'Подбор товаров',
        title: 'Подбираем товары',
        buyerDescription: 'Менеджер сопоставляет позиции с каталогом поставщиков.',
      },
      offer_ready: {
        shortLabel: 'Согласование',
        title: 'Предложение готово',
        buyerDescription: 'Все позиции проверены — требуется подтверждение покупателя.',
      },
      confirmed: {
        shortLabel: 'В работе',
        title: 'Заказ подтверждён',
        buyerDescription: 'Товар зарезервирован, готовим отгрузку по срокам.',
      },
      shipped: {
        shortLabel: 'Отгружена',
        title: 'Заказ отгружен',
        buyerDescription: 'Все позиции переданы в доставку.',
      },
    },
    stepState: {
      done: 'готово',
      current: 'сейчас',
      next: 'далее',
      trackHeading: 'Ход обработки заявки',
    },
    payment: {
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
    },
    paymentCard: {
      ariaLabel: 'Статус оплаты и счёт',
      heading: 'Оплата (отдельно)',
      assessedLabel: 'Оценённая сумма',
      totalLabel: 'Сумма по счёту',
      preliminaryNote: (pending) =>
        `Предварительно — не включена ${pending === 1 ? '1 позиция' : `${pending} поз.`}`,
      priceLockLabel: 'Срок действия цен',
      priceLockNote: '3 раб. дня (до 24 дек · учебный срок)',
      openPreview: 'Открыть предпросмотр',
      downloadEnPdf: 'Создать PDF на английском',
      generatingEnPdf: 'Формируем EN PDF…',
      enPdfError: 'Не удалось сформировать PDF — попробуйте ещё раз.',
      trainingNote: 'Не для реальной оплаты.',
    },
    scenarios: {
      received: {
        tabLabel: 'Получена',
        badgeText: 'В обработке',
        headline: 'Заявка получена и передана менеджеру',
        summary:
          'Мы зарегистрировали ваш список из 10 позиций. Менеджер приступает к подбору товаров поставщиков и расчёту сроков отгрузки.',
        nextStep: 'Подбор позиций и расчёт предварительной стоимости. От вас сейчас ничего не требуется.',
        invoiceLabel: 'Счёт будет доступен позже',
        invoiceSubnote: 'Сформируем после оценки первых позиций.',
        demoBanner:
          'Демо-сценарий «Заявка получена». Исходные учебные данные (9 из 10 позиций, 131 786 ₽) находятся на вкладке «Подбор товаров».',
        updatedAt: '19 декабря, 10:15',
      },
      matching: {
        tabLabel: 'Подбор товаров',
        badgeText: 'Подбор 9 из 10',
        headline: 'Подобрано 9 из 10 позиций — одна ещё в работе',
        summary:
          'По девяти позициям поставщики и цены уже определены на сумму 131 786 ₽. По позиции №10 («Тройник DN160/110 45°») менеджер уточняет наличие и стоимость — она пока не включена в итог.',
        nextStep:
          'Дождитесь подбора последней позиции — после этого мы обновим предложение и направим заявку вам на согласование. Предварительный учебный счёт уже доступен.',
        invoiceLabel: 'Скачать счёт (PDF)',
        invoiceSubnote: 'DEMO-853933 · учебный счёт по 9 позициям',
        updatedAt: '19 декабря, 14:40',
      },
      offer_ready: {
        tabLabel: 'Согласование',
        badgeText: 'Нужно ваше решение',
        headline: 'Предложение готово к согласованию',
        summary:
          'Менеджер завершил проверку заявленных позиций и подготовил варианты уточнения. Проверьте наименования поставщика и сроки отгрузки — после подтверждения заказ перейдёт в работу.',
        nextStep: 'Проверьте список товаров и нажмите «Согласовать предложение».',
        actionTitle: 'Согласуйте состав заказа',
        actionDescription:
          'В заявке есть уточнённые марки и наименования (например, позиции №1 и №2). Подтвердите, что предложенные товары подходят.',
        actionButtonLabel: 'Согласовать предложение',
        invoiceLabel: 'Скачать счёт (PDF)',
        invoiceSubnote: 'DEMO-853933 · учебный счёт (не оплачен)',
        demoBanner:
          'Демо-сценарий «Требуется действие покупателя». Учебный счёт по-прежнему отражает 9 позиций из order.json (131 786 ₽); позиция №10 помечена как пример.',
        updatedAt: '19 декабря, 16:05',
      },
      confirmed: {
        tabLabel: 'В работе',
        badgeText: 'Подтверждён',
        headline: 'Заказ подтверждён — ожидается оплата для отгрузки',
        summary:
          'Состав заказа согласован. Позиции зарезервированы у поставщиков, сроки отгрузки: 2–3 рабочих дня (7 позиций) и 5–7 рабочих дней (2 позиции) после поступления оплаты.',
        nextStep: 'Оплатите счёт (в реальном процессе) — сразу после зачисления мы передадим заказ в комплектацию.',
        actionTitle: 'Ожидается оплата счёта',
        actionDescription:
          'Обработка заявки и оплата разделены: состав уже согласован, но отгрузка стартует после подтверждения оплаты.',
        invoiceLabel: 'Скачать счёт (PDF)',
        invoiceSubnote: 'DEMO-853933 · учебный счёт',
        demoBanner:
          'Демо-сценарий «В работе / Ожидается оплата». Обратите внимание, как этап обработки отделён от статуса оплаты.',
        updatedAt: '20 декабря, 09:30',
      },
      shipped: {
        tabLabel: 'Отгружена',
        badgeText: 'Завершена',
        headline: 'Заказ полностью отгружен',
        summary:
          'Оплата подтверждена, товары скомплектованы и переданы на доставку. Закрывающие документы подготовлены в учётной системе.',
        nextStep: 'Примите поставку по накладной. Новых действий в кабинете не требуется.',
        invoiceLabel: 'Скачать счёт (PDF)',
        invoiceSubnote: 'DEMO-853933 · копия учебного счёта',
        demoBanner:
          'Демо-сценарий завершённой заявки. Оба трека (обработка и оплата) перешли в финальный статус.',
        updatedAt: '25 декабря, 15:20',
      },
    },
    hero: {
      ariaLabel: 'Статус обработки заявки и оплаты',
      orderLabel: 'Заявка',
      trainingMark: 'учебные данные',
      updatedLabel: 'обновлено',
      actionHeading: 'Требуется действие покупателя',
      nextHeading: 'Следующий шаг',
      approvalBanner:
        'Предложение согласовано (демо). Обработка переведена в «В работе», оплата — в «Ожидает оплаты».',
      undoApproval: 'Отменить согласование',
      undoneBanner: 'Согласование отменено — заявка возвращена на этап «Согласование».',
    },
    approveDialog: {
      title: 'Подтвердить согласование заявки №853933?',
      description: 'Проверьте, что уточнённые наименования поставщика (в том числе позиции №1 и №2) и сроки отгрузки вам подходят.',
      consequences: [
        'Статус обработки перейдёт на этап «В работе».',
        'Статус оплаты отдельно переключится на «Ожидает оплаты».',
        'Действие демонстрационное — вы сможете отменить его сразу после подтверждения.',
      ],
      preliminaryNote:
        'Внимание: в исходных учебных данных (order.json) позиция №10 ожидает подбора и не входит в сумму 131 786,00 ₽.',
      cancel: 'Отмена',
      confirm: 'Подтвердить согласование',
    },
    kpis: {
      ariaLabel: 'Сводка по заявке',
      totalHeadingAssessed: 'Итог по оценённым позициям',
      totalHeadingFinal: 'Итого по заявке',
      totalSubZero: 'Сумма появится после оценки позиций',
      totalSubPreliminary: 'Предварительный расчёт · без НДС · может вырасти',
      totalSubFinal: 'Учебная сумма · без отдельного НДС',
      matchedHeading: 'Подобрано',
      progressLabel: 'Доля подобранных позиций',
      pendingHeading: 'В подборе',
      pendingDemo: 'вкл. демо №10',
      pendingHint: 'цена уточняется',
      pendingDone: 'всё оценено',
      shippingHeading: 'Отгрузка',
      shippingSubActive: 'раб. дн. после оплаты',
      shippingSubEmpty: 'после подбора',
    },
    details: {
      ariaLabel: 'Реквизиты покупателя и детали заявки',
      mobileToggleLabel: 'Реквизиты и контакты',
      buyerHeading: 'Покупатель / Плательщик',
      inn: 'ИНН',
      kpp: 'КПП',
      address: 'Адрес',
      email: 'Email',
      requestHeading: 'Параметры заявки и контакты',
      order: 'Заявка',
      invoice: 'Счёт',
      created: 'Создана',
      updated: 'Обновлена',
      supplier: 'Поставщик',
      supplierNote: 'Вымышленная организация. Банковские реквизиты не указаны: документ учебный.',
      manager: 'Менеджер',
      managerName: 'Демо-менеджер отдела продаж',
      payerNote: 'Вымышленные учебные реквизиты. Не для реальных платежей.',
      copyTitle: (label) => `Скопировать ${label}`,
      copied: 'ок',
      copyError: 'Не удалось скопировать — выделите текст вручную',
      createdAt: '19 декабря, 10:15',
    },
    positions: {
      heading: 'Спецификация позиций',
      subtitle: 'Сопоставление вашей заявки и предложений поставщиков с ценами и сроками отгрузки.',
      searchPlaceholder: 'Название или артикул',
      searchAria: 'Поиск по товарным позициям',
      clearSearch: 'Очистить поиск',
      filtersAria: 'Фильтр позиций по статусу',
      filterAll: 'Все',
      filterMatched: 'Подобраны',
      filterPending: 'Ожидают',
      filterAnalogs: 'Аналоги',
      viewGroupAria: 'Режим отображения списка',
      viewList: 'Список',
      viewGrouped: 'По отгрузке',
      sortLabel: 'Сортировка',
      sortDefault: 'По номеру',
      sortSumDesc: 'Сумма: сначала крупные',
      sortSumAsc: 'Сумма: сначала малые',
      sortPriceDesc: 'Цена: по убыванию',
      sortQtyDesc: 'Кол-во: по убыванию',
      sortEtaAsc: 'Срок отгрузки: быстрее',
      toolsToggle: 'Инструменты',
      exportCsv: 'Экспорт CSV',
      copySummary: 'Копировать сводку',
      copiedSummary: 'Сводка скопирована',
      copySummaryError: 'Не удалось скопировать сводку',
      askLine: 'Вопрос',
      askLineAria: (id) => `Задать вопрос менеджеру по позиции №${id}`,
      batchSubtotal: 'Сумма партии:',
      batchNotPriced: 'не оценено',
      partialQuoteLabel: (matched, pendingId) =>
        `Оформить только ${matched} готовых позиций (вынести №${pendingId} отдельно)`,
      partialQuoteActive: (matched, totalStr, pendingName) =>
        `Демо-выбор: в работу пойдут ${matched} готовых позиций на ${totalStr}. Позиция ${pendingName} будет вынесена в отдельный расчёт и счёт.`,
      tableCaption:
        'Сравнение исходных позиций заявки №853933 и предложений поставщика с ценами, суммами и сроками отгрузки.',
      colNum: '№',
      colClient: 'Ваша заявка',
      colLink: 'Связь',
      colSupplier: 'Предложение поставщика',
      colQty: 'Кол-во',
      colPrice: 'Цена, ₽',
      colSum: 'Сумма, ₽',
      colEta: 'Отгрузка',
      cardClient: 'Ваша заявка',
      cardSupplier: 'Предложение поставщика',
      cardQty: 'Кол-во',
      cardPrice: 'Цена',
      cardSum: 'Сумма',
      cardEtaPrefix: 'Отгрузка:',
      cardEtaPending: 'Отгрузка: уточняется после подбора',
      pendingBadge: 'ожидает подбора',
      pendingBody:
        'Поставщик ещё не выбран. Это не бесплатная позиция и не ошибка — цена и срок появятся после ответа.',
      demoBadge: 'демо-пример',
      demoNote:
        'Пример для демонстрации сценария «10 из 10». В исходных учебных данных (order.json) позиция №10 ожидает подбора и не входит в счёт.',
      analogBadge: 'аналог / марка',
      diffNotes: {
        1: 'отличие: НПВХ → ПВХ · Ду110 → DN110×3,2 · марка Sinikon',
        2: 'отличие: НПВХ → ПВХ · Ду110 → DN110 · 2 м → 2000 мм',
      },
      normalizedBadge: 'уточнено',
      exactBadge: 'совпадает',
      pricePending: 'уточняется',
      sumPending: 'не оценено',
      etaPending: 'после подбора',
      emptyTitle: 'Ничего не найдено. Попробуйте изменить запрос или фильтр.',
      resetFilters: 'Сбросить фильтры',
      preliminaryTitle: 'Итог предварительный — сумма изменится',
      preliminaryZero: 'Позиции ещё не оценены. Сумма появится после подбора товаров.',
      preliminaryOne: (itemText) =>
        `Не включена 1 позиция (${itemText}, ожидает подбора). После оценки её стоимость добавится к итогу.`,
      preliminaryDemo:
        'Позиция №10 показана как демо-пример без выдуманной цены. В исходных данных (order.json) в счёт включены только 9 позиций на 131 786,00 ₽.',
      preliminaryMany: (count) => `Не включены ${count} поз., ожидающие подбора.`,
      allAssessedNote: 'Все позиции оценены. Отдельное начисление НДС не предусмотрено.',
      footerAssessedLabel: (matched, total) => `Оценённые позиции (${matched} из ${total})`,
      footerTotalLabel: 'Итог по заявке',
      footerPendingValue: 'уточняется',
      downloadInvoiceBtn: (num) => `Скачать счёт ${num}`,
    },
    timeline: {
      heading: 'Журнал обработки заявки',
      subLabel: 'хронология',
      showAll: (count) => `Вся история (${count})`,
      hideAll: 'Свернуть',
      events: {
        received: [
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
        matching: [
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
            description: 'Документ DEMO-853933 включает только 9 оценённых позиций (не оплачен).',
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
            description: 'После добавления №10 итоговая сумма обновится для подтверждения заказа.',
            kind: 'upcoming',
          },
        ],
        offer_ready: [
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
            description: 'Ожидается подтверждение состава заказа покупателем.',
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
        confirmed: [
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
        shipped: [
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
            description: 'Трубы и фитинги DN110 переданы в доставку (2–3 рабочих дня).',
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
    },
    pdfModal: {
      subtitle: 'Учебный документ с вымышленными реквизитами — не для оплаты',
      print: 'Печать',
      download: 'Скачать PDF',
      downloadEn: 'Скачать EN PDF',
      generatingEn: 'Формируем PDF…',
      enError: 'Не удалось создать английский PDF. Попробуйте снова или используйте печать.',
      langRu: 'RU (оригинал)',
      langEn: 'EN (перевод)',
      langGroupAria: 'Язык счёта',
      closeAria: 'Закрыть предпросмотр',
      iframeTitle: (num) => `Предпросмотр счёта ${num}`,
      fallbackHint:
        'Это встроенный предпросмотр содержимого invoice-demo.pdf (без автоскачивания). Нажмите «Скачать PDF», чтобы получить исходный файл.',
      enFallbackHint:
        'Английская версия сохраняет исходные русские наименования под каждой строкой для связи с order.json. Нажмите «Скачать EN PDF», чтобы сохранить invoice-demo-en.pdf.',
    },
    documents: {
      heading: 'Документы по заявке',
      subLabel: 'архив файлов',
      ruInvoiceTitle: 'Учебный счёт (RU, оригинал)',
      ruInvoiceMeta: 'invoice-demo.pdf · 78 КБ · вымышленные реквизиты',
      enInvoiceTitle: 'Учебный счёт (EN, перевод)',
      enInvoiceMeta: 'invoice-demo-en.pdf · формируется в браузере (с рус. наименованиями)',
      csvTitle: 'Спецификация позиций (CSV / Excel)',
      csvMeta: (count) => `positions-853933.csv · UTF-8 BOM · ${count} строк`,
      closingTitle: 'Закрывающие документы (УПД / ТОРГ-12)',
      closingMetaReady: 'В production-версии здесь появятся файлы из учётной системы / ЭДО',
      closingMetaPending: 'Доступны после отгрузки и закрытия поставки',
      preview: 'Просмотр',
      download: 'Скачать',
      generateEn: 'Создать EN PDF',
      generatingEn: 'Формируем…',
      unavailable: 'после отгрузки',
      enError: 'Не удалось создать английский PDF — попробуйте ещё раз.',
    },
    footer: {
      disclaimerBefore: 'Учебные реквизиты и цены. Счёт',
      disclaimerAfter: 'не предназначен для реальной оплаты.',
      prototypeLabel: 'прототип · статические данные',
      languageLabel: 'Язык интерфейса',
      mobileBarPrelim: 'предв.',
      mobileBarDownload: 'Скачать PDF',
    },
  },

  en: {
    htmlLang: 'en',
    pageTitle: 'Request #853933 — Buyer Portal',
    header: {
      trainingBadge: 'training data',
      print: 'Print',
      printTitle: 'Print request summary',
      previewPdf: 'Preview PDF',
      previewPdfShort: 'PDF',
      downloadInvoice: 'Download invoice',
      invoiceNotIssued: 'invoice not issued',
      navLabel: 'Request and invoice actions',
      orderPrefix: '#',
    },
    switcher: {
      label: 'Stage preview (demo):',
      ariaSection: 'Demo stage switcher',
      ariaTablist: 'Application processing stages',
      sourceDataTitle: 'Exact training dataset (order.json)',
      copyLink: 'Copy link',
      copiedLink: 'Copied',
      copyLinkError: 'Could not copy link',
    },
    steps: {
      received: {
        shortLabel: 'Received',
        title: 'Request received',
        buyerDescription: 'Goods list logged and assigned to a manager.',
      },
      matching: {
        shortLabel: 'Sourcing items',
        title: 'Sourcing supplier offers',
        buyerDescription: 'Manager is matching requested lines to supplier catalogs.',
      },
      offer_ready: {
        shortLabel: 'Approval',
        title: 'Offer ready',
        buyerDescription: 'Review supplier matches and confirm the order.',
      },
      confirmed: {
        shortLabel: 'In progress',
        title: 'Order confirmed',
        buyerDescription: 'Items reserved; shipment is scheduled upon payment.',
      },
      shipped: {
        shortLabel: 'Shipped',
        title: 'Order shipped',
        buyerDescription: 'All items have been dispatched.',
      },
    },
    stepState: {
      done: 'done',
      current: 'current',
      next: 'next',
      trackHeading: 'Processing progress',
    },
    payment: {
      not_issued: {
        label: 'Invoice not issued yet',
        shortLabel: 'Not issued',
        description: 'Total is being prepared. The invoice will appear after items are priced.',
        tone: 'neutral',
      },
      preliminary_issued: {
        label: 'Preliminary invoice — unpaid',
        shortLabel: 'Unpaid (prelim.)',
        description: 'Training invoice issued for 9 priced items. Total may change after line #10 is sourced.',
        tone: 'warning',
      },
      awaiting_payment: {
        label: 'Awaiting payment',
        shortLabel: 'Awaiting payment',
        description: 'Once payment arrives, the order moves to the warehouse for dispatch.',
        tone: 'action',
      },
      paid: {
        label: 'Paid',
        shortLabel: 'Paid',
        description: 'Payment confirmed by accounting. Financial balance settled.',
        tone: 'success',
      },
    },
    paymentCard: {
      ariaLabel: 'Payment status and invoice',
      heading: 'Payment (separate)',
      assessedLabel: 'Assessed subtotal',
      totalLabel: 'Invoice amount',
      preliminaryNote: (pending) =>
        `Preliminary — excludes ${pending === 1 ? '1 pending item' : `${pending} pending items`}`,
      priceLockLabel: 'Quote validity',
      priceLockNote: '3 bus. days (until Dec 24 · demo term)',
      openPreview: 'Open preview',
      downloadEnPdf: 'Create English PDF invoice',
      generatingEnPdf: 'Generating EN PDF…',
      enPdfError: 'Could not generate PDF — please try again.',
      trainingNote: 'Not for real payment.',
    },
    scenarios: {
      received: {
        tabLabel: 'Received',
        badgeText: 'In processing',
        headline: 'Request received and assigned to a manager',
        summary:
          'Your list of 10 items is logged. A manager is starting to source supplier products and delivery lead times.',
        nextStep: 'Item sourcing and preliminary pricing. No action needed from you right now.',
        invoiceLabel: 'Invoice available later',
        invoiceSubnote: 'Will be issued once the first items are priced.',
        demoBanner:
          'Demo scenario “Received”. Exact training data (9 of 10 items, 131,786 ₽) is on the “Sourcing items” tab.',
        updatedAt: 'Dec 19, 10:15',
      },
      matching: {
        tabLabel: 'Sourcing items',
        badgeText: '9 of 10 matched',
        headline: '9 of 10 items matched — 1 still being sourced',
        summary:
          'Supplier offers and prices are ready for 9 lines totaling 131,786 ₽. Line #10 (“Тройник DN160/110 45°”) is awaiting supplier pricing and is excluded from the total.',
        nextStep:
          'Wait for the final item to be matched — we will update the offer and send it for your approval. A preliminary training invoice is already available.',
        invoiceLabel: 'Download invoice (PDF)',
        invoiceSubnote: 'DEMO-853933 · training invoice (9 items)',
        updatedAt: 'Dec 19, 14:40',
      },
      offer_ready: {
        tabLabel: 'Approval',
        badgeText: 'Action required',
        headline: 'Offer is ready for your approval',
        summary:
          'All requested lines have been reviewed with clarified specifications. Check supplier names and lead times — confirming moves the order into fulfillment.',
        nextStep: 'Review the specification and click “Approve offer”.',
        actionTitle: 'Confirm order contents',
        actionDescription:
          'Some supplier items specify updated brands or standards (such as lines #1 and #2). Confirm the proposed goods fit your needs.',
        actionButtonLabel: 'Approve offer',
        invoiceLabel: 'Download invoice (PDF)',
        invoiceSubnote: 'DEMO-853933 · training invoice (unpaid)',
        demoBanner:
          'Demo scenario “Buyer action required”. The training invoice still reflects 9 lines from order.json (131,786 ₽); line #10 is labeled as an illustrative example.',
        updatedAt: 'Dec 19, 16:05',
      },
      confirmed: {
        tabLabel: 'In progress',
        badgeText: 'Confirmed',
        headline: 'Order confirmed — awaiting payment to dispatch',
        summary:
          'Order contents are approved. Items are reserved with suppliers; dispatch lead times are 2–3 business days (7 items) and 5–7 business days (2 items) after payment.',
        nextStep: 'Pay the invoice (in a real workflow) — warehouse packing begins right after confirmation.',
        actionTitle: 'Invoice payment pending',
        actionDescription:
          'Processing and payment are decoupled: contents are confirmed, while shipment starts after payment is received.',
        invoiceLabel: 'Download invoice (PDF)',
        invoiceSubnote: 'DEMO-853933 · training invoice',
        demoBanner:
          'Demo scenario “In progress / Awaiting payment”. Notice how fulfillment status stays separate from payment status.',
        updatedAt: 'Dec 20, 09:30',
      },
      shipped: {
        tabLabel: 'Shipped',
        badgeText: 'Completed',
        headline: 'Order fully dispatched',
        summary:
          'Payment is confirmed and all goods have been packed and handed over for delivery. Closing documents are ready in the accounting system.',
        nextStep: 'Receive the shipment against the delivery note. No further actions required.',
        invoiceLabel: 'Download invoice (PDF)',
        invoiceSubnote: 'DEMO-853933 · training invoice copy',
        demoBanner:
          'Demo scenario of a completed request. Both tracks (processing and payment) have reached final state.',
        updatedAt: 'Dec 25, 15:20',
      },
    },
    hero: {
      ariaLabel: 'Order processing and payment status',
      orderLabel: 'Request',
      trainingMark: 'training data',
      updatedLabel: 'updated',
      actionHeading: 'Buyer action required',
      nextHeading: 'Next step',
      approvalBanner:
        'Offer approved (demo). Processing moved to “In progress”, payment switched to “Awaiting payment”.',
      undoApproval: 'Undo approval',
      undoneBanner: 'Approval undone — request returned to “Approval”.',
    },
    approveDialog: {
      title: 'Confirm approval of request #853933?',
      description:
        'Check that the clarified supplier names (including lines #1 and #2) and shipment lead times work for you.',
      consequences: [
        'Processing status will move to “In progress”.',
        'Payment status will separately switch to “Awaiting payment”.',
        'This is a demo action — you can undo it immediately afterward.',
      ],
      preliminaryNote:
        'Note: in the source training file (order.json), line #10 is still awaiting sourcing and is excluded from the 131,786.00 ₽ subtotal.',
      cancel: 'Cancel',
      confirm: 'Confirm approval',
    },
    kpis: {
      ariaLabel: 'Request summary',
      totalHeadingAssessed: 'Assessed subtotal',
      totalHeadingFinal: 'Order total',
      totalSubZero: 'Shown once items are priced',
      totalSubPreliminary: 'Preliminary · excl. VAT · may increase',
      totalSubFinal: 'Training total · no separate VAT',
      matchedHeading: 'Matched',
      progressLabel: 'Share of matched items',
      pendingHeading: 'Pending',
      pendingDemo: 'incl. demo #10',
      pendingHint: 'price TBD',
      pendingDone: 'all priced',
      shippingHeading: 'Dispatch',
      shippingSubActive: 'bus. days after payment',
      shippingSubEmpty: 'after sourcing',
    },
    details: {
      ariaLabel: 'Buyer details and request metadata',
      mobileToggleLabel: 'Details & contacts',
      buyerHeading: 'Buyer / Payer',
      inn: 'INN (Tax ID)',
      kpp: 'KPP',
      address: 'Address',
      email: 'Email',
      requestHeading: 'Request metadata & contacts',
      order: 'Request',
      invoice: 'Invoice',
      created: 'Created',
      updated: 'Updated',
      supplier: 'Supplier',
      supplierNote: 'Fictional organization. Bank details omitted: training document.',
      manager: 'Manager',
      managerName: 'Demo Sales Manager',
      payerNote: 'Fictional training details. Not for real payments.',
      copyTitle: (label) => `Copy ${label}`,
      copied: 'copied',
      copyError: 'Could not copy — select the text manually',
      createdAt: 'Dec 19, 10:15',
    },
    positions: {
      heading: 'Line item specification',
      subtitle: 'Original requested items matched against supplier offers, unit prices, totals, and dispatch windows.',
      originalDataNote: 'Product names, company details, and the PDF invoice remain in original Russian from order.json.',
      searchPlaceholder: 'Name or SKU',
      searchAria: 'Search line items',
      clearSearch: 'Clear search',
      filtersAria: 'Filter items by status',
      filterAll: 'All',
      filterMatched: 'Matched',
      filterPending: 'Pending',
      filterAnalogs: 'Substitutions',
      viewGroupAria: 'List layout mode',
      viewList: 'List',
      viewGrouped: 'By dispatch',
      sortLabel: 'Sort',
      sortDefault: 'By #',
      sortSumDesc: 'Total: high to low',
      sortSumAsc: 'Total: low to high',
      sortPriceDesc: 'Unit price: high to low',
      sortQtyDesc: 'Qty: high to low',
      sortEtaAsc: 'Dispatch: earliest first',
      toolsToggle: 'Tools',
      exportCsv: 'Export CSV',
      copySummary: 'Copy summary',
      copiedSummary: 'Summary copied',
      copySummaryError: 'Could not copy summary',
      askLine: 'Ask',
      askLineAria: (id) => `Ask manager about line #${id}`,
      batchSubtotal: 'Batch subtotal:',
      batchNotPriced: 'not priced',
      partialQuoteLabel: (matched, pendingId) =>
        `Proceed with ${matched} ready items only (split #${pendingId} separately)`,
      partialQuoteActive: (matched, totalStr, pendingName) =>
        `Demo choice: ${matched} ready items proceed at ${totalStr}. Line ${pendingName} moves to a separate quote and invoice.`,
      tableCaption:
        'Comparison of original request #853933 lines and supplier offers with prices, totals, and shipment lead times.',
      colNum: '#',
      colClient: 'Your request',
      colLink: 'Link',
      colSupplier: 'Supplier offer',
      colQty: 'Qty',
      colPrice: 'Unit, ₽',
      colSum: 'Total, ₽',
      colEta: 'Dispatch',
      cardClient: 'Your request',
      cardSupplier: 'Supplier offer',
      cardQty: 'Qty',
      cardPrice: 'Price',
      cardSum: 'Total',
      cardEtaPrefix: 'Dispatch:',
      cardEtaPending: 'Dispatch: TBD after sourcing',
      pendingBadge: 'awaiting match',
      pendingBody:
        'Supplier not selected yet. This is not a free item or an error — price and lead time will appear after a quote arrives.',
      demoBadge: 'demo example',
      demoNote:
        'Illustrative placeholder for the “10 of 10” view. In source order.json, line #10 is still awaiting sourcing and is excluded from the invoice.',
      analogBadge: 'analog / brand',
      diffNotes: {
        1: 'diff: uPVC → PVC · Du110 → DN110×3.2 · brand Sinikon',
        2: 'diff: uPVC → PVC · Du110 → DN110 · 2 m → 2000 mm',
      },
      normalizedBadge: 'clarified',
      exactBadge: 'exact match',
      pricePending: 'TBD',
      sumPending: 'not priced',
      etaPending: 'after match',
      emptyTitle: 'No matching items. Try changing your search query or filter.',
      resetFilters: 'Reset filters',
      preliminaryTitle: 'Preliminary subtotal — final amount may change',
      preliminaryZero: 'No items priced yet. Total will appear after supplier sourcing.',
      preliminaryOne: (itemText) =>
        `Excludes 1 pending item (${itemText}). The total will increase once it is priced.`,
      preliminaryDemo:
        'Line #10 is shown as a demo example with no fabricated price. Source order.json includes only 9 items totaling 131,786.00 ₽.',
      preliminaryMany: (count) => `Excludes ${count} pending items awaiting sourcing.`,
      allAssessedNote: 'All items priced. No separate VAT added.',
      footerAssessedLabel: (matched, total) => `Assessed items (${matched} of ${total})`,
      footerTotalLabel: 'Order total',
      footerPendingValue: 'TBD',
      downloadInvoiceBtn: (num) => `Download invoice ${num}`,
    },
    timeline: {
      heading: 'Processing log',
      subLabel: 'timeline',
      showAll: (count) => `Show history (${count})`,
      hideAll: 'Collapse',
      events: {
        received: [
          {
            id: 't1',
            timestamp: 'Dec 19, 10:15',
            title: 'Request #853933 logged',
            description: 'Received 10 line items from ООО Учебный покупатель.',
            kind: 'done',
          },
          {
            id: 't2',
            timestamp: 'Dec 19, 10:20',
            title: 'Account manager assigned',
            description: 'Forwarded to sourcing to match supplier catalogs.',
            kind: 'active',
          },
          {
            id: 't3',
            timestamp: 'Next',
            title: 'Item sourcing and invoice preparation',
            description: 'Prices, analogs, and dispatch windows will appear here as items are priced.',
            kind: 'upcoming',
          },
        ],
        matching: [
          {
            id: 't1',
            timestamp: 'Dec 19, 10:15',
            title: 'Request #853933 received',
            description: 'Logged 10 items from ООО Учебный покупатель.',
            kind: 'done',
          },
          {
            id: 't2',
            timestamp: 'Dec 19, 12:30',
            title: '9 of 10 items matched',
            description: 'Supplier offers and lead times priced at 131,786 ₽.',
            kind: 'done',
          },
          {
            id: 't3',
            timestamp: 'Dec 19, 14:15',
            title: 'Preliminary training invoice generated',
            description: 'DEMO-853933 covers only the 9 priced lines (unpaid).',
            kind: 'payment',
          },
          {
            id: 't4',
            timestamp: 'Now',
            title: 'Sourcing line #10',
            description: 'Тройник DN160/110 45° (4 шт.) — awaiting supplier quote.',
            kind: 'warning',
          },
          {
            id: 't5',
            timestamp: 'Next',
            title: 'Full offer approval',
            description: 'Once #10 is added, total updates for final confirmation.',
            kind: 'upcoming',
          },
        ],
        offer_ready: [
          {
            id: 't1',
            timestamp: 'Dec 19, 10:15',
            title: 'Request #853933 received',
            description: '10 items logged.',
            kind: 'done',
          },
          {
            id: 't2',
            timestamp: 'Dec 19, 14:40',
            title: '9 items priced (131,786 ₽)',
            description: 'Core offer and preliminary invoice prepared.',
            kind: 'done',
          },
          {
            id: 't3',
            timestamp: 'Dec 19, 16:05',
            title: 'Offer sent for approval',
            description: 'Awaiting buyer confirmation of order contents.',
            kind: 'active',
          },
          {
            id: 't4',
            timestamp: 'Next',
            title: 'Payment & stock reservation',
            description: 'Final invoice can be paid after confirmation.',
            kind: 'upcoming',
          },
        ],
        confirmed: [
          {
            id: 't1',
            timestamp: 'Dec 19, 10:15',
            title: 'Request received',
            description: '10 items logged.',
            kind: 'done',
          },
          {
            id: 't2',
            timestamp: 'Dec 19, 16:40',
            title: 'Offer approved by buyer',
            description: 'Supplier specifications and lead times confirmed.',
            kind: 'done',
          },
          {
            id: 't3',
            timestamp: 'Dec 20, 09:30',
            title: 'Stock reserved, awaiting payment',
            description: 'Payment status: awaiting payment. Warehouse dispatch starts once paid.',
            kind: 'payment',
          },
        ],
        shipped: [
          {
            id: 't1',
            timestamp: 'Dec 19, 10:15',
            title: 'Request received',
            description: '10 items logged.',
            kind: 'done',
          },
          {
            id: 't2',
            timestamp: 'Dec 20, 13:10',
            title: 'Payment received',
            description: 'Accounting confirmed payment (demo state).',
            kind: 'done',
          },
          {
            id: 't3',
            timestamp: 'Dec 23, 11:00',
            title: 'First batch dispatched (7 items)',
            description: 'DN110 pipes & fittings shipped (2–3 business days).',
            kind: 'done',
          },
          {
            id: 't4',
            timestamp: 'Dec 25, 15:20',
            title: 'Second batch dispatched',
            description: '5–7 business day items shipped. Order completed.',
            kind: 'done',
          },
        ],
      },
    },
    pdfModal: {
      subtitle: 'Training document with fictional details — not for real payment',
      print: 'Print',
      download: 'Download RU PDF',
      downloadEn: 'Download EN PDF',
      generatingEn: 'Generating PDF…',
      enError: 'Could not generate the English PDF. Try again or use Print.',
      langRu: 'RU (original)',
      langEn: 'EN (translated)',
      langGroupAria: 'Invoice language',
      closeAria: 'Close preview',
      iframeTitle: (num) => `Invoice preview ${num}`,
      fallbackHint:
        'Built-in preview of invoice-demo.pdf contents (no auto-download). Click “Download RU PDF” to save the original Russian file.',
      enFallbackHint:
        'English invoice keeps the original Russian names underneath each line to stay linked with order.json. Click “Download EN PDF” to save invoice-demo-en.pdf.',
    },
    documents: {
      heading: 'Documents',
      subLabel: 'file archive',
      ruInvoiceTitle: 'Training invoice (RU, original)',
      ruInvoiceMeta: 'invoice-demo.pdf · 78 KB · fictional details',
      enInvoiceTitle: 'Training invoice (EN, translated)',
      enInvoiceMeta: 'invoice-demo-en.pdf · generated in browser (keeps Russian names)',
      csvTitle: 'Line item specification (CSV / Excel)',
      csvMeta: (count) => `positions-853933.csv · UTF-8 BOM · ${count} rows`,
      closingTitle: 'Closing documents (UPD / TORG-12)',
      closingMetaReady: 'In production, files sync from ERP / EDI here',
      closingMetaPending: 'Available after shipment and delivery sign-off',
      preview: 'Preview',
      download: 'Download',
      generateEn: 'Create EN PDF',
      generatingEn: 'Generating…',
      unavailable: 'after dispatch',
      enError: 'Could not generate English PDF — please try again.',
    },
    footer: {
      disclaimerBefore: 'Fictional training details and prices. Invoice',
      disclaimerAfter: 'is not intended for real payment.',
      prototypeLabel: 'prototype · static data',
      languageLabel: 'Interface language',
      mobileBarPrelim: 'prelim.',
      mobileBarDownload: 'Download PDF',
    },
  },
};

export function localizeShippingEta(eta: string, locale: Locale): string {
  const formatted = eta.replace(/(\d)-(\d)/g, '$1–$2');
  if (locale === 'ru') return formatted;
  return formatted
    .replace(/рабочих дня/gi, 'bus. days')
    .replace(/рабочих дней/gi, 'bus. days')
    .replace(/после оплаты/gi, 'after payment');
}

export function localizeShippingSummary(summary: string, locale: Locale): string {
  if (locale === 'ru') return summary;
  return summary
    .replace('Уточняется', 'TBD')
    .replace(/\s+и\s+/g, ' & ')
    .replace(/рабочих дня|рабочих дней/gi, 'bus. days');
}

export function localizePositionsWord(count: number, locale: Locale): string {
  if (locale === 'en') return count === 1 ? 'item' : 'items';
  const mod100 = count % 100;
  const mod10 = count % 10;
  if (mod100 >= 11 && mod100 <= 14) return 'позиций';
  if (mod10 === 1) return 'позиция';
  if (mod10 >= 2 && mod10 <= 4) return 'позиции';
  return 'позиций';
}

export function getInitialLocale(search: string): Locale {
  const param = new URLSearchParams(search).get('lang');
  if (param === 'en' || param === 'ru') return param;
  try {
    const saved = window.localStorage.getItem('portal_locale');
    if (saved === 'en' || saved === 'ru') return saved;
  } catch {
    // ignore storage access issues
  }
  return 'ru';
}
