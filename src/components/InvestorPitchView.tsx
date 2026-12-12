import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Printer } from 'lucide-react';
import { FinancialAssumptions } from '../types/venture';
import { computeFinancialMetrics, formatINR } from './FinancialModeler';

interface InvestorPitchViewProps {
  assumptions: FinancialAssumptions;
}

export const InvestorPitchView: React.FC<InvestorPitchViewProps> = ({ assumptions }) => {
  const [slideIdx, setSlideIdx] = useState(0);
  const metrics = computeFinancialMetrics(assumptions);

  const slides = [
    {
      number: 'Slide 01 / 08',
      title: 'CampusCart: Last-50-Meter Hostel Commerce',
      subtitle: 'Delivering daily essentials to hostel rooms and PGs at DBS Global University, Dehradun via WhatsApp.',
      points: [
        { label: 'Headquarters', value: 'DBS Global University Campus Belt, Selaqui / Chakrata Road, Dehradun' },
        { label: 'Target Segment', value: 'Residential college students aged 18–25 in hostels & off-campus PGs' },
        { label: 'Launch Stack', value: 'WhatsApp Business + UPI QR + Batch Slot Delivery (Zero app capex)' },
      ],
      note: 'Positioned for micro-grant, university incubator (E-Cell / TBI), or ₹75,000–₹1,50,000 angel pre-seed backing after Week-4 validation.',
    },
    {
      number: 'Slide 02 / 08',
      title: 'The Problem: Why Students Struggle for Everyday Essentials',
      subtitle: 'Quick-commerce apps stop at the highway gate, and local shops close early or require a long walk.',
      points: [
        { label: 'Gate Friction', value: 'Outside delivery partners cannot enter hostel wings after evening hours, forcing students to walk to the main gate.' },
        { label: 'Small-Basket Penalty', value: 'National apps impose ₹199+ free-delivery thresholds, surge fees, and handling charges that inflate a ₹120 student order by 25–35%.' },
        { label: 'Late-Night & Exam Crunch', value: 'Assignments, lab notebooks, snacks, and toiletries are urgently needed between 9 PM and 12 AM when nearby shops shut.' },
      ],
      note: 'Observable campus friction around Selaqui/Chakrata Road; exact demand intensity to be quantified via 40 Week-1 interviews.',
    },
    {
      number: 'Slide 03 / 08',
      title: 'The Solution: Scheduled Hostel-Doorstep Delivery on WhatsApp',
      subtitle: 'Zero app download. 20-second ordering. Delivered straight to hostel corridors or PG gates.',
      points: [
        { label: 'Curated 30-SKU Assortment', value: '80/20 inventory of Maggi, coffee, chips, A4 sheets, pens, toiletries, and sanitary essentials.' },
        { label: 'Batch Delivery Slots', value: 'Fixed evening waves (5:30 PM, 8:30 PM, 10:00 PM, 11:30 PM) bundle 5–10 orders per trip for profitability.' },
        { label: 'Floor Captain Network', value: 'Hostel-resident student captains enable inside-campus drops safely within campus norms.' },
      ],
      note: 'Eliminates ₹50,000+ app development risk until unit economics are proven.',
    },
    {
      number: 'Slide 04 / 08',
      title: 'Market Opportunity: Bottom-Up Dehradun Campus Math',
      subtitle: 'Starting hyper-dense at DBS Global University before expanding across Dehradun’s university belt.',
      points: [
        { label: 'SOM (Pilot Year 1 — DBS)', value: 'Placeholder formula: If N hostel/PG students × 20% active adoption × ₹500/mo spend → verify N via campus headcount.' },
        { label: 'SAM (Dehradun Campus Belt)', value: 'Multi-campus corridor including UPES (Bidholi/Kandoli), Graphic Era, Uttaranchal University, and DIT.' },
        { label: 'TAM (Indian Tier-2 College Towns)', value: 'Hundreds of residential private universities located on city outskirts where dark stores under-serve hostels.' },
      ],
      note: 'Disciplined rule: We present bottom-up unit formulas rather than unverified top-down market percentages.',
    },
    {
      number: 'Slide 05 / 08',
      title: 'Business & Revenue Model: Profitable from Order #1',
      subtitle: 'Three aligned revenue streams engineered around low ₹100–₹180 student baskets.',
      points: [
        { label: '1. Retail Margin (15%–25%)', value: `Currently modeled at ${assumptions.grossMarginPct}% blended (${formatINR(metrics.productMarginPerOrder)}/order on ${formatINR(assumptions.avgOrderValue)} AOV).` },
        { label: '2. Tiered Delivery Fee', value: `₹0 on ≥₹199, ₹12 on ₹99–₹198, ₹20 small-basket fee under ₹99 (Blended ${formatINR(assumptions.avgDeliveryFee)}/order).` },
        { label: '3. CampusPass Membership', value: '₹49/month student pass unlocking free delivery on ₹99+ orders—locks in repeat habit and upfront working capital.' },
      ],
      note: `Current unit contribution: ${formatINR(metrics.contributionPerOrder)} per order after ${formatINR(assumptions.variableCostPerOrder)} variable fulfillment cost.`,
    },
    {
      number: 'Slide 06 / 08',
      title: 'Competitive Advantage: Our Hyper-Local Moat',
      subtitle: 'Why Blinkit and local kiranas cannot easily replicate inside-hostel batch commerce.',
      points: [
        { label: 'Inside-Campus Reach', value: 'Student captains already reside inside hostels, solving the last-50-meter access barrier.' },
        { label: 'Zero Dark-Store Rent', value: 'Stock starts in a founder/PG storage room (${formatINR(assumptions.initialCapex)} capex) vs. ₹5–10L dark-store setup.' },
        { label: 'Student-Native Catalog', value: 'Assignment sheet bundles, practical notebooks, and ₹99 exam kits that generic grocers ignore.' },
      ],
      note: 'Low fixed overhead means CampusCart breaks even at just ~' + (metrics.dailyBreakEvenOrders === Infinity ? 'N/A' : metrics.dailyBreakEvenOrders.toFixed(1)) + ' orders/day.',
    },
    {
      number: 'Slide 07 / 08',
      title: 'Financial Projections & Capital Efficiency',
      subtitle: 'Synced directly with your live Financial Modeler assumptions.',
      points: [
        { label: 'Bootstrapped Setup', value: `${formatINR(assumptions.initialCapex)} initial capital · Payback in ${metrics.paybackMonth ? `Month ${metrics.paybackMonth}` : '>6 Months'}.` },
        { label: 'Month-3 Projected Run Rate', value: `${metrics.months[2].totalOrders} orders/mo · ${formatINR(metrics.months[2].gmv)} GMV · ${formatINR(metrics.months[2].netProfit)} net profit.` },
        { label: 'Month-6 Projected Run Rate', value: `${metrics.months[5].totalOrders} orders/mo · ${formatINR(metrics.months[5].gmv)} GMV · ${formatINR(metrics.months[5].netProfit)} net profit.` },
      ],
      note: 'All figures are assumption-driven projections subject to Week 1–4 pilot validation.',
    },
    {
      number: 'Slide 08 / 08',
      title: 'Traction Plan & Pre-Seed / Incubator Ask',
      subtitle: 'Bootstrapping to 100 paying customers first; raising ₹1,00,000 only to replicate across Dehradun campuses.',
      points: [
        { label: '30-Day Proof Gate', value: 'Acquire 100 unique paying customers at DBS Global University with >35% 30-day repeat rate before raising.' },
        { label: 'Proposed Incubator / Angel Ask', value: '₹1,00,000 (after Week-4 proof) for 2nd campus launch (UPES / Graphic Era).' },
        { label: 'Use of Funds', value: '45% Working Capital Inventory · 25% Runner Onboarding & Bags · 20% Lightweight Ordering Web App · 10% Campus Activations.' },
      ],
      note: 'Investors back traction, not ideas. Complete the 30-day launch checklist before pitching externally.',
    },
  ];

  const current = slides[slideIdx];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-medium tracking-wide text-slate-500">
            Section 12 · Investor & Incubator Pitch Deck
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            CampusCart Investor Pitch
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Financial numbers inside Slides 05, 06, and 07 update automatically from your live Financial Modeler.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-slate-900 text-white rounded-lg hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5" />
          Print Pitch Summary
        </button>
      </div>

      {/* Interactive Slide Viewer */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-4">
          <span className="text-xs font-mono-num font-medium text-emerald-700">{current.number}</span>
          <div className="flex items-center gap-2 no-print">
            <button
              type="button"
              onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
              disabled={slideIdx === 0}
              className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setSlideIdx((i) => Math.min(slides.length - 1, i + 1))}
              disabled={slideIdx === slides.length - 1}
              className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
              aria-label="Next slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-10 space-y-6">
          <div>
            <h3 className="text-2xl font-semibold text-slate-900 tracking-tight">{current.title}</h3>
            <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">{current.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {current.points.map((pt) => (
              <div key={pt.label} className="bg-slate-50 border border-slate-200/80 rounded-xl p-5">
                <div className="text-xs font-semibold text-emerald-800">{pt.label}</div>
                <div className="mt-2 text-sm text-slate-700 leading-relaxed">{pt.value}</div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 text-xs text-slate-500">
            <span className="font-medium text-slate-700">Strategist Note: </span>
            {current.note}
          </div>
        </div>
      </div>

      {/* Quick Slide Index */}
      <div className="no-print grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {slides.map((s, idx) => (
          <button
            key={s.number}
            type="button"
            onClick={() => setSlideIdx(idx)}
            className={`text-left p-3 rounded-xl border transition-colors cursor-pointer ${
              idx === slideIdx
                ? 'bg-emerald-50/70 border-emerald-700 text-slate-900'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <div className="text-[11px] font-mono-num text-slate-500">{s.number}</div>
            <div className="mt-1 text-xs font-medium line-clamp-1">{s.title}</div>
          </button>
        ))}
      </div>
    </div>
  );
};
