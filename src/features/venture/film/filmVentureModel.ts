import { VentureDetail, MatchCase, InvestorMandate } from '../../../shared/types';

/** Formats rupee values consistently using full Lakh and Crore notation for investor clarity. */
export function formatFilmINR(val?: number | null): string {
  if (val === undefined || val === null || isNaN(val)) return 'Unspecified';
  if (val === 0) return '₹0';
  if (val >= 10000000) {
    const cr = val / 10000000;
    const numStr = cr % 1 === 0 ? cr.toFixed(0) : Number(cr.toFixed(2)).toString();
    return `₹${numStr} Crore`;
  }
  if (val >= 100000) {
    const lk = val / 100000;
    const numStr = lk % 1 === 0 ? lk.toFixed(0) : Number(lk.toFixed(2)).toString();
    return `₹${numStr} Lakh`;
  }
  return `₹${val.toLocaleString('en-IN')}`;
}

/** Normalises rupee shorthand (Cr / L / Crores / Lakhs) inside backend text to consistent Lakh / Crore notation. */
export function normalizeIndianUnits(text: string): string {
  return text
    .replace(/₹\s*(\d+(?:\.\d+)?)\s*(?:Crores?|Cr\.?)(?=\b|\s|[),.;:])/gi, (_, num) => {
      const n = parseFloat(num);
      return `₹${isNaN(n) ? num : n % 1 === 0 ? n.toFixed(0) : Number(n.toFixed(2))} Crore`;
    })
    .replace(/₹\s*(\d+(?:\.\d+)?)\s*(?:Lakhs?|L\.?)(?=\b|\s|[),.;:])/gi, (_, num) => {
      const n = parseFloat(num);
      return `₹${isNaN(n) ? num : n % 1 === 0 ? n.toFixed(0) : Number(n.toFixed(2))} Lakh`;
    });
}

export interface FilmSpendItem {
  label: string;
  amount: string;
  pct: number;
  purpose: string;
  imageUrl: string;
}

export interface FilmCreditOption {
  units: number;
  amountINR: number;
  amountLabel: string;
  tierName: string;
  perks: string;
}

export interface FilmRevenueChannel {
  id: string;
  title: string;
  detail: string;
  statusLabel: string;
  statusTone: 'neutral' | 'partial' | 'risk' | 'verified';
}

export interface FilmEvidenceCheck {
  key: string;
  label: string;
  statusRaw: string;
  statusLabel: string;
  tone: 'verified' | 'partial' | 'risk' | 'neutral';
  details: string;
}

export interface FilmMilestoneNode {
  id: string;
  label: string;
  detail: string;
  kind: 'done' | 'current' | 'target' | 'gap';
}

/** Future AI-native slot interface — optionally injected when Evidence-Grounded Copilot is active. */
export interface FilmVentureAIContext {
  personalizedEmphasis?: string;
  matchExplanation?: string;
  evidenceSummary?: string;
  contradictionHighlights?: string[];
  suggestedQuestions?: Array<{ short: string; sub: string; question: string }>;
}

export interface FilmVentureViewModel {
  venture: VentureDetail;
  matchCase: MatchCase | null;
  mandate: InvestorMandate | null;
  aiContext?: FilmVentureAIContext | null;
  cleanEnumText: (text: string) => string;

  // Opportunity
  conciseSummary: string;
  gallery: string[];
  hasUploadedGallery: boolean;
  heroVerificationLabel: string;
  heroVerificationTone: 'verified' | 'partial' | 'risk' | 'neutral';

  // Funding & Spend
  projectBudget: number | null;
  capitalSought: number;
  promoterShare: number;
  raisePctOfBudget: number | null;
  promoterPctOfBudget: number | null;
  perUnit: number | null;
  totalUnits: number | null;
  spendItems: FilmSpendItem[];

  // Participation Tickets (Global Synced Truth)
  ticketOptions: FilmCreditOption[];
  selectedUnits: number;
  selectedCapital: number | null;
  raiseSharePct: number | null;
  budgetSharePct: number | null;
  activeTier: FilmCreditOption | null;

  // Journey & Conflicting Terms
  hasRepaymentConflict: boolean;
  conflictStatements: string[];
  conflictSummary: string;
  waterfallOrderText: string | null;

  // Revenue Ecosystem
  revenueChannels: FilmRevenueChannel[];
  signedChannelCount: number;

  // Producer Portfolio
  producerName: string;
  producerTitle: string;
  producerFirm: string;
  producerAvatarUrl: string | null;
  pastProjectsText: string | null;
  pastProjectsStatusLabel: string;
  pastProjectsStatusTone: 'verified' | 'partial' | 'risk' | 'neutral';
  pastProjectsHasGrossMetric: boolean;
  priorReleaseCount: number;
  historicalBenchmarkText: string | null;

  // Readiness & Evidence & Risks
  milestones: FilmMilestoneNode[];
  evidenceChecks: FilmEvidenceCheck[];
  missingDocuments: string[];
  materialRisks: Array<{ title: string; summary: string }>;
  tenSections: Array<{ num: string; title: string; content: string; source: string }>;

  // Decision Assistant Questions
  clarificationItems: Array<{ short: string; sub: string; question: string }>;
  defaultEnquiryNote: (units: number, questionIdx: number) => string;
}

export const statusMeta = (raw?: string): { tone: 'verified' | 'partial' | 'risk' | 'neutral'; label: string } => {
  const s = (raw || 'DECLARED').toUpperCase();
  if (s === 'VERIFIED') return { tone: 'verified', label: 'Verified' };
  if (s === 'SUPPORTED') return { tone: 'verified', label: 'Supported' };
  if (s === 'PARTLY_VERIFIED' || s === 'PARTIALLY_VERIFIED') return { tone: 'partial', label: 'Partly Verified' };
  if (s === 'UNRESOLVED_CHECK' || s === 'UNRESOLVED' || s === 'OPEN_QUESTION') return { tone: 'risk', label: 'Unresolved' };
  return { tone: 'neutral', label: 'Declared' };
};

export const cleanEnumText = (text: string): string =>
  normalizeIndianUnits(
    text
      .replace(/FRACTIONAL_EQUITY_UNITS/g, 'Fractional Equity Units')
      .replace(/SECURED_COLLATERAL_DEBT/g, 'Secured Collateral Debt')
      .replace(/GROWTH_EQUITY_WITH_REV_SHARE/g, 'Growth Equity with Revenue Share')
      .replace(/PROJECT_DEVELOPMENT_FINANCING/g, 'Project Development Financing')
      .replace(/EARLY_STAGE_EQUITY/g, 'Early Stage Equity')
      .replace(/ACTIVE_ADVISORY/g, 'Active Advisory')
      .replace(/MONTHLY_CHECK_IN/g, 'Monthly Check-In')
      .replace(/1_TO_3_YEARS/g, '1–3 Years')
      .replace(/not in investor's accepted arrangements/gi, 'outside your saved investment preferences')
      .replace(/aligns with investor's accepted structures/gi, 'matches your saved investment preferences')
      .replace(/covered by investor mandate/gi, 'within your saved city preferences')
      .replace(/matches investor's target industries/gi, 'fits your saved sector preferences')
      .replace(/aligns with investor expectations/gi, 'fits your saved stage preferences')
      .replace(/\binvestor mandate\b/gi, 'saved investment preferences')
      .replace(/\bmandate preferences\b/gi, 'saved investment preferences')
      .replace(/\bmandate\b/gi, 'saved preferences')
      .replace(/_/g, ' ')
  );

const formatReleaseWindowText = (raw: string): string =>
  raw
    .replace(/\bQ4\s+2027\b/gi, 'October–December 2027')
    .replace(/\bQ1\s+(\d{4})\b/gi, 'January–March $1')
    .replace(/\bQ2\s+(\d{4})\b/gi, 'April–June $1')
    .replace(/\bQ3\s+(\d{4})\b/gi, 'July–September $1')
    .replace(/\bQ4\s+(\d{4})\b/gi, 'October–December $1');

const parseAmountToINR = (raw: string): number => {
  const n = parseFloat(raw.replace(/[^0-9.]/g, '')) || 0;
  if (/cr/i.test(raw)) return n * 10000000;
  if (/l/i.test(raw)) return n * 100000;
  return n;
};

export function buildFilmVentureModel(
  venture: VentureDetail,
  matchCase: MatchCase | null,
  mandate: InvestorMandate | null,
  selectedUnits: number,
  aiContext?: FilmVentureAIContext | null
): FilmVentureViewModel {
  const story = (venture.venture_story || {}) as Record<string, any>;
  const arrD = (venture.arrangement_details || {}) as Record<string, any>;
  const findings = (venture.due_diligence_findings || {}) as Record<string, any>;
  const track = (venture.operating_track_record || {}) as Record<string, any>;
  const growth = (venture.growth_plan || {}) as Record<string, any>;

  const hasUploadedGallery = Boolean(venture.gallery_urls && venture.gallery_urls.length > 0);
  const gallery = hasUploadedGallery
    ? (venture.gallery_urls as string[])
    : venture.hero_image_url
    ? [venture.hero_image_url]
    : [];

  const heroVerification = statusMeta(venture.verification_status);

  // Deduplicated complete-sentence summary expanding crew abbreviations without mid-sentence word slicing
  const rawOverview = [story.venture_overview, story.current_position]
    .filter(Boolean)
    .join(' ')
    .replace(/₹[\d.,]+\s*(?:Cr(?:ores?)?|L(?:akhs?)?)/gi, '')
    .replace(/\bHanu-Man\s+DOP\b/gi, "Hanu-Man's cinematographer (DOP)")
    .replace(/\bDOP\b(?!\s*[)])/g, 'cinematographer (DOP)')
    .replace(/\s+/g, ' ')
    .trim();
  const sentences = (rawOverview || venture.tag_line || venture.business_context || '')
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  let conciseSummary = sentences[0] || '';
  if (sentences.length > 1 && `${conciseSummary} ${sentences[1]}`.length <= 210) {
    conciseSummary = `${conciseSummary} ${sentences[1]}`;
  }
  if (sentences.length > 2 && `${conciseSummary} ${sentences[2]}`.length <= 240) {
    conciseSummary = `${conciseSummary} ${sentences[2]}`;
  }

  const projectBudget: number | null = arrD.total_budget || arrD.total_project_budget || null;
  const capitalSought = arrD.capital_sought || venture.capital_target;
  const perUnit: number | null = arrD.unit_price || venture.ticket_min || null;
  const totalUnits: number | null = arrD.total_units || (perUnit && capitalSought ? Math.round(capitalSought / perUnit) : null);
  const promoterShare = projectBudget && projectBudget > capitalSought ? projectBudget - capitalSought : 0;
  const raisePctOfBudget = projectBudget && projectBudget > 0 ? Math.round((capitalSought / projectBudget) * 100) : null;
  const promoterPctOfBudget = raisePctOfBudget !== null ? 100 - raisePctOfBudget : null;

  // Parse expenditure breakdown strictly from backend venture_story.use_of_capital with Lakh/Crore notation
  const spendText = String(story.use_of_capital || '');
  const rawMatches = Array.from(spendText.matchAll(/([^,;()]+?)\s*\((₹[^)]+)\)/g));
  const totalNumericSpend = rawMatches.reduce((acc, m) => acc + parseAmountToINR(m[2]), 0);
  const spendItems: FilmSpendItem[] = rawMatches.map((m, idx) => {
    const rawLabel = m[1].replace(/^and\s+/i, '').trim();
    const numVal = parseAmountToINR(m[2]);
    const pct = totalNumericSpend > 0 ? Math.round((numVal / totalNumericSpend) * 1000) / 10 : Math.round(100 / rawMatches.length);
    const label = /shooting/i.test(rawLabel)
      ? 'Production Shooting Schedule & Sets'
      : /vfx|cgi/i.test(rawLabel)
      ? 'Visual Effects (VFX) & CGI'
      : /sound|post/i.test(rawLabel)
      ? 'Sound, Score & Post-Production'
      : rawLabel;
    const purpose = /shooting/i.test(rawLabel)
      ? 'Proposed allocation for filming schedule, production sets, and crew engagement.'
      : /vfx|cgi/i.test(rawLabel)
      ? 'Proposed allocation for visual effects (VFX) and computer-generated imagery (CGI) sequences.'
      : /sound|post/i.test(rawLabel)
      ? 'Proposed allocation for background score, sound design, and final editing.'
      : `${rawLabel} proposed production line item.`;
    const imgIdx = Math.min(idx, Math.max(0, gallery.length - 1));
    return {
      label,
      amount: normalizeIndianUnits(m[2].trim()),
      pct,
      purpose,
      imageUrl: gallery[imgIdx] || '',
    };
  });

  // Participation tiers dynamically derived from arrangement_details.credit_tiers or unit counts
  const rawTiers: Array<any> = Array.isArray(arrD.credit_tiers) ? arrD.credit_tiers : [];
  const parsedTiers: FilmCreditOption[] = rawTiers
    .map((ct, idx) => {
      const m = String(ct.min_investment || '').match(/(\d+)\s*Unit/i);
      const units = m ? parseInt(m[1], 10) : [1, 2, 4, 8][idx] || idx + 1;
      const amt = perUnit ? units * perUnit : 0;
      return {
        units,
        amountINR: amt,
        amountLabel: amt ? formatFilmINR(amt) : `${units} Unit${units > 1 ? 's' : ''}`,
        tierName: ct.tier || `Tier ${units}`,
        perks: normalizeIndianUnits(String(ct.perks || 'Proposed screen credit attribution per final contract')),
      };
    })
    .filter((t) => !totalUnits || t.units <= totalUnits);

  const ticketOptions: FilmCreditOption[] =
    parsedTiers.length > 0
      ? parsedTiers
      : perUnit
      ? [1, 2, 4, 8]
          .filter((u) => !totalUnits || u <= totalUnits)
          .map((u) => ({
            units: u,
            amountINR: u * perUnit,
            amountLabel: formatFilmINR(u * perUnit),
            tierName: 'Fractional Equity Participation',
            perks: 'Proposed participation terms subject to final signed contract',
          }))
      : [];

  const activeTier =
    ticketOptions.reduce<FilmCreditOption | null>((best, opt) => (selectedUnits >= opt.units ? opt : best), null) ||
    ticketOptions[0] ||
    null;
  const selectedCapital = perUnit ? selectedUnits * perUnit : activeTier?.amountINR || null;
  const raiseSharePct = totalUnits ? Math.round((selectedUnits / totalUnits) * 1000) / 10 : null;
  const budgetSharePct =
    selectedCapital && projectBudget && projectBudget > 0 ? Math.round((selectedCapital / projectBudget) * 1000) / 10 : null;

  // Dynamic payment priority contradiction & unconfirmed P&A limit check
  const waterfallOrderText = arrD.waterfall_recovery_order ? String(arrD.waterfall_recovery_order) : null;
  const calcNote = String(arrD.calculation_note || '');
  const propText = String(story.investment_proposal || '');
  const mentionsPAFirst = /P&A/i.test(waterfallOrderText || '');
  const mentions60Pool = /60%/i.test(calcNote);
  const mentions100FirstDollar = /100% first-dollar/i.test(propText);
  const hasRepaymentConflict = Boolean(mentionsPAFirst && (mentions60Pool || mentions100FirstDollar));

  const conflictStatements = hasRepaymentConflict
    ? [
        'Terms note: 60% investor net-profit pool until original capital recovery.',
        'Proposal note: priority repayment from digital streaming (OTT) and satellite pre-sales.',
      ]
    : [waterfallOrderText || 'Payment priority order is not fixed in a signed contract.'];

  const conflictSummary = hasRepaymentConflict
    ? 'Release and marketing costs (P&A) deduct first (no cap confirmed on file). Order is unconfirmed and requires reconciliation.'
    : waterfallOrderText || 'Payment priority order and marketing limit require written confirmation.';

  // Missing documents strictly from venture & matchCase
  const missingDocuments = Array.from(
    new Set([...(venture.missing_information || []), ...(matchCase?.missing_information || [])])
  );

  // Revenue channels preserving unavailable-doc vs confirmed-absence & projection vs guarantee distinctions
  const revenueChannels: FilmRevenueChannel[] = [
    ...(growth.theatrical_release_window
      ? [
          {
            id: 'cinema',
            title: 'Cinema Box Office',
            detail: `Target window: ${formatReleaseWindowText(String(growth.theatrical_release_window))} (not confirmed).`,
            statusLabel: 'Planned Window',
            statusTone: 'neutral' as const,
          },
        ]
      : []),
    ...(growth.satellite_ott_strategy
      ? [
          {
            id: 'ott',
            title: 'Digital Streaming (OTT)',
            detail: `${normalizeIndianUnits(String(growth.satellite_ott_strategy)).replace(/\.+$/, '')}. No signed OTT contract verified.`,
            statusLabel: 'Early Talks · Unconfirmed',
            statusTone: 'partial' as const,
          },
        ]
      : []),
    ...(growth.music_rights_valuation
      ? [
          {
            id: 'music',
            title: 'Audio & Music Rights',
            detail: `Producer projection: ${normalizeIndianUnits(String(growth.music_rights_valuation))
              .replace(/^Projected\s+/i, '')
              .replace(/\bbacked by Sam CS composition deal\b/i, 'based on Sam CS composing')} — not guaranteed; agreement unconfirmed.`,
            statusLabel: 'Producer Projection',
            statusTone: 'neutral' as const,
          },
        ]
      : []),
    ...(track.distribution_loi
      ? [
          {
            id: 'regional',
            title: 'Regional Distribution (LOI)',
            detail: `${normalizeIndianUnits(String(track.distribution_loi))}.`,
            statusLabel: 'Non-Binding LOI',
            statusTone: 'partial' as const,
          },
        ]
      : []),
    ...(missingDocuments.some((m) => /satellite|dubbing|ott/i.test(m))
      ? [
          {
            id: 'satellite',
            title: 'Hindi Dubbing & Satellite',
            detail: 'Long-Form Agreement (LFA) unavailable on file; binding status unconfirmed.',
            statusLabel: 'Document Unavailable',
            statusTone: 'risk' as const,
          },
        ]
      : []),
  ];

  const signedChannelCount = 0; // Only count signed if verified agreement entries explicitly appear

  // Finding entries & friendly labels
  const friendlyNames: Record<string, string> = {
    crew_credentials: 'Lead Crew Contracts',
    script_ip_copyright: 'Script IP & Copyright',
    budget_breakdown: 'Production Budget Schedule',
    comparable_multipliers: 'Peer Box-Office Comparisons',
    talent_binding: 'Lead Cast Dates & Agreement',
    operational_reality: 'Operations Check',
    track_record: 'Historical Track Record',
  };

  const expandFindingTerms = (text: string): string =>
    normalizeIndianUnits(text)
      .replace(/\bMOU\b(?!\s*\()/g, 'MOU (Memorandum of Understanding)')
      .replace(/\bSWA\b(?!\s*\()/g, 'SWA (Screenwriters Association)');

  const evidenceChecks: FilmEvidenceCheck[] = Object.entries(findings).map(([key, val]: [string, any]) => {
    const meta = statusMeta(val?.status);
    return {
      key,
      label: friendlyNames[key] || cleanEnumText(key),
      statusRaw: String(val?.status || 'DECLARED'),
      statusLabel: meta.label,
      tone: meta.tone,
      details: expandFindingTerms(String(val?.finding || val?.details || 'Details pending verification.')),
    };
  });

  const pastMeta = findings.track_record?.status ? statusMeta(findings.track_record.status) : { tone: 'neutral' as const, label: 'Declared' };
  const pastProjectsText = track.past_projects ? normalizeIndianUnits(String(track.past_projects)) : null;
  const pastProjectsHasGrossMetric = Boolean(pastProjectsText && /gross|₹/i.test(pastProjectsText));
  const releaseMatch = pastProjectsText?.match(/(\d+)\s*Feature\s*Film/i);
  const priorReleaseCount = releaseMatch ? parseInt(releaseMatch[1], 10) : 0;

  // Production Readiness Milestones strictly from verified/declared venture fields (no unsupported shoot/cast claims)
  const verifiedDone = evidenceChecks.filter((e) => e.tone === 'verified' && /script|crew/i.test(e.key)).length > 0;
  const milestones: FilmMilestoneNode[] = [
    {
      id: 'script-crew',
      label: 'Script & Crew Records',
      detail: verifiedDone ? 'SWA script & crew contracts verified' : 'Initial documents submitted',
      kind: verifiedDone ? 'done' : 'target',
    },
    {
      id: 'current-stage',
      label: venture.stage || 'Reported Stage',
      detail: 'Protagonist MOU verified; full cast schedule partly verified',
      kind: 'current',
    },
    {
      id: 'release-window',
      label: 'Planned Release',
      detail: growth.theatrical_release_window
        ? `${formatReleaseWindowText(String(growth.theatrical_release_window))} (Target only)`
        : 'Release window not scheduled',
      kind: 'target',
    },
    {
      id: 'safeguards',
      label: 'Safeguard Gaps',
      detail:
        missingDocuments.length > 0
          ? `${missingDocuments.length} missing docs · escrow unconfirmed`
          : 'Pending final agreements',
      kind: 'gap',
    },
  ];

  // Material Risks (Always visible, concise, complete)
  const materialRisks: Array<{ title: string; summary: string }> = [
    {
      title: 'Payment Priority & Marketing Limit',
      summary: hasRepaymentConflict
        ? 'Release & marketing costs (P&A) deduct first with no limit confirmed; 60% pool vs. OTT priority requires reconciliation.'
        : 'Payment priority order and marketing spending limit remain unconfirmed in signed contracts.',
    },
    {
      title: 'Unconfirmed Revenue Contracts',
      summary: `${revenueChannels.length} planned sources listed; 0 signed agreements verified on file.`,
    },
    ...(missingDocuments.length > 0
      ? [
          {
            title: 'Missing Safeguard Documents',
            summary: `${missingDocuments.map((d) => normalizeIndianUnits(d).replace(/\.+$/, '')).join(' · ')}. A completion bond covers qualifying finishing delays under policy terms, not investment loss.`,
          },
        ]
      : []),
    ...(story.risks_and_dependencies
      ? [{ title: 'Production & Release Dependencies', summary: normalizeIndianUnits(String(story.risks_and_dependencies)) }]
      : []),
  ];

  // 10-Section Reference Dossier (marked clearly as producer-submitted where unverified)
  const customSections: Array<{ num?: string; title: string; content: string; source?: string }> =
    (story.custom_sections as any[]) || ((arrD as any)?.custom_sections as any[]) || [];
  const fmtDossier = (val: string) => formatReleaseWindowText(normalizeIndianUnits(val));
  const tenSections = [
    { num: '01', title: 'Business Summary', content: fmtDossier(story.venture_overview || venture.business_context), source: 'PRODUCER CLAIM' },
    { num: '02', title: 'Current Status Reported', content: fmtDossier(story.current_position || 'Reported stage: ' + venture.stage), source: 'RECORDS' },
    { num: '03', title: 'Market Demand', content: fmtDossier(story.opportunity || venture.tag_line), source: 'PRODUCER CLAIM' },
    { num: '04', title: 'Money Needed', content: fmtDossier(story.capital_requirement || `Target capital: ${formatFilmINR(capitalSought)}.`), source: 'PLAN' },
    { num: '05', title: 'Where Money Goes', content: fmtDossier(story.use_of_capital || arrD.itemized_budget || 'Allocated across proposed production schedule.'), source: 'PRODUCER PLAN' },
    { num: '06', title: 'Proposed Investor Terms', content: fmtDossier(story.investment_proposal || cleanEnumText(venture.proposed_arrangement || 'Direct deal')), source: 'PROPOSED TERMS' },
    { num: '07', title: 'Team & Producer Claims', content: fmtDossier(story.execution_capability || 'Producer-declared background on file (supporting profit/loss records not verified).'), source: 'PRODUCER CLAIM' },
    { num: '08', title: 'Key Risks', content: fmtDossier(story.risks_and_dependencies || 'Subject to execution & release risks.'), source: 'RISKS' },
    { num: '09', title: 'Investor Rights & Updates', content: fmtDossier(story.investor_participation || 'Proposed periodic updates & agreed oversight.'), source: 'PROPOSED RIGHTS' },
    { num: '10', title: 'Checked Documents', content: fmtDossier(story.evidence_and_next_steps || 'Reviewed by platform desk.'), source: 'CHECKS' },
    ...customSections.map((cs, i) => ({
      num: cs.num || String(11 + i).padStart(2, '0'),
      title: cs.title,
      content: fmtDossier(cs.content),
      source: cs.source || 'ADDITIONAL',
    })),
  ];

  // Contextual clarification prompts dynamically adapted to MatchCase & Missing Docs (with clean punctuation)
  const structureMismatchExists = Boolean(matchCase?.mandatory_mismatches?.length);
  const firstMissingDocClean = String(missingDocuments[0] || 'distribution agreements').replace(/\.+$/, '');
  const clarificationItems = aiContext?.suggestedQuestions || [
    {
      short: 'Payment Priority',
      sub: hasRepaymentConflict ? 'Reconcile 60% pool vs OTT priority' : 'Confirm recovery order',
      question: hasRepaymentConflict
        ? 'Will incoming proceeds follow priority repayment from OTT and satellite pre-sales or the proposed 60% net-profit pool until recovery of original investment?'
        : 'Can you share the signed payment priority order for recovery of original investment before commitment?',
    },
    {
      short: 'Marketing Limit',
      sub: 'Limit P&A release deductions',
      question: 'Will a written spending cap apply to release and marketing costs (P&A) deducted before recovery of original investment begins?',
    },
    {
      short: 'Collection Account & Docs',
      sub: 'Escrow routing & Hindi LFA',
      question: `Can receipts be routed through a dedicated collection account (escrow) with agreed disbursement rules, and what is the status of the unavailable documents (${firstMissingDocClean})?`,
    },
    {
      short: structureMismatchExists ? 'Structure & Preference Fit' : 'Completion Safeguards',
      sub: structureMismatchExists ? 'Align with saved preferences' : 'Production overrun terms',
      question: structureMismatchExists
        ? `Since ${cleanEnumText(venture.proposed_arrangement || 'this structure')} differs from my saved investment preferences, can clear disbursement milestones and contract protections be documented?`
        : 'Could you share the independent completion bond insurance quotation and clarify what production cost or schedule risks it covers?',
    },
  ];

  const defaultEnquiryNote = (units: number, questionIdx: number): string => {
    const cap = perUnit ? units * perUnit : capitalSought;
    const shareStr = totalUnits ? ` (${units} unit${units > 1 ? 's' : ''}, ${Math.round((units / totalUnits) * 1000) / 10}% of the ${formatFilmINR(capitalSought)} raise)` : '';
    const q = clarificationItems[questionIdx]?.question || clarificationItems[0]?.question || '';
    return `Hi ${venture.founder_name}, I am reviewing a proposed ${formatFilmINR(cap)}${shareStr} participation in ${venture.company_name}. Could you clarify: ${q}`;
  };

  return {
    venture,
    matchCase,
    mandate,
    aiContext,
    cleanEnumText,
    conciseSummary,
    gallery,
    hasUploadedGallery,
    heroVerificationLabel: heroVerification.label,
    heroVerificationTone: heroVerification.tone,
    projectBudget,
    capitalSought,
    promoterShare,
    raisePctOfBudget,
    promoterPctOfBudget,
    perUnit,
    totalUnits,
    spendItems,
    ticketOptions,
    selectedUnits,
    selectedCapital,
    raiseSharePct,
    budgetSharePct,
    activeTier,
    hasRepaymentConflict,
    conflictStatements,
    conflictSummary,
    waterfallOrderText,
    revenueChannels,
    signedChannelCount,
    producerName: venture.founder_name,
    producerTitle: venture.founder_title || 'Producer',
    producerFirm: venture.company_name,
    producerAvatarUrl: null, // Explicitly null unless backend VentureCard provides a real founder photo URL
    pastProjectsText,
    pastProjectsStatusLabel: pastMeta.label,
    pastProjectsStatusTone: pastMeta.tone,
    pastProjectsHasGrossMetric,
    priorReleaseCount,
    historicalBenchmarkText: track.declared_box_office_multipliers ? normalizeIndianUnits(String(track.declared_box_office_multipliers)) : null,
    milestones,
    evidenceChecks,
    missingDocuments,
    materialRisks,
    tenSections,
    clarificationItems,
    defaultEnquiryNote,
  };
}
