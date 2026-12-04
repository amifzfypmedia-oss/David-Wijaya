import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Handshake,
  LayoutGrid,
  Lock,
  Minimize2,
  Shield,
  Sparkles,
} from 'lucide-react';
import {
  CEO_CHECKLIST_ITEMS,
  COLLABORATION_GUIDELINES,
  DECK_SLIDES,
} from '../data/dashboardData';
import type { DeckLanguage, DeckSlide } from '../types/dashboard';

function SlideCanvasContent({
  slide,
  lang,
  compact = false,
}: {
  slide: DeckSlide;
  lang: DeckLanguage;
  compact?: boolean;
}) {
  return (
    <>
      <div className="flex items-center justify-between text-[11px] font-bold tracking-wide text-slate-400">
        <span className="text-cyan-300">{slide.tag}</span>
        <span className="font-mono tabular-nums">
          FYP MEDIA MANAGEMENT · 0{slide.num} / 08
        </span>
      </div>

      {slide.num === 1 && (
        <>
          <div className={`my-auto ${compact ? 'space-y-2.5' : 'space-y-5 max-w-3xl'}`}>
            <div className="inline-flex items-center gap-2 text-cyan-300 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>{slide.highlight}</span>
            </div>
            <h3
              className={`${
                compact ? 'text-xl sm:text-2xl' : 'text-3xl sm:text-5xl'
              } font-extrabold tracking-tight text-white`}
            >
              {slide.title}
            </h3>
            <p className={`${compact ? 'text-sm' : 'text-lg sm:text-xl'} font-semibold text-cyan-300`}>
              {slide.subtitle}
            </p>
            <p className={`${compact ? 'text-xs' : 'text-sm sm:text-base'} text-slate-300 leading-relaxed`}>
              {slide.body}
            </p>
          </div>
          <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
            <span className="truncate">{slide.footer}</span>
            <span className="font-bold text-cyan-400 ml-3 shrink-0">fypmedia.id</span>
          </div>
        </>
      )}

      {slide.num === 2 && slide.cards && (
        <div className={`my-auto ${compact ? 'space-y-3' : 'space-y-6'}`}>
          <div>
            <h3 className={`${compact ? 'text-lg' : 'text-2xl sm:text-3xl'} font-extrabold text-white`}>
              {slide.title}
            </h3>
            <p className="text-xs sm:text-sm text-cyan-300 mt-1">{slide.subtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {slide.cards.map((c, i) => (
              <div
                key={c.head}
                className={`${compact ? 'p-3' : 'p-5'} rounded-xl bg-white/5 border border-white/10 space-y-1.5`}
              >
                <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-xs font-mono">
                  0{i + 1}
                </div>
                <h4 className={`${compact ? 'text-xs' : 'text-base'} font-bold text-white`}>
                  {c.head}
                </h4>
                <p className={`${compact ? 'text-[11px]' : 'text-xs'} text-slate-300 leading-relaxed`}>
                  {c.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {slide.num === 3 && slide.stats && (
        <div className={`my-auto ${compact ? 'space-y-3' : 'space-y-6'}`}>
          <div>
            <h3 className={`${compact ? 'text-lg' : 'text-2xl sm:text-3xl'} font-extrabold text-white`}>
              {slide.title}
            </h3>
            <p className="text-xs sm:text-sm text-amber-300 mt-1">{slide.subtitle}</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {slide.stats.map((s) => (
              <div
                key={s.label}
                className={`${compact ? 'p-2.5' : 'p-4'} rounded-xl bg-white/5 border border-white/10 text-center`}
              >
                <p
                  className={`${
                    compact ? 'text-base' : 'text-2xl sm:text-3xl'
                  } font-extrabold font-mono tabular-nums ${s.colorClass}`}
                >
                  {s.val}
                </p>
                <p className="text-[11px] text-slate-300 mt-1 font-medium">{s.label}</p>
              </div>
            ))}
          </div>
          {!compact && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex justify-between text-xs font-semibold mb-1.5">
                  <span>
                    {lang === 'id'
                      ? 'Segmen Usia Produktif (25–34 Tahun)'
                      : 'Productive Age Segment (25–34 Years)'}
                  </span>
                  <span className="text-amber-300 font-mono tabular-nums">58%</span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="bg-amber-400 h-full rounded-full" style={{ width: '58%' }} />
                </div>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex justify-between text-xs font-semibold mb-1.5">
                  <span>
                    {lang === 'id' ? 'Konsentrasi Audiens Jakarta' : 'Jakarta Audience Concentration'}
                  </span>
                  <span className="text-cyan-300 font-mono tabular-nums">34%</span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="bg-cyan-400 h-full rounded-full" style={{ width: '34%' }} />
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {slide.num === 4 && slide.cases && (
        <div className={`my-auto ${compact ? 'space-y-3' : 'space-y-5'}`}>
          <div>
            <h3 className={`${compact ? 'text-lg' : 'text-2xl sm:text-3xl'} font-extrabold text-white`}>
              {slide.title}
            </h3>
            <p className="text-xs sm:text-sm text-cyan-300 mt-1">{slide.subtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {slide.cases.map((c) => (
              <div
                key={c.brand}
                className={`${
                  compact ? 'p-3' : 'p-5'
                } rounded-xl bg-white/5 border border-white/10 flex flex-col justify-between space-y-2.5`}
              >
                <div>
                  <span className="text-[10px] font-bold text-cyan-300">{c.status}</span>
                  <h4 className={`${compact ? 'text-sm' : 'text-lg'} font-bold text-white mt-1`}>
                    {c.brand}
                  </h4>
                  <p className="text-xs text-slate-300 mt-1">{c.campaign}</p>
                </div>
                <div className="pt-2 border-t border-white/10 text-[11px] font-semibold text-purple-300">
                  Deliverable: {c.format}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {slide.num === 5 && (
        <div className={`my-auto ${compact ? 'space-y-3' : 'space-y-6'}`}>
          <div>
            <h3 className={`${compact ? 'text-lg' : 'text-2xl sm:text-3xl'} font-extrabold text-white`}>
              {slide.title}
            </h3>
            <p className="text-xs sm:text-sm text-cyan-300 mt-1">{slide.subtitle}</p>
          </div>
          <div
            className={`${
              compact ? 'p-3.5' : 'p-6'
            } rounded-xl bg-white/5 border border-dashed border-amber-400/50 text-center max-w-3xl mx-auto space-y-2.5`}
          >
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center mx-auto">
              <Shield className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-amber-300">
              {lang === 'id'
                ? 'Status Sinkronisasi Ulasan Google Business Profile'
                : 'Google Business Profile Review Synchronization Status'}
            </h4>
            <p className={`${compact ? 'text-[11px]' : 'text-xs sm:text-sm'} text-slate-200 leading-relaxed`}>
              {slide.placeholderNote}
            </p>
          </div>
        </div>
      )}

      {slide.num === 6 && slide.pillars && (
        <div className={`my-auto ${compact ? 'space-y-3' : 'space-y-5'}`}>
          <div>
            <h3 className={`${compact ? 'text-lg' : 'text-2xl sm:text-3xl'} font-extrabold text-white`}>
              {slide.title}
            </h3>
            <p className="text-xs sm:text-sm text-cyan-300 mt-1">{slide.subtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {slide.pillars.map((p, idx) => (
              <div
                key={p.title}
                className={`${
                  compact ? 'p-3' : 'p-5'
                } rounded-xl bg-white/10 border border-white/15 space-y-1.5`}
              >
                <span className="text-[11px] font-bold text-cyan-400 font-mono">
                  PILAR 0{idx + 1}
                </span>
                <h4 className={`${compact ? 'text-xs' : 'text-base'} font-bold text-white`}>
                  {p.title}
                </h4>
                <p className={`${compact ? 'text-[11px]' : 'text-xs'} text-slate-300 leading-relaxed`}>
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {slide.num === 7 && slide.packages && (
        <div className={`my-auto ${compact ? 'space-y-3' : 'space-y-5'}`}>
          <div>
            <h3 className={`${compact ? 'text-lg' : 'text-2xl sm:text-3xl'} font-extrabold text-white`}>
              {slide.title}
            </h3>
            <p className="text-xs sm:text-sm text-cyan-300 mt-1">{slide.subtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {slide.packages.map((pkg, idx) => (
              <div
                key={pkg.name}
                className={`${compact ? 'p-3' : 'p-5'} rounded-xl border space-y-2 ${
                  idx === 0
                    ? 'bg-blue-600/30 border-cyan-400'
                    : 'bg-white/5 border-white/10'
                }`}
              >
                <h4 className="text-xs sm:text-sm font-extrabold text-white">{pkg.name}</h4>
                <p className="text-xs font-bold text-cyan-300">{pkg.scope}</p>
                <p className="text-[11px] text-amber-200">{pkg.timeline}</p>
                <p className="text-[11px] text-slate-300 pt-2 border-t border-white/10 leading-relaxed">
                  {pkg.extra}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {slide.num === 8 && slide.contacts && (
        <div className="my-auto text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 text-emerald-300 text-xs font-bold">
            <Handshake className="w-4 h-4 shrink-0" />
            <span>{slide.cta}</span>
          </div>
          <h3 className={`${compact ? 'text-xl' : 'text-3xl sm:text-4xl'} font-extrabold text-white`}>
            {slide.title}
          </h3>
          <p className={`${compact ? 'text-xs' : 'text-sm sm:text-base'} text-slate-300`}>
            {slide.subtitle}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-left">
            {slide.contacts.map((ct) => (
              <div
                key={ct}
                className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-cyan-200"
              >
                {ct}
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

export function CanvaDeckModule() {
  const [guidelineTab, setGuidelineTab] = useState<'m1' | 'm6'>('m1');
  const [deckLang, setDeckLang] = useState<DeckLanguage>('id');
  const [slideIdx, setSlideIdx] = useState(0);
  const [showAllGrid, setShowAllGrid] = useState(false);
  const [checklistState, setChecklistState] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(CEO_CHECKLIST_ITEMS.map((item) => [item.id, true]))
  );

  const slides = DECK_SLIDES[deckLang];
  const activeSlide = slides[slideIdx];

  const toggleChecklist = (id: string) => {
    setChecklistState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="section-canva" className="space-y-6">
      {/* Collaboration Guidelines */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-5 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-purple-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
                04
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 text-balance">
                Persiapan Meeting & Canva Brand Collaboration Deck
              </h2>
            </div>
            <p className="text-sm text-slate-600 mt-1.5">
              Guideline kolaborasi · Playbook CEO Meeting #1 & #6 NovaTech · Presentasi 8 Slide Dwi-Bahasa (ID & EN)
            </p>
          </div>

          <a
            href="https://www.canva.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 self-start"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Buka & Edit di Canva</span>
          </a>
        </div>

        <div className="mt-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h3 className="text-sm font-bold text-slate-900">
              A. Ringkasan Data Kolaborasi (Sumber: Guideline Workspace)
            </h3>
            <span className="text-xs font-semibold text-amber-800">
              Data Simulasi · Acuan Briefing
            </span>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">Brand</th>
                  <th className="py-3 px-4">Kampanye</th>
                  <th className="py-3 px-4">Deliverable</th>
                  <th className="py-3 px-4">Deadline</th>
                  <th className="py-3 px-4">Status Pembayaran</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {COLLABORATION_GUIDELINES.map((row) => (
                  <tr
                    key={row.brand}
                    className={row.highlightTag ? 'bg-blue-50/40' : 'hover:bg-slate-50'}
                  >
                    <td className="py-3 px-4 font-bold text-slate-900">
                      {row.brand}
                      {row.highlightTag && (
                        <span className="ml-2 text-[11px] font-semibold text-blue-700">
                          · {row.highlightTag}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-slate-700">{row.campaign}</td>
                    <td className="py-3 px-4 font-medium text-slate-800">{row.deliverable}</td>
                    <td className="py-3 px-4 text-slate-700 font-mono tabular-nums">
                      {row.deadline}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block px-2 py-0.5 rounded font-semibold text-[11px] ${
                          row.paymentTone === 'emerald'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {row.paymentStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* CEO Meeting Playbook */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              B. CEO Meeting Playbook — FYP Media x NovaTech
            </h3>
            <p className="text-xs text-slate-500">
              Panduan terstruktur Meeting #1 (Kick-off, 7 Des) dan Meeting #6 (Finalisasi Kontrak, 11 Des)
            </p>
          </div>
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg self-start">
            <button
              type="button"
              onClick={() => setGuidelineTab('m1')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                guidelineTab === 'm1'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Meeting #1: Kick-off (7 Des)
            </button>
            <button
              type="button"
              onClick={() => setGuidelineTab('m6')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                guidelineTab === 'm6'
                  ? 'bg-purple-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Meeting #6: Finalisasi Kontrak (11 Des)
            </button>
          </div>
        </div>

        {guidelineTab === 'm1' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-200 space-y-2">
              <h4 className="text-xs font-bold text-blue-900">1. Opening Meeting</h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                <strong>Kalimat Pembuka:</strong> &ldquo;Selamat pagi Pak Aditya, terima kasih atas kepercayaan NovaTech memilih FYP Media untuk kampanye peluncuran produk terbaru. Hari ini kita menyelaraskan visi kreatif, deliverable 3 Reels + 1 video YouTube, dan timeline menuju tayang 20 Desember 2026.&rdquo;
              </p>
              <p className="text-xs text-slate-700">
                <strong>Tujuan:</strong> Mengunci brief produk, key message, alur approval draft, dan jadwal syuting.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <h4 className="text-xs font-bold text-slate-900">
                2. Poin Utama yang Disampaikan
              </h4>
              <ul className="text-xs text-slate-700 space-y-1.5 list-disc pl-4">
                <li>
                  <strong>Deliverable:</strong> 3 Instagram Reels (hook 3 detik pertama) + 1 Integrasi Video YouTube (deep-dive review & demo).
                </li>
                <li>
                  <strong>Timeline:</strong> Riset & skrip (8–10 Des) → Finalisasi kontrak (11 Des) → Syuting & editing (12–16 Des) → Review klien (17–18 Des) → Tayang serentak (20 Des 2026).
                </li>
                <li>
                  <strong>Alur Approval:</strong> Maksimal 2 kali revisi minor per aset agar deadline 20 Desember terjaga.
                </li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <h4 className="text-xs font-bold text-slate-900">
                3. Pertanyaan Kunci untuk NovaTech
              </h4>
              <ul className="text-xs text-slate-700 space-y-1.5 list-disc pl-4">
                <li>Apa objektif utama peluncuran (brand awareness, pre-order, atau traffic ke landing page)?</li>
                <li>Siapa segmen audiens prioritas (tech enthusiast, profesional muda 25–34 tahun, atau kreator)?</li>
                <li>Apa 3 fitur unggulan (USP) yang wajib ditonjolkan serta larangan komunikasi (do&apos;s & don&apos;ts)?</li>
                <li>KPI utama apa yang menjadi tolok ukur keberhasilan kampanye bagi tim NovaTech?</li>
                <li>Siapa PIC final approver dari sisi NovaTech dan berapa SLA persetujuan naskah/video?</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-2">
              <h4 className="text-xs font-bold text-emerald-900">
                4. Next Step & Tindak Lanjut
              </h4>
              <ul className="text-xs text-slate-700 space-y-1.5 list-disc pl-4">
                <li>
                  <strong>Pengiriman Unit Produk:</strong> NovaTech mengirimkan unit sampel ke studio FYP Media paling lambat 9 Des 2026.
                </li>
                <li>
                  <strong>PIC Koordinasi:</strong> Dinda Safitri (Content Manager FYP Media) & Aditya Pratama (Marketing Manager NovaTech).
                </li>
                <li>
                  <strong>Dokumen:</strong> Notulensi kick-off & creative brief dikirim hari ini; draft kontrak disiapkan menuju Meeting #6 (Jumat, 11 Des 2026).
                </li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-4 rounded-xl bg-purple-50/60 border border-purple-200 space-y-2">
                <h4 className="text-xs font-bold text-purple-900">
                  1. Opening & Agenda Finalisasi
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong>Kalimat Pembuka:</strong> &ldquo;Selamat sore Pak Aditya, menindaklanjuti kick-off Senin lalu dan penyusunan creative treatment oleh tim kami, hari ini kita memfinalkan ruang lingkup kerja (SOW), jadwal tayang 20 Desember 2026, serta penandatanganan kontrak kerja sama.&rdquo;
                </p>
                <p className="text-xs text-slate-700">
                  <strong>Tujuan:</strong> Penandatanganan perjanjian resmi dan konfirmasi termin pelunasan pasca-tayang.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <h4 className="text-xs font-bold text-slate-900">2. Next Step Pasca-Kontrak</h4>
                <ul className="text-xs text-slate-700 space-y-1.5 list-disc pl-4">
                  <li>Penandatanganan digital kontrak kerja sama maksimal 12 Des 2026.</li>
                  <li>Eksekusi produksi penuh mulai 12 Des 2026 oleh tim produksi (Dinda & Raka).</li>
                  <li>Penerbitan invoice pelunasan (50% sisa termin) setelah seluruh deliverable tayang pada 20 Des 2026.</li>
                </ul>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-amber-50 border border-amber-200">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h4 className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-950">
                  <Lock className="w-3.5 h-3.5" />
                  Checklist Internal CEO — Finalisasi Proposal & Kontrak (Internal Only)
                </h4>
                <span className="text-[11px] font-bold text-amber-900">
                  {Object.values(checklistState).filter(Boolean).length} / {CEO_CHECKLIST_ITEMS.length} Terkonfirmasi
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs text-amber-950">
                {CEO_CHECKLIST_ITEMS.map((item) => (
                  <label
                    key={item.id}
                    className="flex items-start gap-2.5 bg-white p-3 rounded-lg border border-amber-200 cursor-pointer hover:border-amber-400 transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={checklistState[item.id]}
                      onChange={() => toggleChecklist(item.id)}
                      className="mt-0.5 accent-amber-600 cursor-pointer"
                    />
                    <span>
                      <strong>{item.title}:</strong> {item.detail}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Interactive Canva Brand Collaboration Deck */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="bg-navy-950 text-white px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-cyan-300">
              Canva Studio Deck · 8 Slides · Client-Safe (Tanpa Detail Harga Internal)
            </p>
            <h3 className="text-base sm:text-lg font-bold mt-0.5">
              FYP Media Management — Brand Collaboration Deck (NovaTech)
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center bg-navy-800 p-1 rounded-lg border border-slate-700">
              <button
                type="button"
                onClick={() => setDeckLang('id')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  deckLang === 'id'
                    ? 'bg-cyan-500 text-navy-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Bahasa Indonesia
              </button>
              <button
                type="button"
                onClick={() => setDeckLang('en')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  deckLang === 'en'
                    ? 'bg-cyan-500 text-navy-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                English
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowAllGrid((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors whitespace-nowrap cursor-pointer"
            >
              {showAllGrid ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" />
                  <span>Sembunyikan Grid</span>
                </>
              ) : (
                <>
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Lihat Semua 8 Slide</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Active Slide Stage */}
        <div className="p-6 bg-slate-100 space-y-4">
          <div className="max-w-5xl mx-auto">
            <div className="slide-canvas rounded-xl border border-slate-800 text-white p-6 sm:p-10 flex flex-col justify-between relative overflow-hidden">
              <SlideCanvasContent slide={activeSlide} lang={deckLang} />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-4 bg-white p-3.5 rounded-xl border border-slate-200">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSlideIdx((prev) => (prev - 1 + 8) % 8)}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  Prev
                </button>
                <span className="px-3 py-1.5 rounded-lg bg-navy-900 text-white text-xs font-bold font-mono tabular-nums whitespace-nowrap">
                  Slide {slideIdx + 1} / 8
                </span>
                <button
                  type="button"
                  onClick={() => setSlideIdx((prev) => (prev + 1) % 8)}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  Next
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {slides.map((s, idx) => (
                  <button
                    key={s.num}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    className={`w-8 h-8 rounded-lg text-xs font-bold font-mono transition-colors cursor-pointer ${
                      idx === slideIdx
                        ? 'bg-navy-900 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {s.num}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* All 8 Slides Grid */}
        {showAllGrid && (
          <div className="p-6 bg-slate-100 border-t border-slate-200">
            <div className="mb-4 flex items-center justify-between">
              <h4 className="text-sm font-bold text-slate-800">
                Preview Keseluruhan 8 Slide ({deckLang === 'id' ? 'Bahasa Indonesia' : 'English'})
              </h4>
              <span className="text-xs text-slate-500">
                Klik slide untuk menampilkan pada panggung utama
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {slides.map((s, idx) => (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  className={`slide-canvas rounded-xl p-5 text-white text-left flex flex-col justify-between cursor-pointer transition-all ${
                    idx === slideIdx
                      ? 'ring-3 ring-cyan-400'
                      : 'hover:ring-2 hover:ring-cyan-400/70'
                  }`}
                >
                  <SlideCanvasContent slide={s} lang={deckLang} compact />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
