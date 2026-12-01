import React, { useEffect, useState } from 'react';
import './features/venture/VenturePDPView.css';
import './features/venture/film/FilmVenturePDP.css';
import { buildFilmVentureModel } from './features/venture/film/filmVentureModel';
import { VentureChapterNavigation } from './features/venture/film/VentureChapterNavigation';
import { VentureWalkthrough } from './features/venture/film/VentureWalkthrough';
import { FilmOpportunityHero } from './features/venture/film/FilmOpportunityHero';
import { FundingComposition } from './features/venture/film/FundingComposition';
import { CapitalUtilisationExperience } from './features/venture/film/CapitalUtilisationExperience';
import { InvestmentParticipationSimulator } from './features/venture/film/InvestmentParticipationSimulator';
import { InvestmentJourney } from './features/venture/film/InvestmentJourney';
import { RevenueEcosystem } from './features/venture/film/RevenueEcosystem';
import { CapitalRecoveryVisualizer } from './features/venture/film/CapitalRecoveryVisualizer';
import { ProducerPortfolio } from './features/venture/film/ProducerPortfolio';
import { ProductionReadiness } from './features/venture/film/ProductionReadiness';
import { EvidenceAndRisks } from './features/venture/film/EvidenceAndRisks';
import { InvestorDecisionAssistant } from './features/venture/film/InvestorDecisionAssistant';
import {
  DEMO_INVESTOR_MANDATE,
  DEMO_INVESTOR_USER,
  DEMO_MATCH_CASE,
  GARUDA_VENTURE,
} from './data/garudaVenture';

export default function App() {
  const [selectedUnitsCount, setSelectedUnitsCount] = useState(1);
  const [walkthroughOpen, setWalkthroughOpen] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  // Standalone feedback banner when an investor submits a clarification enquiry
  const [submittedEnquiry, setSubmittedEnquiry] = useState<string | null>(null);

  // Appointment modal state (handled locally without requiring a backend server)
  const [appointmentModalOpen, setAppointmentModalOpen] = useState(false);
  const [appointmentTopic, setAppointmentTopic] = useState('Discuss deal structure, terms, and safeguards');
  const [appointmentDate, setAppointmentDate] = useState('');
  const [appointmentSent, setAppointmentSent] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const filmModel = buildFilmVentureModel(
    GARUDA_VENTURE,
    DEMO_MATCH_CASE,
    DEMO_INVESTOR_MANDATE,
    selectedUnitsCount
  );

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const handleCopyShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 3000);
    }
  };

  const handleRequestConnection = (_ventureId: string, note?: string) => {
    setSubmittedEnquiry(
      note || 'Clarification request prepared for Vayuputra Productions (Garuda).'
    );
    setTimeout(() => setSubmittedEnquiry(null), 6000);
  };

  const handleOpenAppointmentWithTopic = (topic: string) => {
    setAppointmentSent(false);
    setAppointmentTopic(topic);
    setAppointmentModalOpen(true);
  };

  const handleBookAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    setAppointmentSent(true);
    setTimeout(() => {
      setAppointmentModalOpen(false);
      setAppointmentSent(false);
    }, 2000);
  };

  return (
    <div className="nv-film-story-page">
      <VentureChapterNavigation
        selectedCapital={filmModel.selectedCapital}
        copiedShare={copiedShare}
        walkthroughOpen={walkthroughOpen}
        onBack={() => scrollToSection('sec-opportunity')}
        onCopyShare={handleCopyShare}
        onToggleWalkthrough={() => setWalkthroughOpen((w) => !w)}
      />

      <VentureWalkthrough
        model={filmModel}
        isOpen={walkthroughOpen}
        onClose={() => setWalkthroughOpen(false)}
      />

      {submittedEnquiry && (
        <div role="status" className="nv-enquiry-toast">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span style={{ fontWeight: 700, color: '#4ade80' }}>
              ✓ Clarification Enquiry Recorded
            </span>
            <button
              type="button"
              onClick={() => setSubmittedEnquiry(null)}
              aria-label="Dismiss notification"
              style={{ background: 'none', border: 'none', color: '#94a3b8', fontSize: '14px', lineHeight: 1, padding: '2px 4px' }}
            >
              ✕
            </button>
          </div>
          <div style={{ opacity: 0.9 }}>{submittedEnquiry}</div>
        </div>
      )}

      <main>
        <FilmOpportunityHero
          model={filmModel}
          onOpenWalkthrough={() => setWalkthroughOpen(true)}
          onJumpToTicket={() => scrollToSection('sec-ticket')}
        />

        <FundingComposition model={filmModel} />

        <CapitalUtilisationExperience model={filmModel} />

        <InvestmentParticipationSimulator
          model={filmModel}
          onSelectUnits={setSelectedUnitsCount}
        />

        <InvestmentJourney model={filmModel} />

        <RevenueEcosystem model={filmModel} />

        <CapitalRecoveryVisualizer model={filmModel} />

        <ProducerPortfolio model={filmModel} />

        <ProductionReadiness model={filmModel} />

        <EvidenceAndRisks model={filmModel} />

        <InvestorDecisionAssistant
          model={filmModel}
          currentUser={DEMO_INVESTOR_USER}
          selectedUnits={selectedUnitsCount}
          onSelectUnits={setSelectedUnitsCount}
          onRequestConnection={handleRequestConnection}
          onOpenLogin={() => {}}
          onOpenAppointmentModal={handleOpenAppointmentWithTopic}
        />
      </main>

      {appointmentModalOpen && (
        <div
          className="nv-modal-backdrop"
          onClick={() => setAppointmentModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="film-appointment-title"
            className="nv-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 id="film-appointment-title" style={{ margin: 0, fontSize: '18px', color: 'var(--text-main)' }}>
                Book 15-Min Call
              </h3>
              <button
                type="button"
                onClick={() => setAppointmentModalOpen(false)}
                style={{ background: 'none', border: 'none', fontSize: '18px', cursor: 'pointer', color: 'var(--text-subtle)' }}
              >
                ✕
              </button>
            </div>
            {appointmentSent ? (
              <div style={{ padding: '24px 0', textAlign: 'center' }}>
                <div style={{ fontSize: '36px', color: 'var(--accent-green)', marginBottom: '8px' }}>✓</div>
                <div style={{ fontSize: '16px', fontWeight: 700, color: 'var(--accent-green)' }}>
                  Call Request Confirmed!
                </div>
              </div>
            ) : (
              <form onSubmit={handleBookAppointment}>
                <div style={{ marginBottom: '12px' }}>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-main)', marginBottom: '5px' }}>
                    What would you like to discuss?
                  </label>
                  <input
                    type="text"
                    value={appointmentTopic}
                    onChange={(e) => setAppointmentTopic(e.target.value)}
                    style={{
                      width: '100%',
                      boxSizing: 'border-box',
                      padding: '10px 12px',
                      fontSize: '13.5px',
                      border: '1px solid rgba(15, 23, 42, 0.14)',
                      backgroundColor: 'var(--bg-primary)',
                      borderRadius: '10px',
                    }}
                  />
                </div>
                <div style={{ marginBottom: '18px' }}>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-main)', marginBottom: '5px' }}>
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={appointmentDate}
                    onChange={(e) => setAppointmentDate(e.target.value)}
                    style={{
                      width: '100%',
                      boxSizing: 'border-box',
                      padding: '10px 12px',
                      fontSize: '13.5px',
                      border: '1px solid rgba(15, 23, 42, 0.14)',
                      backgroundColor: 'var(--bg-primary)',
                      borderRadius: '10px',
                    }}
                  />
                </div>
                <div className="nv-modal-actions">
                  <button
                    type="button"
                    onClick={() => setAppointmentModalOpen(false)}
                    className="nv-pdp-secondary-btn"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="nv-pdp-blue-btn">
                    Send Call Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
