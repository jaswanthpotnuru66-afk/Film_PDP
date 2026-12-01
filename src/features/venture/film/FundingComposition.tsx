import React, { useEffect, useRef, useState } from 'react';
import { FilmVentureViewModel, formatFilmINR } from './filmVentureModel';

interface FundingCompositionProps {
  model: FilmVentureViewModel;
}

export const FundingComposition: React.FC<FundingCompositionProps> = ({ model }) => {
  const prefersReduced =
    typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  const [visible, setVisible] = useState(prefersReduced);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (visible || !ref.current || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [visible]);

  const promoPct = model.promoterPctOfBudget ?? 0;
  const raisePct = model.raisePctOfBudget ?? 100;

  return (
    <section id="sec-funding" className="nv-story-band nv-band-mist">
      <div className="nv-film-wrap">
        <div className="nv-funding-split">
          <div>
            <span className="nv-zone-kicker">Funding Mix</span>
            <h2 className="nv-story-h2">Who is funding the film?</h2>
            <p className="nv-story-sub">
              {model.projectBudget
                ? `Only ${formatFilmINR(model.capitalSought)} is open to investors. Promoter figures include deferred crew/vendor payments postponed until revenue — not verified bank cash.`
                : `Target raise: ${formatFilmINR(model.capitalSought)}; secured funds and escrow are unconfirmed.`}
            </p>
          </div>

          <div ref={ref}>
            <div className="nv-funding-bar-track" role="img" aria-label="Funding breakdown between declared promoter stake with deferred payments and external target">
              {model.promoterShare > 0 && promoPct > 0 && (
                <div
                  className="nv-fb-seg promoter"
                  style={{ width: visible ? `${promoPct}%` : '0%' }}
                >
                  {formatFilmINR(model.promoterShare)} Promoter &amp; Deferred ({promoPct}%)
                </div>
              )}
              <div
                className="nv-fb-seg external"
                style={{ width: visible ? `${raisePct}%` : '0%' }}
              >
                {formatFilmINR(model.capitalSought)} External Goal ({raisePct}%)
              </div>
            </div>

            <div className="nv-funding-notes">
              {model.promoterShare > 0 && (
                <div>
                  <strong style={{ color: 'var(--text-main)' }}>Declared Stake:</strong> Includes deferred fees; not audited cash.
                </div>
              )}
              <div>
                <strong style={{ color: 'var(--accent-blue)' }}>Target Status:</strong> Unsecured; escrow account unconfirmed on file.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
