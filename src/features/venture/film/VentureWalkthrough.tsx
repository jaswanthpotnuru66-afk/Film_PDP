import React, { useEffect, useMemo, useState } from 'react';
import { FilmVentureViewModel, formatFilmINR } from './filmVentureModel';

interface VentureWalkthroughProps {
  model: FilmVentureViewModel;
  isOpen: boolean;
  onClose: () => void;
}

const SCENE_MS = 5000;

export const VentureWalkthrough: React.FC<VentureWalkthroughProps> = ({ model, isOpen, onClose }) => {
  const prefersReduced =
    typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

  const [elapsedMs, setElapsedMs] = useState(0);
  const [playing, setPlaying] = useState(!prefersReduced);
  const [showStaticSummary, setShowStaticSummary] = useState(prefersReduced);

  const scenes = useMemo(() => {
    const spendSummary =
      model.spendItems.length > 0
        ? model.spendItems.map((s) => `${s.label} (${s.amount})`).join(' · ')
        : 'Itemized production allocation disclosed in terms.';
    return [
      {
        tag: '01/06 · FILM OPPORTUNITY',
        title: model.venture.company_name,
        copy: model.conciseSummary,
        metrics: [
          ['Current Stage', model.venture.stage || 'Undisclosed'],
          ['Status', model.heroVerificationLabel],
        ],
      },
      {
        tag: '02/06 · FUNDING SPLIT',
        title: model.projectBudget
          ? `${formatFilmINR(model.projectBudget)} Budget · Seeking ${formatFilmINR(model.capitalSought)}`
          : `Raising Target: ${formatFilmINR(model.capitalSought)}`,
        copy:
          model.promoterShare > 0
            ? `${formatFilmINR(model.promoterShare)} declared promoter stake & deferred crew payments (not verified bank cash); ${formatFilmINR(model.capitalSought)} external raise goal.`
            : `Seeking ${formatFilmINR(model.capitalSought)} external financing; collection account (escrow) unconfirmed on file.`,
        metrics: [
          ['Starts At', model.perUnit ? formatFilmINR(model.perUnit) : 'Flexible'],
          ['Equity & Copyright', 'Unconfirmed / Not Granted'],
        ],
      },
      {
        tag: '03/06 · PROPOSED USE OF FUNDS',
        title: `Where ${formatFilmINR(model.capitalSought)} Goes`,
        copy: `${spendSummary} — release and marketing costs (P&A) are accounted for separately.`,
        metrics: model.spendItems.slice(0, 2).map((s) => [s.amount, s.label]),
      },
      {
        tag: '04/06 · PLANNED INCOME SOURCES',
        title: `${model.revenueChannels.length} Planned Revenue Sources`,
        copy:
          model.revenueChannels.length > 0
            ? model.revenueChannels.map((c) => `${c.title} (${c.statusLabel})`).join(' · ')
            : 'Distribution & OTT revenue plans not provided on file.',
        metrics: [
          ['Signed Contracts', `${model.signedChannelCount} verified on file`],
          ['Unavailable Docs', `${model.missingDocuments.length} missing document${model.missingDocuments.length === 1 ? '' : 's'}`],
        ],
      },
      {
        tag: '05/06 · RECOVERY & RISKS',
        title: model.hasRepaymentConflict ? 'Payment Priority Unreconciled · Loss Possible' : 'Unconfirmed Payment Priority · Loss Possible',
        copy: model.conflictSummary,
        metrics: [
          ['Investment Risk', 'Delayed, Partial, or Total Loss Possible'],
          ['Peer Multipliers', model.historicalBenchmarkText ? 'Historical Comparison Only' : 'Unverified'],
        ],
      },
      {
        tag: '06/06 · WHAT TO CLARIFY NEXT',
        title: `Ask ${model.producerName} Before Investing`,
        copy: model.clarificationItems[0]?.question || 'Request final contract terms, release marketing spending cap, and collection account structure before investing.',
        metrics: [
          ['Selected Amount', model.selectedCapital ? formatFilmINR(model.selectedCapital) : '1 Unit'],
          ['Action', 'Send Question or Book 15-Min Call'],
        ],
      },
    ];
  }, [model]);

  const totalMs = scenes.length * SCENE_MS;

  useEffect(() => {
    if (!isOpen) {
      setPlaying(false);
      return;
    }
    setElapsedMs(0);
    setPlaying(!prefersReduced);
    setShowStaticSummary(prefersReduced);
  }, [isOpen, prefersReduced]);

  useEffect(() => {
    if (!isOpen || !playing) return;
    let rafId = 0;
    let last = performance.now();

    const step = (now: number) => {
      const delta = Math.max(0, now - last);
      last = now;
      setElapsedMs((prev) => {
        const next = prev + delta;
        if (next >= totalMs) {
          setPlaying(false);
          return totalMs - 10;
        }
        return next;
      });
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isOpen, playing, totalMs]);

  if (!isOpen) return null;

  const sceneIdx = Math.min(scenes.length - 1, Math.floor(Math.max(0, elapsedMs) / SCENE_MS));
  const scene = scenes[sceneIdx];
  const sec = Math.floor(Math.max(0, elapsedMs) / 1000);

  return (
    <section className="nv-wt-drawer" aria-label="Optional 30-second venture walkthrough">
      <div className="nv-film-wrap">
        <div className="nv-wt-bar" role="tablist" aria-label="Walkthrough scenes">
          {scenes.map((sc, i) => {
            const pct =
              i < sceneIdx ? 100 : i > sceneIdx ? 0 : Math.min(100, ((elapsedMs - i * SCENE_MS) / SCENE_MS) * 100);
            return (
              <button
                key={sc.tag}
                type="button"
                role="tab"
                aria-selected={sceneIdx === i}
                aria-label={`Jump to ${sc.tag}`}
                className="nv-wt-seg"
                onClick={() => {
                  setShowStaticSummary(false);
                  setElapsedMs(i * SCENE_MS);
                }}
              >
                <span className="nv-wt-seg-fill" style={{ width: `${pct}%` }} />
              </button>
            );
          })}
        </div>

        <div className="nv-wt-stage">
          <div>
            <span className="nv-wt-kicker">{scene.tag}</span>
            <h3 className="nv-wt-title">{scene.title}</h3>
            <p className="nv-wt-copy">{scene.copy}</p>
            <div className="nv-wt-metrics">
              {scene.metrics.map(([val, lbl]) => (
                <div key={lbl} className="nv-wt-metric-pill">
                  <strong>{val}</strong>
                  <span>{lbl}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="nv-wt-controls">
            <span className="nv-wt-timer">Scene {sceneIdx + 1} / {scenes.length} · 0:{String(sec).padStart(2, '0')} / 0:30</span>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="nv-wt-btn primary"
                onClick={() => {
                  if (elapsedMs >= totalMs - 40) setElapsedMs(0);
                  setShowStaticSummary(false);
                  setPlaying((p) => !p);
                }}
              >
                {playing ? 'Pause' : 'Play'}
              </button>
              <button
                type="button"
                className="nv-wt-btn"
                onClick={() => {
                  setShowStaticSummary(false);
                  setElapsedMs(0);
                  setPlaying(true);
                }}
              >
                ↻ Replay
              </button>
              <button
                type="button"
                className="nv-wt-btn"
                onClick={() => {
                  setPlaying(false);
                  setShowStaticSummary((s) => !s);
                }}
              >
                {showStaticSummary ? 'Hide Summary' : 'Skip to Summary'}
              </button>
              <button type="button" className="nv-wt-btn" onClick={onClose}>
                Close ✕
              </button>
            </div>
          </div>
        </div>

        {showStaticSummary && (
          <div className="nv-wt-static-grid">
            {scenes.map((sc) => (
              <div key={sc.tag} className="nv-wt-static-cell">
                <strong>{sc.tag.split('·')[1]?.trim() || sc.tag}</strong>
                <span>{sc.copy}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
