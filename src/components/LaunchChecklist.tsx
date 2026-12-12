import React, { useState } from 'react';
import { CheckSquare, Square, Plus, Trash2 } from 'lucide-react';
import { LAUNCH_TASKS } from '../data/campusCartData';
import { ValidationEntry } from '../types/venture';

interface LaunchChecklistProps {
  completedTaskIds: string[];
  onToggleTask: (id: string) => void;
  validationLogs: ValidationEntry[];
  onAddValidation: (entry: ValidationEntry) => void;
  onRemoveValidation: (id: string) => void;
}

export const LaunchChecklist: React.FC<LaunchChecklistProps> = ({
  completedTaskIds,
  onToggleTask,
  validationLogs,
  onAddValidation,
  onRemoveValidation,
}) => {
  const [activeWeek, setActiveWeek] = useState<'all' | 1 | 2 | 3 | 4>('all');
  const [segment, setSegment] = useState<'Campus Hostel' | 'Nearby PG / Flat'>('Campus Hostel');
  const [painPoint, setPainPoint] = useState('');
  const [fee, setFee] = useState('15');
  const [slot, setSlot] = useState('9:30 PM - 11:00 PM');
  const [notes, setNotes] = useState('');

  const weeks: Array<{ week: 1 | 2 | 3 | 4; goal: string; milestone: string }> = [
    {
      week: 1,
      goal: 'Field Validation, Wholesale Sourcing & WhatsApp Setup',
      milestone: '40 student interviews logged + 30 SKUs stocked',
    },
    {
      week: 2,
      goal: 'Soft Launch in 1 Boys & 1 Girls Hostel / PG Block',
      milestone: '25 paying orders · Verify AOV ≥ ₹130',
    },
    {
      week: 3,
      goal: 'Referral Engine & Hostel Floor Captains',
      milestone: '60 cumulative unique paying customers',
    },
    {
      week: 4,
      goal: 'CampusPass Pilot & Part-Time Runner Handoff',
      milestone: '100 paying customers · Month-1 P&L positive',
    },
  ];

  const handleSubmitLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!painPoint.trim()) return;
    onAddValidation({
      id: `val-${Date.now()}`,
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
      segment,
      painPoint: painPoint.trim(),
      willingnessToPayFee: Number(fee) || 0,
      preferredSlot: slot,
      notes: notes.trim(),
    });
    setPainPoint('');
    setNotes('');
  };

  const completedCount = completedTaskIds.length;
  const totalCount = LAUNCH_TASKS.length;
  const progressPct = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-medium tracking-wide text-slate-500">
            Section 09 · Road to First 100 Paying Customers
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            30-Day Launch Plan & Field Validation Log
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-slate-600 leading-relaxed">
            A disciplined four-week execution roadmap for a student founder. Check off tasks as you execute in Dehradun, and log real student interviews below so your catalog and pricing are driven by actual campus feedback rather than guesswork.
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 shrink-0">
          <div className="text-xs text-slate-500">Execution Progress</div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-xl font-semibold font-mono-num text-emerald-700">{progressPct}%</span>
            <span className="text-xs font-mono-num text-slate-500">
              ({completedCount}/{totalCount} tasks done)
            </span>
          </div>
        </div>
      </div>

      {/* Week Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {(['all', 1, 2, 3, 4] as const).map((w) => (
          <button
            key={String(w)}
            type="button"
            onClick={() => setActiveWeek(w)}
            className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeWeek === w
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {w === 'all' ? 'All 4 Weeks' : `Week ${w}`}
          </button>
        ))}
      </div>

      {/* Weekly Task Cards */}
      <div className="space-y-6">
        {weeks
          .filter((w) => activeWeek === 'all' || activeWeek === w.week)
          .map((weekMeta) => {
            const tasks = LAUNCH_TASKS.filter((t) => t.week === weekMeta.week);
            const weekDone = tasks.filter((t) => completedTaskIds.includes(t.id)).length;
            return (
              <div key={weekMeta.week} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-6 py-4 bg-slate-50/70 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-medium text-emerald-700">
                      Week {weekMeta.week} · Target: {weekMeta.milestone}
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 mt-0.5">{weekMeta.goal}</h3>
                  </div>
                  <div className="text-xs font-mono-num text-slate-600 shrink-0">
                    {weekDone}/{tasks.length} completed
                  </div>
                </div>
                <div className="divide-y divide-slate-100">
                  {tasks.map((task) => {
                    const done = completedTaskIds.includes(task.id);
                    return (
                      <button
                        key={task.id}
                        type="button"
                        onClick={() => onToggleTask(task.id)}
                        className="w-full text-left px-6 py-4 flex items-start gap-4 hover:bg-slate-50/70 transition-colors cursor-pointer"
                      >
                        <span className="mt-0.5 text-emerald-700 shrink-0">
                          {done ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5 text-slate-400" />}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div
                            className={`text-sm font-medium ${
                              done ? 'line-through text-slate-400' : 'text-slate-900'
                            }`}
                          >
                            {task.title}
                          </div>
                          <div className="mt-1 text-xs text-slate-600">{task.ownerAction}</div>
                          <div className="mt-1.5 text-xs font-mono-num text-emerald-700">
                            Measurable Target: {task.metricTarget}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
      </div>

      {/* Real Field Validation Interview Log */}
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="border-b border-slate-100 pb-4 mb-5">
          <h3 className="text-base font-semibold text-slate-900">
            Student Discovery Interview Tracker (Zero Fabricated Data)
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Record real conversations with DBS Global University hostel and PG students here. Your log is saved locally in your browser.
          </p>
        </div>

        <form onSubmit={handleSubmitLog} className="grid grid-cols-1 md:grid-cols-12 gap-3 mb-6">
          <select
            value={segment}
            onChange={(e) => setSegment(e.target.value as 'Campus Hostel' | 'Nearby PG / Flat')}
            className="md:col-span-3 px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-700"
          >
            <option value="Campus Hostel">Campus Hostel</option>
            <option value="Nearby PG / Flat">Nearby PG / Flat</option>
          </select>
          <input
            type="text"
            placeholder="Top item needed / pain point (e.g., 11 PM snacks, assignment sheets)"
            value={painPoint}
            onChange={(e) => setPainPoint(e.target.value)}
            required
            className="md:col-span-4 px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-700"
          />
          <input
            type="number"
            min={0}
            max={50}
            placeholder="Max Fee ₹"
            value={fee}
            onChange={(e) => setFee(e.target.value)}
            className="md:col-span-2 px-3 py-2 text-xs font-mono-num bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-700"
          />
          <input
            type="text"
            placeholder="Preferred slot"
            value={slot}
            onChange={(e) => setSlot(e.target.value)}
            className="md:col-span-2 px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-700"
          />
          <button
            type="submit"
            className="md:col-span-1 inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-medium bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Log
          </button>
        </form>

        {validationLogs.length === 0 ? (
          <div className="text-center py-8 border border-dashed border-slate-200 rounded-xl bg-slate-50/50">
            <p className="text-sm font-medium text-slate-700">No student interviews logged yet</p>
            <p className="mt-1 text-xs text-slate-500">
              Complete Week 1 interviews with 40 DBS hostel & PG students and log real responses above.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                  <th className="py-2.5 px-3">Date</th>
                  <th className="py-2.5 px-3">Segment</th>
                  <th className="py-2.5 px-3">Pain Point / Requested Items</th>
                  <th className="py-2.5 px-3 text-right">Willing Fee</th>
                  <th className="py-2.5 px-3">Preferred Slot</th>
                  <th className="py-2.5 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {validationLogs.map((entry) => (
                  <tr key={entry.id}>
                    <td className="py-2.5 px-3 font-mono-num text-slate-500">{entry.date}</td>
                    <td className="py-2.5 px-3 font-medium text-slate-800">{entry.segment}</td>
                    <td className="py-2.5 px-3 text-slate-700">{entry.painPoint}</td>
                    <td className="py-2.5 px-3 text-right font-mono-num text-emerald-700">
                      ₹{entry.willingnessToPayFee}
                    </td>
                    <td className="py-2.5 px-3 text-slate-600">{entry.preferredSlot}</td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        type="button"
                        onClick={() => onRemoveValidation(entry.id)}
                        aria-label="Delete log"
                        className="text-slate-400 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5 inline" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
