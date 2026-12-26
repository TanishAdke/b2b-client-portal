import { useEffect, useMemo, useState } from 'react';
import { ActivityTimeline } from './components/ActivityTimeline';
import { ApplicationDetails } from './components/ApplicationDetails';
import { ApproveOfferDialog } from './components/ApproveOfferDialog';
import { DocumentsSection } from './components/DocumentsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MobileInvoiceBar } from './components/MobileInvoiceBar';
import { PdfPreviewModal } from './components/PdfPreviewModal';
import { PositionsList } from './components/PositionsList';
import { ScenarioSwitcher } from './components/ScenarioSwitcher';
import { StatusHero } from './components/StatusHero';
import { TRAINING_APPLICATION } from './data/application';
import { parseScenarioFromUrl, SCENARIOS } from './data/scenarios';
import {
  getInitialLocale,
  localizeShippingSummary,
  TRANSLATIONS,
  type Locale,
} from './i18n/translations';
import type { ProcessingStatus } from './types/application';
import {
  calculateAssessedTotalKopecks,
  formatRubFromKopecks,
  getItemCounts,
  getShippingSummaryLabel,
} from './utils/calculations';

export default function App() {
  const [scenarioId, setScenarioId] = useState<ProcessingStatus>(() =>
    parseScenarioFromUrl(window.location.search)
  );
  const [locale, setLocale] = useState<Locale>(() => getInitialLocale(window.location.search));
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewLang, setPreviewLang] = useState<Locale>(locale);
  const [approveDialogOpen, setApproveDialogOpen] = useState(false);
  const [approvalNotice, setApprovalNotice] = useState(false);
  const [undoneNotice, setUndoneNotice] = useState(false);

  const t = TRANSLATIONS[locale];
  const scenario = SCENARIOS[scenarioId];

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    document.title = t.pageTitle;
  }, [t]);

  useEffect(() => {
    const onPopState = () => {
      setScenarioId(parseScenarioFromUrl(window.location.search));
      const langParam = new URLSearchParams(window.location.search).get('lang');
      if (langParam === 'ru' || langParam === 'en') {
        setLocale(langParam);
      }
      setApprovalNotice(false);
      setUndoneNotice(false);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleScenarioChange = (next: ProcessingStatus) => {
    setScenarioId(next);
    setApprovalNotice(false);
    setUndoneNotice(false);
    const url = new URL(window.location.href);
    url.searchParams.set('scenario', next);
    window.history.pushState({}, '', url.toString());
  };

  const handleLocaleChange = (next: Locale) => {
    setLocale(next);
    try {
      window.localStorage.setItem('portal_locale', next);
    } catch {
      // ignore storage errors
    }
    const url = new URL(window.location.href);
    url.searchParams.set('lang', next);
    window.history.replaceState({}, '', url.toString());
  };

  const handleConfirmApprove = () => {
    setApproveDialogOpen(false);
    setScenarioId('confirmed');
    setApprovalNotice(true);
    setUndoneNotice(false);
    const url = new URL(window.location.href);
    url.searchParams.set('scenario', 'confirmed');
    window.history.pushState({}, '', url.toString());
  };

  const handleUndoApproval = () => {
    setScenarioId('offer_ready');
    setApprovalNotice(false);
    setUndoneNotice(true);
    const url = new URL(window.location.href);
    url.searchParams.set('scenario', 'offer_ready');
    window.history.pushState({}, '', url.toString());
  };

  const assessedTotalKopecks = useMemo(
    () => calculateAssessedTotalKopecks(scenario.items),
    [scenario.items]
  );

  const assessedTotalFormatted = useMemo(
    () =>
      assessedTotalKopecks > 0
        ? formatRubFromKopecks(assessedTotalKopecks, { hideZeroDecimals: true })
        : '—',
    [assessedTotalKopecks]
  );

  const counts = useMemo(() => getItemCounts(scenario.items), [scenario.items]);

  const shippingSummary = useMemo(
    () => localizeShippingSummary(getShippingSummaryLabel(scenario.items), locale),
    [scenario.items, locale]
  );

  const openPreviewWithLang = (lang: Locale) => {
    setPreviewLang(lang);
    setPreviewOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <Header
        orderNumber={TRAINING_APPLICATION.number}
        supplierName={TRAINING_APPLICATION.supplier.name}
        invoice={TRAINING_APPLICATION.invoice}
        invoiceAvailable={scenario.invoiceAvailable}
        t={t.header}
        onOpenPreview={() => openPreviewWithLang(locale)}
      />

      <ScenarioSwitcher activeScenario={scenarioId} t={t} onChange={handleScenarioChange} />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-5 px-4 py-6 sm:px-6 sm:py-7">
        <StatusHero
          application={TRAINING_APPLICATION}
          scenario={scenario}
          assessedTotalFormatted={assessedTotalFormatted}
          matchedCount={counts.matched}
          totalCount={counts.total}
          pendingCount={counts.pending}
          shippingSummary={shippingSummary}
          locale={locale}
          t={t}
          onRequestApprove={() => setApproveDialogOpen(true)}
          onUndoApproval={handleUndoApproval}
          onOpenPreview={() => openPreviewWithLang(locale)}
          approvalNotice={approvalNotice}
          undoneNotice={undoneNotice}
        />

        <ApplicationDetails
          application={TRAINING_APPLICATION}
          updatedAt={t.scenarios[scenarioId].updatedAt}
          t={t.details}
        />

        <PositionsList
          application={TRAINING_APPLICATION}
          items={scenario.items}
          assessedTotalKopecks={assessedTotalKopecks}
          invoiceAvailable={scenario.invoiceAvailable}
          locale={locale}
          t={t.positions}
        />

        <DocumentsSection
          application={TRAINING_APPLICATION}
          items={scenario.items}
          scenarioId={scenarioId}
          invoiceAvailable={scenario.invoiceAvailable}
          locale={locale}
          t={t.documents}
          onPreviewLang={openPreviewWithLang}
        />

        <ActivityTimeline
          heading={t.timeline.heading}
          showAllLabel={t.timeline.showAll}
          hideAllLabel={t.timeline.hideAll}
          events={t.timeline.events[scenarioId]}
        />
      </main>

      <Footer
        invoiceNumber={TRAINING_APPLICATION.invoice.number}
        locale={locale}
        t={t.footer}
        onLocaleChange={handleLocaleChange}
      />

      <MobileInvoiceBar
        invoice={TRAINING_APPLICATION.invoice}
        invoiceAvailable={scenario.invoiceAvailable}
        assessedTotalFormatted={assessedTotalFormatted}
        pendingCount={counts.pending}
        prelimLabel={t.footer.mobileBarPrelim}
        downloadLabel={t.footer.mobileBarDownload}
      />

      <PdfPreviewModal
        open={previewOpen}
        initialLang={previewLang}
        application={TRAINING_APPLICATION}
        t={t.pdfModal}
        onClose={() => setPreviewOpen(false)}
      />

      <ApproveOfferDialog
        open={approveDialogOpen}
        t={t.approveDialog}
        onCancel={() => setApproveDialogOpen(false)}
        onConfirm={handleConfirmApprove}
      />
    </div>
  );
}
