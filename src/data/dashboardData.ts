import type {
  CollaborationRow,
  ComputedTransaction,
  DeckLanguage,
  DeckSlide,
  MeetingEvent,
  MonthKey,
  ProjectionMonth,
  RawTransaction,
} from '../types/dashboard';

export const MEETINGS_DATA: MeetingEvent[] = [
  {
    id: 1,
    dayIndex: 0,
    day: 'Senin, 7 Desember 2026',
    shortDay: 'Senin',
    shortDate: '7 Des 2026',
    dateISO: '20261207',
    startISO: '20261207T100000',
    endISO: '20261207T110000',
    time: '10.00–11.00 WIB',
    shortTime: '10:00–11:00',
    topOffsetPx: 64,
    title: 'Kick-off Kolaborasi: FYP Media x NovaTech (Brand Teknologi)',
    shortTitle: 'Kick-off Kolaborasi: FYP Media x NovaTech',
    category: 'Meeting Klien',
    participants: 'David Wijaya (CEO FYP Media), Aditya Pratama (Marketing Manager NovaTech)',
    shortParticipants: 'David Wijaya, Aditya Pratama',
    purpose:
      'Kick-off kampanye peluncuran produk, penyelarasan deliverable (3 Reels + 1 video YouTube), dan penguncian timeline menuju tayang 20 Desember 2026.',
    description:
      'Tujuan: Kick-off resmi kampanye peluncuran produk NovaTech.\nTopik Utama: Brief produk, konsep 3 Reels + 1 YouTube, jadwal pengiriman unit sampel, dan alur approval.\nKeputusan yang Perlu Diambil: Persetujuan timeline produksi dan PIC harian masing-masing pihak.',
  },
  {
    id: 2,
    dayIndex: 1,
    day: 'Selasa, 8 Desember 2026',
    shortDay: 'Selasa',
    shortDate: '8 Des 2026',
    dateISO: '20261208',
    startISO: '20261208T140000',
    endISO: '20261208T150000',
    time: '14.00–15.00 WIB',
    shortTime: '14:00–15:00',
    topOffsetPx: 320,
    title: 'Meeting Brand: DanaKita (Brand Fintech)',
    shortTitle: 'Meeting Brand: DanaKita (Fintech)',
    category: 'Meeting Klien',
    participants: 'Rina Maharani (Brand Manager DanaKita)',
    shortParticipants: 'Rina Maharani',
    purpose:
      'Evaluasi performa kampanye edukasi investasi sebelumnya (2 Reels + 2 Carousel) dan penawaran paket kampanye lanjutan Q1 2027.',
    description:
      'Tujuan: Evaluasi hasil kampanye sebelumnya & pitching retensi Q1 2027.\nTopik Utama: Laporan engagement kampanye selesai dan opsi paket kolaborasi lanjutan.\nKeputusan yang Perlu Diambil: Komitmen brief kampanye lanjutan Januari 2027.',
  },
  {
    id: 3,
    dayIndex: 2,
    day: 'Rabu, 9 Desember 2026',
    shortDay: 'Rabu',
    shortDate: '9 Des 2026',
    dateISO: '20261209',
    startISO: '20261209T110000',
    endISO: '20261209T120000',
    time: '11.00–12.00 WIB',
    shortTime: '11:00–12:00',
    topOffsetPx: 128,
    title: 'Meeting Klien: Aurelia Beauty (Brand Lifestyle)',
    shortTitle: 'Meeting Klien: Aurelia Beauty',
    category: 'Meeting Klien',
    participants: 'Sinta Larasati (Marketing Manager Aurelia Beauty)',
    shortParticipants: 'Sinta Larasati',
    purpose:
      'Penyelarasan konsep konten 4 Reels Lifestyle, pembahasan rate card, dan konfirmasi jadwal tayang menuju deadline 15 Januari 2027 serta termin DP.',
    description:
      'Tujuan: Finalisasi konsep kreatif dan administrasi DP kampanye Aurelia Beauty.\nTopik Utama: Konsep 4 Reels, struktur rate card, dan jadwal tayang 15 Januari 2027.\nKeputusan yang Perlu Diambil: Persetujuan konsep dan jadwal transfer DP.',
  },
  {
    id: 4,
    dayIndex: 3,
    day: 'Kamis, 10 Desember 2026',
    shortDay: 'Kamis',
    shortDate: '10 Des 2026',
    dateISO: '20261210',
    startISO: '20261210T100000',
    endISO: '20261210T110000',
    time: '10.00–11.00 WIB',
    shortTime: '10:00–11:00',
    topOffsetPx: 64,
    title: 'Evaluasi Konten Mingguan',
    shortTitle: 'Evaluasi Konten Mingguan',
    category: 'Meeting Internal',
    participants: 'Dinda Safitri (Content Manager), Raka Aditya (Editor)',
    shortParticipants: 'Dinda Safitri, Raka Aditya',
    purpose:
      'Review performa konten minggu berjalan, pemecahan kendala produksi/editing, dan alokasi jadwal syuting NovaTech minggu depan.',
    description:
      'Tujuan: Sinkronisasi tim kreatif & pasca-produksi internal.\nTopik Utama: Metrik performa mingguan, bottleneck editing, dan persiapan produksi NovaTech.\nKeputusan yang Perlu Diambil: Prioritas antrean edit dan jadwal syuting studio.',
  },
  {
    id: 5,
    dayIndex: 3,
    day: 'Kamis, 10 Desember 2026',
    shortDay: 'Kamis',
    shortDate: '10 Des 2026',
    dateISO: '20261210',
    startISO: '20261210T111500',
    endISO: '20261210T121500',
    time: '11.15–12.15 WIB',
    shortTime: '11:15–12:15',
    topOffsetPx: 192,
    hasBufferBefore: true,
    title: 'Review Keuangan Bulanan',
    shortTitle: 'Review Keuangan Bulanan',
    category: 'Meeting Keuangan',
    participants: 'Budi Santoso (Akuntan)',
    shortParticipants: 'Budi Santoso (Akuntan)',
    purpose:
      'Audit laporan cash flow aktual September–November 2026 dan mitigasi risiko proyeksi arus kas Desember 2026–Februari 2027.',
    description:
      'Tujuan: Review kesehatan kas dan perencanaan likuiditas Q1 2027.\nTopik Utama: Realisasi kas November, proyeksi AdSense +5%, pelunasan NovaTech, dan antisipasi defisit Jan–Feb 2027.\nKeputusan yang Perlu Diambil: Batas anggaran operasional bulanan dan target closing Q1.',
  },
  {
    id: 6,
    dayIndex: 4,
    day: 'Jumat, 11 Desember 2026',
    shortDay: 'Jumat',
    shortDate: '11 Des 2026',
    dateISO: '20261211',
    startISO: '20261211T150000',
    endISO: '20261211T160000',
    time: '15.00–16.00 WIB',
    shortTime: '15:00–16:00',
    topOffsetPx: 384,
    title: 'Finalisasi Proposal & Kontrak: FYP Media x NovaTech',
    shortTitle: 'Finalisasi Proposal & Kontrak: NovaTech',
    category: 'Meeting Klien',
    participants: 'David Wijaya (CEO FYP Media), Aditya Pratama (NovaTech)',
    shortParticipants: 'David Wijaya, Aditya Pratama',
    purpose:
      'Review final proposal kerja sama, klausul ruang lingkup & hak pakai konten, nilai kontrak, serta jadwal pelunasan termin kedua.',
    description:
      'Tujuan: Penutupan dan pengesahan kontrak kolaborasi FYP Media x NovaTech.\nTopik Utama: Ruang lingkup final, SLA revisi, nilai kontrak, dan jadwal pembayaran.\nKeputusan yang Perlu Diambil: Penandatanganan kontrak kerja sama resmi.',
  },
];

export const RAW_TRANSACTIONS: RawTransaction[] = [
  // September 2026
  { month: 'Sep', date: '01/09/2026', category: 'Operasional', desc: 'Sewa studio', income: 0, expense: 3500000 },
  { month: 'Sep', date: '03/09/2026', category: 'Operasional', desc: 'Langganan software (Canva, CapCut, Adobe)', income: 0, expense: 1200000 },
  { month: 'Sep', date: '05/09/2026', category: 'Endorse', desc: 'DanaKita, paket Reels', income: 15000000, expense: 0 },
  { month: 'Sep', date: '12/09/2026', category: 'AdSense', desc: 'YouTube AdSense', income: 8200000, expense: 0 },
  { month: 'Sep', date: '18/09/2026', category: 'Produksi', desc: 'Freelance videografer', income: 0, expense: 2500000 },
  { month: 'Sep', date: '20/09/2026', category: 'Affiliate', desc: 'Komisi affiliate', income: 2500000, expense: 0 },
  { month: 'Sep', date: '25/09/2026', category: 'Gaji', desc: 'Gaji editor', income: 0, expense: 6000000 },
  // Oktober 2026
  { month: 'Okt', date: '01/10/2026', category: 'Operasional', desc: 'Sewa studio', income: 0, expense: 3500000 },
  { month: 'Okt', date: '03/10/2026', category: 'Operasional', desc: 'Langganan software', income: 0, expense: 1200000 },
  { month: 'Okt', date: '08/10/2026', category: 'Endorse', desc: 'Aurelia Beauty, paket konten', income: 12000000, expense: 0 },
  { month: 'Okt', date: '14/10/2026', category: 'AdSense', desc: 'YouTube AdSense', income: 9100000, expense: 0 },
  { month: 'Okt', date: '15/10/2026', category: 'Kolaborasi', desc: 'Paket konten FYP Media', income: 20000000, expense: 0 },
  { month: 'Okt', date: '19/10/2026', category: 'Marketing', desc: 'Boost iklan Instagram', income: 0, expense: 2000000 },
  { month: 'Okt', date: '22/10/2026', category: 'Affiliate', desc: 'Komisi affiliate', income: 3100000, expense: 0 },
  { month: 'Okt', date: '25/10/2026', category: 'Gaji', desc: 'Gaji editor', income: 0, expense: 6000000 },
  { month: 'Okt', date: '28/10/2026', category: 'Peralatan', desc: 'Lighting dan tripod', income: 0, expense: 4500000 },
  // November 2026
  { month: 'Nov', date: '01/11/2026', category: 'Operasional', desc: 'Sewa studio', income: 0, expense: 3500000 },
  { month: 'Nov', date: '03/11/2026', category: 'Operasional', desc: 'Langganan software', income: 0, expense: 1200000 },
  { month: 'Nov', date: '06/11/2026', category: 'Endorse', desc: 'NovaTech, DP 50%', income: 25000000, expense: 0 },
  { month: 'Nov', date: '12/11/2026', category: 'Produksi', desc: 'Freelance videografer', income: 0, expense: 3000000 },
  { month: 'Nov', date: '13/11/2026', category: 'AdSense', desc: 'YouTube AdSense', income: 10300000, expense: 0 },
  { month: 'Nov', date: '20/11/2026', category: 'Pajak', desc: 'PPh', income: 0, expense: 2800000 },
  { month: 'Nov', date: '21/11/2026', category: 'Affiliate', desc: 'Komisi affiliate', income: 3800000, expense: 0 },
  { month: 'Nov', date: '25/11/2026', category: 'Gaji', desc: 'Gaji editor', income: 0, expense: 6000000 },
  { month: 'Nov', date: '27/11/2026', category: 'Endorse', desc: 'Pelunasan DanaKita', income: 10000000, expense: 0 },
  { month: 'Nov', date: '28/11/2026', category: 'Produksi', desc: 'Konsumsi dan transport shooting', income: 0, expense: 1500000 },
];

export function buildComputedTransactions(): ComputedTransaction[] {
  let running = 0;
  return RAW_TRANSACTIONS.map((tx, idx) => {
    running += tx.income - tx.expense;
    return { ...tx, no: idx + 1, balance: running };
  });
}

export const COMPUTED_TRANSACTIONS = buildComputedTransactions();

export const TOTAL_INCOME_ACTUAL = COMPUTED_TRANSACTIONS.reduce((acc, t) => acc + t.income, 0);
export const TOTAL_EXPENSE_ACTUAL = COMPUTED_TRANSACTIONS.reduce((acc, t) => acc + t.expense, 0);
export const NET_BALANCE_ACTUAL = TOTAL_INCOME_ACTUAL - TOTAL_EXPENSE_ACTUAL;
export const AVG_MONTHLY_ACTUAL = Math.round(NET_BALANCE_ACTUAL / 3);
export const ACTUAL_MARGIN_PCT = ((NET_BALANCE_ACTUAL / TOTAL_INCOME_ACTUAL) * 100).toFixed(2);

export function getMonthlySummary(month: MonthKey) {
  const txs = COMPUTED_TRANSACTIONS.filter((t) => t.month === month);
  const income = txs.reduce((a, b) => a + b.income, 0);
  const expense = txs.reduce((a, b) => a + b.expense, 0);
  return { income, expense, net: income - expense };
}

export const MONTHLY_ACTUAL_SUMMARIES = {
  Sep: { label: 'September 2026', ...getMonthlySummary('Sep') },
  Okt: { label: 'Oktober 2026', ...getMonthlySummary('Okt') },
  Nov: { label: 'November 2026', ...getMonthlySummary('Nov') },
};

// Proyeksi Desember 2026 – Februari 2027
const adsenseNov = 10300000;
const adsenseDes = Math.round(adsenseNov * 1.05);
const adsenseJan = Math.round(adsenseDes * 1.05);
const adsenseFeb = Math.round(adsenseJan * 1.05);
export const ROUTINE_EXPENSE_MONTHLY = 18000000;

const desIncome = adsenseDes + 25000000;
const desNet = desIncome - ROUTINE_EXPENSE_MONTHLY;
const desClose = NET_BALANCE_ACTUAL + desNet;

const janIncome = adsenseJan;
const janNet = janIncome - ROUTINE_EXPENSE_MONTHLY;
const janClose = desClose + janNet;

const febIncome = adsenseFeb;
const febNet = febIncome - ROUTINE_EXPENSE_MONTHLY;
const febClose = janClose + febNet;

export const PROJECTION_MONTHS: ProjectionMonth[] = [
  {
    key: 'Des',
    label: 'Desember 2026',
    openingBalance: NET_BALANCE_ACTUAL,
    adsense: adsenseDes,
    nonRoutineIncome: 25000000,
    totalIncome: desIncome,
    routineExpense: ROUTINE_EXPENSE_MONTHLY,
    netCashFlow: desNet,
    closingBalance: desClose,
    riskStatus: 'AMAN',
    riskNote: 'AMAN (Surplus Pelunasan)',
  },
  {
    key: 'Jan',
    label: 'Januari 2027',
    openingBalance: desClose,
    adsense: adsenseJan,
    nonRoutineIncome: 0,
    totalIncome: janIncome,
    routineExpense: ROUTINE_EXPENSE_MONTHLY,
    netCashFlow: janNet,
    closingBalance: janClose,
    riskStatus: 'DEFISIT',
    riskNote: 'DEFISIT BULANAN (-Rp6,64 Jt)',
  },
  {
    key: 'Feb',
    label: 'Februari 2027',
    openingBalance: janClose,
    adsense: adsenseFeb,
    nonRoutineIncome: 0,
    totalIncome: febIncome,
    routineExpense: ROUTINE_EXPENSE_MONTHLY,
    netCashFlow: febNet,
    closingBalance: febClose,
    riskStatus: 'DEFISIT',
    riskNote: 'DEFISIT BULANAN (-Rp6,08 Jt)',
  },
];

export const COLLABORATION_GUIDELINES: CollaborationRow[] = [
  {
    brand: 'NovaTech',
    highlightTag: 'Fokus Meeting #1 & #6',
    campaign: 'Peluncuran produk',
    deliverable: '3 Reels + 1 video YouTube',
    deadline: '20 Desember 2026',
    paymentStatus: 'DP lunas (50%)',
    paymentTone: 'emerald',
  },
  {
    brand: 'DanaKita',
    campaign: 'Edukasi investasi',
    deliverable: '2 Reels + 2 Carousel',
    deadline: 'Selesai',
    paymentStatus: 'Lunas',
    paymentTone: 'emerald',
  },
  {
    brand: 'Aurelia Beauty',
    campaign: 'Lifestyle',
    deliverable: '4 Reels',
    deadline: '15 Januari 2027',
    paymentStatus: 'Belum DP',
    paymentTone: 'amber',
  },
];

export const CEO_CHECKLIST_ITEMS = [
  {
    id: 'scope',
    title: 'Ruang Lingkup & Deliverable',
    detail: 'Terkunci 3 Reels + 1 Video YouTube (tidak ada tambahan aset gratis di luar SOW).',
  },
  {
    id: 'sla',
    title: 'Timeline & SLA Revisi',
    detail: 'Deadline 20 Des 2026; maksimal 2x revisi minor dengan batas waktu feedback 24 jam.',
  },
  {
    id: 'rights',
    title: 'Hak Penggunaan (Usage Rights)',
    detail: 'Cross-posting organik 30 hari; whitelist/paid ads memerlukan adendum terpisah.',
  },
  {
    id: 'payment',
    title: 'Mekanisme Pembayaran',
    detail: 'DP 50% telah diterima (6 Nov); pelunasan 50% maksimal H+7 setelah konten tayang.',
  },
  {
    id: 'confidential',
    title: 'Kerahasiaan Negosiasi',
    detail: 'Nominal internal hanya dibahas dalam dokumen kontrak bilateral, tidak dimuat di deck presentasi umum.',
  },
  {
    id: 'force-majeure',
    title: 'Klausul Force Majeure',
    detail: 'Penyesuaian jadwal tayang jika pengiriman sampel produk dari klien terlambat.',
  },
];

export const DECK_SLIDES: Record<DeckLanguage, DeckSlide[]> = {
  id: [
    {
      num: 1,
      tag: 'COVER PRESENTASI',
      title: 'FYP Media Management',
      subtitle: 'Brand Collaboration Deck — Strategic Partnership Proposal',
      highlight: 'Disiapkan Khusus Untuk: NovaTech (Peluncuran Produk 2026)',
      body: 'Menghubungkan inovasi teknologi dengan audiens digital yang relevan melalui storytelling autentik, produksi sinematik, dan distribusi multi-platform terukur.',
      footer: 'Disampaikan oleh: David Wijaya — CEO FYP Media Management · Desember 2026',
    },
    {
      num: 2,
      tag: 'PROFIL KREATOR & KAPABILITAS',
      title: 'Tentang FYP Media Management',
      subtitle: 'Creative Talent Management & Digital Campaign Studio',
      cards: [
        {
          head: 'Produksi In-House End-to-End',
          desc: 'Didukung studio mandiri, peralatan sinematik profesional, serta tim kreatif & editor berpengalaman.',
        },
        {
          head: 'Storytelling Berbasis Edukasi & Review',
          desc: 'Mengubah spesifikasi teknis produk menjadi narasi visual yang mudah dipahami dan mendorong minat beli.',
        },
        {
          head: 'Manajemen Kampanye Terintegrasi',
          desc: 'Alur koordinasi terstruktur dari riset brief, naskah, produksi, hingga pelaporan performa pasca-tayang.',
        },
      ],
    },
    {
      num: 3,
      tag: 'STATISTIK & DEMOGRAFI AUDIENS · DATA SIMULASI',
      title: 'Jangkauan & Profil Audiens',
      subtitle: 'Basis komunitas aktif dengan daya beli tinggi di segmen urban produktif (Label: DATA SIMULASI)',
      stats: [
        { label: 'Instagram Followers', val: '250.000+', colorClass: 'text-cyan-400' },
        { label: 'YouTube Subscribers', val: '120.000+', colorClass: 'text-purple-400' },
        { label: 'Engagement Rate', val: '6,2%', colorClass: 'text-emerald-400' },
        { label: 'Usia 25–34 Tahun', val: '58%', colorClass: 'text-amber-300' },
        { label: 'Domisili Jakarta', val: '34%', colorClass: 'text-sky-300' },
      ],
    },
    {
      num: 4,
      tag: 'REKAM JEJAK KOLABORASI',
      title: 'Hasil & Riwayat Kolaborasi Brand',
      subtitle: 'Kepercayaan dari brand lintas industri dalam eksekusi kampanye digital (Sumber: Guideline)',
      cases: [
        { brand: 'DanaKita (Fintech)', campaign: 'Edukasi Investasi Digital', format: '2 Instagram Reels + 2 Carousel', status: 'Selesai & Lunas' },
        { brand: 'Aurelia Beauty (Lifestyle)', campaign: 'Kampanye Gaya Hidup & Produk', format: '4 Instagram Reels', status: 'Jadwal Tayang Jan 2027' },
        { brand: 'NovaTech (Teknologi)', campaign: 'Peluncuran Produk Terbaru', format: '3 Instagram Reels + 1 Video YouTube', status: 'Kick-off Des 2026' },
      ],
    },
    {
      num: 5,
      tag: 'SOCIAL PROOF & REPUTASI',
      title: 'Ulasan & Kepercayaan Mitra',
      subtitle: 'Transparansi reputasi bisnis & verifikasi ulasan resmi',
      placeholderNote:
        'Profil Google Business Profile FYP Media Management sedang dalam tahap verifikasi akun resmi. Kutipan ulasan publik akan ditampilkan di sini segera setelah sinkronisasi ulasan terverifikasi selesai (tanpa kutipan fiktif).',
    },
    {
      num: 6,
      tag: 'IDE KOLABORASI NOVATECH',
      title: 'Konsep Kampanye Peluncuran NovaTech',
      subtitle: 'Pendekatan komunikasi omni-format untuk memaksimalkan awareness & pertimbangan produk',
      pillars: [
        {
          title: '3 Instagram Reels (High-Retention Hook)',
          desc: '1) Problem-Solution skenario harian, 2) Unboxing & 3 Fitur Unggulan dalam 45 detik, 3) Uji performa nyata di lingkungan kerja.',
        },
        {
          title: '1 Integrasi Video YouTube (Deep-Dive Review)',
          desc: 'Ulasan mendalam berdurasi 8–12 menit mencakup demo penggunaan, perbandingan nilai, dan CTA langsung ke halaman peluncuran NovaTech.',
        },
        {
          title: 'Alur Distribusi Terjadwal (20 Des 2026)',
          desc: 'Penayangan bertahap dengan cross-promotion Instagram Story & pinned comment untuk menjaga momentum interaksi.',
        },
      ],
    },
    {
      num: 7,
      tag: 'PAKET KOLABORASI & RUANG LINGKUP',
      title: 'Struktur Paket Kerja Sama',
      subtitle: 'Paket dirancang fleksibel sesuai kebutuhan peluncuran brand (Detail investasi dibahas dalam proposal bilateral)',
      packages: [
        {
          name: 'Paket Launch Focus (Rekomendasi NovaTech)',
          scope: '3 Instagram Reels + 1 Integrasi Video YouTube',
          timeline: 'Produksi 10–14 Hari Kerja · Tayang 20 Des 2026',
          extra: 'Termasuk riset brief, skrip, syuting studio, editing, dan 2x revisi minor.',
        },
        {
          name: 'Paket Social Burst',
          scope: '2 Instagram Reels + 2 Instagram Carousel',
          timeline: 'Produksi 7–10 Hari Kerja',
          extra: 'Optimal untuk edukasi fitur cepat dan penguatan brand awareness.',
        },
        {
          name: 'Paket Always-On Lifestyle',
          scope: '4 Instagram Reels Tematik',
          timeline: 'Distribusi Mingguan (1 Bulan)',
          extra: 'Cocok untuk menjaga konsistensi kehadiran merek di audiens urban.',
        },
      ],
    },
    {
      num: 8,
      tag: 'PENUTUP & KONTAK RESMI',
      title: 'Mari Wujudkan Peluncuran Terbaik Bersama',
      subtitle: 'FYP Media Management siap menjadi mitra kreatif strategis bagi pertumbuhan NovaTech.',
      cta: 'Siap Melangkah ke Tahap Produksi & Finalisasi Kontrak (11 Desember 2026)',
      contacts: [
        'Website Resmi: fypmedia.id',
        'PIC Eksekutif: David Wijaya — CEO FYP Media Management',
        'Manajemen Produksi: Dinda Safitri — Content Manager',
      ],
    },
  ],
  en: [
    {
      num: 1,
      tag: 'PRESENTATION COVER',
      title: 'FYP Media Management',
      subtitle: 'Brand Collaboration Deck — Strategic Partnership Proposal',
      highlight: 'Prepared Exclusively For: NovaTech (2026 Product Launch)',
      body: 'Connecting technological innovation with high-intent digital audiences through authentic storytelling, cinematic production, and measurable multi-platform distribution.',
      footer: 'Presented by: David Wijaya — CEO of FYP Media Management · December 2026',
    },
    {
      num: 2,
      tag: 'CREATOR PROFILE & CAPABILITIES',
      title: 'About FYP Media Management',
      subtitle: 'Creative Talent Management & Digital Campaign Studio',
      cards: [
        {
          head: 'End-to-End In-House Production',
          desc: 'Backed by a dedicated studio, cinema-grade gear, and an experienced creative & post-production team.',
        },
        {
          head: 'Education & Review-Driven Storytelling',
          desc: 'Translating technical product specifications into relatable visual narratives that inspire purchase intent.',
        },
        {
          head: 'Integrated Campaign Management',
          desc: 'Structured workflow from brief alignment and scripting to production and post-campaign reporting.',
        },
      ],
    },
    {
      num: 3,
      tag: 'AUDIENCE ANALYTICS & DEMOGRAPHICS · SIMULATED DATA',
      title: 'Audience Reach & Demographics',
      subtitle: 'Engaged community with strong purchasing power in productive urban segments (Label: SIMULATED DATA)',
      stats: [
        { label: 'Instagram Followers', val: '250,000+', colorClass: 'text-cyan-400' },
        { label: 'YouTube Subscribers', val: '120,000+', colorClass: 'text-purple-400' },
        { label: 'Engagement Rate', val: '6.2%', colorClass: 'text-emerald-400' },
        { label: 'Age 25–34 Years', val: '58%', colorClass: 'text-amber-300' },
        { label: 'Jakarta Audience', val: '34%', colorClass: 'text-sky-300' },
      ],
    },
    {
      num: 4,
      tag: 'COLLABORATION TRACK RECORD',
      title: 'Previous Brand Partnerships',
      subtitle: 'Trusted by cross-industry brands for high-impact digital execution (Source: Guideline)',
      cases: [
        { brand: 'DanaKita (Fintech)', campaign: 'Digital Investment Education', format: '2 Instagram Reels + 2 Carousels', status: 'Completed & Settled' },
        { brand: 'Aurelia Beauty (Lifestyle)', campaign: 'Lifestyle & Product Campaign', format: '4 Instagram Reels', status: 'Scheduled Jan 2027' },
        { brand: 'NovaTech (Technology)', campaign: 'Flagship Product Launch', format: '3 Instagram Reels + 1 YouTube Video', status: 'Kick-off Dec 2026' },
      ],
    },
    {
      num: 5,
      tag: 'SOCIAL PROOF & REPUTATION',
      title: 'Partner Reviews & Trust',
      subtitle: 'Transparent business reputation & verified review status',
      placeholderNote:
        "FYP Media Management's Google Business Profile is currently undergoing official account verification. Verified public client testimonials will be displayed here once synchronization is complete (no fabricated quotes).",
    },
    {
      num: 6,
      tag: 'NOVATECH COLLABORATION CONCEPT',
      title: 'NovaTech Product Launch Campaign Idea',
      subtitle: 'Omni-format communication approach to maximize awareness and product consideration',
      pillars: [
        {
          title: '3 Instagram Reels (High-Retention Hooks)',
          desc: "1) Daily Problem-Solution scenario, 2) Unboxing & Top 3 USPs in 45 seconds, 3) Real-world workflow performance test.",
        },
        {
          title: '1 YouTube Video Integration (Deep-Dive Review)',
          desc: "8–12 minute in-depth walkthrough covering hands-on usage, value comparison, and direct CTA to NovaTech's launch page.",
        },
        {
          title: 'Synchronized Rollout (Dec 20, 2026)',
          desc: 'Phased publishing supported by Instagram Story cross-promotion and pinned links to sustain engagement momentum.',
        },
      ],
    },
    {
      num: 7,
      tag: 'COLLABORATION PACKAGES & SCOPE',
      title: 'Partnership Package Structure',
      subtitle: 'Flexible deliverables tailored to brand launch goals (Commercial investment detailed in bilateral contract)',
      packages: [
        {
          name: 'Launch Focus Package (Recommended for NovaTech)',
          scope: '3 Instagram Reels + 1 YouTube Video Integration',
          timeline: '10–14 Working Days · Go-Live Dec 20, 2026',
          extra: 'Includes brief alignment, scripting, studio shoot, editing, and 2x minor revisions.',
        },
        {
          name: 'Social Burst Package',
          scope: '2 Instagram Reels + 2 Instagram Carousels',
          timeline: '7–10 Working Days',
          extra: 'Ideal for rapid feature education and high-frequency brand awareness.',
        },
        {
          name: 'Always-On Lifestyle Package',
          scope: '4 Thematic Instagram Reels',
          timeline: 'Weekly Rollout (1 Month)',
          extra: 'Designed to sustain brand visibility among urban millennials.',
        },
      ],
    },
    {
      num: 8,
      tag: 'CLOSING & OFFICIAL CONTACTS',
      title: "Let's Build an Impactful Launch Together",
      subtitle: "FYP Media Management is ready to serve as NovaTech's strategic creative partner.",
      cta: 'Ready for Production Kick-off & Contract Finalization (December 11, 2026)',
      contacts: [
        'Official Website: fypmedia.id',
        'Executive Lead: David Wijaya — CEO, FYP Media Management',
        'Production Lead: Dinda Safitri — Content Manager',
      ],
    },
  ],
};

export function formatIDR(num: number): string {
  if (num === 0) return '-';
  const prefix = num < 0 ? '-Rp' : 'Rp';
  return prefix + Math.abs(Math.round(num)).toLocaleString('id-ID');
}

export function formatIDRFull(num: number): string {
  const prefix = num < 0 ? '-Rp' : 'Rp';
  return prefix + Math.abs(Math.round(num)).toLocaleString('id-ID');
}
