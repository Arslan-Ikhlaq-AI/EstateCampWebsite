/**
 * What the product tour's screens show: the same demo company as the
 * dashboard preview (lib/demo-dashboard.js), on the same day. Contracts,
 * clients, banks and the landlord follow the app's database/seeders; the
 * new contract, the new payment and the report totals are made up for the
 * tour. Every company and person here is fictional demo data.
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
 * The income and expenditure report for the two periods the tour shows.
 */
export const tourIncome = {
    halfYear: {
        label: 'Last 6 months',
        range: 'May – Oct 2026',
        months: [
            { month: 'May', in: 61300, out: 29800 },
            { month: 'Jun', in: 41020, out: 27100 },
            { month: 'Jul', in: 37555, out: 26400 },
            { month: 'Aug', in: 83380, out: 31250 },
            { month: 'Sep', in: 31780, out: 27900 },
            { month: 'Oct', in: 27875, out: 26000 },
        ],
        sources: [
            { label: 'Rent from contracts', share: 84 },
            { label: 'Short-term rentals', share: 9 },
            { label: 'Extra income', share: 7 },
        ],
        spending: [
            { label: 'Salaries', share: 46 },
            { label: 'Maintenance', share: 27 },
            { label: 'Utilities & other', share: 27 },
        ],
    },
    year: {
        label: 'This year',
        range: 'Jan – Oct 2026',
        months: [
            { month: 'Jan', in: 58200, out: 41000 },
            { month: 'Feb', in: 49800, out: 39500 },
            { month: 'Mar', in: 63400, out: 40200 },
            { month: 'Apr', in: 55100, out: 38900 },
            { month: 'May', in: 61300, out: 29800 },
            { month: 'Jun', in: 41020, out: 27100 },
            { month: 'Jul', in: 37555, out: 26400 },
            { month: 'Aug', in: 83380, out: 31250 },
            { month: 'Sep', in: 31780, out: 27900 },
            { month: 'Oct', in: 27875, out: 26000 },
        ],
        sources: [
            { label: 'Rent from contracts', share: 81 },
            { label: 'Short-term rentals', share: 11 },
            { label: 'Extra income', share: 8 },
        ],
        spending: [
            { label: 'Salaries', share: 49 },
            { label: 'Maintenance', share: 24 },
            { label: 'Utilities & other', share: 27 },
        ],
    },
};
