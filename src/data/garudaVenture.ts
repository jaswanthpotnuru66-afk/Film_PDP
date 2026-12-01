import { InvestorMandate, MatchCase, User, VentureDetail } from '../shared/types';

export const GARUDA_VENTURE: VentureDetail = {
  id: 'ven-film-01',
  founder_id: 'usr-founder-film',
  founder_name: 'Raghavendra Rao',
  founder_title: 'Managing Producer & Director',
  company_name: "Vayuputra Productions - 'Garuda'",
  tag_line: 'Pan-Indian mythological action feature film seeking fractional equity co-producers.',
  business_context:
    'A high-concept mythological fantasy action film budgeted at ₹12 Cr. Seeking ₹6 Cr through 24 fractional equity units (₹25 Lakhs per unit) with tiered producer screen credits, top-tier technical crew (Hanu-Man DOP, Sam CS), and structured OTT recovery.',
  sector: 'Film / Entertainment',
  location: 'Hyderabad & Bengaluru',
  stage: 'Pre-Production / Casting Locked',
  capital_target: 60000000,
  ticket_min: 2500000,
  ticket_max: 20000000,
  currency: 'INR',
  capital_structures: [
    'Fractional Equity Units',
    'Profit Participation',
    'Tiered Producer Credits',
  ],
  hero_image_url:
    'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=80',
  gallery_urls: [
    'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&w=1200&q=80',
  ],
  verification_status: 'PARTIALLY_VERIFIED',
  proposed_arrangement: 'FRACTIONAL_EQUITY_UNITS',
  arrangement_details: {
    structure_name: 'Fractional Equity Participation with Screen Credits',
    total_budget: 120000000,
    capital_sought: 60000000,
    unit_price: 2500000,
    total_units: 24,
    calculated_budget_contribution: '50.0% of ₹12 Cr total production budget',
    calculation_note:
      '50% funding contribution does NOT equate to 50% film IP ownership. Net theatrical & OTT profit split is 60% to investor pool until 100% capital recoupment, then 40% parity.',
    credit_tiers: [
      {
        tier: 'Associate Producer',
        min_investment: '₹25 Lakhs (1 Unit)',
        perks: 'Title credit, premiere passes, audio launch invite',
      },
      {
        tier: 'Co-Producer',
        min_investment: '₹50 Lakhs (2 Units)',
        perks: 'Separate title card, trailer launch on-stage, promotional attribution',
      },
      {
        tier: 'Presents / Special Partner',
        min_investment: '₹1 Crore (4 Units)',
        perks: 'Top-billed presentation credit on posters & digital assets',
      },
      {
        tier: 'Producer',
        min_investment: '₹2 Crores (8 Units)',
        perks: 'Main title producer billing alongside lead studio',
      },
    ],
    waterfall_recovery_order:
      '1. P&A costs -> 2. Investor Principal Recoupment (First Out) -> 3. Talent Backend Pool -> 4. Equity Profit Split',
  },
  operating_track_record: {
    past_projects: '2 Feature Films delivered (2021 & 2023), cumulative theatrical gross ₹42 Cr',
    declared_box_office_multipliers:
      '5x to 7x for comparable category films (Hanu-Man, Karthikeya 2)',
    declared_box_office_label: 'Historical Industry Benchmark (Not a Guaranteed Return)',
    distribution_loi:
      'Non-binding Letter of Intent received from 2 regional distributors for Nizam & Ceeded territories',
  },
  growth_plan: {
    theatrical_release_window: 'Q4 2027 (Diwali Festival Window)',
    satellite_ott_strategy:
      'Direct-to-digital pre-sale talks initiated with Zee5 & Prime Video post-first look teaser',
    music_rights_valuation:
      'Projected ₹2.5 Cr audio/music rights recovery backed by Sam CS composition deal',
  },
  due_diligence_findings: {
    crew_credentials: {
      status: 'VERIFIED',
      finding:
        'Cinematographer Shivendra (Hanu-Man) and Composer Sam CS formally contracted under signed agreements.',
    },
    script_ip_copyright: {
      status: 'VERIFIED',
      finding:
        'Script registered with Screenwriters Association (SWA); no prior encumbrances or title claims.',
    },
    budget_breakdown: {
      status: 'SUPPORTED',
      finding:
        'Itemized ₹12 Cr production budget validated against standard industry line-item rates.',
    },
    comparable_multipliers: {
      status: 'UNRESOLVED_CHECK',
      finding:
        '5x–7x multipliers are historical peer comparisons. Exact recovery depends entirely on theatrical footfalls and OTT contract pricing.',
    },
    talent_binding: {
      status: 'PARTLY_VERIFIED',
      finding:
        'Lead protagonist MOU signed with scheduling dates locked for July-October production schedule.',
    },
  },
  missing_information: [
    'Final binding Long-Form Agreement for Hindi dubbing satellite rights.',
    'Independent completion bond insurance quotation.',
  ],
  venture_story: {
    venture_overview:
      "Mythological action thriller 'Garuda' produced by Vayuputra Productions, Hyderabad. Pre-production locked with Hanu-Man DOP and Sam CS as music director.",
    current_position:
      'Script locked, primary cast signed, visual effects pre-visualization completed for 18 core action sequences.',
    opportunity:
      'Pan-Indian demand for visual folklore spectacles following the ₹300 Cr+ box office benchmarks of Hanu-Man and Kantara.',
    capital_requirement:
      '₹6.00 Crores external financing against ₹12.00 Crores total budget (₹6.00 Cr promoter commitment and vendor deferrals in place).',
    use_of_capital:
      'Production shooting schedule (₹3.8 Cr), VFX & CGI pipeline (₹1.8 Cr), Sound design & post-production (₹40 L).',
    investment_proposal:
      '24 fractional equity units at ₹25 Lakhs/unit. 100% first-dollar principal recoupment priority from OTT and satellite pre-sales, followed by 40% net theatrical profit share.',
    execution_capability:
      'Production house with 2 profitable regional releases, veteran VFX supervisors from Baahubali and Hanu-Man.',
    risks_and_dependencies:
      'Release window competition, VFX schedule overruns, and censor certification clearance.',
    investor_participation:
      'Tiered screen credits (Associate to Main Producer), quarterly audited line-item expense ledger, private screening access.',
    evidence_and_next_steps:
      'Script copyright and crew contracts verified. Platform review desk ready to facilitate intro upon proof of funds.',
  },
  version: 1,
  traction_metrics: [
    { label: 'Total Budget', value: '₹12.00 Cr', period: 'Production', status: 'BUDGET_LOCKED' },
    { label: 'Capital Sought', value: '₹6.00 Cr', period: '24 Units', status: 'FRACTIONAL_EQUITY' },
    { label: 'Unit Size', value: '₹25.00 Lakhs', period: 'Per Unit', status: 'VERIFIED' },
    {
      label: 'Peer Multiplier',
      value: '5x – 7x',
      period: 'Historical Comparison',
      status: 'BENCHMARK_ONLY',
    },
  ],
  diligence_brief: {
    business_model: {
      title: 'Theatrical & Digital Waterfall',
      status: 'SUPPORTED',
      description:
        'Multi-stream revenue from Digital OTT, Theatrical Box Office, Satellite broadcast, Music streaming, and Hindi dubbing rights.',
    },
    questions_for_founder: [
      'What happens if VFX post-production delays the release past the Diwali window?',
      'Is there an escrow account for investor funds released against milestone shoot schedules?',
    ],
  },
  custom_answers: {
    business_type: 'FILM_ENTERTAINMENT',
    proposed_arrangement: 'FRACTIONAL_EQUITY_UNITS',
  },
  created_at: '2026-01-12T00:00:00Z',
};

export const DEMO_INVESTOR_USER: User = {
  id: 'usr-investor-preview',
  email: 'investor@nivesha.in',
  full_name: 'Rohan Varma',
  role: 'INVESTOR',
  firm_or_company: 'Varma Capital Partners',
  title: 'Managing Partner',
  created_at: '2026-01-10T00:00:00Z',
};

export const DEMO_INVESTOR_MANDATE: InvestorMandate = {
  id: 'man-compatible-01',
  investor_id: 'usr-investor-preview',
  firm_name: 'Varma Capital Partners',
  target_sectors: ['Film / Entertainment', 'Manufacturing / Consumer Brand'],
  target_stages: ['Pre-Production / Casting Locked', 'Operating Business'],
  locations: ['Hyderabad', 'Bengaluru'],
  ticket_min: 500000,
  ticket_max: 50000000,
  currency: 'INR',
  acceptable_structures: ['Fractional Equity Units', 'Profit Participation'],
  accepted_arrangements: ['FRACTIONAL_EQUITY_UNITS'],
  preferences: {},
};

export const DEMO_MATCH_CASE: MatchCase = {
  id: 'mc-rohan-ven-film-01',
  venture_id: 'ven-film-01',
  mandate_id: 'man-compatible-01',
  venture_name: "Vayuputra Productions - 'Garuda'",
  investor_name: 'Rohan Varma',
  venture_version: 1,
  mandate_version: 1,
  outcome: 'POTENTIALLY_SUITABLE',
  compatibility_reasons: [
    'Sector fits your saved preferences: Film / Entertainment',
    'Location covered: Hyderabad & Bengaluru',
    'Ticket range ₹25 Lakh – ₹2 Crore fits within your ₹5 Lakh – ₹5 Crore range',
  ],
  mandatory_mismatches: [],
  trade_offs: [
    'Theatrical & OTT pre-sales are still in discussion; non-binding distribution LOIs only.',
  ],
  missing_information: [
    'Final binding Long-Form Agreement for Hindi dubbing satellite rights.',
    'Independent completion bond insurance quotation.',
  ],
  rule_results: [],
  review_stage: 'APPROVED_FOR_FACILITATION',
  created_at: '2026-01-15T00:00:00Z',
  updated_at: '2026-01-15T00:00:00Z',
};
