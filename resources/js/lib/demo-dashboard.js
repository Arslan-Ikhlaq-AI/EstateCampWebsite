import { Building2, ChartColumnBig, ChartNoAxesCombined, ContactRound, FileStack, Landmark, LayoutDashboard, PiggyBank, Users, Wallet } from 'lucide-react';

/**
 * What the dashboard preview on the home page shows: the EstateCamp app's
 * demo company, Horizon Facilities Management, from the app's
 * database/seeders, on 15 October 2026, the day of its latest seeded
 * payment. Only seeded records count, so the preview matches a freshly
 * seeded app. Every company and person here is fictional demo data.
 */
export const demoCompany = {
    name: 'Horizon Facilities Management',
    logoUrl: '/images/demo/horizon-fm-logo.svg',
    currency: 'AED',
    today: 'Thursday, 15 October 2026',
    user: { name: 'Omar Rahman', firstName: 'Omar', initials: 'OR', role: 'Super Admin' },
};

/**
 * Money as the app shows it ("AED 21,100"), written out by hand so the
 * server and the browser render the same text.
 */
export const money = (value, cents = false) => {
    const [whole, fraction] = value.toFixed(cents ? 2 : 0).split('.');

    return `${demoCompany.currency} ${whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}${fraction ? `.${fraction}` : ''}`;
};

export const percent = (part, whole) => Math.round((part / whole) * 100);

/**
 * The app's sidebar, with the sections a company's super admin sees.
 */
export const demoNavigation = [
    {
        label: 'Overview',
        items: [
            { title: 'Dashboard', icon: LayoutDashboard },
            { title: 'Analyze', icon: ChartNoAxesCombined },
        ],
    },
    {
        label: 'Management',
        items: [
            { title: 'Properties', icon: Building2 },
            { title: 'Landlords', icon: Landmark },
            { title: 'Tenants', icon: Users },
            { title: 'Contracts', icon: FileStack },
            { title: 'Payments', icon: Wallet, children: ['Overview', 'Invoices', 'Payments received', 'Cheques'] },
            { title: 'Extra payments', icon: PiggyBank },
            { title: 'Staff', icon: ContactRound },
        ],
    },
    {
        label: 'Insights',
        items: [{ title: 'Reports', icon: ChartColumnBig }],
    },
];

/**
 * Rooms across both properties: 10 in all, one of them under maintenance.
 */
export const demoRooms = {
    total: 10,
    occupied: 9,
    inService: 9,
    rentRoll: 21100,
    potentialRent: 21100,
};

/**
 * Invoices by issue date and cleared payments by the day they arrived,
 * for October and the five months before it.
 */
export const demoFinance = {
    collectedThisMonth: 27875,
    invoicedThisMonth: 52255,
    overdue: { amount: 39500, count: 5 },
    trend: [
        { month: 'May', invoiced: 61300, collected: 61300 },
        { month: 'Jun', invoiced: 41020, collected: 41020 },
        { month: 'Jul', invoiced: 52255, collected: 37555 },
        { month: 'Aug', invoiced: 68680, collected: 83380 },
        { month: 'Sep', invoiced: 46900, collected: 31780 },
        { month: 'Oct', invoiced: 52255, collected: 27875 },
    ],
};

/**
 * @type {Array<{ name: string, type: string, area: string, ownership: string, coverUrl: string, rooms: number, occupied: number, outOfService: number, rentRoll: number }>}
 */
export const demoProperties = [
    {
        name: 'Al Quoz Worker Village',
        type: 'Worker accommodation',
        area: 'Al Quoz Industrial Area 3',
        ownership: 'Owned',
        coverUrl: '/images/demo/al-quoz-worker-village.svg',
        rooms: 5,
        occupied: 4,
        outOfService: 1,
        rentRoll: 12000,
    },
    {
        name: 'Jebel Ali Staff Residence',
        type: 'Staff accommodation',
        area: 'Jebel Ali Industrial Area 1',
        ownership: 'Leased until Dec 2028',
        coverUrl: '/images/demo/jebel-ali-staff-residence.svg',
        rooms: 5,
        occupied: 5,
        outOfService: 0,
        rentRoll: 9100,
    },
];

/**
 * The latest payments and invoices, newest first.
 *
 * @type {Array<{ type: 'payment' | 'invoice', status?: 'cleared' | 'pending', subject: string, reference: string, amount: number, date: string }>}
 */
export const demoActivity = [
    { type: 'payment', status: 'pending', subject: 'Daniel Okafor', reference: 'RCPT-2026-0047', amount: 1700, date: 'Today' },
    { type: 'invoice', subject: 'Daniel Okafor', reference: 'INV-2026-0033', amount: 1700, date: 'Today' },
    { type: 'payment', status: 'cleared', subject: 'Al Noor Facilities Services L.L.C.', reference: 'RCPT-2026-0043', amount: 2100, date: '5 Oct' },
    { type: 'payment', status: 'cleared', subject: 'Aisha Rahman', reference: 'RCPT-2026-0045', amount: 3800, date: '3 Oct' },
    { type: 'payment', status: 'cleared', subject: 'Rahul Menon', reference: 'RCPT-2026-0044', amount: 1500, date: '2 Oct' },
    { type: 'payment', status: 'cleared', subject: 'Al Quoz Mini Mart Trading L.L.C.', reference: 'RCPT-2026-0046', amount: 20475, date: '1 Oct' },
];
