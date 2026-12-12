/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import {
  DEFAULT_FINANCIAL_ASSUMPTIONS,
  LAUNCH_TASKS,
  NAV_SECTIONS,
} from './data/campusCartData';
import { FinancialAssumptions, SectionId, ValidationEntry } from './types/venture';
import { FinancialModeler } from './components/FinancialModeler';
import { WhatsAppMvpSimulator } from './components/WhatsAppMvpSimulator';
import { LaunchChecklist } from './components/LaunchChecklist';
import { InvestorPitchView } from './components/InvestorPitchView';
import { SectionViews } from './components/SectionViews';

const STORAGE_KEYS = {
  assumptions: 'campuscart_assumptions_v1',
  tasks: 'campuscart_completed_tasks_v1',
  validations: 'campuscart_validation_logs_v1',
  section: 'campuscart_active_section_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>(() =>
    readStorage<SectionId>(STORAGE_KEYS.section, 'overview')
  );
  const [assumptions, setAssumptions] = useState<FinancialAssumptions>(() =>
    readStorage<FinancialAssumptions>(STORAGE_KEYS.assumptions, DEFAULT_FINANCIAL_ASSUMPTIONS)
  );
  const [completedTaskIds, setCompletedTaskIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.tasks, [])
  );
  const [validationLogs, setValidationLogs] = useState<ValidationEntry[]>(() =>
    readStorage<ValidationEntry[]>(STORAGE_KEYS.validations, [])
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.section, JSON.stringify(activeSection));
    } catch {
      // ignore storage errors
    }
  }, [activeSection]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.assumptions, JSON.stringify(assumptions));
    } catch {
      // ignore storage errors
    }
  }, [assumptions]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(completedTaskIds));
    } catch {
      // ignore storage errors
    }
  }, [completedTaskIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.validations, JSON.stringify(validationLogs));
    } catch {
      // ignore storage errors
    }
  }, [validationLogs]);

  const handleSelectSection = (id: SectionId) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTask = (taskId: string) => {
    setCompletedTaskIds((prev) =>
      prev.includes(taskId) ? prev.filter((id) => id !== taskId) : [...prev, taskId]
    );
  };

  const addValidation = (entry: ValidationEntry) => {
    setValidationLogs((prev) => [entry, ...prev]);
  };

  const removeValidation = (id: string) => {
    setValidationLogs((prev) => prev.filter((item) => item.id !== id));
  };

  const currentNav = NAV_SECTIONS.find((n) => n.id === activeSection) || NAV_SECTIONS[0];
  const groups: Array<'Foundation' | 'Economics' | 'Execution' | 'Scale & Pitch'> = [
    'Foundation',
    'Economics',
    'Execution',
    'Scale & Pitch',
  ];

  const renderNavItems = () => (
    <div className="space-y-6">
      {groups.map((group) => (
        <div key={group}>
          <div className="px-3 text-[11px] font-medium text-slate-400 tracking-wide mb-1.5">
            {group}
          </div>
          <nav className="space-y-0.5">
            {NAV_SECTIONS.filter((item) => item.group === group).map((item) => {
              const isActive = item.id === activeSection;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectSection(item.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-lg transition-colors text-left cursor-pointer ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-800'
                      : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                  }`}
                >
                  <span className="font-mono-num text-[11px] text-slate-400 w-5 shrink-0">
                    {item.index}
                  </span>
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col w-64 shrink-0 bg-white border-r border-slate-200 sticky top-0 h-screen overflow-y-auto">
        <div className="h-14 px-5 flex items-center border-b border-slate-200 shrink-0">
          <span className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap">
            CampusCart
          </span>
        </div>
        <div className="p-4 flex-1">{renderNavItems()}</div>
        <div className="p-4 border-t border-slate-200 text-[11px] text-slate-500">
          <div>DBS Global University · Dehradun</div>
          <div className="mt-0.5 font-mono-num">
            {completedTaskIds.length}/{LAUNCH_TASKS.length} launch steps done
          </div>
        </div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-white h-full overflow-y-auto border-r border-slate-200 z-10 flex flex-col">
            <div className="h-14 px-5 flex items-center justify-between border-b border-slate-200">
              <span className="font-display text-lg font-bold text-slate-900">CampusCart</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation"
                className="p-2 text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 flex-1">{renderNavItems()}</div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar Contract: Breadcrumb on left, 1 primary action on right */}
        <header className="h-14 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation"
              className="lg:hidden p-2 -ml-2 text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-xs sm:text-sm truncate">
              <span className="text-slate-400 hidden sm:inline">Venture Blueprint</span>
              <span className="text-slate-300 hidden sm:inline">/</span>
              <span className="font-medium text-slate-900 truncate">
                {currentNav.index}. {currentNav.label}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleSelectSection('investor-pitch')}
              className="px-3.5 py-2 text-xs font-medium bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Investor Pitch
            </button>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-8 py-8 max-w-6xl w-full mx-auto">
          {activeSection === 'financial-plan' ? (
            <FinancialModeler assumptions={assumptions} onChange={setAssumptions} />
          ) : activeSection === 'mvp-strategy' ? (
            <WhatsAppMvpSimulator />
          ) : activeSection === 'launch-plan' ? (
            <LaunchChecklist
              completedTaskIds={completedTaskIds}
              onToggleTask={toggleTask}
              validationLogs={validationLogs}
              onAddValidation={addValidation}
              onRemoveValidation={removeValidation}
            />
          ) : activeSection === 'investor-pitch' ? (
            <InvestorPitchView assumptions={assumptions} />
          ) : (
            <SectionViews
              section={activeSection}
              assumptions={assumptions}
              completedTaskCount={completedTaskIds.length}
              totalTaskCount={LAUNCH_TASKS.length}
              validationLogs={validationLogs}
              onNavigate={handleSelectSection}
            />
          )}
        </main>
      </div>
    </div>
  );
}
