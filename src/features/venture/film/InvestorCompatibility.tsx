import React from 'react';
import { FilmVentureViewModel, formatFilmINR } from './filmVentureModel';

interface InvestorCompatibilityProps {
  model: FilmVentureViewModel;
  loadingMatch?: boolean;
}

export const InvestorCompatibility: React.FC<InvestorCompatibilityProps> = ({ model, loadingMatch = false }) => {
  const { matchCase, mandate, cleanEnumText, aiContext } = model;

  if (loadingMatch) {
    return (
      <section id="sec-fit" className="nv-story-band nv-band-fit">
        <div className="nv-film-wrap">
          <div className="nv-fit-split">
            <div>
              <span className="nv-zone-kicker">Saved Investment Preferences</span>
              <h2 className="nv-story-h2">Checking Your Saved Preferences...</h2>
            </div>
            <p className="nv-story-sub" style={{ margin: 0 }}>
              Comparing deal structure, city, and ticket range against your saved investment preferences.
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (!matchCase && !mandate) {
    return (
      <section id="sec-fit" className="nv-story-band nv-band-fit">
        <div className="nv-film-wrap">
          <div className="nv-fit-split">
            <div>
              <span className="nv-zone-kicker">Saved Investment Preferences</span>
              <h2 className="nv-story-h2">Is this investment right for you?</h2>
            </div>
            <p className="nv-story-sub" style={{ margin: 0 }}>
              Sign in with Saved Investment Preferences to compare sector, ticket sizing, location, and preferred deal structures against this film venture.
            </p>
          </div>
        </div>
      </section>
    );
  }

  const outcomeTone =
    matchCase?.outcome === 'POTENTIALLY_SUITABLE' && !(matchCase.mandatory_mismatches?.length > 0)
      ? 'verified'
      : matchCase?.mandatory_mismatches?.length
      ? 'risk'
      : 'partial';

  const outcomeLabel =
    matchCase?.mandatory_mismatches?.length
      ? 'Outside Saved Preferences'
      : matchCase?.outcome === 'POTENTIALLY_SUITABLE'
      ? 'Matches Preferences'
      : 'Review Trade-Offs';

  const reasons = matchCase?.compatibility_reasons || [];
  const mismatches = matchCase?.mandatory_mismatches || [];
  const tradeOffs = matchCase?.trade_offs || [];
  const ticketRange =
    mandate?.ticket_min && mandate?.ticket_max
      ? `${formatFilmINR(mandate.ticket_min)} – ${formatFilmINR(mandate.ticket_max)}`
      : null;

  return (
    <section id="sec-fit" className="nv-story-band nv-band-fit">
      <div className="nv-film-wrap">
        <div className="nv-fit-split">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
              <span className="nv-zone-kicker" style={{ marginBottom: 0 }}>
                Saved Investment Preferences{mandate?.firm_name ? ` · ${mandate.firm_name}` : ''}
              </span>
              <span className={`nv-status-pill ${outcomeTone}`}>{outcomeLabel}</span>
            </div>
            <h2 className="nv-story-h2">Is this investment right for you?</h2>
            <p className="nv-story-sub">
              {aiContext?.matchExplanation ||
                (mismatches.length > 0
                  ? cleanEnumText(mismatches[0])
                  : tradeOffs.length > 0
                  ? cleanEnumText(tradeOffs[0])
                  : 'Checked against your saved sector, city, ticket, and deal preferences.')}
            </p>
            <p style={{ marginTop: '5px', fontSize: '12px', color: 'var(--text-subtle)', lineHeight: 1.4 }}>
              <strong>Fractional Equity Units:</strong> proposed film profit units — no confirmed company shares or film copyright.
            </p>
            {ticketRange && (
              <div style={{ marginTop: '5px', fontSize: '12px', color: 'var(--text-subtle)' }}>
                Saved ticket range: <strong style={{ color: 'var(--text-main)' }}>{ticketRange}</strong>
              </div>
            )}
          </div>

          <div className="nv-fit-checklist">
            {reasons.slice(0, 3).map((r, idx) => (
              <div key={`r-${idx}`} className="nv-fit-row">
                <strong>✓ Matches Preferences</strong>
                <span>{cleanEnumText(r)}</span>
              </div>
            ))}
            {mismatches.map((m, idx) => (
              <div key={`m-${idx}`} className="nv-fit-row danger">
                <strong>✕ Outside Preferences</strong>
                <span>{cleanEnumText(m)}</span>
              </div>
            ))}
            {tradeOffs.map((t, idx) => (
              <div key={`t-${idx}`} className="nv-fit-row warn">
                <strong>! Preference Trade-Off</strong>
                <span>{cleanEnumText(t)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
