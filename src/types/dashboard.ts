export type ModuleTab = 'all' | 'calendar' | 'finance' | 'gbp' | 'canva';

export type MeetingCategory = 'Meeting Klien' | 'Meeting Internal' | 'Meeting Keuangan';

export interface MeetingEvent {
  id: number;
  dayIndex: number; // 0 = Senin .. 4 = Jumat
  day: string;
  shortDay: string;
  shortDate: string;
  dateISO: string;
  startISO: string;
  endISO: string;
  time: string;
  shortTime: string;
  topOffsetPx: number;
  title: string;
  shortTitle: string;
  category: MeetingCategory;
  participants: string;
  shortParticipants: string;
  purpose: string;
  description: string;
  hasBufferBefore?: boolean;
}

export type MonthKey = 'Sep' | 'Okt' | 'Nov';

export interface RawTransaction {
  month: MonthKey;
  date: string;
  category: string;
  desc: string;
  income: number;
  expense: number;
}

export interface ComputedTransaction extends RawTransaction {
  no: number;
  balance: number;
}

export interface ProjectionMonth {
  key: string;
  label: string;
  openingBalance: number;
  adsense: number;
  nonRoutineIncome: number;
  totalIncome: number;
  routineExpense: number;
  netCashFlow: number;
  closingBalance: number;
  riskStatus: 'AMAN' | 'DEFISIT';
  riskNote: string;
}

export type DeckLanguage = 'id' | 'en';

export interface DeckSlide {
  num: number;
  tag: string;
  title: string;
  subtitle: string;
  highlight?: string;
  body?: string;
  footer?: string;
  cards?: { head: string; desc: string }[];
  stats?: { label: string; val: string; colorClass: string }[];
  cases?: { brand: string; campaign: string; format: string; status: string }[];
  placeholderNote?: string;
  pillars?: { title: string; desc: string }[];
  packages?: { name: string; scope: string; timeline: string; extra: string }[];
  cta?: string;
  contacts?: string[];
}

export interface CollaborationRow {
  brand: string;
  highlightTag?: string;
  campaign: string;
  deliverable: string;
  deadline: string;
  paymentStatus: string;
  paymentTone: 'emerald' | 'amber';
}
