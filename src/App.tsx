import { useCallback, useState } from 'react';
import {
  Calendar,
  Check,
  FileSpreadsheet,
  Printer,
  Wand2,
} from 'lucide-react';
import { BusinessProfileModule } from './components/BusinessProfileModule';
import { CalendarModule } from './components/CalendarModule';
import { CanvaDeckModule } from './components/CanvaDeckModule';
import { FinanceModule } from './components/FinanceModule';
import {
  ACTUAL_MARGIN_PCT,
  MEETINGS_DATA,
  NET_BALANCE_ACTUAL,
  PROJECTION_MONTHS,
  formatIDRFull,
} from './data/dashboardData';
import type { ModuleTab } from './types/dashboard';

interface ToastState {
  title: string;
  msg: string;
}

const NAV_TABS: { id: ModuleTab; label: string }[] = [
  { id: 'all', label: 'Semua Modul' },
  { id: 'calendar', label: 'Jadwal Meeting' },
  { id: 'finance', label: 'Keuangan' },
  { id: 'gbp', label: 'Google Business' },
  { id: 'canva', label: 'Canva Deck' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<ModuleTab>('all');
  const [toast, setToast] = useState<ToastState | null>(null);

  const showToast = useCallback((title: string, msg: string) => {
    setToast({ title, msg });
    window.setTimeout(() => {
      setToast((current) =>
        current && current.title === title && current.msg === msg ? null : current
      );
    }, 3500);
  }, []);

  const projectedFebClosing =
    PROJECTION_MONTHS[PROJECTION_MONTHS.length - 1].closingBalance;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar Contract: [Brand title, one line] — [4-5 concise nav links] — [1 primary CTA] */}
      <header className="sticky top-0 z-40 bg-navy-950 text-white border-b border-slate-800 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('all');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display font-bold text-base sm:text-lg tracking-tight text-white whitespace-nowrap shrink-0"
          >
            FYP Media Management
          </a>

          <nav
            aria-label="Navigasi Modul CEO"
            className="hidden md:flex items-center gap-6 overflow-x-auto"
          >
            {NAV_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 pb-0.5 border-b-2 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-white border-cyan-400'
                      : 'text-slate-300 border-transparent hover:text-white hover:border-slate-600'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Export PDF</span>
          </button>
        </div>

        {/* Mobile Tab Selector */}
        <div className="md:hidden border-t border-slate-800 px-4 py-2 flex items-center gap-1.5 overflow-x-auto">
          {NAV_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* Executive Overview Banner */}
      <div className="bg-navy-900 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            <div>
              <p className="text-xs font-medium text-cyan-300 mb-1.5">
                Executive Operations & Client Readiness Portal · David Wijaya (CEO) · Asia/Jakarta (WIB)
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-balance">
                Executive Command Center — FYP Media
              </h1>
              <p className="text-sm text-slate-300 mt-1.5 max-w-2xl">
                Ringkasan operasional terpadu minggu depan (7–11 Desember 2026), laporan realisasi & proyeksi kas 6 bulan, status reputasi bisnis, serta persiapan meeting klien NovaTech.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 no-print shrink-0">
              <a
                href="https://calendar.google.com/calendar/r/week/2026/12/7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Google Calendar</span>
              </a>
              <a
                href="https://sheets.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span>Google Sheets</span>
              </a>
              <a
                href="https://www.canva.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <Wand2 className="w-3.5 h-3.5" />
                <span>Canva Studio</span>
              </a>
            </div>
          </div>

          {/* 4-Column Executive KPI Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
            <div className="bg-white/5 border border-white/10 rounded-xl p-4">
              <p className="text-xs text-slate-400 font-medium">Agenda Minggu Depan</p>
              <div className="flex items-baseline justify-between mt-1.5 gap-2">
                <span className="text-xl font-bold text-white font-mono tabular-nums">
                  {MEETINGS_DATA.length} Meeting
                </span>
                <span className="text-xs text-cyan-300 font-medium">4 Klien · 1 Int · 1 Keu</span>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-4">
              <p className="text-xs text-slate-400 font-medium">Saldo Kas Aktual (Nov &apos;26)</p>
              <div className="flex items-baseline justify-between mt-1.5 gap-2">
                <span className="text-xl font-bold text-emerald-400 font-mono tabular-nums">
                  {formatIDRFull(NET_BALANCE_ACTUAL)}
                </span>
                <span className="text-xs text-emerald-300 font-mono tabular-nums">
                  +{Number(ACTUAL_MARGIN_PCT).toFixed(1)}%
                </span>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-4">
              <p className="text-xs text-slate-400 font-medium">Proyeksi Saldo (Feb &apos;27)</p>
              <div className="flex items-baseline justify-between mt-1.5 gap-2">
                <span className="text-xl font-bold text-amber-300 font-mono tabular-nums">
                  {formatIDRFull(projectedFebClosing)}
                </span>
                <span className="text-xs text-amber-300 font-medium">Waspada Jan–Feb</span>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-4">
              <p className="text-xs text-slate-400 font-medium">Kesiapan Deck NovaTech</p>
              <div className="flex items-baseline justify-between mt-1.5 gap-2">
                <span className="text-xl font-bold text-purple-300 font-mono tabular-nums">
                  8 Slide × 2
                </span>
                <span className="text-xs text-purple-200 font-medium">ID & EN Siap Pakai</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {(activeTab === 'all' || activeTab === 'calendar') && (
          <CalendarModule onToast={showToast} />
        )}
        {(activeTab === 'all' || activeTab === 'finance') && (
          <FinanceModule onToast={showToast} />
        )}
        {(activeTab === 'all' || activeTab === 'gbp') && <BusinessProfileModule />}
        {(activeTab === 'all' || activeTab === 'canva') && <CanvaDeckModule />}
      </main>

      {/* Footer */}
      <footer className="bg-navy-950 text-slate-400 border-t border-slate-800 py-6 mt-8 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div>
            <strong className="text-white">FYP Media Management</strong> · Executive Operations & Client Readiness Portal
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="https://calendar.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Google Calendar
            </a>
            <a
              href="https://sheets.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Google Sheets
            </a>
            <a
              href="https://business.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Google Business Profile
            </a>
            <a
              href="https://www.canva.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Canva
            </a>
          </div>
        </div>
      </footer>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 no-print">
          <div className="bg-slate-900 text-white px-5 py-3.5 rounded-xl shadow-2xl border border-slate-700 flex items-center gap-3 max-w-md">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <Check className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-semibold">{toast.title}</p>
              <p className="text-xs text-slate-300 mt-0.5">{toast.msg}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
