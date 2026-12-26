interface FooterProps {
  invoiceNumber: string;
}

export function Footer({ invoiceNumber }: FooterProps) {
  return (
    <footer className="mt-10 border-t border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="leading-relaxed">
          Учебные реквизиты и цены. Счёт <span className="font-mono text-ink">{invoiceNumber}</span>{' '}
          не предназначен для реальной оплаты.
        </p>
        <p className="shrink-0 font-mono text-[11px]">прототип · статические данные</p>
      </div>
    </footer>
  );
}
