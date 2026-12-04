import { useEffect, useMemo, useRef, useState } from 'react';
import Chart from 'chart.js/auto';
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Download,
  FileSpreadsheet,
  Info,
  PieChart,
  Search,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import {
  ACTUAL_MARGIN_PCT,
  AVG_MONTHLY_ACTUAL,
  COMPUTED_TRANSACTIONS,
  MONTHLY_ACTUAL_SUMMARIES,
  NET_BALANCE_ACTUAL,
  PROJECTION_MONTHS,
  ROUTINE_EXPENSE_MONTHLY,
  TOTAL_EXPENSE_ACTUAL,
  TOTAL_INCOME_ACTUAL,
  formatIDR,
  formatIDRFull,
} from '../data/dashboardData';
import type { MonthKey } from '../types/dashboard';

interface FinanceModuleProps {
  onToast: (title: string, msg: string) => void;
}

type SheetTab = 'actual' | 'projection';
type MonthFilter = 'ALL' | MonthKey;

export function FinanceModule({ onToast }: FinanceModuleProps) {
  const [sheetTab, setSheetTab] = useState<SheetTab>('actual');
  const [monthFilter, setMonthFilter] = useState<MonthFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const barCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const lineCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const filteredTransactions = useMemo(() => {
    return COMPUTED_TRANSACTIONS.filter((t) => {
      const matchesMonth = monthFilter === 'ALL' || t.month === monthFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        t.category.toLowerCase().includes(q) ||
        t.desc.toLowerCase().includes(q) ||
        t.date.includes(q);
      return matchesMonth && matchesQuery;
    });
  }, [monthFilter, searchQuery]);

  const subtotalIncome = useMemo(
    () => filteredTransactions.reduce((acc, t) => acc + t.income, 0),
    [filteredTransactions]
  );
  const subtotalExpense = useMemo(
    () => filteredTransactions.reduce((acc, t) => acc + t.expense, 0),
    [filteredTransactions]
  );
  const lastFilteredBalance =
    filteredTransactions.length > 0
      ? filteredTransactions[filteredTransactions.length - 1].balance
      : 0;

  useEffect(() => {
    if (!barCanvasRef.current || !lineCanvasRef.current) return;

    const labels = [
      'Sep 2026 (Aktual)',
      'Okt 2026 (Aktual)',
      'Nov 2026 (Aktual)',
      'Des 2026 (Proyeksi)',
      'Jan 2027 (Proyeksi)',
      'Feb 2027 (Proyeksi)',
    ];

    const incomes = [
      MONTHLY_ACTUAL_SUMMARIES.Sep.income,
      MONTHLY_ACTUAL_SUMMARIES.Okt.income,
      MONTHLY_ACTUAL_SUMMARIES.Nov.income,
      ...PROJECTION_MONTHS.map((m) => m.totalIncome),
    ];

    const expenses = [
      MONTHLY_ACTUAL_SUMMARIES.Sep.expense,
      MONTHLY_ACTUAL_SUMMARIES.Okt.expense,
      MONTHLY_ACTUAL_SUMMARIES.Nov.expense,
      ...PROJECTION_MONTHS.map((m) => m.routineExpense),
    ];

    const sepCum = MONTHLY_ACTUAL_SUMMARIES.Sep.net;
    const oktCum = sepCum + MONTHLY_ACTUAL_SUMMARIES.Okt.net;
    const novCum = oktCum + MONTHLY_ACTUAL_SUMMARIES.Nov.net;

    const cumulativeBalances = [
      sepCum,
      oktCum,
      novCum,
      ...PROJECTION_MONTHS.map((m) => m.closingBalance),
    ];

    const netFlows = [
      MONTHLY_ACTUAL_SUMMARIES.Sep.net,
      MONTHLY_ACTUAL_SUMMARIES.Okt.net,
      MONTHLY_ACTUAL_SUMMARIES.Nov.net,
      ...PROJECTION_MONTHS.map((m) => m.netCashFlow),
    ];

    const barChart = new Chart(barCanvasRef.current, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Pemasukan (Rp)',
            data: incomes,
            backgroundColor: '#10B981',
            borderRadius: 6,
          },
          {
            label: 'Pengeluaran (Rp)',
            data: expenses,
            backgroundColor: '#EF4444',
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top', labels: { font: { size: 11, weight: 'bold' } } },
          tooltip: {
            callbacks: {
              label: (ctx) =>
                `${ctx.dataset.label}: Rp${Number(ctx.raw).toLocaleString('id-ID')}`,
            },
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              font: { size: 10 },
              callback: (val) => `Rp${Number(val) / 1000000} Jt`,
            },
          },
          x: { ticks: { font: { size: 10 } } },
        },
      },
    });

    const lineChart = new Chart(lineCanvasRef.current, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Saldo Kas Kumulatif (Rp)',
            data: cumulativeBalances,
            borderColor: '#2563EB',
            backgroundColor: 'rgba(37, 99, 235, 0.12)',
            fill: true,
            tension: 0.3,
            pointRadius: 5,
            borderWidth: 3,
          },
          {
            label: 'Net Cash Flow Bulanan (Rp)',
            data: netFlows,
            borderColor: '#8B5CF6',
            borderDash: [5, 5],
            tension: 0.3,
            pointRadius: 4,
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top', labels: { font: { size: 11, weight: 'bold' } } },
          tooltip: {
            callbacks: {
              label: (ctx) =>
                `${ctx.dataset.label}: Rp${Number(ctx.raw).toLocaleString('id-ID')}`,
            },
          },
        },
        scales: {
          y: {
            ticks: {
              font: { size: 10 },
              callback: (val) => `Rp${Number(val) / 1000000} Jt`,
            },
          },
          x: { ticks: { font: { size: 10 } } },
        },
      },
    });

    return () => {
      barChart.destroy();
      lineChart.destroy();
    };
  }, []);

  const handleExportCSV = () => {
    let csv = 'Tipe,No,Tanggal,Kategori,Keterangan,Pemasukan,Pengeluaran,Saldo Berjalan\n';
    COMPUTED_TRANSACTIONS.forEach((t) => {
      csv += `AKTUAL,${t.no},${t.date},${t.category},"${t.desc}",${t.income},${t.expense},${t.balance}\n`;
    });
    PROJECTION_MONTHS.forEach((p, idx) => {
      csv += `PROYEKSI,${27 + idx},${p.label},Proyeksi,"${
        p.nonRoutineIncome > 0
          ? 'YouTube AdSense (+5%) + Pelunasan NovaTech'
          : 'YouTube AdSense (+5%) - Pengeluaran Rutin'
      }",${p.totalIncome},${p.routineExpense},${p.closingBalance}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Laporan_Keuangan_dan_Cash_Flow_FYP_Media.csv';
    a.click();
    URL.revokeObjectURL(url);
    onToast(
      'Ekspor CSV Berhasil',
      'File siap dibuka di Microsoft Excel atau diimpor langsung ke Google Sheets.'
    );
  };

  const projTotalAdsense = PROJECTION_MONTHS.reduce((a, b) => a + b.adsense, 0);
  const projTotalNonRoutine = PROJECTION_MONTHS.reduce((a, b) => a + b.nonRoutineIncome, 0);
  const projTotalIncome = PROJECTION_MONTHS.reduce((a, b) => a + b.totalIncome, 0);
  const projTotalExpense = ROUTINE_EXPENSE_MONTHLY * 3;
  const projTotalNet = PROJECTION_MONTHS.reduce((a, b) => a + b.netCashFlow, 0);
  const projFinalBalance = PROJECTION_MONTHS[PROJECTION_MONTHS.length - 1].closingBalance;

  return (
    <section id="section-finance" className="space-y-6">
      {/* Header & KPI Overview */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-5 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
                02
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 text-balance">
                Laporan Keuangan & Proyeksi Cash Flow
              </h2>
            </div>
            <p className="text-sm text-slate-600 mt-1.5">
              Realisasi arus kas September–November 2026 · Proyeksi likuiditas Desember 2026–Februari 2027
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href="https://sheets.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Buka Google Sheets</span>
            </a>
            <button
              type="button"
              onClick={handleExportCSV}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Ekspor CSV</span>
            </button>
          </div>
        </div>

        {/* Status Banner */}
        <div className="mt-5 p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-emerald-900">
                <span>Status Keuangan Aktual (Sep–Nov 2026): Sehat / Surplus Positif</span>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-700 font-mono tabular-nums">
                  Margin Kas Bersih {ACTUAL_MARGIN_PCT.replace('.', ',')}%
                </span>
              </div>
              <p className="text-xs text-emerald-800 mt-0.5">
                Pertumbuhan pendapatan konsisten (+71,98% di Okt, terus naik di Nov) dengan rasio pengeluaran terkendali sebesar 40,67% dari total pemasukan.
              </p>
            </div>
          </div>
          <div className="sm:text-right shrink-0">
            <span className="text-[11px] font-semibold text-emerald-700 block">
              Saldo Kas Akhir Nov 2026
            </span>
            <span className="text-lg font-extrabold text-emerald-950 font-mono tabular-nums">
              {formatIDRFull(NET_BALANCE_ACTUAL)}
            </span>
          </div>
        </div>

        {/* 4 KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-800">1. Total Pemasukan</span>
              <ArrowUpRight className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-2xl font-extrabold text-emerald-700 mt-3 font-mono tabular-nums">
              {formatIDRFull(TOTAL_INCOME_ACTUAL)}
            </p>
            <p className="text-xs text-slate-500 mt-1">Akumulasi Sep–Nov 2026 (9 transaksi masuk)</p>
          </div>

          <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-rose-800">2. Total Pengeluaran</span>
              <ArrowDownRight className="w-4 h-4 text-rose-600" />
            </div>
            <p className="text-2xl font-extrabold text-rose-700 mt-3 font-mono tabular-nums">
              {formatIDRFull(TOTAL_EXPENSE_ACTUAL)}
            </p>
            <p className="text-xs text-slate-500 mt-1">Akumulasi Sep–Nov 2026 (17 transaksi keluar)</p>
          </div>

          <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-blue-800">3. Saldo Bersih</span>
              <Wallet className="w-4 h-4 text-blue-600" />
            </div>
            <p className="text-2xl font-extrabold text-blue-700 mt-3 font-mono tabular-nums">
              {formatIDRFull(NET_BALANCE_ACTUAL)}
            </p>
            <p className="text-xs text-slate-500 mt-1">Total Pemasukan − Total Pengeluaran</p>
          </div>

          <div className="rounded-xl border border-purple-200 bg-purple-50/40 p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-800">4. Rata-rata Cash Flow</span>
              <PieChart className="w-4 h-4 text-purple-600" />
            </div>
            <p className="text-2xl font-extrabold text-purple-700 mt-3 font-mono tabular-nums">
              {formatIDRFull(AVG_MONTHLY_ACTUAL)}
            </p>
            <p className="text-xs text-slate-500 mt-1">Surplus bersih rata-rata per bulan (3 bulan)</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Pemasukan vs Pengeluaran (Aktual & Proyeksi)
              </h3>
              <p className="text-xs text-slate-500">
                Perbandingan arus kas bulanan dalam Rupiah (Sep 2026 – Feb 2027)
              </p>
            </div>
            <span className="text-xs font-medium text-slate-500 font-mono">6 Bulan</span>
          </div>
          <div className="h-72">
            <canvas ref={barCanvasRef} />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Tren Saldo Kas Kumulatif & Net Cash Flow
              </h3>
              <p className="text-xs text-slate-500">
                Garis saldo berjalan dan fluktuasi surplus/defisit bulanan
              </p>
            </div>
            <span className="text-xs font-medium text-blue-700 font-mono">Saldo Berjalan</span>
          </div>
          <div className="h-72">
            <canvas ref={lineCanvasRef} />
          </div>
        </div>
      </div>

      {/* Tabbed Ledger & Projection */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="bg-slate-900 px-6 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSheetTab('actual')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                sheetTab === 'actual'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              Tab 1 — Data Aktual 3 Bulan (Sep–Nov 2026)
            </button>
            <button
              type="button"
              onClick={() => setSheetTab('projection')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                sheetTab === 'projection'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              Tab 2 — Proyeksi Cash Flow (Des 2026–Feb 2027)
            </button>
          </div>

          {sheetTab === 'actual' && (
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari kategori atau keterangan..."
                  className="pl-8 pr-3 py-1.5 rounded-md bg-slate-800 border border-slate-700 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-400 w-48 sm:w-56"
                />
              </div>
              <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-md">
                {(['ALL', 'Sep', 'Okt', 'Nov'] as MonthFilter[]).map((mf) => (
                  <button
                    key={mf}
                    type="button"
                    onClick={() => setMonthFilter(mf)}
                    className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      monthFilter === mf
                        ? 'bg-white text-slate-900'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {mf === 'ALL' ? 'Semua (26)' : `${mf} '26`}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {sheetTab === 'actual' ? (
          <div className="p-6 space-y-5">
            {/* Monthly Summary Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(['Sep', 'Okt', 'Nov'] as MonthKey[]).map((mKey) => {
                const item = MONTHLY_ACTUAL_SUMMARIES[mKey];
                return (
                  <div
                    key={mKey}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50/70"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-800">
                        {item.label} · Data Aktual
                      </span>
                      <span className="text-xs font-bold text-emerald-700 font-mono tabular-nums">
                        +{formatIDRFull(item.net)}
                      </span>
                    </div>
                    <div className="mt-2 flex justify-between text-xs font-mono tabular-nums">
                      <span className="text-emerald-700 font-semibold">
                        Masuk: {formatIDRFull(item.income)}
                      </span>
                      <span className="text-rose-700 font-semibold">
                        Keluar: {formatIDRFull(item.expense)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Transactions Table */}
            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-3 text-center w-12">No</th>
                    <th className="py-3 px-3">Tanggal</th>
                    <th className="py-3 px-3">Kategori</th>
                    <th className="py-3 px-3">Keterangan</th>
                    <th className="py-3 px-3 text-right text-emerald-800">Pemasukan (Rp)</th>
                    <th className="py-3 px-3 text-right text-rose-800">Pengeluaran (Rp)</th>
                    <th className="py-3 px-3 text-right text-slate-800">Saldo Berjalan (Rp)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {filteredTransactions.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-10 text-center text-slate-500">
                        Tidak ada transaksi yang cocok dengan filter "{searchQuery}".
                      </td>
                    </tr>
                  ) : (
                    filteredTransactions.map((t) => (
                      <tr key={t.no} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-2.5 px-3 text-center text-slate-500 font-mono tabular-nums">
                          {t.no}
                        </td>
                        <td className="py-2.5 px-3 font-mono tabular-nums text-slate-700 whitespace-nowrap">
                          {t.date}
                        </td>
                        <td className="py-2.5 px-3 font-medium text-slate-700">{t.category}</td>
                        <td className="py-2.5 px-3 text-slate-900">{t.desc}</td>
                        <td
                          className={`py-2.5 px-3 text-right font-mono tabular-nums font-semibold ${
                            t.income > 0 ? 'text-emerald-700' : 'text-slate-300'
                          }`}
                        >
                          {formatIDR(t.income)}
                        </td>
                        <td
                          className={`py-2.5 px-3 text-right font-mono tabular-nums font-semibold ${
                            t.expense > 0 ? 'text-rose-700' : 'text-slate-300'
                          }`}
                        >
                          {formatIDR(t.expense)}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono tabular-nums font-bold text-slate-900">
                          {formatIDRFull(t.balance)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
                {filteredTransactions.length > 0 && (
                  <tfoot className="bg-slate-900 text-white text-xs font-bold font-mono tabular-nums">
                    <tr>
                      <td colSpan={4} className="py-3 px-3 text-right font-sans">
                        {monthFilter === 'ALL' && !searchQuery.trim()
                          ? 'Total Keseluruhan (Sep–Nov 2026)'
                          : `Subtotal (${filteredTransactions.length} Transaksi)`}
                      </td>
                      <td className="py-3 px-3 text-right text-emerald-400">
                        {formatIDRFull(subtotalIncome)}
                      </td>
                      <td className="py-3 px-3 text-right text-rose-400">
                        {formatIDRFull(subtotalExpense)}
                      </td>
                      <td className="py-3 px-3 text-right text-cyan-300">
                        {formatIDRFull(lastFilteredBalance)}
                      </td>
                    </tr>
                  </tfoot>
                )}
              </table>
            </div>
          </div>
        ) : (
          <div className="p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200">
              <div>
                <p className="text-xs font-bold text-amber-700">Data Proyeksi (Estimasi)</p>
                <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                  Proyeksi Arus Kas 3 Bulan Ke Depan (Desember 2026 – Februari 2027)
                </h3>
              </div>
              <div className="text-xs text-slate-600 bg-slate-100 px-3 py-2 rounded-lg font-mono tabular-nums">
                Saldo Awal (1 Des 2026):{' '}
                <strong className="text-slate-900">{formatIDRFull(NET_BALANCE_ACTUAL)}</strong>
              </div>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3.5 px-4">Komponen Arus Kas (Proyeksi)</th>
                    {PROJECTION_MONTHS.map((m) => (
                      <th key={m.key} className="py-3.5 px-4 text-right">
                        {m.label}
                      </th>
                    ))}
                    <th className="py-3.5 px-4 text-right bg-slate-100">Total Proyeksi 3 Bln</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  <tr className="bg-slate-50/70 font-semibold text-slate-700">
                    <td className="py-3 px-4">Saldo Awal Bulan (Proyeksi)</td>
                    {PROJECTION_MONTHS.map((m) => (
                      <td key={m.key} className="py-3 px-4 text-right font-mono tabular-nums">
                        {formatIDRFull(m.openingBalance)}
                      </td>
                    ))}
                    <td className="py-3 px-4 text-right bg-slate-100 font-mono tabular-nums">
                      {formatIDRFull(NET_BALANCE_ACTUAL)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 pl-7 text-slate-700">
                      Proyeksi YouTube AdSense (+5%/bulan)
                    </td>
                    {PROJECTION_MONTHS.map((m) => (
                      <td
                        key={m.key}
                        className="py-2.5 px-4 text-right text-emerald-700 font-medium font-mono tabular-nums"
                      >
                        {formatIDRFull(m.adsense)}
                      </td>
                    ))}
                    <td className="py-2.5 px-4 text-right text-emerald-800 font-semibold bg-slate-50 font-mono tabular-nums">
                      {formatIDRFull(projTotalAdsense)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 pl-7 text-slate-700">
                      Pemasukan Non-Rutin: Pelunasan NovaTech (50%)
                    </td>
                    {PROJECTION_MONTHS.map((m) => (
                      <td
                        key={m.key}
                        className={`py-2.5 px-4 text-right font-mono tabular-nums ${
                          m.nonRoutineIncome > 0 ? 'text-emerald-700 font-medium' : 'text-slate-400'
                        }`}
                      >
                        {m.nonRoutineIncome > 0 ? formatIDRFull(m.nonRoutineIncome) : '-'}
                      </td>
                    ))}
                    <td className="py-2.5 px-4 text-right text-emerald-800 font-semibold bg-slate-50 font-mono tabular-nums">
                      {formatIDRFull(projTotalNonRoutine)}
                    </td>
                  </tr>
                  <tr className="bg-emerald-50/70 font-bold text-emerald-900">
                    <td className="py-3 px-4">Total Proyeksi Pemasukan</td>
                    {PROJECTION_MONTHS.map((m) => (
                      <td key={m.key} className="py-3 px-4 text-right font-mono tabular-nums">
                        {formatIDRFull(m.totalIncome)}
                      </td>
                    ))}
                    <td className="py-3 px-4 text-right bg-emerald-100/70 font-mono tabular-nums">
                      {formatIDRFull(projTotalIncome)}
                    </td>
                  </tr>
                  <tr className="bg-rose-50/70 font-bold text-rose-900">
                    <td className="py-3 px-4">
                      Total Pengeluaran Rutin (Basis Nov 2026: 6 Pos Biaya)
                    </td>
                    {PROJECTION_MONTHS.map((m) => (
                      <td key={m.key} className="py-3 px-4 text-right font-mono tabular-nums">
                        {formatIDRFull(m.routineExpense)}
                      </td>
                    ))}
                    <td className="py-3 px-4 text-right bg-rose-100/70 font-mono tabular-nums">
                      {formatIDRFull(projTotalExpense)}
                    </td>
                  </tr>
                  <tr className="font-bold">
                    <td className="py-3 px-4 text-slate-900">
                      Proyeksi Arus Kas Bersih Bulanan (Net Cash Flow)
                    </td>
                    {PROJECTION_MONTHS.map((m) => (
                      <td
                        key={m.key}
                        className={`py-3 px-4 text-right font-mono tabular-nums ${
                          m.netCashFlow >= 0 ? 'text-emerald-700' : 'text-rose-700'
                        }`}
                      >
                        {m.netCashFlow >= 0 ? `+${formatIDRFull(m.netCashFlow)}` : formatIDRFull(m.netCashFlow)}
                      </td>
                    ))}
                    <td className="py-3 px-4 text-right text-blue-700 bg-slate-100 font-mono tabular-nums">
                      +{formatIDRFull(projTotalNet)}
                    </td>
                  </tr>
                  <tr className="bg-slate-900 text-white font-bold">
                    <td className="py-3.5 px-4">Proyeksi Saldo Kas Akhir Bulan</td>
                    {PROJECTION_MONTHS.map((m) => (
                      <td
                        key={m.key}
                        className="py-3.5 px-4 text-right text-cyan-300 font-mono tabular-nums"
                      >
                        {formatIDRFull(m.closingBalance)}
                      </td>
                    ))}
                    <td className="py-3.5 px-4 text-right text-emerald-300 bg-slate-800 font-mono tabular-nums">
                      {formatIDRFull(projFinalBalance)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-slate-700">
                      Indikator & Risiko Kekurangan Kas
                    </td>
                    {PROJECTION_MONTHS.map((m) => (
                      <td key={m.key} className="py-3 px-4 text-right">
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-[11px] font-bold ${
                            m.riskStatus === 'AMAN'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {m.riskNote}
                        </span>
                      </td>
                    ))}
                    <td className="py-3 px-4 text-right text-xs text-slate-600 font-medium">
                      Saldo kumulatif tetap positif
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="p-5 rounded-xl bg-rose-50 border border-rose-200 space-y-2.5">
                <div className="flex items-center gap-2 text-rose-900 font-bold text-sm">
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>Peringatan Risiko Defisit Bulanan (Januari & Februari 2027)</span>
                </div>
                <p className="text-xs text-rose-900 leading-relaxed">
                  Berdasarkan asumsi konservatif (hanya mengandalkan pertumbuhan AdSense 5%/bulan tanpa kontrak brand baru setelah pelunasan NovaTech di Desember),{' '}
                  <strong className="font-mono">Januari 2027 (-Rp6.644.250)</strong> dan{' '}
                  <strong className="font-mono">Februari 2027 (-Rp6.076.462)</strong> berpotensi mengalami defisit operasional bulanan.
                </p>
                <p className="pt-1 text-xs text-rose-900 font-semibold">
                  Mitigasi CEO: Closing kontrak lanjutan DanaKita (Meeting 8 Des) & Aurelia Beauty (Meeting 9 Des) untuk menutup gap minimal Rp7 juta/bulan di Q1 2027.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                  <Info className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Catatan Asumsi & Keterbatasan Proyeksi</span>
                </div>
                <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4">
                  <li>
                    <strong>Basis AdSense Nov 2026:</strong> Rp10.300.000, tumbuh +5%/bulan (Des: Rp10.815.000, Jan: Rp11.355.750, Feb: Rp11.923.538).
                  </li>
                  <li>
                    <strong>Pemasukan Non-Rutin:</strong> Pelunasan NovaTech sebesar Rp25.000.000 dialokasikan masuk pada Desember 2026.
                  </li>
                  <li>
                    <strong>Pengeluaran Rutin Tetap:</strong> Mengikuti total biaya operasional November 2026 sebesar <strong>Rp18.000.000/bulan</strong> (Sewa studio Rp3,5jt, Software Rp1,2jt, Videografer Rp3jt, PPh Rp2,8jt, Gaji editor Rp6jt, Konsumsi/transport Rp1,5jt).
                  </li>
                  <li>
                    <strong>Keterbatasan:</strong> Tidak memasukkan estimasi komisi affiliate atau deal endorsement baru yang belum ditandatangani.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
