import { useEffect, useMemo, useState } from 'react';
import { ActivityTimeline } from './components/ActivityTimeline';
import { ApplicationDetails } from './components/ApplicationDetails';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PdfPreviewModal } from './components/PdfPreviewModal';
import { PositionsList } from './components/PositionsList';
import { ScenarioSwitcher } from './components/ScenarioSwitcher';
import { StatusHero } from './components/StatusHero';
import { SummaryKpis } from './components/SummaryKpis';
import { TRAINING_APPLICATION } from './data/application';
import { parseScenarioFromUrl, SCENARIOS } from './data/scenarios';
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
  const [previewOpen, setPreviewOpen] = useState(false);
  const [approvalNotice, setApprovalNotice] = useState(false);

  const scenario = SCENARIOS[scenarioId];

  useEffect(() => {
    const onPopState = () => {
      setScenarioId(parseScenarioFromUrl(window.location.search));
      setApprovalNotice(false);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleScenarioChange = (next: ProcessingStatus) => {
    setScenarioId(next);
    setApprovalNotice(false);
    const url = new URL(window.location.href);
    url.searchParams.set('scenario', next);
    window.history.pushState({}, '', url.toString());
  };

  const handleApproveOffer = () => {
    setScenarioId('confirmed');
    setApprovalNotice(true);
    const url = new URL(window.location.href);
    url.searchParams.set('scenario', 'confirmed');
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
    () => getShippingSummaryLabel(scenario.items),
    [scenario.items]
  );

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <Header
        orderNumber={TRAINING_APPLICATION.number}
        supplierName={TRAINING_APPLICATION.supplier.name}
        invoice={TRAINING_APPLICATION.invoice}
        invoiceAvailable={scenario.invoiceAvailable}
        onOpenPreview={() => setPreviewOpen(true)}
      />

      <ScenarioSwitcher activeScenario={scenarioId} onChange={handleScenarioChange} />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-5 px-4 py-6 sm:space-y-6 sm:px-6 sm:py-8">
        <StatusHero
          orderNumber={TRAINING_APPLICATION.number}
          scenario={scenario}
          invoice={TRAINING_APPLICATION.invoice}
          assessedTotalFormatted={assessedTotalFormatted}
          pendingCount={counts.pending}
          onApproveOffer={handleApproveOffer}
          onOpenPreview={() => setPreviewOpen(true)}
          approvalNotice={approvalNotice}
        />

        <SummaryKpis
          totalCount={counts.total}
          matchedCount={counts.matched}
          pendingCount={counts.pending}
          assessedTotalFormatted={assessedTotalFormatted}
          shippingSummary={shippingSummary}
          hasDemoItems={counts.hasDemoItems}
        />

        <ApplicationDetails
          application={TRAINING_APPLICATION}
          updatedAt={scenario.updatedAt}
        />

        <PositionsList
          items={scenario.items}
          assessedTotalKopecks={assessedTotalKopecks}
          invoice={TRAINING_APPLICATION.invoice}
          invoiceAvailable={scenario.invoiceAvailable}
        />

        <ActivityTimeline events={scenario.timeline} />
      </main>

      <Footer invoiceNumber={TRAINING_APPLICATION.invoice.number} />

      <PdfPreviewModal
        open={previewOpen}
        invoice={TRAINING_APPLICATION.invoice}
        onClose={() => setPreviewOpen(false)}
      />
    </div>
  );
}
