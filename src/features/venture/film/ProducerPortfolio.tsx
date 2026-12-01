import React from 'react';
import { FilmVentureViewModel } from './filmVentureModel';

interface ProducerPortfolioProps {
  model: FilmVentureViewModel;
}

export const ProducerPortfolio: React.FC<ProducerPortfolioProps> = ({ model }) => {
  const {
    producerName,
    producerTitle,
    producerFirm,
    producerAvatarUrl,
    pastProjectsText,
    pastProjectsStatusLabel,
    pastProjectsStatusTone,
    pastProjectsHasGrossMetric,
    priorReleaseCount,
  } = model;

  const initials = producerName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() || '')
    .join('');

  const releaseSlots =
    priorReleaseCount > 0
      ? Array.from({ length: Math.min(4, priorReleaseCount) }, (_, i) => i + 1)
      : [];

  return (
    <section id="sec-producer" className="nv-story-band nv-band-mist">
      <div className="nv-film-wrap">
        <div className="nv-prod-header-split">
          <div className="nv-prod-identity">
            {producerAvatarUrl ? (
              <img src={producerAvatarUrl} alt={producerName} className="nv-prod-photo" />
            ) : (
              <div className="nv-prod-monogram" aria-label="Producer monogram; portrait not on file">
                <strong>{initials}</strong>
                <span>No Photo</span>
              </div>
            )}

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '4px' }}>
                <span className="nv-zone-kicker" style={{ marginBottom: 0 }}>Producer Background</span>
                <span className={`nv-status-pill ${pastProjectsStatusTone}`}>
                  Track Record: {pastProjectsStatusLabel}
                </span>
              </div>
              <h2 className="nv-story-h2" style={{ fontSize: '22px' }}>Who is behind the film?</h2>
              <p style={{ fontSize: '13.5px', fontWeight: 600, color: 'var(--text-main)', margin: '4px 0 0 0' }}>
                {producerName} <span style={{ fontWeight: 400, color: 'var(--text-muted)' }}>· {producerTitle} · {producerFirm}</span>
              </p>

              {pastProjectsText ? (
                <>
                  <div className="nv-prod-metrics-row">
                    <span className="nv-prod-fact">{pastProjectsText}</span>
                    {pastProjectsHasGrossMetric && (
                      <span className="nv-status-pill partial">Ticket Sales ≠ Investor Profit</span>
                    )}
                  </div>
                  <p style={{ fontSize: '12px', color: 'var(--text-subtle)', margin: '6px 0 0 0', lineHeight: 1.45 }}>
                    Ticket totals come before theatre cuts, taxes, marketing, and budgets. Profitability claims remain unverified without profit and loss records.
                  </p>
                </>
              ) : (
                <div className="nv-prod-metrics-row">
                  <span className="nv-prod-fact">Prior release portfolio not itemized on file.</span>
                </div>
              )}
            </div>
          </div>

          <div className="nv-poster-grid" aria-label="Producer-declared prior releases">
            {releaseSlots.length > 0 ? (
              releaseSlots.map((num) => (
                <div key={num} className="nv-poster-slot">
                  <strong>Declared Film #{num}</strong>
                  <span>Poster &amp; profit/loss records missing</span>
                </div>
              ))
            ) : (
              <div className="nv-poster-slot" style={{ gridColumn: '1 / -1' }}>
                <strong>Previous Film Assets</strong>
                <span>{pastProjectsText || 'No prior film posters or profit and loss records uploaded.'}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
