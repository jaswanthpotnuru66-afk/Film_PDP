import React from 'react';
import { FilmVentureViewModel, formatFilmINR } from './filmVentureModel';

interface CapitalRecoveryVisualizerProps {
  model: FilmVentureViewModel;
}

export const CapitalRecoveryVisualizer: React.FC<CapitalRecoveryVisualizerProps> = ({ model }) => {
  const capitalLabel = model.selectedCapital ? formatFilmINR(model.selectedCapital) : formatFilmINR(model.capitalSought);

  return (
    <section id="sec-recovery" className="nv-story-band nv-band-white">
      <div className="nv-film-wrap">
        <span className="nv-zone-kicker">Recovery &amp; Loss Risk</span>
        <h2 className="nv-story-h2">How could you get your investment back?</h2>
        <p className="nv-story-sub">
          {model.historicalBenchmarkText
            ? `Peer multiples (${model.historicalBenchmarkText}) are historical references only — `
            : ''}
          no return, timeline, or break-even forecast is implied.
        </p>

        <div className="nv-outcome-split">
          {/* Outcome 1: Sufficient Income (Non-quantitative conceptual sequence) */}
          <div className="nv-outcome-panel ok">
            <span className="nv-out-pill ok">Sufficient Income</span>
            <strong className="nv-out-heading">When Net Collections Exceed Launch Costs</strong>

            <ol className="nv-out-flow" aria-label="Conceptual payout sequence when income is sufficient" style={{ marginTop: '12px' }}>
              <li className="nv-out-step">
                <span className="nv-out-step-num">1</span>
                <div>
                  <strong>Film Income Received</strong>
                  <span>Cinema, OTT, music &amp; satellite collections</span>
                </div>
              </li>
              <li className="nv-out-step">
                <span className="nv-out-step-num warn">2</span>
                <div>
                  <strong>Expenses &amp; Release Marketing (P&amp;A) Paid First</strong>
                  <span>Publicity &amp; obligations deduct ahead of investors</span>
                </div>
              </li>
              <li className="nv-out-step">
                <span className="nv-out-step-num ok">3</span>
                <div>
                  <strong>Possible Recovery of {capitalLabel} &amp; Profit Share</strong>
                  <span>Subject to reconciled, signed contract terms</span>
                </div>
              </li>
            </ol>
          </div>

          {/* Outcome 2: Insufficient Income (Non-quantitative conceptual sequence) */}
          <div className="nv-outcome-panel loss">
            <span className="nv-out-pill loss">Insufficient Income</span>
            <strong className="nv-out-heading">When Collections Fall Short or Costs Run High</strong>

            <ol className="nv-out-flow" aria-label="Conceptual payout sequence when income is insufficient" style={{ marginTop: '12px' }}>
              <li className="nv-out-step">
                <span className="nv-out-step-num">1</span>
                <div>
                  <strong>Lower Collections Received</strong>
                  <span>Weak ticket sales or discounted digital pricing</span>
                </div>
              </li>
              <li className="nv-out-step">
                <span className="nv-out-step-num loss">2</span>
                <div>
                  <strong>Release Marketing (P&amp;A) Absorbs Receipts First</strong>
                  <span>Little or no net surplus remains</span>
                </div>
              </li>
              <li className="nv-out-step">
                <span className="nv-out-step-num loss">3</span>
                <div>
                  <strong>Delayed Recovery, Partial Loss, or Total Loss</strong>
                  <span>Up to full loss of {capitalLabel}</span>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};
