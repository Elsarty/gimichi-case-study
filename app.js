/* ==========================================================================
   Gimichi LLC — Hypothetical Pre-Launch Case Study Controller
   Binds 8 Executive KPIs, Reconciled Two-Part Valuation Bridge (Operating DCF EV
   vs. Exit-Only Founder Return), Undiscounted & Discounted (@ Nominal Ke) Unit
   Economics, 7Y Operating Chart, 84M Cash J-Curve, Multi-Scenario Matrix,
   5x5 Operating EV Grid, 5-Driver Stress Tests, and Model Previews strictly
   to metrics_locked.json using ROUND_HALF_UP formatting parity.
   ========================================================================== */

(function () {
  'use strict';

  const CONTACT_EMAIL = 'bassemelsarty@gmail.com';

  const SCENARIO_META = {
    downside: { label: 'Downside', badge: 'DOWNSIDE CASE' },
    base: { label: 'Base', badge: 'BASE CASE' },
    upside: { label: 'Upside', badge: 'UPSIDE CASE' }
  };

  const SCENARIO_ORDER = ['downside', 'base', 'upside'];

  function buildSheetRoles(data) {
    const s = data.settings_and_macro_assumptions;
    const rfStr = fmtPct(s.capm_risk_free_rate_rf, 3);
    const keStr = fmtPct(s.nominal_cost_of_equity_wacc, 2);
    const erpStr = fmtPct(s.capm_incremental_erp, 2);
    const betaStr = roundHalfUp(Math.abs(Number(s.capm_equity_beta)), 2).toFixed(2);
    const multStr = fmtMultiple(s.exit_ebitda_multiple, 1);
    return {
      Settings:
        `Dec 28, 2026 CBE & Egyptian statutory headline anchors, CPI glide path (14.3% to 8.5%), CAPM Cost of Equity (${rfStr} CBE 3Y Fixed-Coupon T-Bond ISIN EGBGR07431F2, ${betaStr} beta, ${erpStr} ERP -> ${keStr} Ke), 10.5M EGP Paid-In Capital, ${multStr} exit EBITDA, 22.5% CIT (April settlement + 5-yr FIFO NOL), IFRIC 21 / IAS 37 + Law 155/2026 deductible 0.25% UHI, Jan 1, 2027 19.25% SI (19,300 EGP/mo cap on gross salaries), and 500,000 EGP cash floor`,
      Projections:
        'Active scenario selector and master commercial drivers: 20 founding brands live on Day 1, curated brand cap, VAT-exclusive AOV (1,400 EGP Base), 12.50% take rate, 95 EGP 3PL tariff, assumed combined doorstep & 14-day return rate (covering Law 181/2018 rights), operating, CapEx, and NWC parameters',
      Revenue:
        `84-month bottom-up marketplace funnel starting with 20 pre-onboarded founding brands in M1, unrounded brand/buyer cohort stocks, assumed combined doorstep & 14-day return reversals (covering Law 181/2018 rights), IFRS 15 pure net agent revenue (12.50% commission + setup fee), and Undiscounted + Discounted (@ ${keStr} Ke) LTV/CAC unit economics`,
      COGS:
        'Direct variable order costs covering brand onboarding, reverse logistics on returned orders (95 EGP Y1 3PL tariff), and card gateway fees (2.5% x 25% card share), excluding pass-through 3PL delivery under IFRS 15',
      OPEX:
        'Monthly operating expenses covering realistic 2027 Cairo gross payroll, paid/organic marketing, scaling Cloud/AI compute, per-seat SaaS, legal & audit, office rent, telecom, and IFRIC 21 / IAS 37 + Law 155/2026 deductible 0.25% UHI solidarity contribution modeled above EBITDA',
      'Team & Salaries':
        'Realistic 2027 Cairo role-level gross monthly payroll (12 to 18 FTE in Base), Jan 1, 2027 statutory employer social insurance (19.25% capped at 19,300 EGP/mo wage ceiling), 5% private medical benefits, Phase 6 Giza UHI ministerial-decree note, and CPI-linked annual step-ups',
      'CAPEX & WC':
        'Real Balance Sheet marketplace working capital (6-day 3PL COD receivables, 10-day brand settlement payables, 18-day ex-CIT OpEx accruals, explicit April 30 annual Corporate Income Tax Payable), 36-month hardware refresh, phased platform CapEx, and straight-line cohort D&A',
      'FS-Month':
        '84-month integrated Income Statement (deductible 0.25% UHI in OPEX + 5-year FIFO NOL CIT), Balance Sheet (April CIT Payable), IAS 7 Cash Flow Statement (CFO/CFI/CFF), and 28.0% uncommitted Downside funding-gap plug maintaining the 500,000 EGP cash floor',
      'FS-Annual':
        '7-year integrated annual statements, reconciled Section A Operating DCF EV vs. Section B Exit-Only Investor NPV/IRR/Nominal & Real MOIC (deducting FY2033 CIT Payable as debt-like), Gordon Growth cross-check, 5x5 Ke x Exit Multiple Operating EV grid, and 5-row scenario-safe Operating-Driver Sensitivity Table',
      'Scenario Analysis':
        'Three-case driver control matrix (Downside, Base, Upside) with live active-scenario readouts and static side-by-side 3-case reference snapshot including the 28.0% uncommitted Downside funding-gap plug'
    };
  }

  const GALLERY_TAGS = {
    'FS_Annual.png': '01 · 7Y FINANCIAL STATEMENTS, DCF EV & SENSITIVITIES',
    'Revenue_Engine.png': '02 · Y1 MONTHLY FUNNEL & DUAL LTV / CAC',
    'Scenario_Analysis.png': '03 · MULTI-SCENARIO MATRIX & FUNDING-GAP PLUG',
    'CAPEX_WC.png': '04 · WORKING CAPITAL, APRIL CIT & COHORT D&A'
  };

  const state = {
    data: null,
    scenario: 'base',
    galleryItems: [],
    lightboxIndex: 0,
    lightboxZoomed: false,
    charts: {
      revenueEbitda: null,
      cashJCurve: null
    }
  };

  /* Formatters (ROUND_HALF_UP matching Excel #,##0 / 0.00% display) */
  function roundHalfUp(absVal, decimals = 0) {
    const factor = Math.pow(10, decimals);
    return Math.floor(absVal * factor + 0.5 + 1e-9) / factor;
  }

  function fmtEGP(val, decimals = 0) {
    if (val === null || val === undefined || Number.isNaN(Number(val))) return '—';
    const num = Number(val);
    const roundedAbs = roundHalfUp(Math.abs(num), decimals);
    const isNeg = num < 0 && roundedAbs > 0;
    const absFormatted = roundedAbs.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
    return isNeg ? `(${absFormatted}) EGP` : `${absFormatted} EGP`;
  }

  function fmtEGPCompact(val) {
    const num = Number(val);
    const abs = Math.abs(num);
    const isNeg = num < 0;
    let body = `${roundHalfUp(abs, 0).toFixed(0)} EGP`;
    if (abs >= 1e6) body = `${roundHalfUp(abs / 1e6, 1).toFixed(1)}M EGP`;
    else if (abs >= 1e3) body = `${roundHalfUp(abs / 1e3, 0).toFixed(0)}k EGP`;
    return isNeg ? `(${body})` : body;
  }

  function fmtInt(val) {
    if (val === null || val === undefined || Number.isNaN(Number(val))) return '—';
    return roundHalfUp(Math.abs(Number(val)), 0).toLocaleString('en-US', { maximumFractionDigits: 0 });
  }

  function fmtPct(val, decimals = 2) {
    if (val === null || val === undefined || Number.isNaN(Number(val))) return '—';
    const raw = Number(val) * 100;
    const rounded = roundHalfUp(Math.abs(raw), decimals);
    const str = `${rounded.toFixed(decimals)}%`;
    return raw < 0 && rounded > 0 ? `(${str})` : str;
  }

  function fmtMultiple(val, decimals = 2) {
    if (val === null || val === undefined || Number.isNaN(Number(val))) return '—';
    return `${roundHalfUp(Math.abs(Number(val)), decimals).toFixed(decimals)}x`;
  }

  function getScenarioData(uiKey) {
    const key = SCENARIO_ORDER.includes(uiKey) ? uiKey : 'base';
    return state.data.scenarios[key];
  }

  function syncScenarioButtons() {
    document.querySelectorAll('.scenario-btn').forEach((b) => {
      const active = b.dataset.scenario === state.scenario;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
  }

  /* Section 1: Hero Metadata & Expandable Model Structure */
  function renderHeroAndStructure(data) {
    const years = data.annual_years;
    const rangeLabel = `${years[0]}–${years[years.length - 1]}`;

    const curBadge = document.getElementById('hero-currency-badge');
    const horBadge = document.getElementById('hero-horizon-badge');
    const subEl = document.getElementById('hero-subtitle');

    if (curBadge) curBadge.textContent = `CURRENCY: ${data.currency}`;
    if (horBadge) horBadge.textContent = `${rangeLabel} · ${data.monthly_periods}M + ${data.annual_periods}Y`;
    if (subEl) {
      subEl.textContent =
        `Hypothetical Pre-Launch Financial Modeling Case Study · ${data.monthly_periods}-Month Operating & Valuation Model (${rangeLabel}, VAT-Exclusive Nominal ${data.currency})`;
    }

    const sheetRoles = buildSheetRoles(data);
    const accessKeEl = document.getElementById('access-ke-inline');
    if (accessKeEl) accessKeEl.textContent = fmtPct(data.settings_and_macro_assumptions.nominal_cost_of_equity_wacc, 2);

    const tbody = document.getElementById('structure-sheets-tbody');
    if (tbody) {
      tbody.innerHTML = data.sheet_names
        .map(
          (name, idx) => `
        <tr>
          <td class="num" style="text-align:left; color: var(--gold);">${String(idx + 1).padStart(2, '0')}</td>
          <td style="font-family: var(--font-mono); font-weight: 600; color: #F3F6FA;">${name}</td>
          <td style="color: var(--text-muted);">${sheetRoles[name] || 'Integrated Model Schedule'}</td>
        </tr>
      `
        )
        .join('');
    }
  }

  /* Section 2: 8 Executive KPIs + Reconciled Two-Part Bridge + Dual Unit Economics */
  function renderScenarioOutputs() {
    const data = state.data;
    const uiMeta = SCENARIO_META[state.scenario];
    const sc = getScenarioData(state.scenario);
    const k = sc.summary_kpis;
    const b = sc.valuation_bridge;
    const u = sc.unit_economics;
    const settings = data.settings_and_macro_assumptions;

    const ke = settings.nominal_cost_of_equity_wacc;
    const keStr = fmtPct(ke, 2);
    const multStr = fmtMultiple(settings.exit_ebitda_multiple, 1);
    const cpiDeflator = settings.cumulative_7y_cpi_deflator_incl_fy27.FY2033;

    const usesPlug = k.peak_funding_gap_facility_draw_egp > 0;
    const evPositive = b.operating_enterprise_value_egp >= 0;
    const npvPositive = b.exit_only_investor_npv_egp >= 0;
    const isWipeout = b.fy2033_exit_equity_proceeds_egp <= 0 && b.implied_founder_nominal_irr <= -0.9999;

    const evSub = evPositive
      ? `${fmtPct(b.terminal_value_share_of_ev, 1)} of EV from Terminal Value · Unlevered DCF EV`
      : `Negative Unlevered EV · PV Explicit FCFs: ${fmtEGPCompact(b.pv_explicit_unlevered_fcf_egp)}`;

    const irrNpvSub = isWipeout
      ? `0.00x Nominal · 0.00x Real MOIC · Limited-Liability Equity Wipeout`
      : `${fmtMultiple(b.investor_moic, 2)} Nominal · ${fmtMultiple(b.real_cpi_deflated_moic, 2)} Real MOIC · Reconciled to IRR Row`;

    const troughSub =
      k.months_at_cash_floor > 0
        ? `Floor Pinned M${k.trough_monthly_cash_month}–M${data.monthly_periods} (${k.months_at_cash_floor} mos) · Peak Plug: ${fmtEGP(k.peak_funding_gap_facility_draw_egp)}`
        : `Month ${k.trough_monthly_cash_month} · 0 EGP Funding-Gap Plug · Fully Self-Funded`;

    const kpis = [
      {
        label: 'Initial Paid-In Capital (t = 0)',
        value: fmtEGP(k.initial_paid_in_capital_egp),
        sub: usesPlug
          ? `100% Paid-In Capital · ${fmtPct(settings.funding_gap_facility_rate, 1)} Uncommitted Funding-Gap Plug`
          : '100% Paid-In Capital · 0 EGP Debt',
        tone: '',
        valClass: ''
      },
      {
        label: 'FY2033 Net Completed GMV',
        value: fmtEGP(k.fy2033_net_completed_gmv_egp),
        sub: `${fmtInt(k.fy2033_active_brands_eop)} Brands · ${fmtInt(k.fy2033_active_buyers_eop)} Buyers · ${fmtPct(k.fy2033_platform_order_share, 1)} Platform Share`,
        tone: 'kpi-card-accent',
        valClass: ''
      },
      {
        label: 'FY2033 Net Revenue (IFRS 15 Agent)',
        value: fmtEGP(k.fy2033_net_revenue_egp),
        sub: `Y1–Y7 CAGR: ${fmtPct(k.net_revenue_cagr_y1_y7, 2)} · FY2027: ${fmtEGP(k.fy2027_net_revenue_egp)}`,
        tone: 'kpi-card-accent',
        valClass: ''
      },
      {
        label: 'FY2033 EBITDA & Margin',
        value: fmtEGP(k.fy2033_ebitda_egp),
        sub: `EBITDA Margin: ${fmtPct(k.fy2033_ebitda_margin, 2)} (after 0.25% UHI) · GM: ${fmtPct(k.fy2033_gross_margin, 2)}`,
        tone: k.fy2033_ebitda_egp >= 0 ? 'kpi-card-emerald' : 'kpi-card-crimson',
        valClass: k.fy2033_ebitda_egp >= 0 ? 'is-positive' : 'is-negative'
      },
      {
        label: 'Cost of Equity & Exit Multiple',
        value: `${keStr} · ${multStr}`,
        sub: `CBE Dec 28, 2026 CAPM (${fmtPct(settings.capm_risk_free_rate_rf, 3)} Rf) · Exit ${multStr} FY33 EBITDA`,
        tone: '',
        valClass: 'is-gold'
      },
      {
        label: 'Operating DCF Enterprise Value',
        value: fmtEGP(b.operating_enterprise_value_egp),
        sub: evSub,
        tone: evPositive ? 'kpi-card-emerald' : 'kpi-card-crimson',
        valClass: evPositive ? 'is-positive' : 'is-negative'
      },
      {
        label: 'Exit-Only Investor NPV & Founder IRR',
        value: `${fmtEGP(b.exit_only_investor_npv_egp)} · ${fmtPct(b.implied_founder_nominal_irr, 2)}`,
        sub: irrNpvSub,
        tone: npvPositive ? 'kpi-card-emerald' : 'kpi-card-crimson',
        valClass: npvPositive ? 'is-positive' : 'is-negative'
      },
      {
        label: 'Trough Monthly Cash (M1–M84)',
        value: fmtEGP(k.trough_monthly_cash_egp),
        sub: troughSub,
        tone: usesPlug ? 'kpi-card-crimson' : 'kpi-card-emerald',
        valClass: usesPlug ? 'is-gold' : 'is-positive'
      }
    ];

    document.getElementById('kpi-grid').innerHTML = kpis
      .map(
        (item) => `
      <div class="kpi-card ${item.tone}">
        <span class="kpi-label">${item.label}</span>
        <div class="kpi-value ${item.valClass}">${item.value}</div>
        <div class="kpi-sub">${item.sub}</div>
      </div>
    `
      )
      .join('');

    // Two-Part Reconciled Valuation Bridge
    const pillEl = document.getElementById('bridge-scenario-pill');
    pillEl.textContent = uiMeta.badge;
    pillEl.className = `pill ${evPositive ? 'pill-gold' : 'pill-crimson'}`;

    const pvExitProceeds = b.fy2033_exit_equity_proceeds_egp / Math.pow(1 + ke, data.annual_periods);
    const citPayY7 = b.fy2033_ending_cit_payable_egp !== undefined
      ? b.fy2033_ending_cit_payable_egp
      : (sc.annual_balance_sheet_egp.corporate_income_tax_payable.FY2033 || 0);
    const exitFormulaNote = usesPlug
      ? `MAX(0, ${fmtEGPCompact(b.fy2033_terminal_value_undiscounted_egp)} + ${fmtEGPCompact(k.fy2033_ending_cash_egp)} − ${fmtEGPCompact(citPayY7)} CIT Pay. − ${fmtEGPCompact(k.fy2033_ending_funding_gap_facility_egp)} Plug)`
      : `TV (${fmtEGPCompact(b.fy2033_terminal_value_undiscounted_egp)}) + FY33 Cash (${fmtEGPCompact(k.fy2033_ending_cash_egp)}) − CIT Pay. (${fmtEGPCompact(citPayY7)})`;

    const bridgeRows = [
      { section: 'Section A — Unlevered Operating DCF Valuation (Firm / Enterprise Level)' },
      {
        label: 'PV of Explicit Unlevered FCFs (FY2027–FY2033)',
        basis: `Annual Unlevered FCF discounted @ ${keStr} Nominal Cost of Equity`,
        value: fmtEGP(b.pv_explicit_unlevered_fcf_egp),
        raw: b.pv_explicit_unlevered_fcf_egp,
        note: `FY2033 UFCF: ${fmtEGP(k.fy2033_unlevered_fcf_egp)}`,
        rowClass: ''
      },
      {
        label: `Undiscounted Terminal Value (${multStr} FY2033 EBITDA, Memo)`,
        basis: `${multStr} Exit Multiple × FY2033 EBITDA (${fmtEGP(k.fy2033_ebitda_egp)})`,
        value: fmtEGP(b.fy2033_terminal_value_undiscounted_egp),
        raw: b.fy2033_terminal_value_undiscounted_egp,
        note: 'Memo (Undiscounted)',
        rowClass: 'bridge-row-memo'
      },
      {
        label: `(+) PV of Terminal Value (@ ${keStr} Ke, 7 yrs)`,
        basis: `FY2033 Terminal Value discounted 7 periods @ ${keStr} Nominal Ke`,
        value: fmtEGP(b.pv_of_terminal_value_egp),
        raw: b.pv_of_terminal_value_egp,
        note: evPositive ? `${fmtPct(b.terminal_value_share_of_ev, 2)} of Operating EV` : 'PV of Exit Multiple',
        rowClass: ''
      },
      {
        label: '= Operating Enterprise Value (Unlevered DCF EV)',
        basis: 'PV of Explicit Y1–Y7 Unlevered FCFs + PV of Terminal Value',
        value: fmtEGP(b.operating_enterprise_value_egp),
        raw: b.operating_enterprise_value_egp,
        note: 'Unlevered Operating EV',
        rowClass: 'bridge-row-subtotal'
      },
      { section: 'Section B — Founder / 100%-Ownership Equity Return (Retained-Cash Exit-Only)' },
      {
        label: 'Exit Equity Proceeds (MAX(0, TV + FY33 Cash − CIT Payable − Plug))',
        basis: exitFormulaNote,
        value: fmtEGP(b.fy2033_exit_equity_proceeds_egp),
        raw: b.fy2033_exit_equity_proceeds_egp,
        note: isWipeout ? 'Limited-Liability Floor (0 EGP)' : 'Terminal Equity Payout (t = 7)',
        rowClass: ''
      },
      {
        label: `PV of Exit Proceeds (@ ${keStr} Ke, 7 yrs)`,
        basis: `Exit Equity Proceeds discounted 7 periods @ ${keStr} Nominal Ke`,
        value: fmtEGP(pvExitProceeds),
        raw: pvExitProceeds,
        note: 'PV of Terminal Equity Inflow',
        rowClass: ''
      },
      {
        label: `(-) Initial Paid-In Capital (${fmtEGP(b.initial_paid_in_capital_egp)})`,
        basis: 'Day-0 Paid-In Capital Outflow (100% Founder Equity, t = 0)',
        value: fmtEGP(-b.initial_paid_in_capital_egp),
        raw: -b.initial_paid_in_capital_egp,
        note: 'Initial Equity Outflow',
        rowClass: ''
      },
      {
        label: '= Exit-Only Investor NPV',
        basis: `PV of Exit Proceeds − Initial Paid-In Capital (100% Reconciled to IRR Row)`,
        value: fmtEGP(b.exit_only_investor_npv_egp),
        raw: b.exit_only_investor_npv_egp,
        note: isWipeout ? 'Full Equity Loss' : `Hurdle: ${keStr} Ke`,
        rowClass: npvPositive ? 'bridge-row-final' : 'bridge-row-final-neg'
      },
      {
        label: 'Implied Founder Nominal IRR / Nominal MOIC / Real MOIC',
        basis: `Nominal MOIC ÷ ${roundHalfUp(cpiDeflator, 4).toFixed(4)}x 7-Year Cumulative CPI Deflator`,
        value: `${fmtPct(b.implied_founder_nominal_irr, 2)} IRR`,
        raw: b.implied_founder_nominal_irr,
        note: `${fmtMultiple(b.investor_moic, 2)} Nominal · ${fmtMultiple(b.real_cpi_deflated_moic, 2)} Real MOIC`,
        rowClass: 'bridge-row-return'
      }
    ];

    document.getElementById('valuation-bridge-tbody').innerHTML = bridgeRows
      .map((row) => {
        if (row.section) {
          return `<tr class="bridge-section-row"><td colspan="4">${row.section}</td></tr>`;
        }
        const isFinal = row.rowClass.startsWith('bridge-row-final');
        const valClass = isFinal
          ? ''
          : row.raw < 0
            ? 'val-negative'
            : row.rowClass === 'bridge-row-subtotal'
              ? 'val-gold'
              : row.rowClass === 'bridge-row-return'
                ? row.raw >= ke
                  ? 'val-positive'
                  : 'val-negative'
                : '';
        return `
        <tr class="${row.rowClass}">
          <td>${row.label}</td>
          <td style="color: var(--text-muted);">${row.basis}</td>
          <td class="num ${valClass}">${row.value}</td>
          <td class="num" style="color: var(--text-muted);">${row.note}</td>
        </tr>
      `;
      })
      .join('');

    const gRangeStr = (b.implied_multiple_at_10pct_nominal_g && b.implied_multiple_at_12pct_nominal_g)
      ? `${fmtMultiple(b.implied_multiple_at_10pct_nominal_g, 2)}–${fmtMultiple(b.implied_multiple_at_12pct_nominal_g, 2)} (${fmtMultiple(b.implied_multiple_at_11pct_nominal_g, 2)} @ 11.0%)`
      : `${fmtMultiple(b.implied_multiple_at_11pct_nominal_g, 2)} @ 11.0%`;

    document.getElementById('bridge-footnote').innerHTML =
      `<strong>Methodology &amp; Cross-Check (${uiMeta.label}):</strong> 100% founder ownership, zero interim distributions, 0% yield on retained cash, end-of-year discounting, pre-personal capital gains tax (unlisted shares), pre-exit fees &amp; pre-trade NWC peg (FY2033 CIT Payable deducted as debt-like). ` +
      `Gordon Growth cross-check: ${multStr} FY2033 Exit EBITDA implies <strong>${fmtPct(b.implied_perpetual_nominal_growth_g, 2)}</strong> nominal / ` +
      `<strong>${fmtPct(b.implied_perpetual_real_growth_g, 2)}</strong> real perpetual growth under a constant ${keStr} nominal K<sub>e</sub> (post-2033 rate normalization lowers implied perpetual growth; 10%–12% nominal g implies ${gRangeStr}). ` +
      `Downside levered funding-gap plug (${fmtPct(settings.funding_gap_facility_rate, 1)} p.a.) is an illustrative liquidity diagnostic and is not directly comparable to unlevered Base/Upside metrics.`;

    // Dual Unit Economics Card (Undiscounted AND Discounted @ Nominal Ke)
    const ueKicker = document.getElementById('unit-econ-kicker');
    if (ueKicker) ueKicker.innerHTML = `COHORT UNIT ECONOMICS &middot; UNDISCOUNTED &amp; DISCOUNTED (@ ${keStr} K<sub>e</sub>)`;
    const thDiscPaid = document.getElementById('th-disc-paid-cac');
    if (thDiscPaid) thDiscPaid.textContent = `Disc. LTV / Paid CAC (@ ${keStr})`;

    const uePill = document.getElementById('unit-econ-scenario-pill');
    uePill.textContent = uiMeta.badge;
    uePill.className = `pill ${state.scenario === 'downside' ? 'pill-crimson' : state.scenario === 'upside' ? 'pill-emerald' : 'pill-gold'}`;

    const ueRows = [
      {
        cohort: 'Buyers (Demand Side)',
        paidCac: fmtEGP(u.paid_buyer_cac_y1_egp, 2),
        blendedCac: fmtEGP(u.blended_buyer_cac_y1_egp, 2),
        undiscRatio: fmtMultiple(u.buyer_ltv_to_paid_cac_undiscounted, 2),
        undiscLtv: fmtEGP(u.buyer_ltv_undiscounted_y1_egp, 2),
        discRatio: fmtMultiple(u.buyer_ltv_to_paid_cac_discounted, 2),
        discLtv: fmtEGP(u.buyer_ltv_discounted_y1_egp, 2),
        discBlended: fmtMultiple(u.buyer_ltv_to_blended_cac_discounted_y1, 2),
        undiscBlended: fmtMultiple(u.buyer_ltv_to_blended_cac_undiscounted_y1, 2),
        payback: `${roundHalfUp(u.buyer_paid_cac_payback_months, 2).toFixed(2)} mo`,
        healthy: u.buyer_ltv_to_paid_cac_discounted >= 3.0
      },
      {
        cohort: 'Sellers / Curated Brands (Supply Side)',
        paidCac: fmtEGP(u.paid_seller_cac_y1_egp, 2),
        blendedCac: fmtEGP(u.blended_seller_cac_y1_egp, 2),
        undiscRatio: fmtMultiple(u.seller_ltv_to_paid_cac_undiscounted, 2),
        undiscLtv: fmtEGP(u.seller_ltv_undiscounted_y1_egp, 2),
        discRatio: fmtMultiple(u.seller_ltv_to_paid_cac_discounted, 2),
        discLtv: fmtEGP(u.seller_ltv_discounted_y1_egp, 2),
        discBlended: fmtMultiple(u.seller_ltv_to_blended_cac_discounted_y1, 2),
        undiscBlended: fmtMultiple(u.seller_ltv_to_blended_cac_undiscounted_y1, 2),
        payback: `${roundHalfUp(u.seller_paid_cac_payback_months, 2).toFixed(2)} mo`,
        healthy: u.seller_ltv_to_paid_cac_discounted >= 3.0
      }
    ];

    document.getElementById('unit-economics-tbody').innerHTML = ueRows
      .map(
        (r) => `
      <tr>
        <td style="font-weight: 600; color: #F3F6FA;">${r.cohort}</td>
        <td class="num">${r.paidCac}</td>
        <td class="num">${r.blendedCac}</td>
        <td class="num">${r.undiscRatio}<span class="cell-sub">LTV: ${r.undiscLtv}</span></td>
        <td class="num ${r.healthy ? 'val-positive' : 'val-negative'}" style="font-weight: 600;">${r.discRatio}<span class="cell-sub">Disc. LTV: ${r.discLtv}</span></td>
        <td class="num val-gold">${r.discBlended}<span class="cell-sub">Undisc: ${r.undiscBlended}</span></td>
        <td class="num">${r.payback}</td>
      </tr>
    `
      )
      .join('');

    document.getElementById('unit-economics-footnote').textContent =
      `Per-Order Economics (${uiMeta.label}, Y1 VAT-Exclusive): Gross AOV ${fmtEGP(u.fy2027_aov_egp)} (scaling to ${fmtEGP(u.fy2033_aov_egp)} by FY2033) | ` +
      `Net Commission / Gross Order: ${fmtEGP(u.net_commission_per_gross_order_y1_egp, 2)} | ` +
      `Variable Order COGS: ${fmtEGP(u.variable_order_cogs_per_gross_order_y1_egp, 2)} | ` +
      `Contribution GP / Order: ${fmtEGP(u.contribution_gp_per_gross_order_y1_egp, 2)} | ` +
      `Discounted LTVs use monthly equivalent of ${keStr} Nominal Cost of Equity.`;
  }

  /* Section 3: Interactive Charts (Chart.js — Complete 7Y Operating & 84M Cash J-Curve) */
  function renderCharts() {
    const data = state.data;
    const uiMeta = SCENARIO_META[state.scenario];
    const sc = getScenarioData(state.scenario);
    const baseSc = getScenarioData('base');
    const isBase = state.scenario === 'base';
    const isDownside = state.scenario === 'downside';
    const isUpside = state.scenario === 'upside';

    const a7 = sc.annual_arrays_7y;
    const m84 = sc.monthly_trajectory_84m;
    const baseM84 = baseSc.monthly_trajectory_84m;
    const k = sc.summary_kpis;
    const floorVal = data.settings_and_macro_assumptions.minimum_cash_buffer_egp;

    const years = a7.years;
    const revArr = a7.net_revenue_egp;
    const gpArr = a7.gross_profit_egp;
    const marginArr = a7.ebitda_margin_pct.map((v) => {
      const mag = roundHalfUp(Math.abs(v * 100), 2);
      return v < 0 && mag > 0 ? -mag : mag;
    });

    // Always update badges, titles, scenario note, and footnotes BEFORE checking Chart.js availability
    const scenarioNoteEl = document.getElementById('charts-scenario-note');
    const c1Badge = document.getElementById('chart1-badge');
    const c2Badge = document.getElementById('chart2-badge');
    const c1Foot = document.getElementById('chart1-footnote');
    const c2Foot = document.getElementById('chart2-footnote');

    const pillCls = isBase ? 'pill-gold' : isUpside ? 'pill-emerald' : 'pill-crimson';
    const upper = uiMeta.label.toUpperCase();

    if (scenarioNoteEl) {
      scenarioNoteEl.textContent = isBase
        ? 'Displaying complete 7-year Base Case operating arrays and true 84-month monthly ending cash trajectory in VAT-exclusive Nominal EGP.'
        : `Displaying complete 7-year ${uiMeta.label} Case operating arrays and true 84-month monthly cash trajectory against the muted Base reference curve (Nominal EGP).`;
    }
    if (c1Badge) {
      c1Badge.textContent = `${upper} CASE · 7Y`;
      c1Badge.className = `pill ${pillCls}`;
    }
    if (c2Badge) {
      c2Badge.textContent = `${upper} CASE · 84M`;
      c2Badge.className = `pill ${pillCls}`;
    }
    if (c1Foot) {
      c1Foot.textContent =
        `${uiMeta.label} Net Revenue: ${fmtEGP(k.fy2027_net_revenue_egp)} (FY2027) → ${fmtEGP(k.fy2033_net_revenue_egp)} (FY2033, ${fmtPct(k.net_revenue_cagr_y1_y7, 2)} CAGR) | ` +
        `FY2033 Gross Margin: ${fmtPct(k.fy2033_gross_margin, 2)} | FY2033 EBITDA Margin: ${fmtPct(k.fy2033_ebitda_margin, 2)}`;
    }
    if (c2Foot) {
      c2Foot.textContent = isDownside
        ? `Downside Cash Floor Pinned at ${fmtEGP(floorVal)} (M${k.trough_monthly_cash_month}–M${data.monthly_periods}, ${k.months_at_cash_floor} mos) | Peak Uncommitted Funding-Gap Plug: ${fmtEGP(k.peak_funding_gap_facility_draw_egp)} (M${k.peak_funding_gap_facility_month})`
        : `${uiMeta.label} Trough Monthly Cash: ${fmtEGP(k.trough_monthly_cash_egp)} (M${k.trough_monthly_cash_month}) | Liquidity Floor: ${fmtEGP(floorVal)} | 0 EGP Plug | FY2033 Ending Cash: ${fmtEGP(k.fy2033_ending_cash_egp)}`;
    }

    // Graceful text fallback if Chart.js CDN failed to load
    if (typeof Chart === 'undefined') {
      const wrap1 = document.getElementById('chart1-wrap');
      const wrap2 = document.getElementById('chart2-wrap');
      if (wrap1) {
        wrap1.innerHTML = `<div class="chart-fallback"><strong>Chart library unavailable — ${uiMeta.label} 7Y Summary:</strong>` +
          years.map((y, i) => `<span>${y}: Rev ${fmtEGPCompact(revArr[i])} · GP ${fmtEGPCompact(gpArr[i])} · EBITDA ${marginArr[i].toFixed(1)}%</span>`).join('') +
          `</div>`;
      }
      if (wrap2) {
        wrap2.innerHTML = `<div class="chart-fallback"><strong>Chart library unavailable — ${uiMeta.label} 84M Cash Summary:</strong>` +
          `<span>Trough Cash: ${fmtEGP(k.trough_monthly_cash_egp)} (M${k.trough_monthly_cash_month})</span>` +
          `<span>Minimum Cash Floor: ${fmtEGP(floorVal)}</span>` +
          `<span>Peak Funding-Gap Plug: ${fmtEGP(k.peak_funding_gap_facility_draw_egp)}</span>` +
          `<span>FY2033 Ending Cash: ${fmtEGP(k.fy2033_ending_cash_egp)}</span></div>`;
      }
      return;
    }

    const commonFont = { family: "'JetBrains Mono', monospace", size: 11 };
    const gridColor = 'rgba(148, 163, 184, 0.1)';
    const tickColor = '#9AA7B8';

    /* Chart 01: Complete 7-Year Annual Net Revenue, Gross Profit & EBITDA Margin */
    const revBarColor = isDownside
      ? 'rgba(217, 92, 92, 0.78)'
      : isUpside
        ? 'rgba(43, 182, 115, 0.78)'
        : 'rgba(200, 169, 106, 0.82)';
    const revBarBorder = isDownside ? '#D95C5C' : isUpside ? '#2BB673' : '#C8A96A';
    const marginLineColor = isBase ? '#2BB673' : '#C8A96A';

    const c1Datasets = [
      {
        type: 'bar',
        label: 'Net Revenue (IFRS 15, EGP)',
        data: revArr,
        backgroundColor: revBarColor,
        borderColor: revBarBorder,
        borderWidth: 1,
        borderRadius: 3,
        yAxisID: 'y'
      },
      {
        type: 'bar',
        label: 'Gross Profit (EGP)',
        data: gpArr,
        backgroundColor: 'rgba(94, 158, 214, 0.72)',
        borderColor: '#5E9ED6',
        borderWidth: 1,
        borderRadius: 3,
        yAxisID: 'y'
      },
      {
        type: 'line',
        label: 'EBITDA Margin (%)',
        data: marginArr,
        borderColor: marginLineColor,
        backgroundColor: marginLineColor,
        borderWidth: 2.3,
        pointRadius: 3.5,
        pointHoverRadius: 5.5,
        tension: 0.25,
        yAxisID: 'y1'
      }
    ];

    const minMargin = Math.min(...marginArr);
    const y1Min = minMargin < -250 ? -380 : minMargin < -150 ? -240 : minMargin < -80 ? -150 : -80;

    if (state.charts.revenueEbitda) {
      state.charts.revenueEbitda.data.labels = years;
      state.charts.revenueEbitda.data.datasets = c1Datasets;
      state.charts.revenueEbitda.options.scales.y1.min = y1Min;
      state.charts.revenueEbitda.options.scales.y1.ticks.color = marginLineColor;
      state.charts.revenueEbitda.update();
    } else {
      const ctx1 = document.getElementById('revenueEbitdaChart').getContext('2d');
      state.charts.revenueEbitda = new Chart(ctx1, {
        data: {
          labels: years,
          datasets: c1Datasets
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          plugins: {
            legend: {
              labels: { color: tickColor, font: commonFont, boxWidth: 12 }
            },
            tooltip: {
              backgroundColor: '#0E131A',
              borderColor: '#2C3A4B',
              borderWidth: 1,
              titleFont: commonFont,
              bodyFont: commonFont,
              callbacks: {
                label(ctx) {
                  if (ctx.raw === null || ctx.raw === undefined) return null;
                  if (ctx.dataset.yAxisID === 'y1') {
                    const v = Number(ctx.raw);
                    return `${ctx.dataset.label}: ${v < 0 ? `(${Math.abs(v).toFixed(2)}%)` : `${v.toFixed(2)}%`}`;
                  }
                  return `${ctx.dataset.label}: ${fmtEGP(ctx.raw)}`;
                }
              }
            }
          },
          scales: {
            x: {
              grid: { color: gridColor },
              ticks: { color: tickColor, font: commonFont }
            },
            y: {
              beginAtZero: true,
              position: 'left',
              grid: { color: gridColor },
              ticks: {
                color: tickColor,
                font: commonFont,
                callback: (v) => fmtEGPCompact(v)
              }
            },
            y1: {
              position: 'right',
              min: y1Min,
              max: 80,
              grid: { drawOnChartArea: false },
              ticks: {
                color: marginLineColor,
                font: commonFont,
                callback: (v) => `${v}%`
              }
            }
          }
        }
      });
    }

    /* Chart 02: True 84-Month Cash J-Curve & Liquidity Floor (M1–M84) */
    const monthLabels = m84.month_labels;
    const cashLineColor = isDownside ? '#5E9ED6' : isUpside ? '#2BB673' : '#C8A96A';
    const cashFillColor = isDownside
      ? 'rgba(94, 158, 214, 0.14)'
      : isUpside
        ? 'rgba(43, 182, 115, 0.14)'
        : 'rgba(200, 169, 106, 0.15)';

    const c2Datasets = [
      {
        type: 'line',
        label: `${uiMeta.label} Monthly Ending Cash (EGP)`,
        data: m84.ending_cash_egp,
        borderColor: cashLineColor,
        backgroundColor: cashFillColor,
        fill: true,
        borderWidth: 2.3,
        pointRadius: 0,
        pointHoverRadius: 4.5,
        tension: 0.2
      },
      {
        type: 'line',
        label: `Minimum Cash Floor (${fmtEGP(floorVal)})`,
        data: Array(m84.months.length).fill(floorVal),
        borderColor: 'rgba(245, 158, 11, 0.85)',
        backgroundColor: 'rgba(245, 158, 11, 0.85)',
        borderWidth: 1.4,
        borderDash: [6, 4],
        pointRadius: 0,
        pointHoverRadius: 0,
        fill: false
      }
    ];

    if (isDownside) {
      c2Datasets.push({
        type: 'line',
        label: 'Downside Uncommitted Funding-Gap Plug (EGP)',
        data: m84.funding_gap_facility_egp,
        borderColor: '#D95C5C',
        backgroundColor: 'rgba(217, 92, 92, 0.16)',
        fill: true,
        borderWidth: 2,
        pointRadius: 0,
        pointHoverRadius: 4.5,
        tension: 0.2
      });
    }

    if (!isBase) {
      c2Datasets.push({
        type: 'line',
        label: 'Base Ref. Monthly Cash (EGP)',
        data: baseM84.ending_cash_egp,
        borderColor: 'rgba(148, 163, 184, 0.55)',
        backgroundColor: 'rgba(148, 163, 184, 0.55)',
        borderWidth: 1.5,
        borderDash: [4, 4],
        pointRadius: 0,
        pointHoverRadius: 3.5,
        fill: false,
        tension: 0.2
      });
    }

    const formatXTick = function (val, idx) {
      const compact = window.innerWidth < 640;
      if (compact) {
        if (idx % 12 === 0) {
          const lbl = this.getLabelForValue(val) || '';
          const yr = lbl.slice(-2);
          return yr ? `'${yr}` : '';
        }
        return '';
      }
      if (idx % 12 === 0 || idx === monthLabels.length - 1) {
        return this.getLabelForValue(val);
      }
      return '';
    };

    if (state.charts.cashJCurve) {
      state.charts.cashJCurve.data.labels = monthLabels;
      state.charts.cashJCurve.data.datasets = c2Datasets;
      state.charts.cashJCurve.options.scales.x.ticks.callback = formatXTick;
      state.charts.cashJCurve.update();
    } else {
      const ctx2 = document.getElementById('cashJCurveChart').getContext('2d');
      state.charts.cashJCurve = new Chart(ctx2, {
        data: {
          labels: monthLabels,
          datasets: c2Datasets
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          plugins: {
            legend: {
              labels: { color: tickColor, font: commonFont, boxWidth: 12 }
            },
            tooltip: {
              backgroundColor: '#0E131A',
              borderColor: '#2C3A4B',
              borderWidth: 1,
              titleFont: commonFont,
              bodyFont: commonFont,
              callbacks: {
                title(items) {
                  if (!items || !items.length) return '';
                  const idx = items[0].dataIndex;
                  return `M${idx + 1} · ${items[0].label}`;
                },
                label(ctx) {
                  if (ctx.raw === null || ctx.raw === undefined) return null;
                  return `${ctx.dataset.label}: ${fmtEGP(ctx.raw)}`;
                }
              }
            }
          },
          scales: {
            x: {
              grid: { color: gridColor },
              ticks: {
                color: tickColor,
                font: commonFont,
                autoSkip: false,
                maxRotation: 0,
                callback: formatXTick
              }
            },
            y: {
              beginAtZero: true,
              position: 'left',
              grid: { color: gridColor },
              ticks: {
                color: tickColor,
                font: commonFont,
                callback: (v) => fmtEGPCompact(v)
              }
            }
          }
        }
      });
    }
  }

  /* Section 4A: Multi-Scenario Comparison Matrix (Dynamically Highlights Active Scenario) */
  function renderScenarioComparisonTable(data) {
    const d = data.scenarios.downside;
    const b = data.scenarios.base;
    const u = data.scenarios.upside;

    const dk = d.summary_kpis;
    const bk = b.summary_kpis;
    const uk = u.summary_kpis;

    const dd = d.drivers;
    const bd = b.drivers;
    const ud = u.drivers;

    const db = d.valuation_bridge;
    const bb = b.valuation_bridge;
    const ub = u.valuation_bridge;

    const du = d.unit_economics;
    const bu = b.unit_economics;
    const uu = u.unit_economics;

    const settings = data.settings_and_macro_assumptions;
    const keStr = fmtPct(settings.nominal_cost_of_equity_wacc, 2);
    const multStr = fmtMultiple(settings.exit_ebitda_multiple, 1);

    const activeIdx = SCENARIO_ORDER.indexOf(state.scenario);

    // Sync active column header class dynamically
    SCENARIO_ORDER.forEach((scKey) => {
      const th = document.getElementById(`sc-col-${scKey}`);
      if (th) th.classList.toggle('is-active-col', scKey === state.scenario);
    });

    const formatTrough = (sk) =>
      sk.months_at_cash_floor > 0
        ? `${fmtEGP(sk.trough_monthly_cash_egp)} (Pinned M${sk.trough_monthly_cash_month}–M${data.monthly_periods} · ${sk.months_at_cash_floor} mos)`
        : `${fmtEGP(sk.trough_monthly_cash_egp)} (M${sk.trough_monthly_cash_month})`;

    const rows = [
      { section: 'A. Key Commercial & Operating Drivers' },
      {
        label: 'Pre-Onboarded Founding Brands (Live Day 1)',
        vals: [
          fmtInt(dd.pre_onboarded_founding_brands),
          fmtInt(bd.pre_onboarded_founding_brands),
          fmtInt(ud.pre_onboarded_founding_brands)
        ],
        raws: [null, null, null]
      },
      {
        label: 'Curated Brand Cap (FY2033 Active Brands)',
        vals: [fmtInt(dd.curated_brand_cap), fmtInt(bd.curated_brand_cap), fmtInt(ud.curated_brand_cap)],
        raws: [null, null, null]
      },
      {
        label: 'FY2033 Active Buyers (EOP)',
        vals: [fmtInt(dk.fy2033_active_buyers_eop), fmtInt(bk.fy2033_active_buyers_eop), fmtInt(uk.fy2033_active_buyers_eop)],
        raws: [null, null, null]
      },
      {
        label: 'FY2033 Platform-Generated Order Share',
        vals: [fmtPct(dk.fy2033_platform_order_share, 2), fmtPct(bk.fy2033_platform_order_share, 2), fmtPct(uk.fy2033_platform_order_share, 2)],
        raws: [null, null, null]
      },
      {
        label: 'Seller Take Rate / Y1 Gross AOV (VAT-Excl.)',
        vals: [
          `${fmtPct(dd.seller_commission_take_rate, 2)} · ${fmtEGP(dd.gross_aov_y1_egp)}`,
          `${fmtPct(bd.seller_commission_take_rate, 2)} · ${fmtEGP(bd.gross_aov_y1_egp)}`,
          `${fmtPct(ud.seller_commission_take_rate, 2)} · ${fmtEGP(ud.gross_aov_y1_egp)}`
        ],
        raws: [null, null, null]
      },
      {
        label: 'Assumed Combined Return Rate (Covering Law 181/2018)',
        vals: [
          fmtPct(dd.doorstep_and_14day_return_rate, 2),
          fmtPct(bd.doorstep_and_14day_return_rate, 2),
          fmtPct(ud.doorstep_and_14day_return_rate, 2)
        ],
        raws: [null, null, null]
      },
      {
        label: `Buyer LTV / Paid CAC (Undisc. · Disc. @ ${keStr})`,
        vals: [
          `${fmtMultiple(du.buyer_ltv_to_paid_cac_undiscounted, 2)} · ${fmtMultiple(du.buyer_ltv_to_paid_cac_discounted, 2)}`,
          `${fmtMultiple(bu.buyer_ltv_to_paid_cac_undiscounted, 2)} · ${fmtMultiple(bu.buyer_ltv_to_paid_cac_discounted, 2)}`,
          `${fmtMultiple(uu.buyer_ltv_to_paid_cac_undiscounted, 2)} · ${fmtMultiple(uu.buyer_ltv_to_paid_cac_discounted, 2)}`
        ],
        raws: [null, null, null]
      },
      {
        label: `Seller LTV / Paid CAC (Undisc. · Disc. @ ${keStr})`,
        vals: [
          `${fmtMultiple(du.seller_ltv_to_paid_cac_undiscounted, 2)} · ${fmtMultiple(du.seller_ltv_to_paid_cac_discounted, 2)}`,
          `${fmtMultiple(bu.seller_ltv_to_paid_cac_undiscounted, 2)} · ${fmtMultiple(bu.seller_ltv_to_paid_cac_discounted, 2)}`,
          `${fmtMultiple(uu.seller_ltv_to_paid_cac_undiscounted, 2)} · ${fmtMultiple(uu.seller_ltv_to_paid_cac_discounted, 2)}`
        ],
        raws: [null, null, null]
      },
      { section: 'B. 7-Year Financial, Liquidity & Valuation Outputs (VAT-Excl. Nominal EGP)' },
      {
        label: 'Initial Paid-In Capital (t = 0)',
        vals: [fmtEGP(dk.initial_paid_in_capital_egp), fmtEGP(bk.initial_paid_in_capital_egp), fmtEGP(uk.initial_paid_in_capital_egp)],
        raws: [null, null, null]
      },
      {
        label: 'FY2033 Net Completed GMV',
        vals: [fmtEGP(dk.fy2033_net_completed_gmv_egp), fmtEGP(bk.fy2033_net_completed_gmv_egp), fmtEGP(uk.fy2033_net_completed_gmv_egp)],
        raws: [dk.fy2033_net_completed_gmv_egp, bk.fy2033_net_completed_gmv_egp, uk.fy2033_net_completed_gmv_egp]
      },
      {
        label: 'FY2033 Net Revenue (IFRS 15) & Y1–Y7 CAGR',
        vals: [
          `${fmtEGP(dk.fy2033_net_revenue_egp)} (${fmtPct(dk.net_revenue_cagr_y1_y7, 2)})`,
          `${fmtEGP(bk.fy2033_net_revenue_egp)} (${fmtPct(bk.net_revenue_cagr_y1_y7, 2)})`,
          `${fmtEGP(uk.fy2033_net_revenue_egp)} (${fmtPct(uk.net_revenue_cagr_y1_y7, 2)})`
        ],
        raws: [null, null, null]
      },
      {
        label: 'FY2033 Gross Margin',
        vals: [fmtPct(dk.fy2033_gross_margin, 2), fmtPct(bk.fy2033_gross_margin, 2), fmtPct(uk.fy2033_gross_margin, 2)],
        raws: [null, null, null]
      },
      {
        label: 'FY2033 EBITDA & Margin (After 0.25% UHI)',
        vals: [
          `${fmtEGP(dk.fy2033_ebitda_egp)} (${fmtPct(dk.fy2033_ebitda_margin, 2)})`,
          `${fmtEGP(bk.fy2033_ebitda_egp)} (${fmtPct(bk.fy2033_ebitda_margin, 2)})`,
          `${fmtEGP(uk.fy2033_ebitda_egp)} (${fmtPct(uk.fy2033_ebitda_margin, 2)})`
        ],
        raws: [null, null, null]
      },
      {
        label: 'Trough Monthly Cash (M1–M84)',
        vals: [formatTrough(dk), formatTrough(bk), formatTrough(uk)],
        raws: [dk.months_at_cash_floor > 0 ? -1 : null, null, null]
      },
      {
        label: `Peak Uncommitted Funding-Gap Plug (${fmtPct(settings.funding_gap_facility_rate, 1)} p.a.)`,
        vals: [
          `${fmtEGP(dk.peak_funding_gap_facility_draw_egp)} (M${dk.peak_funding_gap_facility_month})`,
          fmtEGP(bk.peak_funding_gap_facility_draw_egp),
          fmtEGP(uk.peak_funding_gap_facility_draw_egp)
        ],
        raws: [dk.peak_funding_gap_facility_draw_egp > 0 ? -1 : 0, 0, 0]
      },
      {
        label: 'FY2033 Ending Cash Balance',
        vals: [fmtEGP(dk.fy2033_ending_cash_egp), fmtEGP(bk.fy2033_ending_cash_egp), fmtEGP(uk.fy2033_ending_cash_egp)],
        raws: [null, null, null]
      },
      {
        label: 'FY2033 Ending Book Equity',
        vals: [
          fmtEGP(dk.fy2033_ending_book_equity_egp),
          fmtEGP(bk.fy2033_ending_book_equity_egp),
          fmtEGP(uk.fy2033_ending_book_equity_egp)
        ],
        raws: [dk.fy2033_ending_book_equity_egp, bk.fy2033_ending_book_equity_egp, uk.fy2033_ending_book_equity_egp]
      },
      {
        label: `Operating DCF Enterprise Value (${keStr} Ke · ${multStr})`,
        vals: [fmtEGP(db.operating_enterprise_value_egp), fmtEGP(bb.operating_enterprise_value_egp), fmtEGP(ub.operating_enterprise_value_egp)],
        raws: [db.operating_enterprise_value_egp, bb.operating_enterprise_value_egp, ub.operating_enterprise_value_egp],
        highlight: true
      },
      {
        label: 'Exit-Only Investor NPV (Reconciled to IRR Row)',
        vals: [fmtEGP(db.exit_only_investor_npv_egp), fmtEGP(bb.exit_only_investor_npv_egp), fmtEGP(ub.exit_only_investor_npv_egp)],
        raws: [db.exit_only_investor_npv_egp, bb.exit_only_investor_npv_egp, ub.exit_only_investor_npv_egp],
        highlight: true
      },
      {
        label: 'Implied Founder Nominal IRR',
        vals: [
          fmtPct(db.implied_founder_nominal_irr, 2),
          fmtPct(bb.implied_founder_nominal_irr, 2),
          fmtPct(ub.implied_founder_nominal_irr, 2)
        ],
        raws: [
          db.implied_founder_nominal_irr >= settings.nominal_cost_of_equity_wacc ? 1 : -1,
          bb.implied_founder_nominal_irr >= settings.nominal_cost_of_equity_wacc ? 1 : -1,
          ub.implied_founder_nominal_irr >= settings.nominal_cost_of_equity_wacc ? 1 : -1
        ],
        highlight: true
      },
      {
        label: 'Nominal MOIC · Real CPI-Deflated MOIC',
        vals: [
          `${fmtMultiple(db.investor_moic, 2)} · ${fmtMultiple(db.real_cpi_deflated_moic, 2)}`,
          `${fmtMultiple(bb.investor_moic, 2)} · ${fmtMultiple(bb.real_cpi_deflated_moic, 2)}`,
          `${fmtMultiple(ub.investor_moic, 2)} · ${fmtMultiple(ub.real_cpi_deflated_moic, 2)}`
        ],
        raws: [db.investor_moic > 1 ? 1 : -1, 1, 1]
      }
    ];

    document.getElementById('scenario-comparison-tbody').innerHTML = rows
      .map((row) => {
        if (row.section) {
          return `<tr class="matrix-section-row"><td colspan="4">${row.section}</td></tr>`;
        }
        const cls = row.highlight ? 'matrix-row-highlight' : '';
        const cells = row.vals
          .map((val, idx) => {
            const raw = row.raws[idx];
            const colorCls =
              raw !== null && raw < 0
                ? 'val-negative'
                : row.highlight && raw !== null && raw > 0
                  ? 'val-positive'
                  : '';
            const activeCls = idx === activeIdx ? 'is-active-col' : '';
            return `<td class="num ${activeCls} ${colorCls}">${val}</td>`;
          })
          .join('');
        return `<tr class="${cls}"><td>${row.label}</td>${cells}</tr>`;
      })
      .join('');
  }

  /* Section 4B: 5x5 Cost of Equity x Exit EBITDA Multiple Operating EV Matrix */
  function renderSensitivityMatrix() {
    const uiMeta = SCENARIO_META[state.scenario];
    const sc = getScenarioData(state.scenario);
    const sm = sc.sensitivity_matrix_5x5;
    const settings = state.data.settings_and_macro_assumptions;

    const multiples = sm.exit_ebitda_multiples;
    const rates = sm.cost_of_equity_rates;
    const grid = sm.operating_dcf_enterprise_value_grid_egp;

    const baseRateIdx = rates.findIndex(
      (r) => Math.abs(r - settings.nominal_cost_of_equity_wacc) < 1e-4
    );
    const baseMultIdx = multiples.findIndex(
      (m) => Math.abs(m - settings.exit_ebitda_multiple) < 1e-4
    );

    const pillEl = document.getElementById('sensitivity-scenario-pill');
    pillEl.textContent = `${uiMeta.badge} · ${fmtPct(settings.nominal_cost_of_equity_wacc, 2)} × ${fmtMultiple(settings.exit_ebitda_multiple, 1)}`;
    pillEl.className = `pill ${state.scenario === 'downside' ? 'pill-crimson' : state.scenario === 'upside' ? 'pill-emerald' : 'pill-gold'}`;

    const thead = document.getElementById('sensitivity-matrix-thead');
    thead.innerHTML = `
      <tr>
        <th class="sens-corner">Cost of Equity (K<sub>e</sub>) \\ Exit Multiple</th>
        ${multiples
          .map(
            (m, cIdx) =>
              `<th class="num ${cIdx === baseMultIdx ? 'sens-col-active' : ''}">${fmtMultiple(m, 1)} EBITDA</th>`
          )
          .join('')}
      </tr>
    `;

    const allVals = grid.flat();
    const maxPos = Math.max(...allVals.filter((v) => v > 0), 1);
    const minNeg = Math.min(...allVals.filter((v) => v < 0), -1);

    const tbody = document.getElementById('sensitivity-matrix-tbody');
    tbody.innerHTML = rates
      .map((rate, rIdx) => {
        const isBaseRow = rIdx === baseRateIdx;
        const rowCells = grid[rIdx]
          .map((val, cIdx) => {
            const isCenter = isBaseRow && cIdx === baseMultIdx;
            let toneCls = '';
            if (isCenter) {
              toneCls = 'sens-cell-base';
            } else if (val >= 0) {
              toneCls = val >= maxPos * 0.72 ? 'sens-cell-pos-strong' : 'sens-cell-pos';
            } else {
              toneCls = val <= minNeg * 0.72 ? 'sens-cell-neg-strong' : 'sens-cell-neg';
            }
            return `<td class="sens-cell ${toneCls}"${isCenter ? ' data-base-cell="true"' : ''}>${fmtEGP(val)}</td>`;
          })
          .join('');
        return `
        <tr>
          <td class="sens-row-head ${isBaseRow ? 'is-base-row' : ''}">${fmtPct(rate, 2)}</td>
          ${rowCells}
        </tr>
      `;
      })
      .join('');

    const centerVal = grid[baseRateIdx >= 0 ? baseRateIdx : 2][baseMultIdx >= 0 ? baseMultIdx : 2];
    let minVal = Infinity, minRowIdx = 0, minColIdx = 0;
    let maxVal = -Infinity, maxRowIdx = 0, maxColIdx = 0;
    for (let rIdx = 0; rIdx < grid.length; rIdx++) {
      for (let cIdx = 0; cIdx < grid[rIdx].length; cIdx++) {
        const v = grid[rIdx][cIdx];
        if (v < minVal) { minVal = v; minRowIdx = rIdx; minColIdx = cIdx; }
        if (v > maxVal) { maxVal = v; maxRowIdx = rIdx; maxColIdx = cIdx; }
      }
    }
    document.getElementById('sensitivity-footnote').textContent =
      `${uiMeta.label} Case 5×5 Operating DCF Enterprise Value Range: ${fmtEGP(minVal)} (${fmtPct(rates[minRowIdx], 2)} × ${fmtMultiple(multiples[minColIdx], 1)}) ` +
      `to ${fmtEGP(maxVal)} (${fmtPct(rates[maxRowIdx], 2)} × ${fmtMultiple(multiples[maxColIdx], 1)}) | ` +
      `Highlighted Center (${fmtPct(settings.nominal_cost_of_equity_wacc, 2)} × ${fmtMultiple(settings.exit_ebitda_multiple, 1)}): ${fmtEGP(centerVal)}`;
  }

  /* Section 4C: Single-Factor Operating-Driver Sensitivity Table (Base Case Stress Tests) */
  function renderOperatingDriverSensitivities(data) {
    const list = data.operating_driver_sensitivities_5row || [];
    const ke = data.settings_and_macro_assumptions.nominal_cost_of_equity_wacc;
    const baseEv = data.base_case_summary_kpis.operating_enterprise_value_egp;
    const baseNpv = data.base_case_summary_kpis.exit_only_investor_npv_egp;

    const flatRows = [];
    list.forEach((item) => {
      if (item.id === 'brand_referred_orders' && item.stressed_4_0 && item.stressed_0_0_zero_referral) {
        flatRows.push({
          label: item.driver_label,
          shift: `${item.base_input_display} → 4.0 /mo`,
          metrics: item.stressed_4_0,
          severe: false
        });
        flatRows.push({
          label: `${item.driver_label} (Zero-Referral Stress)`,
          shift: `${item.base_input_display} → 0.0 /mo`,
          metrics: item.stressed_0_0_zero_referral,
          severe: true
        });
      } else {
        flatRows.push({
          label: item.driver_label,
          shift: `${item.base_input_display} → ${item.stressed_input_display}`,
          metrics: item,
          severe: item.operating_enterprise_value_egp < 1000000
        });
      }
    });

    const tbody = document.getElementById('op-driver-tbody');
    if (!tbody) return;

    tbody.innerHTML = flatRows
      .map((r) => {
        const m = r.metrics;
        const evCls = m.operating_enterprise_value_egp >= 0 ? '' : 'val-negative';
        const npvCls = m.exit_only_investor_npv_egp >= 0 ? 'val-positive' : 'val-negative';
        const irrCls = m.implied_founder_nominal_irr >= ke ? 'val-positive' : 'val-negative';
        const plugCls = m.peak_funding_gap_facility_draw_egp > 0 ? 'val-negative' : '';
        return `
        <tr class="${r.severe ? 'op-row-severe' : ''}">
          <td style="font-weight: 600; color: #F3F6FA;">${r.label}</td>
          <td class="num val-gold">${r.shift}</td>
          <td class="num ${evCls}">${fmtEGP(m.operating_enterprise_value_egp)}</td>
          <td class="num val-negative">${fmtEGP(m.delta_operating_ev_egp)}</td>
          <td class="num ${npvCls}">${fmtEGP(m.exit_only_investor_npv_egp)}</td>
          <td class="num ${irrCls}">${fmtPct(m.implied_founder_nominal_irr, 2)}</td>
          <td class="num ${plugCls}">${fmtEGP(m.peak_funding_gap_facility_draw_egp)}</td>
        </tr>
      `;
      })
      .join('');

    const foot = document.getElementById('op-driver-footnote');
    if (foot) {
      const byId = Object.fromEntries(list.map((it) => [it.id, it]));
      const zRef = byId.brand_referred_orders && byId.brand_referred_orders.stressed_0_0_zero_referral;
      const take = byId.seller_take_rate;
      const cac = byId.paid_buyer_cac;
      const vel = byId.buyer_order_velocity;
      foot.innerHTML =
        `<strong>Key Sensitivity Takeaway (Base Case Reference: ${fmtEGP(baseEv)} Operating EV · ${fmtEGP(baseNpv)} Exit-Only NPV · 0 EGP Plug):</strong> ` +
        `Each row stresses one commercial lever ceteris paribus. Valuation is most sensitive to <strong>Zero Brand Referrals</strong> (${zRef ? fmtEGPCompact(zRef.delta_operating_ev_egp) : ''} EV, ${zRef ? fmtEGPCompact(zRef.peak_funding_gap_facility_draw_egp) : ''} Peak Plug), ` +
        `<strong>Seller Take Rate compression</strong> (12.50% → 10.00%: ${take ? fmtEGPCompact(take.delta_operating_ev_egp) : ''} EV, ${take ? fmtEGPCompact(take.peak_funding_gap_facility_draw_egp) : ''} Plug), ` +
        `<strong>Paid Buyer CAC inflation</strong> (175 → 275 EGP: ${cac ? fmtEGPCompact(cac.delta_operating_ev_egp) : ''} EV), ` +
        `and <strong>Buyer Velocity</strong> (0.49 → 0.35 /mo: ${vel ? fmtEGPCompact(vel.delta_operating_ev_egp) : ''} EV), while <strong>Brand-Referred Orders</strong> drive early liquidity resilience.`;
    }
  }

  /* Section 5: Selected Model Previews (Base Case) */
  function renderGallery(data) {
    state.galleryItems = (data.screenshots || []).map((shot, idx) => ({
      src: shot.path,
      tag: GALLERY_TAGS[shot.filename] || `${String(idx + 1).padStart(2, '0')} · MODEL PREVIEW`,
      title: shot.title || shot.sheet_name,
      caption: shot.caption || 'Selected Base Case financial model schedule preview.'
    }));

    const grid = document.getElementById('gallery-grid');
    grid.innerHTML = state.galleryItems
      .map(
        (item, idx) => `
      <article class="card gallery-card" data-index="${idx}" tabindex="0" role="button" aria-label="Inspect ${item.title} preview">
        <div class="gallery-thumb-wrap">
          <img src="${item.src}" alt="${item.title} — Base Case Financial Model Preview" loading="lazy" />
          <span class="gallery-zoom-badge">Click to Zoom</span>
        </div>
        <div class="gallery-body">
          <span class="gallery-tag">${item.tag}</span>
          <h3 class="gallery-title">${item.title}</h3>
          <p class="gallery-desc">${item.caption}</p>
        </div>
      </article>
    `
      )
      .join('');

    grid.querySelectorAll('.gallery-card').forEach((card) => {
      const openCard = () => {
        updateLightbox(Number(card.dataset.index));
        openModal('lightbox-modal');
      };
      card.addEventListener('click', openCard);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openCard();
        }
      });
    });
  }

  /* Modals & Lightbox */
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = true;
    document.body.style.overflow = '';
  }

  function setLightboxZoom(zoomed) {
    state.lightboxZoomed = Boolean(zoomed);
    const stage = document.getElementById('lightbox-stage');
    const zoomBtn = document.getElementById('lightbox-zoom-btn');
    if (stage) {
      stage.classList.toggle('is-zoomed', state.lightboxZoomed);
      if (state.lightboxZoomed) {
        stage.scrollTop = 0;
        stage.scrollLeft = 0;
      }
    }
    if (zoomBtn) {
      zoomBtn.textContent = state.lightboxZoomed ? 'Fit to Screen' : 'Zoom 100%';
      zoomBtn.setAttribute('aria-pressed', String(state.lightboxZoomed));
    }
  }

  function updateLightbox(idx) {
    const len = state.galleryItems.length;
    if (!len) return;
    state.lightboxIndex = ((idx % len) + len) % len;
    const item = state.galleryItems[state.lightboxIndex];

    setLightboxZoom(false);
    document.getElementById('lightbox-tag').textContent = item.tag;
    document.getElementById('lightbox-title').textContent = item.title;
    document.getElementById('lightbox-img').src = item.src;
    document.getElementById('lightbox-img').alt = item.title;
    document.getElementById('lightbox-caption').textContent = item.caption;
    document.getElementById('lightbox-counter').textContent = `${state.lightboxIndex + 1} / ${len}`;
    document.getElementById('lightbox-raw-link').href = item.src;
  }

  async function copyTextWithFeedback(text, targetEl, defaultLabel, copiedLabel) {
    let copied = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        copied = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        copied = false;
      }
    }

    if (copied && targetEl) {
      targetEl.textContent = copiedLabel;
      targetEl.classList.add('is-copied');
      clearTimeout(targetEl._copyTimer);
      targetEl._copyTimer = setTimeout(() => {
        targetEl.textContent = defaultLabel;
        targetEl.classList.remove('is-copied');
      }, 2200);
    } else if (targetEl) {
      targetEl.textContent = 'Select & Copy';
    }
  }

  function bindEvents() {
    // Model Structure drawer toggle
    const structureBtn = document.getElementById('structure-drawer-toggle');
    const structurePanel = document.getElementById('structure-panel');
    const structureLabel = document.getElementById('structure-drawer-label');
    if (structureBtn && structurePanel) {
      structureBtn.addEventListener('click', () => {
        const expanded = structureBtn.getAttribute('aria-expanded') === 'true';
        structureBtn.setAttribute('aria-expanded', String(!expanded));
        structurePanel.hidden = expanded;
        structureLabel.textContent = expanded
          ? 'View Model Structure (10 Worksheets)'
          : 'Hide Model Structure (10 Worksheets)';
      });
    }

    // Scenario Switcher (Guarded against pre-fetch clicks)
    document.querySelectorAll('.scenario-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!state.data) return;
        const nextScenario = btn.dataset.scenario;
        if (!nextScenario || !SCENARIO_ORDER.includes(nextScenario) || nextScenario === state.scenario) return;
        state.scenario = nextScenario;
        syncScenarioButtons();
        renderScenarioOutputs();
        renderCharts();
        renderScenarioComparisonTable(state.data);
        renderSensitivityMatrix();
      });
    });

    // Resize listener to keep Chart 02 X-axis tick formatting crisp across breakpoints
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      if (!state.data || !state.charts.cashJCurve) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        state.charts.cashJCurve.update();
      }, 150);
    });

    // Request Model Modal triggers
    const ctaReq = document.getElementById('cta-request-model');
    const footReq = document.getElementById('footer-request-model');
    if (ctaReq) ctaReq.addEventListener('click', () => openModal('request-modal'));
    if (footReq) footReq.addEventListener('click', () => openModal('request-modal'));

    // Copy email buttons
    const copyEmailBtn = document.getElementById('copy-email-btn');
    const accessCopyEmailBtn = document.getElementById('access-copy-email-btn');
    const modalEmailCopyLink = document.getElementById('modal-email-copy-link');
    const footerCopyEmail = document.getElementById('footer-copy-email');

    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', () => {
        copyTextWithFeedback(CONTACT_EMAIL, copyEmailBtn, 'Copy Email', 'Email Copied');
      });
    }
    if (accessCopyEmailBtn) {
      accessCopyEmailBtn.addEventListener('click', () => {
        copyTextWithFeedback(CONTACT_EMAIL, accessCopyEmailBtn, 'Copy Email', 'Email Copied');
      });
    }
    if (modalEmailCopyLink) {
      modalEmailCopyLink.addEventListener('click', () => {
        copyTextWithFeedback(CONTACT_EMAIL, copyEmailBtn || modalEmailCopyLink, 'Copy Email', 'Email Copied');
      });
    }
    if (footerCopyEmail) {
      footerCopyEmail.addEventListener('click', () => {
        copyTextWithFeedback(CONTACT_EMAIL, footerCopyEmail, CONTACT_EMAIL, 'Email Copied');
      });
    }

    const copyBtn = document.getElementById('copy-template-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const text = document.getElementById('request-template-text').textContent.trim();
        copyTextWithFeedback(text, copyBtn, 'Copy Request Template', 'Template Copied');
      });
    }

    // Lightbox zoom toggle (button + click on image)
    const zoomBtn = document.getElementById('lightbox-zoom-btn');
    const lightboxImg = document.getElementById('lightbox-img');
    if (zoomBtn) {
      zoomBtn.addEventListener('click', () => setLightboxZoom(!state.lightboxZoomed));
    }
    if (lightboxImg) {
      lightboxImg.addEventListener('click', () => setLightboxZoom(!state.lightboxZoomed));
    }

    document.getElementById('lightbox-prev').addEventListener('click', () => updateLightbox(state.lightboxIndex - 1));
    document.getElementById('lightbox-next').addEventListener('click', () => updateLightbox(state.lightboxIndex + 1));

    // Close modals
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });

    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });

    document.addEventListener('keydown', (e) => {
      const lightboxOpen = !document.getElementById('lightbox-modal').hidden;
      const requestOpen = !document.getElementById('request-modal').hidden;
      if (e.key === 'Escape') {
        if (lightboxOpen) closeModal('lightbox-modal');
        if (requestOpen) closeModal('request-modal');
      } else if (lightboxOpen && e.key === 'ArrowLeft') {
        updateLightbox(state.lightboxIndex - 1);
      } else if (lightboxOpen && e.key === 'ArrowRight') {
        updateLightbox(state.lightboxIndex + 1);
      }
    });
  }

  /* Initialize */
  async function init() {
    bindEvents();
    try {
      const res = await fetch('metrics_locked.json', { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      state.data = await res.json();
      state.scenario = 'base';
      syncScenarioButtons();
      renderHeroAndStructure(state.data);
      renderScenarioOutputs();
      renderCharts();
      renderScenarioComparisonTable(state.data);
      renderSensitivityMatrix();
      renderOperatingDriverSensitivities(state.data);
      renderGallery(state.data);
    } catch (err) {
      console.error('Failed to load model data:', err);
      const grid = document.getElementById('kpi-grid');
      if (grid) {
        grid.innerHTML =
          '<div class="kpi-card"><span class="kpi-label">DATA LOAD ERROR</span><div class="kpi-value">Serve via HTTP</div><div class="kpi-sub">Unable to load financial forecast data</div></div>';
      }
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
