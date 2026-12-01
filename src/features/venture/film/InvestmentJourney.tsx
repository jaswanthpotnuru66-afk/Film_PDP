import React, { useEffect, useState } from 'react';
import { FilmVentureViewModel, formatFilmINR } from './filmVentureModel';

interface InvestmentJourneyProps {
  model: FilmVentureViewModel;
}

export const InvestmentJourney: React.FC<InvestmentJourneyProps> = ({ model }) => {
  const [prefersReduced, setPrefersReduced] = useState<boolean>(() =>
    typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setPrefersReduced(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const capitalLabel = model.selectedCapital ? formatFilmINR(model.selectedCapital) : formatFilmINR(model.capitalSought);
  const spendSummary =
    model.spendItems.length > 0
      ? model.spendItems.slice(0, 3).map((s) => `${s.label} (${s.amount})`).join(' · ')
      : 'Filming & post-production deployment';

  const shortSpendLabel = (label: string) => {
    if (/shooting/i.test(label)) return 'Shoot & Sets';
    if (/vfx|visual/i.test(label)) return 'VFX & CGI';
    if (/sound|post/i.test(label)) return 'Score & Post';
    return label.split('&')[0].trim();
  };

  return (
    <section id="sec-money" className="nv-story-band nv-band-conduit">
      <div className="nv-film-wrap">
        <span className="nv-zone-kicker">Follow Your Money</span>
        <h2 className="nv-story-h2">
          How {capitalLabel} Flows From Production to Possible Recovery
        </h2>

        {model.conflictStatements.length > 0 && (
          <div className="nv-conflict-grid" aria-label="Payment priority terms requiring reconciliation">
            {model.conflictStatements.map((stmt, idx) => (
              <div key={idx} className="nv-conflict-card">
                <span className="nv-conflict-tag">
                  {idx === 0 ? 'Arrangement A' : 'Arrangement B'}
                </span>
                <p>{stmt}</p>
              </div>
            ))}
            <div className="nv-conflict-reconcile">
              {model.conflictSummary}
            </div>
          </div>
        )}

        <div className="nv-conduit-shell">
          {/* Desktop Continuous 5-Stage SVG Flow */}
          <svg
            className="nv-conduit-desktop"
            viewBox="0 0 1000 335"
            role="img"
            aria-label={`Money flow diagram for ${capitalLabel} showing your investment, film production, release and income, expenses and payment obligations, and possible recovery or loss`}
          >
            <defs>
              <marker id="nvArrG" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a" />
              </marker>
              <marker id="nvArrR" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626" />
              </marker>
            </defs>

            {/* Stage Dividers */}
            <line x1="186" y1="16" x2="186" y2="315" stroke="rgba(15,23,42,0.06)" strokeDasharray="4 4" />
            <line x1="396" y1="16" x2="396" y2="315" stroke="rgba(15,23,42,0.06)" strokeDasharray="4 4" />
            <line x1="570" y1="16" x2="570" y2="315" stroke="rgba(15,23,42,0.06)" strokeDasharray="4 4" />
            <line x1="762" y1="16" x2="762" y2="315" stroke="rgba(15,23,42,0.06)" strokeDasharray="4 4" />

            {/* 5 Simplified Stage Headers */}
            <text x="92" y="28" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#475569">1. YOUR INVESTMENT</text>
            <text x="290" y="28" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#475569">2. FILM PRODUCTION</text>
            <text x="483" y="28" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#475569">3. RELEASE &amp; INCOME</text>
            <text x="666" y="24" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#b45309">4. EXPENSES &amp; PAYMENT</text>
            <text x="666" y="37" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#b45309">OBLIGATIONS</text>
            <text x="880" y="24" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f172a">5. POSSIBLE INVESTMENT</text>
            <text x="880" y="37" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f172a">RECOVERY</text>

            {/* Conduit Pipes */}
            <path d="M 92 148 L 210 148" className="nv-pipe-base" />
            <path d="M 192 148 C 206 148, 206 96, 224 96 L 358 96 C 378 96, 378 148, 396 148" className="nv-pipe-base" style={{ strokeWidth: 9 }} />
            <path d="M 192 148 L 396 148" className="nv-pipe-base" style={{ strokeWidth: 8 }} />
            <path d="M 192 148 C 206 148, 206 200, 224 200 L 358 200 C 378 200, 378 148, 396 148" className="nv-pipe-base" style={{ strokeWidth: 6 }} />
            <path d="M 396 148 L 740 148" stroke="#fde68a" strokeWidth="16" strokeLinecap="round" fill="none" />
            <path d="M 396 148 L 740 148" stroke="#d97706" strokeWidth="3.5" strokeDasharray="6 6" fill="none" />
            <path d="M 740 148 C 756 148, 760 103, 778 103" className="nv-pipe-base" style={{ strokeWidth: 8 }} />
            <path d="M 740 148 C 756 148, 760 205, 778 205" className="nv-pipe-base" style={{ strokeWidth: 8 }} />

            <path d="M 92 148 L 210 148" className="nv-pipe-flow" />
            <path d="M 192 148 C 206 148, 206 96, 224 96 L 358 96 C 378 96, 378 148, 396 148" className="nv-pipe-flow" />
            <path d="M 192 148 L 396 148" className="nv-pipe-flow" />
            <path d="M 740 148 C 756 148, 760 103, 778 103" className="nv-pipe-green" markerEnd="url(#nvArrG)" />
            <path d="M 740 148 C 756 148, 760 205, 778 205" className="nv-pipe-red" markerEnd="url(#nvArrR)" />

            {!prefersReduced && (
              <circle cx="0" cy="0" r="6" fill="#0066cc">
                <animateMotion dur="3.8s" repeatCount="indefinite" path="M 92 148 L 396 148 L 740 148" />
              </circle>
            )}

            {/* Stage 1: Your Investment */}
            <rect x="14" y="108" width="156" height="80" rx="14" fill="#0f172a" />
            <text x="92" y="136" textAnchor="middle" fontSize="17" fontWeight="700" fill="#ffffff">
              {capitalLabel}
            </text>
            <text x="92" y="156" textAnchor="middle" fontSize="10.5" fill="#cbd5e1">
              {model.selectedUnits} unit{model.selectedUnits > 1 ? 's' : ''} · 0% Film IP
            </text>
            <text x="92" y="173" textAnchor="middle" fontSize="9.5" fill="#7dd3fc">
              Escrow unconfirmed
            </text>

            {/* Stage 2: Film Production */}
            {(model.spendItems.length > 0 ? model.spendItems.slice(0, 3) : [{ label: 'Production', amount: formatFilmINR(model.capitalSought) }]).map((sp, i) => {
              const yPos = [82, 134, 186][i] || 134;
              return (
                <g key={sp.label}>
                  <rect x="208" y={yPos} width="164" height="28" rx="14" fill={i === 2 ? '#f1f5f9' : '#eff6ff'} stroke={i === 2 ? '#cbd5e1' : '#93c5fd'} />
                  <text x="290" y={yPos + 18} textAnchor="middle" fontSize="10" fontWeight="600" fill={i === 2 ? '#334155' : '#1e3a8a'}>
                    {shortSpendLabel(sp.label)} · {sp.amount}
                  </text>
                </g>
              );
            })}

            {/* Stage 3: Release & Income */}
            <rect x="410" y="100" width="146" height="94" rx="14" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.5" />
            <text x="483" y="121" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1e3a8a">Planned Release</text>
            <text x="483" y="137" textAnchor="middle" fontSize="9.5" fill="#475569">
              {model.milestones[2]?.detail.includes('October–December 2027')
                ? 'Oct–Dec 2027'
                : model.milestones[2]?.detail.replace(' (Target only)', '') || 'Target pending'}
            </text>
            <text x="483" y="150" textAnchor="middle" fontSize="8.8" fill="#64748b">(Diwali Window · Target)</text>
            <text x="483" y="167" textAnchor="middle" fontSize="9.2" fill="#1e40af">Cinema, OTT &amp; Music</text>
            <text x="483" y="182" textAnchor="middle" fontSize="8.8" fontWeight="600" fill="#b45309">0 signed deals verified</text>

            {/* Stage 4: Expenses & Payment Obligations */}
            <polygon points="666,86 738,148 666,210 594,148" fill="#fffbeb" stroke="#d97706" strokeWidth="2.4" />
            <text x="666" y="133" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#92400e">Release &amp; Marketing</text>
            <text x="666" y="146" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#92400e">(P&amp;A) Paid First</text>
            <text x="666" y="162" textAnchor="middle" fontSize="9" fontWeight="600" fill="#b45309">No spending cap</text>
            <text x="666" y="174" textAnchor="middle" fontSize="9" fill="#b45309">confirmed on file</text>

            {model.hasRepaymentConflict && (
              <g>
                <rect x="576" y="220" width="180" height="72" rx="10" fill="#fef2f2" stroke="#fca5a5" />
                <text x="666" y="237" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#991b1b">Terms Need Reconciliation:</text>
                <text x="666" y="252" textAnchor="middle" fontSize="9.5" fill="#7f1d1d">60% net-profit pool (notes) vs.</text>
                <text x="666" y="266" textAnchor="middle" fontSize="9.5" fill="#7f1d1d">OTT &amp; satellite priority (proposal)</text>
                <text x="666" y="282" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#991b1b">Neither confirmed as final order</text>
              </g>
            )}

            {/* Stage 5: Possible Investment Recovery */}
            <rect x="778" y="64" width="210" height="78" rx="14" fill="#ecfdf5" stroke="#16a34a" strokeWidth="1.8" />
            <text x="883" y="88" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#14532d">Possible Recovery</text>
            <text x="883" y="106" textAnchor="middle" fontSize="10" fill="#166534">Return of {capitalLabel} + profit share</text>
            <text x="883" y="123" textAnchor="middle" fontSize="9.5" fill="#15803d">Subject to signed final terms</text>

            <rect x="778" y="166" width="210" height="78" rx="14" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.5" />
            <text x="883" y="190" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#7f1d1d">Partial or Total Loss</text>
            <text x="883" y="208" textAnchor="middle" fontSize="10" fill="#991b1b">Delayed, reduced, or ₹0 on {capitalLabel}</text>
            <text x="883" y="225" textAnchor="middle" fontSize="9.5" fill="#b91c1c">If receipts fall short after P&amp;A</text>
          </svg>

          {/* Mobile Vertical 5-Stage Conduit */}
          <div className="nv-conduit-mobile" aria-label="Mobile capital journey steps">
            <div className="nv-cm-step">
              <div className="nv-cm-rail"><div className="nv-cm-dot">1</div><div className="nv-cm-line" /></div>
              <div className="nv-cm-body">
                <strong>1. Your Investment ({capitalLabel})</strong>
                <span>Collection account (escrow) unconfirmed · 0% Film Copyright (IP)</span>
              </div>
            </div>
            <div className="nv-cm-step">
              <div className="nv-cm-rail"><div className="nv-cm-dot">2</div><div className="nv-cm-line" /></div>
              <div className="nv-cm-body">
                <strong>2. Film Production</strong>
                <span>{spendSummary}</span>
              </div>
            </div>
            <div className="nv-cm-step">
              <div className="nv-cm-rail"><div className="nv-cm-dot">3</div><div className="nv-cm-line" /></div>
              <div className="nv-cm-body">
                <strong>3. Release and Income</strong>
                <span>{model.milestones[2]?.detail || 'Target release'} · Cinema, streaming (OTT), music &amp; satellite</span>
              </div>
            </div>
            <div className="nv-cm-step">
              <div className="nv-cm-rail"><div className="nv-cm-dot warn">!</div><div className="nv-cm-line" /></div>
              <div className="nv-cm-body">
                <strong style={{ color: '#b45309' }}>4. Expenses and Payment Obligations</strong>
                <span>Release &amp; marketing costs (P&amp;A) deducted first (no spending limit confirmed on file). {model.conflictSummary}</span>
              </div>
            </div>
            <div className="nv-cm-step">
              <div className="nv-cm-rail"><div className="nv-cm-dot ok">5</div></div>
              <div className="nv-cm-body">
                <strong>5. Possible Investment Recovery or Loss</strong>
                <span>Sufficient surplus after obligations may allow recovery of {capitalLabel}; shortfall risks delayed recovery, partial loss, or total loss.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
