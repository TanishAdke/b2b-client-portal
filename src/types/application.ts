export type ItemStatus = 'matched' | 'pending';

/**
 * Статус обработки заявки (независим от оплаты).
 */
export type ProcessingStatus =
  | 'received'
  | 'matching'
  | 'offer_ready'
  | 'confirmed'
  | 'shipped';

/**
 * Статус оплаты (отдельный процесс, не смешивается со статусом обработки).
 */
export type PaymentStatus =
  | 'not_issued'
  | 'preliminary_issued'
  | 'awaiting_payment'
  | 'paid';

export type MatchRelation = 'exact' | 'normalized' | 'analog' | 'pending';

export interface OrderItem {
  id: number;
  clientName: string;
  supplierName: string | null;
  supplierSku: string | null;
  quantity: number;
  unit: string;
  unitPriceKopecks: number | null;
  lineTotalKopecks: number | null;
  shippingEta: string | null;
  status: ItemStatus;
  /** Пояснение для демо-позиций, отсутствующих в исходном order.json */
  isDemoPlaceholder?: boolean;
  demoNote?: string;
}

export interface PayerInfo {
  name: string;
  inn: string;
  kpp: string;
  address: string;
  email: string;
  isFictional: boolean;
  note: string;
}

export interface SupplierInfo {
  name: string;
  note: string;
}

export interface InvoiceInfo {
  number: string;
  filename: string;
  url: string;
  isTraining: boolean;
  note: string;
}

export interface ApplicationData {
  number: string;
  paymentStatus: 'unpaid' | 'paid';
  processedCount: number;
  totalCount: number;
  currency: 'RUB';
  totalKopecks: number;
  payer: PayerInfo;
  supplier: SupplierInfo;
  invoice: InvoiceInfo;
  items: OrderItem[];
  processingNote: string;
  updatedAt: string;
  createdAt: string;
  manager: {
    name: string;
    role: string;
    email: string;
    phone: string;
  };
}

export interface TimelineEvent {
  id: string;
  timestamp: string;
  title: string;
  description: string;
  kind: 'done' | 'active' | 'warning' | 'payment' | 'upcoming';
}

export interface ProcessingStepMeta {
  id: ProcessingStatus;
  shortLabel: string;
  title: string;
  buyerDescription: string;
}

export interface ScenarioConfig {
  id: ProcessingStatus;
  tabLabel: string;
  badgeText: string;
  headline: string;
  summary: string;
  nextStep: string;
  actionRequired: boolean;
  actionTitle?: string;
  actionDescription?: string;
  actionButtonLabel?: string;
  paymentStatus: PaymentStatus;
  invoiceAvailable: boolean;
  invoiceLabel: string;
  invoiceSubnote: string;
  isSourceData: boolean;
  demoBanner?: string;
  updatedAt: string;
  items: OrderItem[];
  timeline: TimelineEvent[];
}
