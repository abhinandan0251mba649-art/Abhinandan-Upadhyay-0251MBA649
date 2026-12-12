import React, { useState } from 'react';
import { Check, Copy, Minus, Plus, ShoppingBag } from 'lucide-react';
import { STARTER_SKUS } from '../data/campusCartData';
import { formatINR } from './FinancialModeler';

export const WhatsAppMvpSimulator: React.FC = () => {
  const [cart, setCart] = useState<Record<string, number>>({
    'sku-1': 2,
    'sku-6': 1,
    'sku-9': 1,
  });
  const [hostelBlock, setHostelBlock] = useState('DBS Boys Hostel B · Room 204');
  const [slot, setSlot] = useState('10:00 PM Night Slot');
  const [hasCampusPass, setHasCampusPass] = useState(false);
  const [copied, setCopied] = useState(false);

  const updateQty = (id: string, delta: number) => {
    setCart((prev) => {
      const nextQty = (prev[id] || 0) + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: nextQty };
    });
  };

  const selectedItems = STARTER_SKUS.filter((sku) => (cart[sku.id] || 0) > 0).map((sku) => ({
    ...sku,
    qty: cart[sku.id],
    lineTotal: sku.sellingPrice * cart[sku.id],
    lineCost: sku.wholesaleCost * cart[sku.id],
  }));

  const subtotal = selectedItems.reduce((sum, i) => sum + i.lineTotal, 0);
  const totalCost = selectedItems.reduce((sum, i) => sum + i.lineCost, 0);

  let deliveryFee = 0;
  if (subtotal > 0) {
    if (hasCampusPass && subtotal >= 99) {
      deliveryFee = 0;
    } else if (subtotal >= 199) {
      deliveryFee = 0;
    } else if (subtotal >= 99) {
      deliveryFee = 12;
    } else {
      deliveryFee = 20;
    }
  }

  const grandTotal = subtotal + deliveryFee;
  const estMargin = subtotal - totalCost + deliveryFee;

  const formattedMessage = [
    '*CAMPUSCART ORDER — DBS GLOBAL UNIVERSITY*',
    `Drop Location: ${hostelBlock}`,
    `Delivery Slot: ${slot}`,
    hasCampusPass ? 'Membership: CampusPass Active' : 'Membership: Standard',
    '---',
    ...(selectedItems.length > 0
      ? selectedItems.map((i) => `${i.qty}x ${i.name} — ₹${i.lineTotal}`)
      : ['(No items selected)']),
    '---',
    `Items Subtotal: ₹${subtotal}`,
    `Delivery Fee: ${deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}`,
    `*Total Payable via UPI: ₹${grandTotal}*`,
  ].join('\n');

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium tracking-wide text-slate-500">
          Section 08 · Zero-App Launch Architecture (Total Tech Cost: ₹0/month)
        </p>
        <h2 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
          MVP Development: No-App WhatsApp Commerce Stack
        </h2>
        <p className="mt-2 max-w-3xl text-sm text-slate-600 leading-relaxed">
          Building a custom Android/iOS app before hitting 100 paying customers wastes ₹50,000+ and 8 weeks of engineering time. Launch in 48 hours using tools students already check 40 times a day: WhatsApp Business, UPI QR, and a Google Sheet ledger.
        </p>
      </div>

      {/* 4-Step Zero-Code Tech Stack */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          {
            step: '01. Storefront',
            tool: 'WhatsApp Business Catalog',
            cost: '₹0',
            detail: 'Group 25–30 SKUs into 4 clean collections: Midnight Snacks, Exam Stationery, Personal Care, and ₹99 Combos.',
          },
          {
            step: '02. Order Intake',
            tool: 'Quick Replies + Pre-Filled Text',
            cost: '₹0',
            detail: 'Students tap items in the catalog or send a 3-line template (Items + Room/PG + Slot). Takes under 20 seconds.',
          },
          {
            step: '03. Payments',
            tool: 'GPay / PhonePe Business QR',
            cost: '₹0 MDR',
            detail: 'Zero transaction fees on UPI. Prepayment required for first-time buyers and all 10:30 PM+ slots to block fake orders.',
          },
          {
            step: '04. Ledger & Stock',
            tool: 'Google Sheets Mobile App',
            cost: '₹0',
            detail: 'Log Order ID, Room, Items, Revenue, COGS, and Runner Split per batch. Auto-computes daily net profit.',
          },
        ].map((item) => (
          <div key={item.step} className="bg-white border border-slate-200 rounded-xl p-5">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>{item.step}</span>
              <span className="font-mono-num font-semibold text-emerald-700">{item.cost}</span>
            </div>
            <h3 className="mt-2 text-base font-semibold text-slate-900">{item.tool}</h3>
            <p className="mt-2 text-xs text-slate-600 leading-relaxed">{item.detail}</p>
          </div>
        ))}
      </div>

      {/* Interactive WhatsApp Order Simulator */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Interactive WhatsApp Order Builder & Margin Preview
            </h3>
            <p className="text-xs text-slate-500">
              Test how basket size and CampusPass impact student pricing and your live gross contribution.
            </p>
          </div>
          <span className="text-xs font-mono-num text-emerald-700 font-medium">
            {selectedItems.length} SKUs in cart · Est. Gross Contribution {formatINR(estMargin)}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Catalog Picker */}
          <div className="lg:col-span-7 p-6 border-b lg:border-b-0 lg:border-r border-slate-200 max-h-[460px] overflow-y-auto">
            <div className="text-xs font-medium text-slate-500 mb-3">
              Tap + / − to assemble a realistic student basket
            </div>
            <div className="divide-y divide-slate-100">
              {STARTER_SKUS.slice(0, 10).map((sku) => {
                const qty = cart[sku.id] || 0;
                return (
                  <div key={sku.id} className="py-3 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-slate-900 truncate">{sku.name}</div>
                      <div className="text-xs text-slate-500 font-mono-num">
                        MRP {formatINR(sku.sellingPrice)} · Cost {formatINR(sku.wholesaleCost)} · {sku.category}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => updateQty(sku.id, -1)}
                        disabled={qty === 0}
                        aria-label={`Remove ${sku.name}`}
                        className="w-8 h-8 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center text-sm font-mono-num font-medium text-slate-900">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(sku.id, 1)}
                        aria-label={`Add ${sku.name}`}
                        className="w-8 h-8 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Live WhatsApp Message Output */}
          <div className="lg:col-span-5 p-6 bg-slate-50/60 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-3">
                <label className="block">
                  <span className="text-xs font-medium text-slate-700">Hostel / PG Location</span>
                  <input
                    type="text"
                    value={hostelBlock}
                    onChange={(e) => setHostelBlock(e.target.value)}
                    className="mt-1 w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-700"
                  />
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="text-xs font-medium text-slate-700">Batch Delivery Slot</span>
                    <select
                      value={slot}
                      onChange={(e) => setSlot(e.target.value)}
                      className="mt-1 w-full px-2.5 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-700"
                    >
                      <option>5:30 PM Evening Slot</option>
                      <option>8:30 PM Dinner Slot</option>
                      <option>10:00 PM Night Slot</option>
                      <option>11:30 PM Late Study Slot</option>
                    </select>
                  </label>

                  <div className="flex items-end">
                    <button
                      type="button"
                      onClick={() => setHasCampusPass((v) => !v)}
                      className={`w-full px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                        hasCampusPass
                          ? 'bg-emerald-700 text-white border-emerald-700'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {hasCampusPass ? 'CampusPass: ON' : 'CampusPass: OFF'}
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                    <ShoppingBag className="w-3.5 h-3.5 text-emerald-700" />
                    Formatted WhatsApp Order Preview
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 hover:text-emerald-800 cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copied' : 'Copy Text'}
                  </button>
                </div>
                <pre className="text-xs font-mono-num text-slate-800 whitespace-pre-wrap leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
                  {formattedMessage}
                </pre>
              </div>
            </div>

            <div className="text-xs text-slate-600 border-t border-slate-200 pt-3">
              <span className="font-semibold text-slate-800">App Graduation Trigger: </span>
              Only invest in a custom PWA/mobile app once daily orders consistently exceed 60–80/day for 30 straight days and WhatsApp manual order parsing takes &gt;90 minutes/evening.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
