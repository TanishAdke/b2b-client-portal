/**
 * Verified English translations for the training invoice (DEMO-853933 / Request #853933).
 * Original Russian nomenclature is preserved alongside each translated line so accounting
 * and customs records stay unambiguously linked to materials/order.json.
 */
export const ENGLISH_INVOICE_META = {
  title: 'TRAINING INVOICE',
  subtitle: (invoiceNumber: string, orderNumber: string) =>
    `${invoiceNumber} / Request #${orderNumber}`,
  warningBanner: 'FICTIONAL DATA. NOT FOR REAL PAYMENTS.',
  supplierLabel: 'Supplier:',
  supplierValue: 'OOO Uchebny Postavshik (ООО Учебный поставщик — fictional entity).',
  payerLabel: 'Payer:',
  payerValue: 'OOO Uchebny Pokupatel (ООО Учебный покупатель)',
  taxIds: (inn: string, kpp: string) => `Test Tax IDs: INN ${inn} / KPP ${kpp}`,
  addressLine: (email: string) => `Training Address, bldg. 0 (Учебный адрес, дом 0) / ${email}`,
  noBankDetails: 'Bank details omitted: this is a training document.',
  columns: {
    num: '#',
    product: 'Supplier product',
    qty: 'Qty',
    unitPrice: 'Unit price, RUB',
    lineTotal: 'Amount, RUB',
  },
  unitShort: 'pcs',
  totalLabel: 'Total due:',
  vatNote: 'Training amount; no separate VAT charge is applied.',
  pendingPrefix: (id: number, nameEn: string, nameRu: string, qty: number) =>
    `Item ${id}: ${nameEn} (${nameRu}), ${qty} pcs — awaiting supplier match; excluded from invoice and total.`,
  footerSummary: (matchedCount: number) =>
    `Invoice includes only the ${matchedCount} matched items. Lead times per item are listed in order.json. Payment status: unpaid.`,
  pageFooterLeft:
    'Training document / Fictional details / Not for real payments (English translation of invoice-demo.pdf)',
  pageFooterRight: '1 / 1',
  outputFilename: 'invoice-demo-en.pdf',
};

export const ENGLISH_ITEM_NAMES: Record<number, string> = {
  1: 'PVC pipe Sinikon DN110×3.2 SN4, 3000 mm',
  2: 'PVC pipe for outdoor sewage DN110 SN4, 2000 mm',
  3: 'PVC elbow for outdoor sewage DN110, 45°',
  4: 'PVC elbow for outdoor sewage DN110, 87°',
  5: 'PVC tee for outdoor sewage DN110, 45°',
  6: 'PVC coupling for outdoor sewage DN110',
  7: 'PVC end cap for outdoor sewage DN110',
  8: 'PVC pipe for outdoor sewage DN160 SN4, 3000 mm',
  9: 'Sewage backwater (check) valve DN110',
  10: 'Tee DN160/110 45°',
};

export function formatEnNumberFromKopecks(kopecks: number): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(kopecks / 100);
}
