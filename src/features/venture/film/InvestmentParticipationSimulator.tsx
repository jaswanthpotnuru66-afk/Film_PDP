import React from 'react';
import { FilmVentureViewModel, formatFilmINR } from './filmVentureModel';

interface InvestmentParticipationSimulatorProps {
  model: FilmVentureViewModel;
  onSelectUnits: (units: number) => void;
}

export const InvestmentParticipationSimulator: React.FC<InvestmentParticipationSimulatorProps> = ({
  model,
  onSelectUnits,
}) => {
  const { ticketOptions, selectedUnits, selectedCapital, raiseSharePct, budgetSharePct, activeTier } = model;

  return (
    <section id="sec-ticket" className="nv-story-band nv-band-dark-ticket">
      <div className="nv-film-wrap">
        <span className="nv-dark-kicker">Explore Investment Options</span>
        <h2 className="nv-story-h2" style={{ color: '#ffffff' }}>
          What do you receive for your investment?
        </h2>
        <p style={{ fontSize: '13.5px', color: '#94a3b8', marginTop: '4px' }}>
          Select an amount to update scenarios and questions below. Reviewing commits no funds.
        </p>

        {ticketOptions.length > 0 ? (
          <div className="nv-ticket-pills" role="group" aria-label="Select proposed investment amount">
            {ticketOptions.map((opt) => (
              <button
                key={opt.units}
                type="button"
                aria-pressed={selectedUnits === opt.units}
                onClick={() => onSelectUnits(opt.units)}
                className={`nv-tk-btn ${selectedUnits === opt.units ? 'active' : ''}`}
              >
                <strong>{opt.amountLabel}</strong>
                <span>
                  {opt.units} unit{opt.units > 1 ? 's' : ''} · {opt.tierName}
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div style={{ padding: '14px', borderRadius: '12px', background: 'rgba(255,255,255,0.06)', margin: '14px 0', fontSize: '13px', color: '#cbd5e1' }}>
            Unit pricing schedule not specified. Target raise: {formatFilmINR(model.capitalSought)}.
          </div>
        )}

        <div className="nv-tk-outputs">
          <div>
            <span className="nv-tk-out-lbl">Contribution vs. Profit Share</span>
            <span className="nv-tk-out-val">
              {raiseSharePct !== null ? `${raiseSharePct}% of ${formatFilmINR(model.capitalSought)} raise` : formatFilmINR(selectedCapital || model.capitalSought)}
            </span>
            <span className="nv-tk-out-sub">
              {budgetSharePct !== null
                ? `${budgetSharePct}% of budget · proposed profit share needs a signed contract`
                : 'Proposed profit split requires a signed contract'}
            </span>
          </div>

          <div>
            <span className="nv-tk-out-lbl">Equity &amp; Film Copyright</span>
            <span className="nv-tk-out-val" style={{ color: '#fcd34d' }}>Unconfirmed / Not Granted</span>
            <span className="nv-tk-out-sub">Funding ≠ equal film copyright (IP); company equity not confirmed on file</span>
          </div>

          <div>
            <span className="nv-tk-out-lbl">Proposed Credit</span>
            <span className="nv-tk-out-val">{activeTier ? activeTier.tierName : 'Proposed Attribution'}</span>
            <span className="nv-tk-out-sub">{activeTier ? `${activeTier.perks} (proposed)` : 'Subject to final agreement'}</span>
          </div>

          <div>
            <span className="nv-tk-out-lbl">Your Investment Risk</span>
            <span className="nv-tk-out-val" style={{ color: '#fca5a5' }}>Partial or Total Loss</span>
            <span className="nv-tk-out-sub">No guaranteed return or repayment date</span>
          </div>
        </div>
      </div>
    </section>
  );
};
