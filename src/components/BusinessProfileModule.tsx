import { Clock, Globe, MapPin, ShieldAlert, Star, Store } from 'lucide-react';

const REVIEW_DISTRIBUTION = [5, 4, 3, 2, 1];

export function BusinessProfileModule() {
  return (
    <section id="section-gbp" className="bg-white rounded-xl border border-slate-200 p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-5 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-amber-500 text-white flex items-center justify-center font-bold text-sm shrink-0">
              03
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 text-balance">
              Google Business Profile — Data & Reputasi Bisnis
            </h2>
          </div>
          <p className="text-sm text-slate-600 mt-1.5">
            Pemantauan profil publik, rating pelanggan, distribusi ulasan, dan evaluasi reputasi FYP Media Management.
          </p>
        </div>

        <a
          href="https://business.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 self-start"
        >
          <Store className="w-4 h-4" />
          <span>Kelola Google Business Profile</span>
        </a>
      </div>

      {/* Transparent Status Banner */}
      <div className="p-5 rounded-xl bg-amber-50 border border-amber-200 flex flex-col md:flex-row items-start md:items-center gap-4">
        <div className="w-11 h-11 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-amber-950">
            <span>Status Akses Data: Profil Bisnis Belum Terverifikasi (0 Lokasi Ditemukan)</span>
            <span aria-hidden="true">·</span>
            <span className="text-amber-800">Menunggu Verifikasi Akun</span>
          </div>
          <p className="text-xs text-amber-900 mt-1 leading-relaxed">
            Pemeriksaan pada akun Google Workspace terhubung menunjukkan belum ada listing{' '}
            <strong>Google Business Profile</strong> aktif untuk <em>FYP Media Management</em>. Sesuai standar akurasi data, dashboard{' '}
            <strong>tidak menampilkan rating, jumlah ulasan, atau testimoni fiktif</strong> hingga profil resmi selesai diverifikasi.
          </p>
        </div>
      </div>

      {/* 3 Columns Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Identity */}
        <div className="rounded-xl border border-slate-200 p-5 bg-slate-50/70 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-600">Identitas Bisnis</span>
            <span className="text-slate-500 font-medium">Draft Profil</span>
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">FYP Media Management</h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Agensi Pemasaran Digital & Manajemen Kreator
            </p>
          </div>
          <div className="space-y-2.5 pt-3 border-t border-slate-200 text-xs text-slate-700">
            <div className="flex items-center gap-2.5">
              <Globe className="w-4 h-4 text-blue-600 shrink-0" />
              <span>
                Website: <strong>fypmedia.id</strong>
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-rose-600 shrink-0" />
              <span>
                Lokasi Studio: Jakarta, Indonesia <em>(Menunggu input detail GBP)</em>
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="font-mono tabular-nums">
                Senin–Jumat, 09.00–18.00 WIB
              </span>
            </div>
          </div>
        </div>

        {/* Rating Summary */}
        <div className="rounded-xl border border-slate-200 p-5 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold text-slate-600">
              Rating Keseluruhan & Ulasan
            </span>
            <div className="flex items-center gap-4 mt-3">
              <div className="text-3xl font-extrabold text-slate-300 font-mono tabular-nums">
                — / 5.0
              </div>
              <div>
                <div className="flex items-center gap-1 text-slate-300">
                  {REVIEW_DISTRIBUTION.map((star) => (
                    <Star key={star} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Total Ulasan: <strong>0 / Belum Tersedia</strong>
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-1.5 mt-4 pt-3 border-t border-slate-100 text-xs text-slate-400 font-mono tabular-nums">
            {REVIEW_DISTRIBUTION.map((star) => (
              <div key={star} className="flex items-center gap-2">
                <span className="w-7">{star} ★</span>
                <div className="flex-1 h-2 bg-slate-100 rounded-full" />
                <span className="w-7 text-right">0%</span>
              </div>
            ))}
          </div>
        </div>

        {/* 3 Candidate Testimonials */}
        <div className="rounded-xl border border-dashed border-slate-300 p-5 bg-slate-50/40 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-700">3 Kandidat Social Proof</span>
              <span className="text-slate-500 font-medium">Menunggu Verifikasi</span>
            </div>
            <p className="text-xs text-slate-500 mt-2">
              Belum ada ulasan Google Business Profile yang dapat dikutip. Rekomendasi klien internal untuk diminta segera:
            </p>
            <ul className="mt-3 space-y-2 text-xs text-slate-700">
              <li className="p-2.5 bg-white rounded-lg border border-slate-200">
                <strong>1. DanaKita (Fintech):</strong> Kampanye paket Reels selesai & lunas — siap dimintai ulasan resmi.
              </li>
              <li className="p-2.5 bg-white rounded-lg border border-slate-200">
                <strong>2. Aurelia Beauty:</strong> Kolaborasi konten Oktober berjalan — potensial untuk testimoni brand.
              </li>
              <li className="p-2.5 bg-white rounded-lg border border-slate-200">
                <strong>3. NovaTech:</strong> Testimoni dijadwalkan setelah deliverable 20 Desember 2026 selesai.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Reputation Strategy Table */}
      <div className="overflow-x-auto border border-slate-200 rounded-xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
              <th className="py-3 px-4 w-36">Aspek</th>
              <th className="py-3 px-4">Temuan Aktual</th>
              <th className="py-3 px-4">Rekomendasi & Langkah Tindak Lanjut</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            <tr>
              <td className="py-3.5 px-4 font-bold text-emerald-700">Kekuatan</td>
              <td className="py-3.5 px-4 text-slate-700">
                Portofolio kolaborasi B2B aktif dengan klien lintas industri (Fintech DanaKita, Lifestyle Aurelia Beauty, Teknologi NovaTech) serta aset studio mandiri.
              </td>
              <td className="py-3.5 px-4 text-slate-700">
                Dokumentasikan studi kasus kampanye selesai dan unggah foto studio serta aktivitas produksi ke Google Business Profile setelah verifikasi.
              </td>
            </tr>
            <tr>
              <td className="py-3.5 px-4 font-bold text-rose-700">Perlu Diperbaiki</td>
              <td className="py-3.5 px-4 text-slate-700">
                Profil bisnis belum terverifikasi di akun Google Business Profile sehingga belum ada visibilitas rating maupun ulasan publik di Google Search/Maps.
              </td>
              <td className="py-3.5 px-4 text-slate-700">
                Lakukan klaim & verifikasi video/alamat studio FYP Media di{' '}
                <code className="font-mono bg-slate-100 px-1 py-0.5 rounded">business.google.com</code>{' '}
                dalam minggu ini agar ulasan dapat dikumpulkan.
              </td>
            </tr>
            <tr>
              <td className="py-3.5 px-4 font-bold text-blue-700">Peluang</td>
              <td className="py-3.5 px-4 text-slate-700">
                Klien yang sudah menyelesaikan kontrak (seperti DanaKita) memiliki tingkat kepuasan tinggi dan berpotensi melakukan repeat order.
              </td>
              <td className="py-3.5 px-4 text-slate-700">
                Kirimkan tautan langsung review Google Business Profile setelah meeting evaluasi DanaKita (Selasa, 8 Des 2026) untuk mendapatkan 3 ulasan perdana.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
