/**
 * What the product tour's screens show: the same demo company as
 * lib/demo-dashboard.js, on the same day. Contracts,
 * clients, banks and the landlord follow the app's database/seeders; the
 * new contract, the new payment, the quotations and the chat are made up
 * for the tour. Every company and person here is fictional demo data.
 */

/**
 * The newest contracts, as the contracts list shows them.
 *
 * @type {Array<{ number: string, client: string, type: 'company' | 'individual', term: string, daysLeft?: number, rents: string, monthly: number, status: 'active' | 'draft' }>}
 */
export const tourContracts = [
    { number: 'CTR-2026-0011', client: 'Sameer Khan', type: 'individual', term: '15 Nov 2026 – 14 Nov 2027', rents: 'Shop G-03', monthly: 3200, status: 'draft' },
    { number: 'CTR-2026-0010', client: 'Desert Line Logistics L.L.C.', type: 'company', term: '1 Nov 2026 – 31 Oct 2027', rents: 'Apartment B-303', monthly: 5400, status: 'draft' },
    { number: 'CTR-2026-0009', client: 'Brew Corner Café L.L.C.', type: 'company', term: '1 Jul 2026 – 30 Jun 2028', daysLeft: 624, rents: 'Shop G-01', monthly: 5600, status: 'active' },
    { number: 'CTR-2026-0008', client: 'FreshFold Laundry Services L.L.C.', type: 'company', term: '1 Mar 2026 – 29 Feb 2028', daysLeft: 502, rents: 'Shop G-02', monthly: 4800, status: 'active' },
    { number: 'CTR-2026-0007', client: 'Al Quoz Mini Mart Trading L.L.C.', type: 'company', term: '1 Jan 2026 – 31 Dec 2028', daysLeft: 808, rents: 'Shop G-01', monthly: 6500, status: 'active' },
    { number: 'CTR-2026-0006', client: 'Aisha Rahman', type: 'individual', term: '1 May 2026 – 31 Oct 2027', daysLeft: 381, rents: 'Apartment B-301', monthly: 3800, status: 'active' },
];

export const tourContractSummary = { active: 9, drafts: 2, monthly: 55700, roomsLet: 9, people: 28, capacity: 34, endingSoon: 0 };

/**
 * The contract the tour draws up: two free apartments at the staff
 * residence for a company client, paid by four cheques a year.
 */
export const tourNewContract = {
    number: 'CTR-2026-0012',
    client: 'Gulf Builders Contracting L.L.C.',
    property: 'Jebel Ali Staff Residence',
    start: '1 Nov 2026',
    end: '31 Oct 2027',
    units: [
        { name: 'B-301', status: 'let' },
        { name: 'B-302', rate: 4200 },
        { name: 'B-303', status: 'draft' },
        { name: 'B-304', rate: 4200 },
        { name: 'B-401', status: 'let' },
        { name: 'B-402', rate: 5200 },
    ],
    chequeDates: ['1 Nov 2026', '1 Feb 2027', '1 May 2027', '1 Aug 2027'],
};

/**
 * Cheques from clients and to the landlord, newest first.
 *
 * @type {Array<{ number: string, bank: string, party: string, direction: 'received' | 'issued', date: string, amount: number, status: 'overdue_received' | 'deposited' | 'cleared' | 'bounced' | 'received' | 'pending_issued' }>}
 */
export const tourCheques = [
    { number: '205007', bank: 'RAKBANK', party: 'Daniel Okafor', direction: 'received', date: '15 Oct 2026', amount: 1700, status: 'deposited' },
    { number: '201010', bank: 'Emirates NBD', party: 'Gulf Builders Contracting L.L.C.', direction: 'received', date: '1 Oct 2026', amount: 14700, status: 'overdue_received' },
    { number: '203004', bank: 'Mashreq', party: 'Desert Line Logistics L.L.C.', direction: 'received', date: '1 Oct 2026', amount: 36900, status: 'overdue_received' },
    { number: '207004', bank: 'First Abu Dhabi Bank', party: 'Al Quoz Mini Mart Trading L.L.C.', direction: 'received', date: '1 Oct 2026', amount: 20475, status: 'cleared' },
    { number: '400601', bank: 'Emirates NBD', party: 'Al Marsa Properties L.L.C.', direction: 'issued', date: '1 Jan 2027', amount: 195000, status: 'pending_issued' },
    { number: '208003', bank: 'Dubai Islamic Bank', party: 'FreshFold Laundry Services L.L.C.', direction: 'received', date: '1 Sep 2026', amount: 15120, status: 'bounced' },
    { number: '202009', bank: 'Abu Dhabi Commercial Bank', party: 'Al Noor Facilities Services L.L.C.', direction: 'received', date: '1 Nov 2026', amount: 4800, status: 'received' },
];

/**
 * The latest payments received, newest first; they add up to the
 * dashboard's figure for the month once the pending cheque is left out.
 *
 * @type {Array<{ receipt: string, date: string, client: string, method: 'cash' | 'transfer' | 'cheque', invoice: string, amount: number, status: 'cleared' | 'pending' }>}
 */
export const tourPayments = [
    { receipt: 'RCPT-2026-0047', date: '15 Oct 2026', client: 'Daniel Okafor', method: 'cheque', invoice: 'INV-2026-0033', amount: 1700, status: 'pending' },
    { receipt: 'RCPT-2026-0043', date: '5 Oct 2026', client: 'Al Noor Facilities Services L.L.C.', method: 'transfer', invoice: 'INV-2026-0029', amount: 2100, status: 'cleared' },
    { receipt: 'RCPT-2026-0045', date: '3 Oct 2026', client: 'Aisha Rahman', method: 'transfer', invoice: 'INV-2026-0027', amount: 3800, status: 'cleared' },
    { receipt: 'RCPT-2026-0044', date: '2 Oct 2026', client: 'Rahul Menon', method: 'cash', invoice: 'INV-2026-0026', amount: 1500, status: 'cleared' },
    { receipt: 'RCPT-2026-0046', date: '1 Oct 2026', client: 'Al Quoz Mini Mart Trading L.L.C.', method: 'cheque', invoice: 'INV-2026-0024', amount: 20475, status: 'cleared' },
];

/**
 * The payment the tour records: the café's overdue October rent, with VAT.
 */
export const tourNewPayment = {
    receipt: 'RCPT-2026-0048',
    date: '15 Oct 2026',
    client: 'Brew Corner Café L.L.C.',
    method: 'transfer',
    reference: 'FT26288-0415',
    amount: 5880,
    status: 'cleared',
    invoices: [
        { number: 'INV-2026-0031', label: 'October rent', due: 'Due 8 Oct', overdue: true, amount: 5880 },
        { number: 'INV-2026-0036', label: 'November rent', due: 'Due 8 Nov', amount: 5880 },
    ],
};

/**
 * The invoices past their due date on the tour's day, most owed first.
 * They add up to the dashboard's overdue figure, and the café's is the one
 * the payments scene settles.
 *
 * @type {Array<{ number: string, client: string, amount: number, daysLate: number, note?: string }>}
 */
export const tourOverdue = [
    { number: 'INV-2026-0021', client: 'FreshFold Laundry Services', amount: 15120, daysLate: 44, note: 'Cheque bounced' },
    { number: 'INV-2026-0028', client: 'Gulf Builders Contracting', amount: 14700, daysLate: 14, note: 'Cheque not deposited' },
    { number: 'INV-2026-0031', client: 'Brew Corner Café', amount: 5880, daysLate: 7 },
    { number: 'INV-2026-0032', client: 'Al Noor Facilities Services', amount: 2100, daysLate: 10 },
    { number: 'INV-2026-0025', client: 'Daniel Okafor', amount: 1700, daysLate: 30 },
];

/**
 * What ECScout is asked in the tour, and the chats already in its history.
 */
export const tourScout = {
    questions: ['Which invoices are overdue, and who owes the most?', 'Brew Corner paid AED 5,880 by bank transfer today. Record it.'],
    history: [
        { group: 'Pinned', titles: ['Contracts ending in the next 90 days'] },
        { group: 'Today', titles: ['Empty rooms at Al Quoz'] },
        { group: 'Yesterday', titles: ['September rent collection', 'Renew Aisha Rahman’s lease'] },
        { group: 'Previous 7 days', titles: ['Cheques due this week', 'AMC visits in November', 'Occupancy by property'] },
    ],
    starters: [
        { label: 'Ask', prompt: 'Which rooms are empty at Al Quoz Worker Village?' },
        { label: 'Create', prompt: 'Renew the client contracts that end soon' },
        { label: 'Analyse', prompt: 'How did rent collection go last month?' },
        { label: 'Check', prompt: 'Which cheques are due this week?' },
    ],
};

/**
 * Quotations sent so far, newest first. The accepted ones match the two
 * draft contracts on the contracts list.
 *
 * @type {Array<{ number: string, kind: 'landlord' | 'client' | 'marketing', to: string, title: string, amount: string, status: 'sent' | 'viewed' | 'accepted' | 'declined', views?: number }>}
 */
export const tourQuotations = [
    { number: 'QT-2026-0014', kind: 'landlord', to: 'Al Marsa Properties L.L.C.', title: 'Renewing the Jebel Ali head lease', amount: 'AED 780,000 / year', status: 'viewed', views: 3 },
    { number: 'QT-2026-0013', kind: 'client', to: 'Desert Line Logistics L.L.C.', title: 'Apartment B-303 for 4 staff', amount: 'AED 5,400 / month', status: 'accepted' },
    { number: 'QT-2026-0012', kind: 'marketing', to: '38 companies', title: 'November rates, Al Quoz', amount: '6 interested', status: 'sent' },
    { number: 'QT-2026-0011', kind: 'client', to: 'Sameer Khan', title: 'Shop G-03, ground floor', amount: 'AED 3,200 / month', status: 'accepted' },
    { number: 'QT-2026-0010', kind: 'client', to: 'Coastal Catering Services', title: 'Shop G-02 for a canteen', amount: 'AED 4,600 / month', status: 'declined' },
];

/**
 * The accommodation quote the tour writes and sends.
 */
export const tourNewQuotation = {
    number: 'QT-2026-0015',
    client: 'Sahara Steel Fabrication L.L.C.',
    contact: 'procurement@saharasteel.example',
    property: 'Al Quoz Worker Village',
    room: 'Room A-105, sleeps 8',
    monthly: 3000,
    months: 12,
    contract: 'CTR-2026-0013',
};

/**
 * The team and their conversations in the chat scene. The camp boss writes
 * from the camp; the accounts and maintenance people from the office.
 */
export const tourTeam = {
    joseph: { name: 'Joseph Mathew', role: 'Camp boss · Al Quoz Worker Village', initials: 'JM', tone: 'from-rose-400 to-rose-600' },
    fatima: { name: 'Fatima Al Mansoori', role: 'Office admin', initials: 'FA', tone: 'from-brand-cyan to-[#0b4f8a]' },
    mariam: { name: 'Mariam Yusuf', role: 'Accounts', initials: 'MY', tone: 'from-amber-300 to-amber-500' },
    vikram: { name: 'Vikram Nair', role: 'Maintenance lead', initials: 'VN', tone: 'from-emerald-400 to-emerald-600' },
    rashid: { name: 'Rashid Khan', role: 'Area manager', initials: 'RK', tone: 'from-violet-400 to-violet-600' },
};

export const tourChat = {
    reply: 'Thanks Joseph. Vikram’s team will be there by 11.',
    answer: 'Great, I’ll tell the residents 👍',
    room: [
        { from: 'rashid', time: '08:05', text: 'Fire safety inspection at Jebel Ali passed. The certificate is in the AMC documents.', reaction: '👏 5' },
        { from: 'mariam', time: '09:10', text: 'Reminder: November cheques from Gulf Builders are due on the 1st. Please collect them at the camp office.' },
        { from: 'vikram', time: '09:12', text: 'Water tank cleaning at Al Quoz moved to Thursday, 7am.', file: 'Tank-cleaning-schedule.pdf' },
    ],
};
