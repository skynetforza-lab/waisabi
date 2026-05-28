export type DealType = 'M&A Sell-Side' | 'Fundraise' | 'SPAC';
export type DealStatus = 'Active' | 'In Progress' | 'Closed' | 'On Hold';

export interface Deal {
  id: string;
  name: string;
  type: DealType;
  status: DealStatus;
  company: string;
  sector: string;
  value: string;
  createdDate: string;
  description: string;
  revenue?: string;
  ebitda?: string;
  employees?: string;
  hq?: string;
  founded?: string;
  retainerFee?: string;
  successFee?: string;
}

export interface Investor {
  id: string;
  name: string;
  category: string;
  country: string;
  aum: string;
  ticketSize: string;
  sectorFocus: string[];
  matchScore?: number;
  contactPerson?: string;
  email?: string;
}

export interface SPAC {
  id: string;
  name: string;
  sponsor: string;
  sectorFocus: string;
  dealSizeRange: string;
  trustSize: string;
  status: string;
  matchScore?: number;
  geography?: string;
}

export interface ScheduledTask {
  id: string;
  name: string;
  skill: string;
  schedule: string;
  nextRun: string;
  delivery: string[];
  status: 'Active' | 'Paused';
}

export interface TimelineEvent {
  id: string;
  title: string;
  date: string;
  description: string;
  type: 'system' | 'manual';
}

export interface DataRoomFile {
  id: string;
  name: string;
  type: string;
  date: string;
  size: string;
}

export interface Report {
  id: string;
  name: string;
  type: string;
  date: string;
}

export const mockDeals: Deal[] = [
  {
    id: '1',
    name: 'Project Atlas',
    type: 'Fundraise',
    status: 'Active',
    company: 'Atlas Technologies',
    sector: 'Technology',
    value: '$45M',
    createdDate: '2026-03-15',
    description: 'Series B fundraise for a leading AI infrastructure company targeting institutional growth capital.',
    revenue: '$8.2M ARR',
    ebitda: '-$1.4M',
    employees: '87',
    hq: 'San Francisco, CA',
    founded: '2021',
    retainerFee: '$25,000/mo',
    successFee: '3.5%',
  },
  {
    id: '2',
    name: 'Project Orion',
    type: 'M&A Sell-Side',
    status: 'In Progress',
    company: 'Orion Logistics',
    sector: 'Logistics',
    value: '$180M',
    createdDate: '2026-02-10',
    description: 'Full sale process for a last-mile logistics platform with strong Southeast Asia presence.',
    revenue: '$42M',
    ebitda: '$9.1M',
    employees: '340',
    hq: 'Singapore',
    founded: '2018',
    retainerFee: '$50,000/mo',
    successFee: '2.0%',
  },
  {
    id: '3',
    name: 'Project Nova',
    type: 'SPAC',
    status: 'Active',
    company: 'Nova Biotech',
    sector: 'Healthcare',
    value: '$250M',
    createdDate: '2026-01-28',
    description: 'SPAC merger targeting a late-stage biotech developing RNA-based therapeutics.',
    revenue: '$12M',
    ebitda: '-$18M',
    employees: '125',
    hq: 'Boston, MA',
    founded: '2019',
    retainerFee: '$35,000/mo',
    successFee: '2.5%',
  },
  {
    id: '4',
    name: 'Project Meridian',
    type: 'Fundraise',
    status: 'Closed',
    company: 'Meridian Capital',
    sector: 'FinTech',
    value: '$75M',
    createdDate: '2025-11-05',
    description: 'Closed Series C for embedded finance platform serving mid-market enterprises.',
    revenue: '$18.5M ARR',
    ebitda: '$2.1M',
    employees: '210',
    hq: 'New York, NY',
    founded: '2020',
    retainerFee: '$30,000/mo',
    successFee: '3.0%',
  },
  {
    id: '5',
    name: 'Project Summit',
    type: 'M&A Sell-Side',
    status: 'On Hold',
    company: 'Summit Energy',
    sector: 'CleanTech',
    value: '$90M',
    createdDate: '2026-04-01',
    description: 'Sell-side mandate for a renewable energy platform, currently on hold pending regulatory review.',
    revenue: '$28M',
    ebitda: '$5.5M',
    employees: '95',
    hq: 'Austin, TX',
    founded: '2017',
    retainerFee: '$40,000/mo',
    successFee: '2.8%',
  },
];

export const mockTimelineEvents: Record<string, TimelineEvent[]> = {
  '1': [
    { id: 't1', title: 'Match Run', date: '2026-05-10', description: 'Investor matching run — 24 matched investors identified.', type: 'system' },
    { id: 't2', title: 'NDA Signed', date: '2026-04-28', description: 'NDA executed with Sequoia Capital.', type: 'system' },
    { id: 't3', title: 'Management Presentation', date: '2026-04-20', description: 'First management presentation delivered to shortlist.', type: 'manual' },
    { id: 't4', title: 'EL Executed', date: '2026-03-22', description: 'Engagement letter signed and deal formally opened.', type: 'system' },
    { id: 't5', title: 'Deal Created', date: '2026-03-15', description: 'Deal was uploaded to the system.', type: 'system' },
  ],
  '2': [
    { id: 't1', title: 'LOI Received', date: '2026-05-05', description: 'Letter of Intent received from PE Group A.', type: 'manual' },
    { id: 't2', title: 'Management Roadshow', date: '2026-04-15', description: 'Roadshow with 8 strategic acquirers completed.', type: 'manual' },
    { id: 't3', title: 'CIM Sent', date: '2026-03-20', description: 'Confidential Information Memorandum sent to 12 parties.', type: 'system' },
    { id: 't4', title: 'Deal Created', date: '2026-02-10', description: 'Deal was uploaded to the system.', type: 'system' },
  ],
};

export const mockDataRoomFiles: Record<string, DataRoomFile[]> = {
  '1': [
    { id: 'f1', name: 'Atlas_CIM_v2.pdf', type: 'CIM', date: '2026-04-12', size: '4.2 MB' },
    { id: 'f2', name: 'Financial_Model_FY26.xlsx', type: 'Financials', date: '2026-04-01', size: '1.8 MB' },
    { id: 'f3', name: 'Management_Deck.pptx', type: 'Presentation', date: '2026-03-28', size: '12.4 MB' },
    { id: 'f4', name: 'Q1_2026_Results.pdf', type: 'Financials', date: '2026-04-15', size: '890 KB' },
    { id: 'f5', name: 'Board_Call_Transcript.txt', type: 'Transcript', date: '2026-04-20', size: '58 KB' },
  ],
  '2': [
    { id: 'f1', name: 'Orion_Teaser.pdf', type: 'Teaser', date: '2026-03-01', size: '2.1 MB' },
    { id: 'f2', name: 'Orion_Financials_3yr.xlsx', type: 'Financials', date: '2026-02-20', size: '3.5 MB' },
  ],
};

export const mockReports: Record<string, Report[]> = {
  '1': [
    { id: 'r1', name: 'AI Infrastructure Market Report — Q1 2026', type: 'Market Research', date: '2026-04-10' },
    { id: 'r2', name: 'Deal Summary — Project Atlas', type: 'Deal Summary', date: '2026-03-18' },
    { id: 'r3', name: 'Screening Memo — Atlas Technologies', type: 'Screening Memo', date: '2026-03-16' },
  ],
  '2': [
    { id: 'r1', name: 'Logistics Sector Overview — SEA 2026', type: 'Market Research', date: '2026-03-05' },
    { id: 'r2', name: 'Deal Summary — Project Orion', type: 'Deal Summary', date: '2026-02-15' },
  ],
};

export const mockInvestors: Investor[] = [
  { id: 'i1', name: 'Sequoia Capital', category: 'VC Funds', country: 'USA', aum: '$85B', ticketSize: '$10M–$100M', sectorFocus: ['Technology', 'Healthcare', 'FinTech'], matchScore: 94, contactPerson: 'Michael Chang', email: 'mchang@sequoia.com' },
  { id: 'i2', name: 'KKR', category: 'PE Funds', country: 'USA', aum: '$510B', ticketSize: '$100M–$5B', sectorFocus: ['Technology', 'Infrastructure', 'Healthcare'], matchScore: 88, contactPerson: 'Sarah Lin', email: 'slin@kkr.com' },
  { id: 'i3', name: 'GIC', category: 'Sovereign Wealth', country: 'Singapore', aum: '$770B', ticketSize: '$50M–$2B', sectorFocus: ['Technology', 'Real Estate', 'Infrastructure'], matchScore: 79, contactPerson: 'David Tan', email: 'dtan@gic.com.sg' },
  { id: 'i4', name: 'Tiger Global', category: 'VC Funds', country: 'USA', aum: '$65B', ticketSize: '$25M–$500M', sectorFocus: ['Technology', 'eCommerce', 'SaaS'], matchScore: 91, contactPerson: 'Jessica Park', email: 'jpark@tigerglobal.com' },
  { id: 'i5', name: 'Temasek Holdings', category: 'Sovereign Wealth', country: 'Singapore', aum: '$382B', ticketSize: '$20M–$1B', sectorFocus: ['Technology', 'FinTech', 'Healthcare'], matchScore: 85, contactPerson: 'William Chen', email: 'wchen@temasek.com.sg' },
  { id: 'i6', name: 'Rothschild Family Office', category: 'Family Offices', country: 'UK', aum: '$12B', ticketSize: '$5M–$50M', sectorFocus: ['Technology', 'Real Estate', 'Luxury'], matchScore: 72, contactPerson: 'Antoine Dupont', email: 'adupont@rothschild.com' },
  { id: 'i7', name: 'a16z', category: 'VC Funds', country: 'USA', aum: '$35B', ticketSize: '$5M–$200M', sectorFocus: ['Technology', 'Web3', 'AI'], matchScore: 96, contactPerson: 'Marc H.', email: 'contact@a16z.com' },
  { id: 'i8', name: 'Microsoft M12', category: 'Corporate Strategics', country: 'USA', aum: '$500M Fund', ticketSize: '$2M–$50M', sectorFocus: ['SaaS', 'AI', 'Security'], matchScore: 83, contactPerson: 'Kate Rivers', email: 'krivers@microsoft.com' },
];

export const mockSPACs: SPAC[] = [
  { id: 's1', name: 'Churchill Capital Corp VII', sponsor: 'Churchill Capital', sectorFocus: 'Technology / SaaS', dealSizeRange: '$500M–$2B', trustSize: '$690M', status: 'Searching', matchScore: 92, geography: 'North America' },
  { id: 's2', name: 'Dragoneer Growth Opp. Corp III', sponsor: 'Dragoneer Investment Group', sectorFocus: 'Technology / Healthcare', dealSizeRange: '$1B–$5B', trustSize: '$1.2B', status: 'Searching', matchScore: 87, geography: 'Global' },
  { id: 's3', name: 'Gores Holdings X', sponsor: 'Gores Group', sectorFocus: 'Technology / Industrials', dealSizeRange: '$300M–$1B', trustSize: '$400M', status: 'Searching', matchScore: 81, geography: 'North America' },
  { id: 's4', name: 'Ajax Financial Acquisitions', sponsor: 'Ajax Capital', sectorFocus: 'FinTech / Insurance', dealSizeRange: '$500M–$3B', trustSize: '$750M', status: 'Searching', matchScore: 78, geography: 'Global' },
  { id: 's5', name: 'Reinvent Technology Partners Z', sponsor: 'Reinvent Capital', sectorFocus: 'AI / Deep Tech', dealSizeRange: '$500M–$2B', trustSize: '$690M', status: 'Searching', matchScore: 95, geography: 'Global' },
];

export const mockScheduledTasks: ScheduledTask[] = [
  { id: 'st1', name: 'Daily Market Report — Tech Coverage', skill: 'Market Research Report', schedule: 'Daily at 7:00 AM EST', nextRun: '2026-05-14 07:00', delivery: ['Email', 'In-App'], status: 'Active' },
  { id: 'st2', name: 'Weekly Pipeline Summary', skill: 'Deal Summary', schedule: 'Every Monday at 8:00 AM EST', nextRun: '2026-05-18 08:00', delivery: ['Email'], status: 'Active' },
  { id: 'st3', name: 'SPAC Universe Scan', skill: 'SPAC Matching', schedule: 'Daily at 6:30 AM EST', nextRun: '2026-05-14 06:30', delivery: ['In-App'], status: 'Paused' },
];

export const skills = [
  'Deal Summary',
  'Company Overview',
  'Investor Matching',
  'SPAC Matching',
  'Screening Memo',
  'Pitch Deck Draft',
];

export const mockChatHistory = [
  { id: 'c1', title: 'Project Atlas — investor match', date: '2026-05-12' },
  { id: 'c2', title: 'SPAC analysis for Nova Biotech', date: '2026-05-10' },
  { id: 'c3', title: 'Market overview — AI infra sector', date: '2026-05-08' },
  { id: 'c4', title: 'Deal summary — Orion Logistics', date: '2026-05-05' },
];
