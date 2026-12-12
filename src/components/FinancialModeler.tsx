import React from 'react';
import { RotateCcw } from 'lucide-react';
import { DEFAULT_FINANCIAL_ASSUMPTIONS, FINANCIAL_PRESETS } from '../data/campusCartData';
import { FinancialAssumptions } from '../types/venture';

interface FinancialModelerProps {
  assumptions: FinancialAssumptions;
  onChange: (next: FinancialAssumptions) => void;
}

export function formatINR(value: number): string {
  const rounded = Math.round(value);
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(rounded);
}

export function computeFinancialMetrics(a: FinancialAssumptions) {
  const productMarginPerOrder = (a.avgOrderValue * a.grossMarginPct) / 100;
  const grossRevenuePerOrder = productMarginPerOrder + a.avgDeliveryFee;
  const contributionPerOrder = grossRevenuePerOrder - a.variableCostPerOrder;

  const monthlyBreakEvenOrders =
    contributionPerOrder > 0 ? Math.ceil(a.monthlyFixedCost / contributionPerOrder) : Infinity;
  const dailyBreakEvenOrders =
    monthlyBreakEvenOrders !== Infinity && a.activeDaysPerMonth > 0
      ? monthlyBreakEvenOrders / a.activeDaysPerMonth
      : Infinity;

  let cumulativeCash = -a.initialCapex;
  let paybackMonth: number | null = null;

  const months = Array.from({ length: 6 }, (_, i) => {
    const monthNum = i + 1;
    const dailyOrders = a.startingDailyOrders * Math.pow(1 + a.monthlyOrderGrowthPct / 100, i);
    const totalOrders = Math.round(dailyOrders * a.activeDaysPerMonth);
    const gmv = totalOrders * a.avgOrderValue;
    const productGrossProfit = totalOrders * productMarginPerOrder;
    const deliveryFeeIncome = totalOrders * a.avgDeliveryFee;
    const passIncome = monthNum >= 3 ? a.passSubscribersMonth3 * 49 * (monthNum === 3 ? 1 : 1 + (monthNum - 3) * 0.2) : monthNum === 2 ? Math.round(a.passSubscribersMonth3 * 0.4) * 49 : 0;
    const totalGrossIncome = productGrossProfit + deliveryFeeIncome + passIncome;
    const totalVariableCost = totalOrders * a.variableCostPerOrder;
    const netProfit = totalGrossIncome - totalVariableCost - a.monthlyFixedCost;
    cumulativeCash += netProfit;
    if (paybackMonth === null && cumulativeCash >= 0) {
      paybackMonth = monthNum;
    }

    return {
      monthNum,
      dailyOrders: Math.round(dailyOrders * 10) / 10,
      totalOrders,
      gmv,
      productGrossProfit,
      deliveryFeeIncome,
      passIncome,
      totalVariableCost,
      fixedCost: a.monthlyFixedCost,
      netProfit,
      cumulativeCash,
    };
  });

  return {
    productMarginPerOrder,
    grossRevenuePerOrder,
    contributionPerOrder,
    monthlyBreakEvenOrders,
    dailyBreakEvenOrders,
    paybackMonth,
    months,
  };
}

export const FinancialModeler: React.FC<FinancialModelerProps> = ({ assumptions, onChange }) => {
  const metrics = computeFinancialMetrics(assumptions);

  const updateField = (key: keyof FinancialAssumptions, value: number) => {
    if (Number.isNaN(value)) return;
    onChange({ ...assumptions, [key]: Math.max(0, value) });
  };

  const aovMatrix = [100, 145, 190];
  const dailyOrderMatrix = [10, 15, 25, 40];

  const capexBreakdown = [
    { item: 'Initial fast-moving 25–30 SKU inventory float', cost: Math.round(assumptions.initialCapex * 0.65), note: 'Snacks, Maggi, beverages, stationery, toiletries' },
    { item: 'Insulated delivery backpack + 2 reusable crates', cost: Math.round(assumptions.initialCapex * 0.14), note: 'Keeps cold drinks chilled & prevents crushing' },
    { item: 'Printed QR flyers, door hangers & referral slips', cost: Math.round(assumptions.initialCapex * 0.1), note: '300 flyers + 200 referral bag inserts' },
    { item: 'Brown paper bags, tape, secondary SIM & reserve', cost: assumptions.initialCapex - Math.round(assumptions.initialCapex * 0.65) - Math.round(assumptions.initialCapex * 0.14) - Math.round(assumptions.initialCapex * 0.1), note: 'Discreet packaging & emergency cash buffer' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-medium tracking-wide text-amber-700">
            Section 05 · All figures marked as adjustable founder assumptions (INR)
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            Financial Planning & Break-Even Engine
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-slate-600 leading-relaxed">
            Adjust any operational assumption below to test whether CampusCart stays profitable on a college student budget. Every rupee of unit contribution, break-even volume, and 6-month cash flow recalculates in real time.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {(Object.keys(FINANCIAL_PRESETS) as Array<keyof typeof FINANCIAL_PRESETS>).map((key) => {
            const preset = FINANCIAL_PRESETS[key];
            const isActive =
              assumptions.initialCapex === preset.values.initialCapex &&
              assumptions.startingDailyOrders === preset.values.startingDailyOrders &&
              assumptions.avgOrderValue === preset.values.avgOrderValue;
            return (
              <button
                key={key}
                type="button"
                onClick={() => onChange(preset.values)}
                className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => onChange(DEFAULT_FINANCIAL_ASSUMPTIONS)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Live Key Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Contribution Margin / Order</div>
          <div
            className={`mt-1.5 text-2xl font-semibold font-mono-num ${
              metrics.contributionPerOrder > 0 ? 'text-emerald-700' : 'text-red-600'
            }`}
          >
            {formatINR(metrics.contributionPerOrder)}
          </div>
          <div className="mt-1 text-xs text-slate-500 font-mono-num">
            {formatINR(metrics.productMarginPerOrder)} margin + {formatINR(assumptions.avgDeliveryFee)} fee − {formatINR(assumptions.variableCostPerOrder)} cost
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Monthly Break-Even Volume</div>
          <div className="mt-1.5 text-2xl font-semibold font-mono-num text-slate-900">
            {metrics.monthlyBreakEvenOrders === Infinity ? 'N/A' : `${metrics.monthlyBreakEvenOrders} orders`}
          </div>
          <div className="mt-1 text-xs text-slate-500 font-mono-num">
            {metrics.dailyBreakEvenOrders === Infinity
              ? 'Increase AOV or lower cost/order'
              : `~${metrics.dailyBreakEvenOrders.toFixed(1)} orders/day across ${assumptions.activeDaysPerMonth} days`}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Month-1 Net Operating Result</div>
          <div
            className={`mt-1.5 text-2xl font-semibold font-mono-num ${
              metrics.months[0].netProfit >= 0 ? 'text-emerald-700' : 'text-amber-700'
            }`}
          >
            {formatINR(metrics.months[0].netProfit)}
          </div>
          <div className="mt-1 text-xs text-slate-500 font-mono-num">
            {metrics.months[0].totalOrders} orders · GMV {formatINR(metrics.months[0].gmv)}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Capex Payback Timeline</div>
          <div className="mt-1.5 text-2xl font-semibold font-mono-num text-slate-900">
            {metrics.paybackMonth ? `Month ${metrics.paybackMonth}` : '> 6 Months'}
          </div>
          <div className="mt-1 text-xs text-slate-500 font-mono-num">
            Month-6 Cumulative Cash: {formatINR(metrics.months[5].cumulativeCash)}
          </div>
        </div>
      </div>

      {/* Assumptions Controls + Startup Investment Split */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-7 bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-5">
            <h3 className="text-base font-semibold text-slate-900">
              Interactive Financial Assumptions
            </h3>
            <span className="text-xs text-slate-500">Edit values to stress-test model</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
            <label className="block">
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
                <span>Initial Bootstrapped Capex (₹)</span>
                <span className="font-mono-num text-slate-900">{formatINR(assumptions.initialCapex)}</span>
              </div>
              <input
                type="range"
                min={5000}
                max={35000}
                step={500}
                value={assumptions.initialCapex}
                onChange={(e) => updateField('initialCapex', Number(e.target.value))}
                className="w-full accent-emerald-700 cursor-pointer"
              />
            </label>

            <label className="block">
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
                <span>Monthly Fixed Expenses (₹)</span>
                <span className="font-mono-num text-slate-900">{formatINR(assumptions.monthlyFixedCost)}</span>
              </div>
              <input
                type="range"
                min={500}
                max={12000}
                step={250}
                value={assumptions.monthlyFixedCost}
                onChange={(e) => updateField('monthlyFixedCost', Number(e.target.value))}
                className="w-full accent-emerald-700 cursor-pointer"
              />
            </label>

            <label className="block">
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
                <span>Average Order Value (₹)</span>
                <span className="font-mono-num text-slate-900">{formatINR(assumptions.avgOrderValue)}</span>
              </div>
              <input
                type="range"
                min={75}
                max={300}
                step={5}
                value={assumptions.avgOrderValue}
                onChange={(e) => updateField('avgOrderValue', Number(e.target.value))}
                className="w-full accent-emerald-700 cursor-pointer"
              />
            </label>

            <label className="block">
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
                <span>Blended Product Margin (%)</span>
                <span className="font-mono-num text-slate-900">{assumptions.grossMarginPct}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={30}
                step={1}
                value={assumptions.grossMarginPct}
                onChange={(e) => updateField('grossMarginPct', Number(e.target.value))}
                className="w-full accent-emerald-700 cursor-pointer"
              />
            </label>

            <label className="block">
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
                <span>Blended Delivery Fee / Order (₹)</span>
                <span className="font-mono-num text-slate-900">{formatINR(assumptions.avgDeliveryFee)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={25}
                step={1}
                value={assumptions.avgDeliveryFee}
                onChange={(e) => updateField('avgDeliveryFee', Number(e.target.value))}
                className="w-full accent-emerald-700 cursor-pointer"
              />
            </label>

            <label className="block">
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
                <span>Variable Cost / Order (Rider + Bag)</span>
                <span className="font-mono-num text-slate-900">{formatINR(assumptions.variableCostPerOrder)}</span>
              </div>
              <input
                type="range"
                min={2}
                max={25}
                step={1}
                value={assumptions.variableCostPerOrder}
                onChange={(e) => updateField('variableCostPerOrder', Number(e.target.value))}
                className="w-full accent-emerald-700 cursor-pointer"
              />
            </label>

            <label className="block">
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
                <span>Month-1 Daily Orders</span>
                <span className="font-mono-num text-slate-900">{assumptions.startingDailyOrders} / day</span>
              </div>
              <input
                type="range"
                min={5}
                max={40}
                step={1}
                value={assumptions.startingDailyOrders}
                onChange={(e) => updateField('startingDailyOrders', Number(e.target.value))}
                className="w-full accent-emerald-700 cursor-pointer"
              />
            </label>

            <label className="block">
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
                <span>Monthly Order Growth Rate (%)</span>
                <span className="font-mono-num text-slate-900">{assumptions.monthlyOrderGrowthPct}%</span>
              </div>
              <input
                type="range"
                min={5}
                max={50}
                step={1}
                value={assumptions.monthlyOrderGrowthPct}
                onChange={(e) => updateField('monthlyOrderGrowthPct', Number(e.target.value))}
                className="w-full accent-emerald-700 cursor-pointer"
              />
            </label>
          </div>
        </div>

        {/* Startup Capex & Monthly Opex Breakdown */}
        <div className="xl:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-semibold text-slate-900 border-b border-slate-100 pb-3 mb-4">
              Startup Capital Allocation ({formatINR(assumptions.initialCapex)})
            </h3>
            <div className="divide-y divide-slate-100">
              {capexBreakdown.map((row) => (
                <div key={row.item} className="py-2.5 flex items-start justify-between gap-4">
                  <div>
                    <div className="text-sm font-medium text-slate-800">{row.item}</div>
                    <div className="text-xs text-slate-500">{row.note}</div>
                  </div>
                  <div className="text-sm font-mono-num font-medium text-slate-900 shrink-0">
                    {formatINR(row.cost)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-200 text-xs text-slate-600 leading-relaxed">
            <span className="font-semibold text-slate-800">Monthly Fixed Cost ({formatINR(assumptions.monthlyFixedCost)}): </span>
            Covers dedicated WhatsApp Business SIM (₹299), recurring flyer/poster reprints (₹600), room storage/electricity share (₹800), and miscellaneous contingency (₹{Math.max(0, assumptions.monthlyFixedCost - 1699)}). Zero mobile app server burn.
          </div>
        </div>
      </div>

      {/* 6-Month P&L Projection Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-slate-900">
            6-Month Projected Income & Cash Flow Statement (INR)
          </h3>
          <span className="text-xs text-slate-500 font-mono-num">
            Operating {assumptions.activeDaysPerMonth} days/mo · CampusPass (₹49/mo) starts Month 2
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-medium text-slate-600">
                <th className="py-3 px-4">Month</th>
                <th className="py-3 px-4 text-right">Orders/Day</th>
                <th className="py-3 px-4 text-right">Monthly Orders</th>
                <th className="py-3 px-4 text-right">Total GMV</th>
                <th className="py-3 px-4 text-right">Product Margin</th>
                <th className="py-3 px-4 text-right">Delivery + Pass</th>
                <th className="py-3 px-4 text-right">Variable + Fixed</th>
                <th className="py-3 px-4 text-right">Net Profit</th>
                <th className="py-3 px-4 text-right">Cum. Cash</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {metrics.months.map((m) => (
                <tr key={m.monthNum} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 px-4 font-medium text-slate-900">Month {m.monthNum}</td>
                  <td className="py-3 px-4 text-right font-mono-num text-slate-700">{m.dailyOrders}</td>
                  <td className="py-3 px-4 text-right font-mono-num text-slate-900">{m.totalOrders}</td>
                  <td className="py-3 px-4 text-right font-mono-num text-slate-700">{formatINR(m.gmv)}</td>
                  <td className="py-3 px-4 text-right font-mono-num text-slate-700">
                    {formatINR(m.productGrossProfit)}
                  </td>
                  <td className="py-3 px-4 text-right font-mono-num text-slate-700">
                    {formatINR(m.deliveryFeeIncome + m.passIncome)}
                  </td>
                  <td className="py-3 px-4 text-right font-mono-num text-slate-600">
                    {formatINR(m.totalVariableCost + m.fixedCost)}
                  </td>
                  <td
                    className={`py-3 px-4 text-right font-mono-num font-semibold ${
                      m.netProfit >= 0 ? 'text-emerald-700' : 'text-red-600'
                    }`}
                  >
                    {formatINR(m.netProfit)}
                  </td>
                  <td
                    className={`py-3 px-4 text-right font-mono-num font-medium ${
                      m.cumulativeCash >= 0 ? 'text-emerald-700' : 'text-amber-700'
                    }`}
                  >
                    {formatINR(m.cumulativeCash)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Sensitivity Matrix */}
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <h3 className="text-base font-semibold text-slate-900">
          Monthly Net Profit Sensitivity Matrix (AOV vs. Daily Orders)
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          Holding your current margin ({assumptions.grossMarginPct}%), fee ({formatINR(assumptions.avgDeliveryFee)}), variable cost ({formatINR(assumptions.variableCostPerOrder)}), and fixed cost ({formatINR(assumptions.monthlyFixedCost)}) constant.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-medium text-slate-600">
                <th className="py-2.5 px-4">Basket Size (AOV)</th>
                {dailyOrderMatrix.map((d) => (
                  <th key={d} className="py-2.5 px-4 text-right font-mono-num">
                    {d} orders/day ({d * assumptions.activeDaysPerMonth}/mo)
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {aovMatrix.map((aov) => {
                const contrib =
                  (aov * assumptions.grossMarginPct) / 100 +
                  assumptions.avgDeliveryFee -
                  assumptions.variableCostPerOrder;
                return (
                  <tr key={aov}>
                    <td className="py-3 px-4 font-medium text-slate-900 font-mono-num">
                      {formatINR(aov)} AOV
                    </td>
                    {dailyOrderMatrix.map((d) => {
                      const net =
                        d * assumptions.activeDaysPerMonth * contrib - assumptions.monthlyFixedCost;
                      return (
                        <td
                          key={d}
                          className={`py-3 px-4 text-right font-mono-num font-medium ${
                            net >= 0 ? 'text-emerald-700' : 'text-red-600'
                          }`}
                        >
                          {formatINR(net)}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
