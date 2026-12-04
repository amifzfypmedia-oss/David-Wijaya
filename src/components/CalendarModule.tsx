import { useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  CalendarPlus,
  Check,
  Coffee,
  Copy,
  Download,
  Mail,
  X,
} from 'lucide-react';
import { MEETINGS_DATA } from '../data/dashboardData';
import type { MeetingCategory, MeetingEvent } from '../types/dashboard';

interface CalendarModuleProps {
  onToast: (title: string, msg: string) => void;
}

const WEEK_DAYS = [
  { day: 'Senin', date: '7 Des 2026', highlight: false },
  { day: 'Selasa', date: '8 Des 2026', highlight: false },
  { day: 'Rabu', date: '9 Des 2026', highlight: false },
  { day: 'Kamis', date: '10 Des 2026', highlight: true, note: 'Padat' },
  { day: 'Jumat', date: '11 Des 2026', highlight: false },
];

const TIME_SLOTS = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'];

function getCategoryStyles(category: MeetingCategory) {
  switch (category) {
    case 'Meeting Klien':
      return {
        card: 'bg-blue-600 hover:bg-blue-700 border-blue-500 text-white',
        subtext: 'text-blue-100',
        modalHeader: 'bg-blue-600',
        badgeText: 'text-blue-700 bg-blue-50 border-blue-200',
        tag: 'Meet',
      };
    case 'Meeting Internal':
      return {
        card: 'bg-emerald-600 hover:bg-emerald-700 border-emerald-500 text-white',
        subtext: 'text-emerald-100',
        modalHeader: 'bg-emerald-600',
        badgeText: 'text-emerald-700 bg-emerald-50 border-emerald-200',
        tag: 'Internal',
      };
    case 'Meeting Keuangan':
      return {
        card: 'bg-amber-600 hover:bg-amber-700 border-amber-500 text-white',
        subtext: 'text-amber-100',
        modalHeader: 'bg-amber-600',
        badgeText: 'text-amber-800 bg-amber-50 border-amber-200',
        tag: 'Keuangan',
      };
  }
}

function buildGoogleCalendarUrl(m: MeetingEvent) {
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    m.title
  )}&dates=${m.startISO}/${m.endISO}&ctz=Asia/Jakarta&details=${encodeURIComponent(
    `${m.description}\nGoogle Meet: https://meet.google.com/new`
  )}`;
}

export function CalendarModule({ onToast }: CalendarModuleProps) {
  const [selectedMeeting, setSelectedMeeting] = useState<MeetingEvent | null>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const handleDownloadICS = () => {
    let icsContent =
      'BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//FYP Media Management//CEO Schedule//ID\nCALSCALE:GREGORIAN\n';
    MEETINGS_DATA.forEach((m) => {
      icsContent += 'BEGIN:VEVENT\n';
      icsContent += `DTSTART;TZID=Asia/Jakarta:${m.startISO}\n`;
      icsContent += `DTEND;TZID=Asia/Jakarta:${m.endISO}\n`;
      icsContent += `SUMMARY:${m.title}\n`;
      icsContent += `DESCRIPTION:${m.description.replace(/\n/g, '\\n')} | Peserta: ${m.participants} | Google Meet: https://meet.google.com/new\n`;
      icsContent += 'LOCATION:Google Meet (https://meet.google.com/new)\n';
      icsContent +=
        'BEGIN:VALARM\nTRIGGER:-PT15M\nACTION:DISPLAY\nDESCRIPTION:Pengingat Meeting FYP Media\nEND:VALARM\n';
      icsContent += 'END:VEVENT\n';
    });
    icsContent += 'END:VCALENDAR';

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Jadwal_Meeting_CEO_FYP_Media_Des2026.ics';
    a.click();
    URL.revokeObjectURL(url);
    onToast(
      'File Kalender (.ICS) Diunduh',
      'Impor file ini ke Google Calendar untuk menambahkan semua 6 jadwal sekaligus.'
    );
  };

  const handleCopyInvite = async (m: MeetingEvent) => {
    const text = `${m.title}\nWaktu: ${m.day} | ${m.time}\nPeserta: ${m.participants}\nLink Google Meet: https://meet.google.com/new\n\n${m.description}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(m.id);
      setTimeout(() => setCopiedId(null), 1800);
      onToast('Disalin ke Clipboard', 'Detail undangan meeting berhasil disalin.');
    } catch {
      onToast('Gagal Menyalin', 'Silakan salin detail undangan secara manual.');
    }
  };

  return (
    <section id="section-calendar" className="space-y-6">
      {/* Header Card */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-5 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
                01
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 text-balance">
                Google Calendar — Jadwal Meeting Minggu Depan
              </h2>
            </div>
            <p className="text-sm text-slate-600 mt-1.5">
              Senin, 7 Desember – Jumat, 11 Desember 2026 · Zona Waktu Asia/Jakarta (WIB / GMT+7) · Jeda minimal 15 menit terpenuhi
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href="https://calendar.google.com/calendar/r/week/2026/12/7"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <CalendarPlus className="w-4 h-4" />
              <span>Buka Google Calendar</span>
            </a>
            <button
              type="button"
              onClick={handleDownloadICS}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Unduh .ICS</span>
            </button>
          </div>
        </div>

        {/* Legend & Status */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-4">
          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-700">
            <span className="inline-flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-blue-600 inline-block" />
              Meeting Klien (4 Event)
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-emerald-600 inline-block" />
              Meeting Internal (1 Event)
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-amber-600 inline-block" />
              Meeting Keuangan (1 Event)
            </span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-xs">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>
              <strong>Status Undangan:</strong> 6 event siap sinkron; undangan email memerlukan input alamat email peserta.
            </span>
          </div>
        </div>
      </div>

      {/* Visual Weekly Grid */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 px-6 py-3.5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-xs font-bold text-slate-700">
            <Calendar className="w-4 h-4 text-blue-600" />
            Preview Visual Kalender Mingguan (09.00 – 17.00 WIB)
          </span>
          <span className="text-xs text-slate-500">
            Klik kartu event untuk membuka deskripsi lengkap dan salin undangan
          </span>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[920px] p-5">
            {/* Day Headers */}
            <div className="grid grid-cols-6 gap-3 mb-3">
              <div className="text-xs font-semibold text-slate-400 text-right pr-3 pt-2 font-mono">
                WIB
              </div>
              {WEEK_DAYS.map((wd) => (
                <div
                  key={wd.date}
                  className={`rounded-lg p-2.5 text-center border ${
                    wd.highlight
                      ? 'bg-blue-50/70 border-blue-200'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <p
                    className={`text-xs font-semibold ${
                      wd.highlight ? 'text-blue-700' : 'text-slate-500'
                    }`}
                  >
                    {wd.day}
                    {wd.note ? ` · ${wd.note}` : ''}
                  </p>
                  <p className="text-sm font-bold text-slate-900 font-mono tabular-nums">
                    {wd.date}
                  </p>
                </div>
              ))}
            </div>

            {/* Matrix */}
            <div className="grid grid-cols-6 gap-3">
              {/* Time Axis */}
              <div className="space-y-12 text-right pr-3 pt-1 text-xs font-semibold text-slate-400 font-mono tabular-nums select-none">
                {TIME_SLOTS.map((slot) => (
                  <div key={slot} className="h-4">
                    {slot}
                  </div>
                ))}
              </div>

              {/* 5 Day Columns */}
              {WEEK_DAYS.map((wd, dayIdx) => {
                const dayEvents = MEETINGS_DATA.filter((m) => m.dayIndex === dayIdx);
                return (
                  <div
                    key={wd.date}
                    className={`rounded-lg border p-2 relative min-h-[530px] ${
                      wd.highlight
                        ? 'bg-blue-50/30 border-blue-100'
                        : 'bg-slate-50/50 border-slate-100'
                    }`}
                  >
                    {dayEvents.map((m) => {
                      const styles = getCategoryStyles(m.category);
                      return (
                        <div
                          key={m.id}
                          style={{ top: `${m.topOffsetPx}px` }}
                          className="absolute left-2 right-2"
                        >
                          {m.hasBufferBefore && (
                            <div className="-mt-7 mb-1.5 flex items-center justify-center">
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 text-[10px] font-semibold">
                                <Coffee className="w-3 h-3" />
                                Jeda 15 mnt (11:00–11:15)
                              </span>
                            </div>
                          )}
                          <button
                            type="button"
                            onClick={() => setSelectedMeeting(m)}
                            className={`w-full text-left rounded-lg p-3 border transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer ${styles.card}`}
                          >
                            <div
                              className={`flex items-center justify-between text-[10px] font-bold mb-1 font-mono tabular-nums ${styles.subtext}`}
                            >
                              <span>{m.shortTime}</span>
                              <span className="bg-white/20 px-1.5 py-0.5 rounded">{styles.tag}</span>
                            </div>
                            <p className="text-xs font-bold leading-snug">{m.shortTitle}</p>
                            <p className={`text-[11px] mt-1 truncate ${styles.subtext}`}>
                              {m.shortParticipants}
                            </p>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Summary Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h3 className="text-base font-bold text-slate-900">
            Ringkasan Jadwal & Detail Undangan (7–11 Desember 2026)
          </h3>
          <span className="text-xs font-medium text-slate-500">
            Pengingat otomatis: 30 menit & 15 menit sebelum mulai
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4">Hari / Tanggal</th>
                <th className="py-3 px-4">Jam (WIB)</th>
                <th className="py-3 px-4">Judul Meeting</th>
                <th className="py-3 px-4">Peserta</th>
                <th className="py-3 px-4">Tujuan & Keputusan</th>
                <th className="py-3 px-4">Aksi & Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {MEETINGS_DATA.map((m) => {
                const styles = getCategoryStyles(m.category);
                return (
                  <tr key={m.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-slate-900 whitespace-nowrap">
                      {m.day}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap font-mono tabular-nums">
                      <span className="font-bold text-slate-800">{m.time}</span>
                      {m.hasBufferBefore && (
                        <span className="block text-[11px] text-rose-600 font-sans font-medium mt-0.5">
                          Jeda 15 mnt dari 11.00
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`inline-block text-[11px] font-semibold px-2 py-0.5 rounded border mb-1 ${styles.badgeText}`}>
                        {m.category}
                      </span>
                      <p className="font-bold text-slate-900">{m.title}</p>
                    </td>
                    <td className="py-3.5 px-4 text-slate-700">{m.participants}</td>
                    <td className="py-3.5 px-4 text-slate-600 max-w-xs leading-relaxed">
                      {m.purpose}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap space-y-1.5">
                      <div className="flex items-center gap-1.5">
                        <a
                          href={buildGoogleCalendarUrl(m)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-semibold whitespace-nowrap"
                        >
                          <CalendarPlus className="w-3 h-3" />
                          Sync Event
                        </a>
                        <button
                          type="button"
                          onClick={() => setSelectedMeeting(m)}
                          className="px-2.5 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-semibold cursor-pointer whitespace-nowrap"
                        >
                          Detail
                        </button>
                      </div>
                      <span className="flex items-center gap-1 text-[11px] text-amber-700 font-medium">
                        <Mail className="w-3 h-3" />
                        Perlu alamat email
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Event Detail Modal */}
      {selectedMeeting && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedMeeting(null)}
        >
          <div
            className="bg-white rounded-xl max-w-lg w-full border border-slate-200 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`p-5 text-white flex items-start justify-between ${
                getCategoryStyles(selectedMeeting.category).modalHeader
              }`}
            >
              <div>
                <span className="text-[11px] font-bold bg-white/20 px-2.5 py-0.5 rounded">
                  {selectedMeeting.category}
                </span>
                <h3 className="text-lg font-bold mt-2">{selectedMeeting.title}</h3>
                <p className="text-xs text-white/90 mt-1 font-mono tabular-nums">
                  {selectedMeeting.day} · {selectedMeeting.time} (WIB)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMeeting(null)}
                className="text-white/80 hover:text-white p-1 cursor-pointer"
                aria-label="Tutup modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs">
              <div>
                <p className="font-semibold text-slate-500">Peserta & Status Undangan</p>
                <p className="text-slate-900 font-semibold mt-1">{selectedMeeting.participants}</p>
                <p className="mt-1.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-50 border border-amber-200 text-amber-800 text-[11px]">
                  <Mail className="w-3.5 h-3.5" />
                  Tersimpan di jadwal · Membutuhkan input alamat email peserta
                </p>
              </div>

              <div>
                <p className="font-semibold text-slate-500">Deskripsi, Topik & Keputusan</p>
                <p className="text-slate-700 mt-1 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-200 whitespace-pre-line">
                  {selectedMeeting.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="font-semibold text-slate-500 block">Link Google Meet</span>
                  <a
                    href="https://meet.google.com/new"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 font-bold hover:underline mt-0.5 inline-block"
                  >
                    meet.google.com/new
                  </a>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="font-semibold text-slate-500 block">Notifikasi Pengingat</span>
                  <span className="text-slate-800 font-semibold mt-0.5 inline-block">
                    30 mnt & 15 mnt sebelum
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => handleCopyInvite(selectedMeeting)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold transition-colors cursor-pointer"
                >
                  {copiedId === selectedMeeting.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  Salin Detail Undangan
                </button>
                <a
                  href={buildGoogleCalendarUrl(selectedMeeting)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-colors"
                >
                  Buka di Google Calendar
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
