import React, { useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { RISK_ITEMS, STARTER_SKUS } from '../data/campusCartData';
import { FinancialAssumptions, SectionId, ValidationEntry } from '../types/venture';
import { computeFinancialMetrics, formatINR } from './FinancialModeler';

interface SectionViewsProps {
  section: Exclude<SectionId, 'financial-plan' | 'mvp-strategy' | 'launch-plan' | 'investor-pitch'>;
  assumptions: FinancialAssumptions;
  completedTaskCount: number;
  totalTaskCount: number;
  validationLogs: ValidationEntry[];
  onNavigate: (id: SectionId) => void;
}

export const SectionViews: React.FC<SectionViewsProps> = ({
  section,
  assumptions,
  completedTaskCount,
  totalTaskCount,
  validationLogs,
  onNavigate,
}) => {
  const [skuFilter, setSkuFilter] = useState<string>('All');
  const [copiedScript, setCopiedScript] = useState<string | null>(null);
  const metrics = computeFinancialMetrics(assumptions);

  const copyText = (id: string, text: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedScript(id);
      setTimeout(() => setCopiedScript(null), 1600);
    }
  };

  if (section === 'overview') {
    return (
      <div className="space-y-8">
        <div className="border-b border-slate-200 pb-6">
          <p className="text-xs font-medium tracking-wide text-emerald-700">
            Executive Venture Blueprint · DBS Global University, Dehradun
          </p>
          <h1 className="mt-1.5 text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 max-w-3xl text-balance">
            Turning CampusCart into a profitable, student-run campus delivery startup
          </h1>
          <p className="mt-3 max-w-3xl text-sm sm:text-base text-slate-600 leading-relaxed">
            Built for a student founder with limited capital ({formatINR(assumptions.initialCapex)} initial budget). Launch in 48 hours via WhatsApp Business + UPI QR + batch hostel delivery slots, validate demand with real interviews, and acquire your first 100 paying customers before spending a single rupee on app development.
          </p>
        </div>

        {/* Live Synced Venture Snapshot */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <div className="text-xs text-slate-500">Bootstrapped Launch Capex</div>
            <div className="mt-1.5 text-2xl font-semibold font-mono-num text-slate-900">
              {formatINR(assumptions.initialCapex)}
            </div>
            <div className="mt-1 text-xs text-slate-500">No app · No dark-store lease</div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <div className="text-xs text-slate-500">Contribution / Order</div>
            <div className="mt-1.5 text-2xl font-semibold font-mono-num text-emerald-700">
              {formatINR(metrics.contributionPerOrder)}
            </div>
            <div className="mt-1 text-xs text-slate-500 font-mono-num">
              At {formatINR(assumptions.avgOrderValue)} AOV & {assumptions.grossMarginPct}% margin
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <div className="text-xs text-slate-500">Break-Even Threshold</div>
            <div className="mt-1.5 text-2xl font-semibold font-mono-num text-slate-900">
              {metrics.dailyBreakEvenOrders === Infinity ? 'N/A' : `${metrics.dailyBreakEvenOrders.toFixed(1)} orders/day`}
            </div>
            <div className="mt-1 text-xs text-slate-500 font-mono-num">
              {metrics.monthlyBreakEvenOrders} orders/month to cover fixed costs
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <div className="text-xs text-slate-500">30-Day Launch Execution</div>
            <div className="mt-1.5 text-2xl font-semibold font-mono-num text-slate-900">
              {completedTaskCount}/{totalTaskCount} tasks
            </div>
            <div className="mt-1 text-xs text-slate-500 font-mono-num">
              {validationLogs.length} student interviews logged
            </div>
          </div>
        </div>

        {/* Truthfulness & Strategic Guardrails */}
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <h2 className="text-base font-semibold text-slate-900">
            Operating Principles: Verified Context vs. Hypotheses to Test
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Every section separates real-world Dehradun campus context from assumptions you must prove in Week 1.
          </p>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="text-xs font-semibold text-emerald-700">Verified & Observable Context</div>
              <ul className="mt-2.5 space-y-2 text-sm text-slate-700 list-disc pl-4">
                <li>DBS Global University sits along the Selaqui / Chakrata Road corridor outside central Dehradun, where students reside in on-campus hostels and nearby PGs.</li>
                <li>Quick-commerce platforms generally enforce minimum order thresholds, handling/platform fees, and gate-only drop-offs rather than inside-hostel wing delivery.</li>
                <li>WhatsApp and UPI QR codes have near-universal adoption among Indian college students aged 18–25, enabling ₹0 tech launch costs.</li>
                <li>Retail FMCG/stationery wholesale margins in India typically range between 12% and 30% depending on category (lower on Maggi/chips, higher on stationery/water).</li>
              </ul>
            </div>
            <div>
              <div className="text-xs font-semibold text-amber-700">Founder Assumptions (Must Validate in Week 1)</div>
              <ul className="mt-2.5 space-y-2 text-sm text-slate-700 list-disc pl-4">
                <li>Exact total active student headcount living in DBS hostels and nearby PGs during current semester.</li>
                <li>Students’ true willingness to pay ₹10–₹15 delivery fee on orders between ₹99–₹198 (test via 40 Week-1 interviews).</li>
                <li>Exact hostel warden / gate security policy on evening intra-hostel runner movement after 9:00 PM.</li>
                <li>Actual Average Order Value (modeled at ₹145) and 30-day repeat purchase frequency (target &gt;35%).</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Quick Navigation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              id: 'financial-plan' as SectionId,
              title: 'Stress-Test Financial Model',
              desc: 'Adjust AOV, margin, delivery fee, and runner split to see break-even & 6-month P&L in INR.',
            },
            {
              id: 'mvp-strategy' as SectionId,
              title: 'Test WhatsApp MVP Flow',
              desc: 'Build a sample student cart and inspect the formatted WhatsApp order & real margin per basket.',
            },
            {
              id: 'launch-plan' as SectionId,
              title: 'Execute 30-Day Launch Plan',
              desc: 'Track Week 1–4 milestones and log real DBS student discovery interviews.',
            },
          ].map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onNavigate(card.id)}
              className="text-left bg-white border border-slate-200 rounded-xl p-5 hover:border-emerald-700 transition-colors cursor-pointer group"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-900">{card.title}</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-700 transition-colors" />
              </div>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">{card.desc}</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'business-model') {
    const bmcBlocks = [
      {
        title: 'Customer Segments',
        items: [
          'Primary: Residential hostel students (18–25) at DBS Global University, Dehradun.',
          'Secondary: Students living in nearby Selaqui / Chakrata Road PGs and shared flats.',
          'Power Niche: Night-owl exam preppers, assignment crunchers, and students without personal two-wheelers.',
        ],
      },
      {
        title: 'Value Proposition',
        items: [
          'Last-50-meter delivery directly to hostel blocks/rooms (or PG doors) vs. main-gate-only drops.',
          'Student-friendly baskets (₹99+ low barrier) with transparent ₹0–₹15 delivery charges.',
          '20-second WhatsApp ordering with zero app download + curated exam & midnight combos.',
        ],
      },
      {
        title: 'Channels',
        items: [
          'WhatsApp Business Catalog, Broadcast Lists & nightly 8:45 PM WhatsApp Status menus.',
          'Hostel Floor Captains (trusted peers living inside each hostel wing).',
          'Physical QR door-hangers, canteen table tents, and Instagram campus meme reels.',
        ],
      },
      {
        title: 'Customer Relationships',
        items: [
          'High-trust peer brand ("by DBS students, for DBS students").',
          '5-minute no-questions replacement/refund guarantee on wrong or damaged items.',
          'CampusPass loyalty membership (₹49/mo) and personalized referral codes.',
        ],
      },
      {
        title: 'Revenue Streams',
        items: [
          'Retail product margin (15%–25% wholesale-to-selling spread across 30 core SKUs).',
          'Tiered delivery fee (₹20 under ₹99, ₹12 for ₹99–₹198, ₹0 for ₹199+).',
          'CampusPass subscription (₹49/month) & future local restaurant/laundry lead commissions.',
        ],
      },
      {
        title: 'Key Activities',
        items: [
          'Twice-weekly wholesale procurement (Dehradun/Selaqui distributors) & stock rotation.',
          'Evening batch order aggregation (5:30 PM, 8:30 PM, 10:00 PM, 11:30 PM slots).',
          'WhatsApp catalog curation, UPI verification, and runner dispatch.',
        ],
      },
      {
        title: 'Key Resources',
        items: [
          'Micro-inventory stash (founder hostel/PG storage room — zero warehouse rent).',
          'Insulated delivery bags, WhatsApp Business number, and UPI Merchant QR.',
          '1–2 part-time student runners + Hostel Floor Captains.',
        ],
      },
      {
        title: 'Key Partners',
        items: [
          'Selaqui / Dehradun FMCG & stationery wholesalers for 15%–25% margin sourcing.',
          '1 nearby kirana store as zero-minimum emergency backup for unexpected stockouts.',
          'University E-Cell / hostel committees for compliant campus access.',
        ],
      },
      {
        title: 'Cost Structure',
        items: [
          'COGS (78%–83% of item sales): Direct cost of snacks, beverages, stationery, toiletries.',
          'Variable Fulfillment: ₹8–₹10 per drop (student runner payout + brown paper bag).',
          'Ultra-low Fixed Overhead: ₹1,200–₹2,500/mo (SIM, flyers, minor storage share).',
        ],
      },
    ];

    return (
      <div className="space-y-8">
        <div className="border-b border-slate-200 pb-6">
          <p className="text-xs font-medium tracking-wide text-slate-500">
            Section 01 · Lean Business Model Canvas & Operating Loop
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            CampusCart Business Model
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-slate-600 leading-relaxed">
            CampusCart operates as a hyper-local micro-fulfillment model. Instead of burning venture capital on dark-store leases and full-time salaried riders, it uses founder/PG micro-storage, batch evening slots, and inside-hostel peer delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {bmcBlocks.map((block, idx) => (
            <div key={block.title} className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="text-xs font-mono-num text-emerald-700">0{idx + 1}.</div>
              <h3 className="mt-1 text-base font-semibold text-slate-900">{block.title}</h3>
              <ul className="mt-3 space-y-2 text-xs text-slate-600 leading-relaxed list-disc pl-4">
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* How CampusCart Operates End-to-End */}
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <h3 className="text-base font-semibold text-slate-900 mb-4">
            End-to-End Daily Operating Loop (Scheduled Batch Model)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { step: 'Step 1 · 5:00 PM', title: 'Broadcast Menu', detail: 'Send evening WhatsApp Status & Broadcast with 3 combos + restocked snacks.' },
              { step: 'Step 2 · Continuous', title: 'WhatsApp Intake', detail: 'Students pick items from Catalog or text quick list + Room/PG + Slot.' },
              { step: 'Step 3 · Pre-Dispatch', title: 'UPI & Packing', detail: 'Verify UPI screenshot (or trusted repeat COD) and pack in labeled brown bags.' },
              { step: 'Step 4 · Batch Wave', title: 'Clustered Drop', detail: 'Deliver 4–8 orders in a single 25-minute hostel/PG sweep instead of 1-by-1 trips.' },
              { step: 'Step 5 · 12:00 AM', title: '5-Min Reconciliation', detail: 'Update Google Sheet stock & P&L; flag fast-moving SKUs for next morning restock.' },
            ].map((item) => (
              <div key={item.step} className="bg-slate-50 border border-slate-200/80 rounded-xl p-4">
                <div className="text-[11px] font-mono-num text-emerald-700 font-medium">{item.step}</div>
                <div className="mt-1 text-sm font-semibold text-slate-900">{item.title}</div>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (section === 'market-research') {
    return (
      <div className="space-y-8">
        <div className="border-b border-slate-200 pb-6">
          <p className="text-xs font-medium tracking-wide text-amber-700">
            Section 02 · Qualitative Context + Validation Hypotheses (No Invented Survey Stats)
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            Market Research: DBS Global University & Selaqui Belt
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-slate-600 leading-relaxed">
            Honest startup research never invents percentages before talking to customers. Below is the observable geographic and behavioral context of college students near DBS Global University, paired with the exact questions you must quantify in Week 1.
          </p>
        </div>

        {/* Target Customer Personas */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <div className="text-xs font-medium text-emerald-700">Primary Segment · Highest Density</div>
            <h3 className="mt-1 text-lg font-semibold text-slate-900">
              On-Campus Hostel Residents (UG & MBA, Age 18–24)
            </h3>
            <p className="mt-2 text-xs text-slate-600 leading-relaxed">
              Live in clustered multi-floor hostel wings with shared curfew rules, limited cooking appliances (mostly electric kettles), and periodic late-night study/social spikes.
            </p>
            <div className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-700">
              <div><span className="font-semibold">Core Pain Points:</span> Walking to main gate/highway shops at night; hostel tuck shop closing early or running out of variety; sudden need for A4 sheets/pens before 9 AM classes.</div>
              <div><span className="font-semibold">Order Timing Hypothesis:</span> Peak demand between 8:30 PM and 12:00 AM, plus pre-exam weekends.</div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <div className="text-xs font-medium text-slate-500">Secondary Segment · Higher Basket Size</div>
            <h3 className="mt-1 text-lg font-semibold text-slate-900">
              Off-Campus PG & Shared Flat Students (Selaqui / Chakrata Rd)
            </h3>
            <p className="mt-2 text-xs text-slate-600 leading-relaxed">
              Reside within 0.5–2.5 km of campus in private PGs or 2BHK flats. Typically lack vehicles and rely on walking or shared autos to reach local markets.
            </p>
            <div className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-700">
              <div><span className="font-semibold">Core Pain Points:</span> Carrying heavy 1L/2L water bottles, detergent, toiletries, and snacks from main road shops; monsoon/winter rain evenings in Dehradun.</div>
              <div><span className="font-semibold">Order Timing Hypothesis:</span> Stronger 5:30 PM–8:30 PM replenishment orders with higher AOV (₹160–₹220).</div>
            </div>
          </div>
        </div>

        {/* Demand Drivers & Bottom-Up Market Formula */}
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <h3 className="text-base font-semibold text-slate-900 mb-4">
            How to Calculate Real Campus Demand (Replace Placeholders After Week-1 Survey)
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                  <th className="py-2.5 px-4">Demand Layer</th>
                  <th className="py-2.5 px-4">Transparent Estimation Formula</th>
                  <th className="py-2.5 px-4">Example Illustrative Scenario (Assumption)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                <tr>
                  <td className="py-3 px-4 font-medium text-slate-900">Addressable Resident Base (DBS)</td>
                  <td className="py-3 px-4 text-slate-600">Total Hostel Beds + PGs within 2 km radius</td>
                  <td className="py-3 px-4 font-mono-num text-slate-700">Verify exact hostel occupancy in Week 1 (e.g., 1,200–2,000 students)</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-slate-900">Pilot Adoption Target (Month 1–3)</td>
                  <td className="py-3 px-4 text-slate-600">Active Weekly Buyers × Orders/Month × AOV</td>
                  <td className="py-3 px-4 font-mono-num text-slate-700">100–200 students × 3.5 orders/mo × ₹145 = ₹50,750–₹1,01,500 GMV/mo</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-slate-900">Dehradun Multi-Campus Expansion</td>
                  <td className="py-3 px-4 text-slate-600">DBS + UPES + Graphic Era + Uttaranchal Univ clusters</td>
                  <td className="py-3 px-4 font-mono-num text-slate-700">Replicate 30-SKU micro-hub playbook only after DBS hits &gt;35% repeat rate</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Week 1 Validation Questionnaire */}
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <h3 className="text-base font-semibold text-slate-900 mb-3">
            5-Question Field Validation Script (Use in Week 1 Before Buying Stock)
          </h3>
          <ol className="space-y-2.5 text-sm text-slate-700 list-decimal pl-5">
            <li>"What were the last 3 things you ran out of in your hostel/PG after 8 PM?" (Reveals true top SKUs vs. guesses.)</li>
            <li>"What did you do when you needed them—walked out, asked a friend, ordered Blinkit, or slept hungry?" (Measures urgency.)</li>
            <li>"If a classmate delivered Maggi, coffee, or assignment sheets straight to your hostel wing in 25 mins, would you pay ₹10–₹15 delivery or prefer ₹0 delivery above ₹199?" (Tests fee resistance.)</li>
            <li>"Which evening time window do you usually crave snacks or need essentials?" (Validates optimal batch slots.)</li>
            <li>"Would you place a ₹100 test order on WhatsApp this Friday if we launch in your block?" (Measures real commitment, not polite compliments.)</li>
          </ol>
        </div>
      </div>
    );
  }

  if (section === 'competitors') {
    const rows = [
      {
        factor: 'Final Delivery Point',
        campusCart: 'Hostel wing / room (via student captain) or exact PG door',
        blinkit: 'Campus main gate only (student must walk down)',
        kirana: 'No delivery; student must walk to shop',
        tuckShop: 'Inside campus ground floor only',
      },
      {
        factor: 'Minimum Order & Fees',
        campusCart: '₹0 fee on ₹199+; ₹12 on ₹99–₹198; ₹49/mo CampusPass',
        blinkit: 'Typically ₹199+ for free delivery + handling & surge fees',
        kirana: 'MRP with no fee, but costs 20–30 mins walking time',
        tuckShop: 'MRP, no fee, limited hours',
      },
      {
        factor: 'Late-Night Availability',
        campusCart: 'Scheduled 10:00 PM & 11:30 PM student study slots',
        blinkit: 'Depends on Selaqui dark-store radius & rider availability',
        kirana: 'Usually closes by 9:00–9:30 PM',
        tuckShop: 'Usually closes by 8:30–9:30 PM',
      },
      {
        factor: 'Student-Specific Assortment',
        campusCart: 'Curated snacks + A4 assignment sheets + practicals + discreet care',
        blinkit: 'Broad grocery catalog; weak on college practical/exam bundles',
        kirana: 'Basic groceries; rarely stocks specific college stationery',
        tuckShop: 'Limited snacks & tea; frequent stockouts',
      },
      {
        factor: 'Ordering Friction',
        campusCart: '20-sec WhatsApp message or Catalog tap (no app install)',
        blinkit: 'Dedicated mobile app + address pin setup',
        kirana: 'In-person walk',
        tuckShop: 'In-person queue during breaks',
      },
    ];

    return (
      <div className="space-y-8">
        <div className="border-b border-slate-200 pb-6">
          <p className="text-xs font-medium tracking-wide text-slate-500">
            Section 03 · Competitive Positioning Matrix
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            Competitor Analysis: CampusCart vs. Alternatives
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-slate-600 leading-relaxed">
            CampusCart cannot out-spend Blinkit or Zepto on 10-minute dark stores—nor should it try. Instead, it wins on the structural gaps national apps ignore: inside-hostel last-50-meter access, low-friction WhatsApp ordering, and student exam/stationery bundles.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
                  <th className="py-3.5 px-4 w-44">Dimension</th>
                  <th className="py-3.5 px-4 text-emerald-800 bg-emerald-50/50">CampusCart (Us)</th>
                  <th className="py-3.5 px-4">Blinkit / Zepto / Instamart</th>
                  <th className="py-3.5 px-4">Local Selaqui Kirana</th>
                  <th className="py-3.5 px-4">Campus Canteen / Tuck Shop</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                {rows.map((r) => (
                  <tr key={r.factor} className="align-top">
                    <td className="py-3.5 px-4 font-medium text-slate-900">{r.factor}</td>
                    <td className="py-3.5 px-4 text-slate-900 bg-emerald-50/20 font-medium">{r.campusCart}</td>
                    <td className="py-3.5 px-4 text-slate-600">{r.blinkit}</td>
                    <td className="py-3.5 px-4 text-slate-600">{r.kirana}</td>
                    <td className="py-3.5 px-4 text-slate-600">{r.tuckShop}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <h3 className="text-base font-semibold text-slate-900">
            Defensibility Note: What Happens if Quick-Commerce Targets DBS Directly?
          </h3>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Even if Blinkit delivers to the DBS Global University main gate in 12 minutes, external riders face two permanent disadvantages: (1) campus security restricts non-students from entering hostel corridors, and (2) unit economics forbid 10-minute solo trips on ₹100 baskets without ₹25–₹35 fees. CampusCart’s peer-captain + batch-slot model stays profitable on ₹120–₹150 orders.
          </p>
        </div>
      </div>
    );
  }

  if (section === 'revenue-model') {
    return (
      <div className="space-y-8">
        <div className="border-b border-slate-200 pb-6">
          <p className="text-xs font-medium tracking-wide text-slate-500">
            Section 04 · Monetization, Basket Economics & CampusPass
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            Revenue Model & Pricing Architecture
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-slate-600 leading-relaxed">
            Price transparency builds student trust. Never mark up branded MRP items (like ₹14 Maggi or ₹20 Lay’s) above MRP—students immediately spot overcharging. Earn from wholesale spread, tiered delivery fees, curated combos, and CampusPass.
          </p>
        </div>

        {/* Delivery Tier Table */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              tier: 'Micro-Basket (< ₹99)',
              fee: '₹20 Delivery Fee',
              rationale: 'Protects unit economics against ₹20–₹50 single-item orders; nudges students to add chips or a pen to cross ₹99.',
            },
            {
              tier: 'Standard Basket (₹99 – ₹198)',
              fee: '₹12 Delivery Fee',
              rationale: 'Core sweet spot. Combined with ~18% product margin (₹25), yields ₹37 gross revenue before ₹8–₹10 runner cost.',
            },
            {
              tier: 'Group / Stock-Up (₹199+)',
              fee: '₹0 Free Delivery',
              rationale: 'Encourages 2–3 roommates to pool orders. Margin alone (~₹38–₹45) covers delivery and yields net profit.',
            },
          ].map((t) => (
            <div key={t.tier} className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="text-xs font-medium text-slate-500">{t.tier}</div>
              <div className="mt-1.5 text-xl font-semibold font-mono-num text-emerald-700">{t.fee}</div>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">{t.rationale}</p>
            </div>
          ))}
        </div>

        {/* Category Margin Mix & CampusPass */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="text-base font-semibold text-slate-900 mb-4">
              Realistic Wholesale Product Margins by Category
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 font-medium">
                    <th className="py-2.5 px-3">Category</th>
                    <th className="py-2.5 px-3 text-right">Typical Margin</th>
                    <th className="py-2.5 px-3">Role in Basket Strategy</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="py-3 px-3 font-medium text-slate-900">Branded Snacks & Maggi</td>
                    <td className="py-3 px-3 text-right font-mono-num text-slate-700">12% – 16%</td>
                    <td className="py-3 px-3 text-slate-600">Traffic driver; brings students onto WhatsApp nightly.</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-medium text-slate-900">Beverages & Bottled Water</td>
                    <td className="py-3 px-3 text-right font-mono-num text-slate-700">18% – 30%</td>
                    <td className="py-3 px-3 text-slate-600">Margin booster; cold drinks & water add quick ₹20–₹40 to cart.</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-medium text-slate-900">Stationery & A4 Sheets</td>
                    <td className="py-3 px-3 text-right font-mono-num text-emerald-700 font-medium">25% – 35%</td>
                    <td className="py-3 px-3 text-slate-600">Highest-margin category; crucial during internal exams & labs.</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-medium text-slate-900">Personal Care & Toiletries</td>
                    <td className="py-3 px-3 text-right font-mono-num text-slate-700">18% – 24%</td>
                    <td className="py-3 px-3 text-slate-600">High ticket size (₹60–₹150/item) lifts AOV immediately.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6">
            <div className="text-xs font-medium text-emerald-700">Retention & Working Capital Engine</div>
            <h3 className="mt-1 text-base font-semibold text-slate-900">
              CampusPass Membership (₹49 / month)
            </h3>
            <p className="mt-2 text-xs text-slate-600 leading-relaxed">
              Unlocks ₹0 delivery on all orders ₹99+ during standard batch slots (4+ orders/month pays for itself for the student).
            </p>
            <div className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-700">
              <div className="flex justify-between">
                <span>Student break-even:</span>
                <span className="font-mono-num font-medium">5 orders/mo (saves ₹60 in fees)</span>
              </div>
              <div className="flex justify-between">
                <span>CampusCart upside:</span>
                <span className="font-mono-num font-medium">Upfront ₹49 cash + 2x order frequency</span>
              </div>
              <div className="flex justify-between">
                <span>Margin safeguard:</span>
                <span className="font-mono-num font-medium">Applies only on ₹99+ baskets</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (section === 'marketing') {
    const scripts = [
      {
        id: 'broadcast',
        title: '9:00 PM WhatsApp Status / Broadcast Drop',
        body: 'Hostel Night Drop is OPEN at DBS! 🍜\nToday’s Batch Slots: 9:30 PM & 11:00 PM\n\n🔥 Top Combos:\n• Study Fuel (2x Maggi + Cold Coffee + Chips) — ₹99\n• Exam Rescue (100 A4 Sheets + 2 Pens + Oreo) — ₹135\n\nReply with Item + Hostel/Room to order. Free delivery on ₹199+!',
      },
      {
        id: 'referral',
        title: 'Bag-Insert Referral Slip ("Give ₹15, Get ₹15")',
        body: 'Thanks for ordering with CampusCart! Want ₹15 off your next midnight snack? Share your code [NAME15] with a hostel friend. When they place their first ₹99+ WhatsApp order using your code, they get ₹15 off and you get ₹15 credit automatically.',
      },
    ];

    return (
      <div className="space-y-8">
        <div className="border-b border-slate-200 pb-6">
          <p className="text-xs font-medium tracking-wide text-slate-500">
            Section 06 · Zero-Paid-Ad Student Acquisition Engine
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            Student-Focused Marketing Strategy
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-slate-600 leading-relaxed">
            Never run paid Meta/Google ads for a single campus—geographic targeting leaks outside DBS. Acquire your first 100 paying customers for under ₹1,500 total using hostel peer distribution, WhatsApp loops, and hyper-relatable Instagram Reels.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              channel: '01. WhatsApp Broadcast & Status Loops',
              budget: '₹0',
              tactic: 'Save every buyer’s number (with permission) as "Name - Hostel Block". Post one crisp 8:45 PM Status menu nightly—no spamming 5 messages a day.',
            },
            {
              channel: '02. Hostel Floor Captains',
              budget: '₹5/order commission',
              tactic: 'Recruit 1 energetic student in each major hostel wing. They share the menu in unofficial floor WhatsApp groups and handle final wing drops.',
            },
            {
              channel: '03. Physical QR Door-Hangers & Canteen Stickers',
              budget: '₹600 for 300 prints',
              tactic: 'A single QR code that opens a pre-filled WhatsApp chat ("Hi CampusCart, send today’s menu!"). Place near hostel notice boards and PG gates.',
            },
            {
              channel: '04. Campus Instagram Reels (@campuscart.ddn)',
              budget: '₹0',
              tactic: '30-sec POV reels shot in Dehradun ("Walking 20 mins in rain vs. tapping WhatsApp at 11 PM", "Packing a ₹99 Exam Survival Kit"). Tag DBS clubs.',
            },
          ].map((c) => (
            <div key={c.channel} className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-900">{c.channel}</span>
                <span className="font-mono-num text-emerald-700 font-medium">{c.budget}</span>
              </div>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">{c.tactic}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {scripts.map((s) => (
            <div key={s.id} className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-slate-900">{s.title}</h3>
                <button
                  type="button"
                  onClick={() => copyText(s.id, s.body)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 hover:text-emerald-800 cursor-pointer"
                >
                  {copiedScript === s.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedScript === s.id ? 'Copied' : 'Copy'}
                </button>
              </div>
              <pre className="text-xs font-mono-num text-slate-700 whitespace-pre-wrap bg-slate-50 border border-slate-100 rounded-lg p-3.5 leading-relaxed">
                {s.body}
              </pre>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'operations') {
    const categories = ['All', 'Snacks & Instant', 'Beverages', 'Stationery', 'Personal Care', 'Daily Needs'];
    const filteredSkus =
      skuFilter === 'All' ? STARTER_SKUS : STARTER_SKUS.filter((s) => s.category === skuFilter);

    return (
      <div className="space-y-8">
        <div className="border-b border-slate-200 pb-6">
          <p className="text-xs font-medium tracking-wide text-slate-500">
            Section 07 · Sourcing, 80/20 Inventory, Batch Delivery & Service SOP
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            Operations Playbook
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-slate-600 leading-relaxed">
            Operational discipline separates profitable micro-commerce from chaotic hobby delivery. Keep inventory tight (high-velocity SKUs only), batch deliveries into scheduled waves, and maintain a strict 5-minute issue resolution standard.
          </p>
        </div>

        {/* 4 Operational Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              title: 'Sourcing (Dual-Layer Model)',
              body: 'Buy 80% of stock twice weekly from Dehradun wholesale markets (Paltan Bazaar / Saharanpur Road / Selaqui distributors) for 15%–25% margins. Keep a backup handshake with 1 local Selaqui kirana at 5%–8% discount for emergency restocks so you never cancel an order.',
            },
            {
              title: 'Inventory Control (FIFO & Weekly Pruning)',
              body: 'Start with ₹6,000–₹8,000 in 25–30 non-perishable SKUs (avoid fresh dairy/milk initially unless pre-ordered). Track stock in Google Sheets; any SKU with <3 units sold in 14 days gets discounted into a combo and replaced.',
            },
            {
              title: 'Delivery Model (Batch Slots Over Solo Runs)',
              body: 'Operate 4 daily slots: 5:30 PM, 8:30 PM, 10:00 PM, and 11:30 PM. Cutoff orders 15 minutes before each wave. Carrying 6 orders in one 25-minute sweep drops rider cost to ₹5–₹8/order instead of ₹25/order.',
            },
            {
              title: 'Customer Service (5-Minute Trust Rule)',
              body: 'If an item is damaged or wrong, instantly UPI-refund the item or bring a free replacement on the next slot with a ₹10 snack apology. Word-of-mouth spreads fast in hostels—both good and bad.',
            },
          ].map((p) => (
            <div key={p.title} className="bg-white border border-slate-200 rounded-xl p-5">
              <h3 className="text-sm font-semibold text-slate-900">{p.title}</h3>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>

        {/* Starter SKU Table */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Sample Starter Catalog (Illustrative Wholesale vs. Selling Prices)
              </h3>
              <p className="text-xs text-slate-500">
                Wholesale costs are indicative INR estimates—verify exact local quotes at Selaqui/Dehradun distributors in Week 1.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSkuFilter(cat)}
                  className={`px-2.5 py-1 text-xs rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    skuFilter === cat
                      ? 'bg-emerald-700 text-white border-emerald-700'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-medium text-slate-600">
                  <th className="py-3 px-4">Product</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4 text-right">Est. Cost</th>
                  <th className="py-3 px-4 text-right">Selling Price</th>
                  <th className="py-3 px-4 text-right">Margin %</th>
                  <th className="py-3 px-4">Merchandising Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredSkus.map((sku) => {
                  const marginPct = (((sku.sellingPrice - sku.wholesaleCost) / sku.sellingPrice) * 100).toFixed(1);
                  return (
                    <tr key={sku.id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4 font-medium text-slate-900">{sku.name}</td>
                      <td className="py-3 px-4 text-slate-600">{sku.category}</td>
                      <td className="py-3 px-4 text-right font-mono-num text-slate-600">
                        ₹{sku.wholesaleCost.toFixed(1)}
                      </td>
                      <td className="py-3 px-4 text-right font-mono-num font-medium text-slate-900">
                        ₹{sku.sellingPrice}
                      </td>
                      <td className="py-3 px-4 text-right font-mono-num text-emerald-700 font-medium">
                        {marginPct}%
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-600">{sku.fastMoverNote}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  if (section === 'growth') {
    const phases = [
      {
        phase: 'Phase 1 · Months 1–2',
        scope: 'DBS Global University & Selaqui PGs',
        gate: 'Exit Gate: 100+ unique customers, >35% repeat rate, positive monthly net profit',
        actions: [
          'Dominate 100% of DBS hostels and walkable Selaqui PGs before looking elsewhere.',
          'Refine top 40 SKUs, introduce CampusPass (₹49/mo), and build a 2-runner evening relay.',
        ],
      },
      {
        phase: 'Phase 2 · Months 3–5',
        scope: 'Dehradun Campus Cluster Expansion',
        gate: 'Target Clusters: UPES (Bidholi/Kandoli), Graphic Era, Uttaranchal University',
        actions: [
          'Replicate the exact "Campus Captain + Micro-Hub" pod with a trusted student co-lead at each new university.',
          'Centralize Dehradun wholesale buying across pods to negotiate 2%–4% extra distributor rebates.',
        ],
      },
      {
        phase: 'Phase 3 · Months 6–9',
        scope: 'High-Margin Add-On Verticals & Lightweight Web App',
        gate: 'Trigger: Build lightweight ordering PWA only when network exceeds 60–80 daily orders',
        actions: [
          'Layer zero-inventory commission services: hostel laundry pickup, photocopy/printout binding delivery, and local tiffin tie-ups.',
          'Shift from manual WhatsApp parsing to a simple web checkout that still pings WhatsApp/UPI for familiarity.',
        ],
      },
      {
        phase: 'Phase 4 · Months 10–18',
        scope: 'North India Tier-2 University Town Playbook',
        gate: 'Roorkee, Pantnagar, Solan, Manipal/Kota-style residential campus corridors',
        actions: [
          'Standardize a "CampusCart-in-a-Box" SOP (inventory list, captain comp plan, UPI ledger) for student operators in similar highway-edge colleges.',
        ],
      },
    ];

    return (
      <div className="space-y-8">
        <div className="border-b border-slate-200 pb-6">
          <p className="text-xs font-medium tracking-wide text-slate-500">
            Section 10 · Disciplined, Milestone-Gated Expansion
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            Growth Strategy: From DBS Hostel Pod to Multi-Campus Network
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-slate-600 leading-relaxed">
            Premature expansion kills student startups—expanding to a second college before fixing unit economics only multiplies losses. Every growth phase below requires passing a concrete profitability and retention gate first.
          </p>
        </div>

        <div className="space-y-4">
          {phases.map((p) => (
            <div key={p.phase} className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-mono-num font-medium text-emerald-700">{p.phase}</span>
                  <h3 className="text-lg font-semibold text-slate-900 mt-0.5">{p.scope}</h3>
                </div>
                <div className="text-xs font-medium text-slate-600 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg">
                  {p.gate}
                </div>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-slate-700 list-disc pl-5">
                {p.actions.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Risks Section
  return (
    <div className="space-y-8">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium tracking-wide text-slate-500">
          Section 11 · Operational, Financial, Competitive & Policy Safeguards
        </p>
        <h2 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
          Risk Analysis & Mitigation Matrix
        </h2>
        <p className="mt-2 max-w-3xl text-sm text-slate-600 leading-relaxed">
          Identifying failure modes upfront ensures a single bad week (like exam curfew changes or low-AOV orders) does not wipe out your working capital.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Specific Risk</th>
                <th className="py-3.5 px-4">Severity</th>
                <th className="py-3.5 px-4">Early Warning Signal</th>
                <th className="py-3.5 px-4">Actionable Mitigation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs sm:text-sm align-top">
              {RISK_ITEMS.map((r) => (
                <tr key={r.id}>
                  <td className="py-3.5 px-4 font-medium text-slate-900 whitespace-nowrap">{r.category}</td>
                  <td className="py-3.5 px-4 text-slate-700">{r.risk}</td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span
                      className={`font-medium ${
                        r.impact === 'High' ? 'text-red-700' : 'text-amber-700'
                      }`}
                    >
                      {r.likelihood} / {r.impact}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">{r.earlyWarning}</td>
                  <td className="py-3.5 px-4 text-slate-700">{r.mitigation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
