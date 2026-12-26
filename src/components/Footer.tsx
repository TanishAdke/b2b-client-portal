import { ShieldAlert } from 'lucide-react';

interface FooterProps {
  invoiceNumber: string;
}

export function Footer({ invoiceNumber }: FooterProps) {
  return (
    <footer className="mt-10 border-t border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-start gap-2">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
          <p className="leading-relaxed">
            Все реквизиты, контакты, цены и документы в этом прототипе являются{' '}
            <strong className="font-semibold text-ink-secondary">учебными</strong>. Счёт{' '}
            {invoiceNumber} не предназначен для реальной оплаты.
          </p>
        </div>
        <p className="shrink-0 text-ink-muted">Фронтенд-прототип · Статические моковые данные</p>
      </div>
    </footer>
  );
}
