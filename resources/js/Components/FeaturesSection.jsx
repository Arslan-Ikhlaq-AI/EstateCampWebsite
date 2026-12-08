import { DrawnUnderline, Word } from '@/Components/HeroHeadline';
import Reveal from '@/Components/Reveal';
import { cn } from '@/lib/utils';
import { Banknote, Building2, ChartLine, Check, FileText, Landmark, MessagesSquare, ScrollText, TrendingUp, Users, Wrench } from 'lucide-react';

/**
 * Block A of a demo camp, floor by floor from the top: O occupied, R reserved,
 * V vacant. The vacant rooms are taken now and then while the card plays.
 */
const ROOMS = ['OOOOOROOOO', 'OOVOOOOOOO', 'OOOOOOOOOO', 'OOOOOOOVOO'];

/** The squares of the little grid in the heading's pill, one for each module. */
const MODULE_TILES = ['bg-brand-royal', 'bg-brand-blue', 'bg-brand-cyan', 'bg-brand-blue', 'bg-gold', 'bg-brand-blue', 'bg-brand-cyan', 'bg-brand-blue', 'bg-brand-royal'];

/** When each vacant room is taken, in ms from when the card starts playing. */
const BOOKINGS = [1800, 6300];

const CHEQUE_STATUSES = [
    { label: 'Received', className: 'bg-slate-100 text-slate-600 ring-slate-200' },
    { label: 'Deposited', className: 'bg-sky-50 text-brand-ink ring-brand-cyan/30' },
    { label: 'Cleared', className: 'bg-emerald-50 text-emerald-700 ring-emerald-200', icon: Check },
];

const QUOTE_COLUMNS = [
    { label: 'Draft', dot: 'bg-slate-400' },
    { label: 'Sent', dot: 'bg-brand-cyan' },
    { label: 'Accepted', dot: 'bg-emerald-500' },
];

/** Six months of a demo camp's income and expenses, as heights out of 100. */
const REPORT_MONTHS = [
    { month: 'Jun', income: 48, expenses: 30 },
    { month: 'Jul', income: 55, expenses: 34 },
    { month: 'Aug', income: 52, expenses: 31 },
    { month: 'Sep', income: 63, expenses: 37 },
    { month: 'Oct', income: 70, expenses: 35 },
    { month: 'Nov', income: 86, expenses: 40 },
];

/**
 * Properties & rooms: a block of a camp, its rooms popping in floor by
 * floor, the occupancy counting up, and a vacant room taken now and then.
 */
function RoomsVisual() {
    const rooms = ROOMS.join('');
    const occupancy = Math.round((rooms.split('O').length - 1) / rooms.length * 100);
    let vacancies = 0;

    return (
        <div className="flex h-full items-center justify-center p-5 sm:p-8">
            <div className="w-full max-w-md rounded-2xl bg-white/90 p-4 shadow-[0_24px_48px_-28px_rgb(30_64_175/0.45)] ring-1 ring-slate-200/70 backdrop-blur-sm sm:p-5">
                <div className="flex items-end justify-between gap-4">
                    <div>
                        <p className="text-sm font-semibold text-slate-800">Al Quoz Camp</p>
                        <p className="text-xs text-slate-500">Block A · {rooms.length} rooms</p>
                    </div>
                    <p className="text-end leading-none">
                        <span className="font-display text-[1.75rem] font-extrabold tracking-tight text-brand-navy">
                            <span
                                className="[counter-reset:occupancy_var(--count)] after:content-[counter(occupancy)] motion-safe:animate-count-up"
                                style={{ '--count': occupancy, animationDelay: '500ms' }}
                            />
                            %
                        </span>
                        <span className="mt-1 block text-[11px] text-slate-500">occupied</span>
                    </p>
                </div>

                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                        className="h-full origin-left rounded-full bg-linear-to-r from-brand-blue to-brand-cyan motion-safe:animate-tour-grow"
                        style={{ width: `${occupancy}%`, animationDelay: '500ms', animationDuration: '1.8s' }}
                    />
                </div>

                <div className="mt-4 grid gap-1.5">
                    {ROOMS.map((floor, floorIndex) => (
                        <div key={floorIndex} className="flex items-center gap-2">
                            <span className="w-5 text-[10px] font-medium text-slate-400">F{ROOMS.length - floorIndex}</span>
                            <div className="grid flex-1 grid-cols-10 gap-1.5">
                                {floor.split('').map((state, roomIndex) => {
                                    const style = { animationDelay: `${150 + (floorIndex + roomIndex) * 45}ms` };

                                    if (state !== 'V') {
                                        return (
                                            <span
                                                key={roomIndex}
                                                style={style}
                                                className={cn(
                                                    'h-5 rounded-md shadow-[inset_0_1px_0_rgb(255_255_255/0.3)] motion-safe:animate-room-in sm:h-6',
                                                    state === 'O' ? 'bg-linear-to-br from-brand-blue to-brand-royal' : 'bg-linear-to-br from-[#fcd977] to-gold',
                                                )}
                                            />
                                        );
                                    }

                                    const booking = { animationDelay: `${BOOKINGS[vacancies++ % BOOKINGS.length]}ms` };

                                    return (
                                        <span key={roomIndex} style={style} className="relative h-5 rounded-md border border-dashed border-slate-300 bg-white motion-safe:animate-room-in sm:h-6">
                                            <span style={booking} className="absolute -inset-px rounded-md bg-linear-to-br from-brand-cyan to-brand-blue opacity-0 motion-safe:animate-room-book" />
                                            <span style={booking} className="absolute -inset-px rounded-md ring-2 ring-brand-cyan opacity-0 motion-safe:animate-room-ping" />
                                        </span>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-500">
                    <span className="flex items-center gap-1.5">
                        <span className="size-2.5 rounded-[3px] bg-linear-to-br from-brand-blue to-brand-royal" />
                        Occupied
                    </span>
                    <span className="flex items-center gap-1.5">
                        <span className="size-2.5 rounded-[3px] bg-linear-to-br from-[#fcd977] to-gold" />
                        Reserved
                    </span>
                    <span className="flex items-center gap-1.5">
                        <span className="size-2.5 rounded-[3px] border border-dashed border-slate-400 bg-white" />
                        Vacant
                    </span>
                </div>
            </div>
        </div>
    );
}

/**
 * Cheques & payments: a cheque moving from received to deposited to
 * cleared, its status changing as it goes. Still, it shows cleared.
 */
function ChequeVisual() {
    return (
        <div className="flex h-full items-center justify-center p-5 sm:p-6">
            <div className="w-full max-w-72 -rotate-2 overflow-hidden rounded-xl bg-white shadow-[0_20px_40px_-22px_rgb(30_64_175/0.45)] ring-1 ring-slate-200/80 transition-[rotate] duration-500 group-hover:rotate-0">
                <div className="h-1 bg-linear-to-r from-brand-blue via-brand-cyan to-gold" />
                <div className="p-4">
                    <div className="flex items-start justify-between gap-3">
                        <div>
                            <p className="text-[10px] font-semibold tracking-[0.14em] text-slate-400 uppercase">Cheque 000412</p>
                            <p className="mt-0.5 text-xs text-slate-600">From Al Noor Contracting</p>
                        </div>
                        <span className="grid">
                            {CHEQUE_STATUSES.map(({ label, className, icon: Icon }, index) => (
                                <span
                                    key={label}
                                    style={{ animationDelay: `${-(7.5 * ((3 - index) % 3)) / 3}s` }}
                                    className={cn(
                                        'col-start-1 row-start-1 inline-flex items-center gap-1 justify-self-end rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 motion-safe:animate-status-cycle',
                                        className,
                                        index < CHEQUE_STATUSES.length - 1 && 'opacity-0',
                                    )}
                                >
                                    {Icon && <Icon className="size-3" strokeWidth={3} />}
                                    {label}
                                </span>
                            ))}
                        </span>
                    </div>

                    <p className="mt-3 font-display text-2xl font-extrabold tracking-tight text-brand-navy">AED 42,500</p>
                    <p className="text-[11px] text-slate-500">Due 1 November 2026</p>

                    <div className="mt-4 motion-safe:animate-cheque-track">
                        <div className="relative mx-[16.666%] h-1 rounded-full bg-slate-200">
                            <div className="absolute inset-y-0 left-0 w-(--progress) rounded-full bg-linear-to-r from-brand-blue to-brand-cyan" />
                            {[0, 50, 100].map((stop) => (
                                <span key={stop} className="absolute top-1/2 size-2 -translate-1/2 rounded-full bg-white ring-2 ring-slate-300" style={{ left: `${stop}%` }} />
                            ))}
                            <span className="absolute top-1/2 left-(--progress) size-3.5 -translate-1/2 rounded-full bg-brand-cyan shadow-sm ring-4 ring-brand-cyan/25" />
                        </div>
                        <div className="mt-2.5 grid grid-cols-3 text-center text-[10px] font-medium text-slate-500">
                            {CHEQUE_STATUSES.map(({ label }) => (
                                <span key={label}>{label}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

/**
 * Contracts & clients: a contract signed in ink, then stamped active.
 * Still, it shows signed and stamped.
 */
function ContractVisual() {
    return (
        <div className="flex h-full items-center justify-center p-5 sm:p-6">
            <div className="relative w-full max-w-64">
                <div className="absolute inset-0 translate-x-3 translate-y-1 rotate-6 rounded-xl bg-white/70 ring-1 ring-slate-200/70" />
                <div className="relative -rotate-1 rounded-xl bg-white p-4 shadow-[0_20px_40px_-22px_rgb(30_64_175/0.45)] ring-1 ring-slate-200/80 transition-[rotate] duration-500 group-hover:rotate-0">
                    <div className="flex items-center gap-2.5">
                        <span className="grid size-8 place-items-center rounded-lg bg-brand-blue/10 text-brand-blue">
                            <FileText className="size-4" />
                        </span>
                        <div>
                            <p className="text-xs font-semibold text-slate-800">Tenancy contract</p>
                            <p className="text-[10px] text-slate-400">CTR-2026-0014</p>
                        </div>
                    </div>
                    <p className="mt-3 text-[11px] font-medium text-slate-600">Al Noor Contracting LLC · 12 rooms</p>
                    <div className="mt-2.5 space-y-1.5">
                        <div className="h-1.5 rounded-full bg-slate-100" />
                        <div className="h-1.5 w-11/12 rounded-full bg-slate-100" />
                        <div className="h-1.5 w-3/4 rounded-full bg-slate-100" />
                    </div>

                    <div className="mt-3 flex items-end justify-between gap-3">
                        <div>
                            <svg viewBox="0 0 100 30" fill="none" className="h-8 w-24 text-brand-navy">
                                <path
                                    d="M4 22C10 8 16 4 18 12S14 28 22 22S30 8 36 14S38 26 46 20S56 8 60 16S66 24 74 16C80 10 88 12 96 9"
                                    pathLength="1"
                                    strokeDasharray="1"
                                    stroke="currentColor"
                                    strokeWidth="1.75"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="motion-safe:animate-sign"
                                />
                            </svg>
                            <div className="h-px w-28 bg-slate-200" />
                            <p className="mt-1 text-[10px] text-slate-400">Signed by the client</p>
                        </div>
                        <span className="grid size-16 shrink-0 -rotate-12 place-items-center rounded-full border-2 border-emerald-500/70 text-emerald-600 motion-safe:animate-stamp">
                            <span className="grid size-[3.25rem] place-items-center rounded-full border border-dashed border-emerald-500/50 text-[9px] font-extrabold tracking-[0.18em]">ACTIVE</span>
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}

/**
 * Quotations: a quote moving across from draft to sent to accepted, where
 * it lights up. Still, it waits in the accepted column.
 */
function QuoteVisual() {
    return (
        <div className="flex h-full items-center p-4 sm:p-5">
            <div className="grid w-full grid-cols-3 gap-2">
                {QUOTE_COLUMNS.map(({ label, dot }, index) => (
                    <div key={label} className="rounded-xl bg-white/70 p-2 ring-1 ring-slate-200/70">
                        <p className="flex items-center gap-1.5 px-0.5 text-[10px] font-semibold text-slate-500">
                            <span className={cn('size-1.5 rounded-full', dot)} />
                            {label}
                        </p>
                        <div className="relative mt-2 h-14">
                            {index === 0 && (
                                <div
                                    // A slot and a column's padding on each side apart: 0.5rem gap + 2 × 0.5rem.
                                    style={{ '--gap': '1.5rem', transform: 'translateX(calc(200% + 3rem))' }}
                                    className="absolute inset-0 z-10 rounded-lg bg-white p-2 shadow-[0_12px_24px_-12px_rgb(138_90_0/0.45)] ring-1 ring-gold/50 motion-safe:animate-quote-move"
                                >
                                    <span className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-gold" />
                                    <p className="text-[10px] font-bold text-slate-800">QT-0042</p>
                                    <p className="mt-0.5 text-[9px] text-slate-500">12 rooms</p>
                                    <p className="text-[9px] font-semibold text-gold-ink">AED 18,600</p>
                                    <span className="absolute -inset-px rounded-lg ring-2 ring-emerald-400 motion-safe:animate-quote-accept" />
                                    <span className="absolute -top-2 -right-2 grid size-5 place-items-center rounded-full bg-emerald-500 text-white shadow-sm ring-2 ring-white motion-safe:animate-quote-accept">
                                        <Check className="size-3" strokeWidth={3} />
                                    </span>
                                </div>
                            )}
                        </div>
                        <div className="mt-2 space-y-1 rounded-lg bg-white p-2 ring-1 ring-slate-200/60">
                            <div className="h-1.5 w-3/4 rounded-full bg-slate-200/80" />
                            <div className="h-1.5 w-1/2 rounded-full bg-slate-100" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

/**
 * Reports & analysis: six months of income rising as bars, expenses drawn
 * as a line over them, and the latest month's rise floating above.
 */
function ReportsVisual() {
    const step = 280 / REPORT_MONTHS.length;
    const expenses = REPORT_MONTHS.map(({ expenses: value }, index) => `${(index + 0.5) * step},${96 - value * 0.96}`).join(' ');
    const [previous, latest] = REPORT_MONTHS.slice(-2);
    const rise = Math.round((latest.income / previous.income - 1) * 100);

    return (
        <div className="flex h-full items-center justify-center p-5 sm:p-6">
            <div className="relative w-full max-w-72 rounded-xl bg-white p-4 shadow-[0_20px_40px_-22px_rgb(30_64_175/0.45)] ring-1 ring-slate-200/80">
                <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-slate-800">Income &amp; expenses</p>
                    <span className="text-[10px] text-slate-400">2026</span>
                </div>

                <div className="relative mt-4 h-24">
                    <div className="absolute inset-0 grid grid-cols-6 items-end gap-2">
                        {REPORT_MONTHS.map(({ month, income }, index) => (
                            <span
                                key={month}
                                style={{ height: `${income}%`, animationDelay: `${200 + index * 90}ms` }}
                                className={cn(
                                    'origin-bottom rounded-t-[5px] motion-safe:animate-tour-rise',
                                    index === REPORT_MONTHS.length - 1
                                        ? 'bg-linear-to-t from-brand-blue to-brand-cyan shadow-[0_0_18px_rgb(28_181_224/0.45)]'
                                        : 'bg-linear-to-t from-brand-blue/20 to-brand-cyan/30',
                                )}
                            />
                        ))}
                    </div>
                    <svg viewBox="0 0 280 96" preserveAspectRatio="none" fill="none" className="absolute inset-0 size-full overflow-visible">
                        <polyline
                            points={expenses}
                            pathLength="1"
                            strokeDasharray="1"
                            stroke="var(--color-gold)"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="motion-safe:animate-draw"
                            style={{ animationDelay: '900ms' }}
                        />
                    </svg>
                </div>

                <div className="mt-1.5 grid grid-cols-6 gap-2 text-center text-[9px] text-slate-400">
                    {REPORT_MONTHS.map(({ month }) => (
                        <span key={month}>{month}</span>
                    ))}
                </div>

                <div className="mt-3 flex gap-4 text-[10px] text-slate-500">
                    <span className="flex items-center gap-1.5">
                        <span className="size-2 rounded-full bg-linear-to-br from-brand-blue to-brand-cyan" />
                        Income
                    </span>
                    <span className="flex items-center gap-1.5">
                        <span className="h-0.5 w-3 rounded-full bg-gold" />
                        Expenses
                    </span>
                </div>

                <span className="absolute -top-3 -right-3 motion-safe:animate-word-in" style={{ animationDelay: '1300ms' }}>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 shadow-sm ring-1 ring-emerald-200 motion-safe:animate-float">
                        <TrendingUp className="size-3.5" />
                        {rise}% this month
                    </span>
                </span>
            </div>
        </div>
    );
}

/**
 * The modules with a picture of their own, in the order they sit in the
 * grid. The first spans two thirds of a row on wide screens.
 */
const showcased = [
    {
        icon: Building2,
        title: 'Properties & rooms',
        text: 'Rooms, shops and apartments by floor or block, with who holds each one and occupancy at a glance.',
        Visual: RoomsVisual,
        tint: 'from-brand-mist via-white to-[#eef2ff]',
        tone: 'bg-brand-blue/10 text-brand-blue',
        className: 'sm:col-span-2 lg:col-span-4',
        tags: ['Rooms', 'Shops', 'Apartments', 'Blocks & floors'],
        wide: true,
        delay: 0,
    },
    {
        icon: Banknote,
        title: 'Cheques & payments',
        text: 'Every cheque from received to cleared, beside bank transfers, cash and card payments.',
        Visual: ChequeVisual,
        tint: 'from-[#eef2ff] via-white to-brand-mist',
        tone: 'bg-brand-cyan/15 text-brand-ink',
        className: 'lg:col-span-2',
        delay: 120,
    },
    {
        icon: FileText,
        title: 'Contracts & clients',
        text: 'Contracts for companies and individuals, with documents, deposits and cheque schedules.',
        Visual: ContractVisual,
        tint: 'from-brand-mist via-white to-white',
        tone: 'bg-brand-blue/10 text-brand-blue',
        className: 'lg:col-span-2',
        delay: 0,
    },
    {
        icon: ScrollText,
        title: 'Quotations',
        text: 'Lease proposals, accommodation quotes and marketing offers, tracked until they are accepted.',
        Visual: QuoteVisual,
        tint: 'from-[#fff8e6] via-white to-white',
        tone: 'bg-gold/15 text-gold-ink',
        className: 'lg:col-span-2',
        delay: 120,
    },
    {
        icon: ChartLine,
        title: 'Reports & analysis',
        text: 'Occupancy, income against expenses, receivables and reports ready to print.',
        Visual: ReportsVisual,
        tint: 'from-[#ecfbff] via-white to-white',
        tone: 'bg-emerald-500/10 text-emerald-600',
        className: 'lg:col-span-2',
        delay: 240,
    },
];

/**
 * The rest of the modules, in a row of smaller cards under the grid, each
 * with a line of what it might be telling a demo company right now.
 */
const listed = [
    { icon: Landmark, title: 'Landlords & head leases', text: 'Your own leases, landlord cheques and renewals, kept in one record.', hint: 'Head lease renews in 42 days', signal: 'ping', dot: 'bg-gold' },
    {
        icon: Wrench,
        title: 'Maintenance & AMCs',
        text: 'Maintenance jobs, AMC and pest control visits, with alerts before they fall due.',
        hint: 'Pest control visit on Thursday',
        signal: 'ping',
        dot: 'bg-brand-cyan',
    },
    { icon: Users, title: 'Staff & payroll', text: 'Attendance, leave and monthly salaries, paid in full or in parts.', hint: 'November payroll is ready', signal: 'done' },
    { icon: MessagesSquare, title: 'Team chat', text: 'Your office, area managers and camp bosses in one conversation, with photos and files.', hint: 'Camp boss is typing', signal: 'typing' },
];

/** The mark before a smaller card's line: a pulsing dot, a tick, or someone typing. */
function Signal({ signal, dot }) {
    if (signal === 'done') {
        return (
            <span className="grid size-4 place-items-center rounded-full bg-emerald-500 text-white">
                <Check className="size-2.5" strokeWidth={3.5} />
            </span>
        );
    }

    if (signal === 'typing') {
        return (
            <span className="flex items-center gap-0.5">
                {[0, 160, 320].map((delay) => (
                    <span key={delay} className="size-1.5 rounded-full bg-brand-blue motion-safe:animate-pulse" style={{ animationDelay: `${delay}ms` }} />
                ))}
            </span>
        );
    }

    return (
        <span className="relative flex size-2">
            <span className={cn('absolute inset-0 rounded-full opacity-60 motion-safe:animate-ping', dot)} />
            <span className={cn('relative size-2 rounded-full', dot)} />
        </span>
    );
}

/** Moves the soft light on a card to where the pointer is. */
function followPointer(event) {
    const box = event.currentTarget.getBoundingClientRect();

    event.currentTarget.style.setProperty('--x', `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty('--y', `${event.clientY - box.top}px`);
}

const cardClassName =
    'group relative isolate overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-slate-200/70 shadow-[0_1px_2px_rgb(15_23_42/0.04),0_24px_48px_-32px_rgb(30_64_175/0.3)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_1px_2px_rgb(15_23_42/0.04),0_36px_64px_-32px_rgb(30_64_175/0.42)] hover:ring-brand-cyan/35 motion-safe:animate-word-in';

/** The soft light that follows the pointer across a card. */
function Spotlight() {
    return (
        <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(26rem_circle_at_var(--x,50%)_var(--y,0%),rgb(28_181_224/0.12),transparent_45%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
    );
}

/**
 * A module with its picture: the picture above its name and what it does,
 * or beside them when `wide` on wide screens.
 */
function ShowcasedCard({ icon: Icon, title, text, Visual, tint, tone, className, tags, wide, delay }) {
    return (
        <Reveal as="article" onPointerMove={followPointer} style={{ animationDelay: `${delay}ms` }} className={cn(cardClassName, 'flex flex-col p-2', wide && 'lg:flex-row-reverse', className)}>
            <Spotlight />
            <div aria-hidden="true" className={cn('relative overflow-hidden rounded-[1.25rem] bg-linear-to-br ring-1 ring-slate-900/5 ring-inset', tint, wide ? 'h-80 lg:h-auto lg:min-h-96 lg:flex-1' : 'h-64')}>
                <div className="absolute inset-0 bg-[radial-gradient(rgb(30_64_175/0.08)_1px,transparent_1px)] bg-size-[14px_14px] mask-[radial-gradient(ellipse_at_center,black_35%,transparent_80%)]" />
                <div className="relative h-full">
                    <Visual />
                </div>
            </div>
            <div className={cn('px-4 pt-5 pb-4', wide && 'lg:flex lg:w-[38%] lg:flex-col lg:justify-center lg:p-8')}>
                <span className={cn('grid size-10 place-items-center rounded-xl', tone, !wide && 'hidden')}>
                    <Icon className="size-5" />
                </span>
                <h3 className={cn('flex items-center gap-2.5 font-display text-lg font-bold text-slate-900', wide && 'mt-4 lg:mt-5 lg:text-2xl lg:tracking-tight')}>
                    {!wide && (
                        <span className={cn('grid size-8 place-items-center rounded-lg', tone)}>
                            <Icon className="size-4" />
                        </span>
                    )}
                    {title}
                </h3>
                <p className={cn('mt-2 text-pretty text-slate-600', wide && 'lg:mt-3 lg:text-lg')}>{text}</p>
                {tags && (
                    <ul className="mt-5 flex flex-wrap gap-2">
                        {tags.map((tag) => (
                            <li key={tag} className="rounded-full bg-brand-mist px-3 py-1 text-xs font-semibold text-brand-ink ring-1 ring-brand-cyan/20">
                                {tag}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </Reveal>
    );
}

/** A module without a picture: its icon, name and what it does. */
function ListedCard({ icon: Icon, title, text, hint, signal, dot, delay }) {
    return (
        <Reveal as="article" onPointerMove={followPointer} style={{ animationDelay: `${delay}ms` }} className={cn(cardClassName, 'flex flex-col p-6')}>
            <Spotlight />
            <span className="grid size-11 place-items-center rounded-xl bg-linear-to-br from-brand-cyan/20 to-brand-cyan/5 text-brand-ink inset-ring inset-ring-brand-cyan/20 transition-colors duration-500 group-hover:from-brand-blue group-hover:to-brand-cyan group-hover:text-white">
                <Icon className="size-5" />
            </span>
            <h3 className="mt-5 font-display text-lg font-bold text-slate-900">{title}</h3>
            <p className="mt-2 mb-5 text-pretty text-slate-600">{text}</p>
            <p aria-hidden="true" className="mt-auto inline-flex items-center gap-2 self-start rounded-full bg-slate-50 py-1 ps-2.5 pe-3 text-xs font-medium text-slate-600 ring-1 ring-slate-200/70">
                <Signal signal={signal} dot={dot} />
                {hint}
            </p>
        </Reveal>
    );
}

/**
 * Everything EstateCamp runs, as a grid: the main modules each show a small
 * picture of themselves at work, the rest sit in a row of cards below.
 * Every card rises in as it comes on screen.
 */
export default function FeaturesSection() {
    return (
        <section id="features" aria-labelledby="features-title" className="relative isolate scroll-mt-24 overflow-hidden bg-white">
            <div aria-hidden="true" className="absolute top-56 left-1/2 -z-10 h-[34rem] w-[64rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(28_181_224/0.12),transparent)] motion-safe:animate-drift-slow" />
            <div aria-hidden="true" className="absolute -right-40 bottom-0 -z-10 size-[36rem] rounded-full bg-[radial-gradient(closest-side,rgb(245_180_21/0.1),transparent)] motion-safe:animate-drift" />

            <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
                <Reveal threshold={0.4} className="mx-auto max-w-3xl text-center">
                    <span className="inline-flex items-center gap-3 rounded-full bg-white py-1 ps-1 pe-4 text-[0.8125rem] text-slate-500 shadow-[0_1px_2px_rgb(15_23_42/0.05),0_10px_24px_-14px_rgb(15_23_42/0.2)] ring-1 ring-slate-200/90 motion-safe:animate-word-in">
                        <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-brand-mist ring-1 ring-brand-cyan/20">
                            <span className="grid grid-cols-3 gap-[2px]">
                                {MODULE_TILES.map((tone, index) => (
                                    <span key={index} className={cn('size-[5px] rounded-[1.5px] motion-safe:animate-room-in', tone)} style={{ animationDelay: `${250 + index * 70}ms` }} />
                                ))}
                            </span>
                        </span>
                        <span className="font-semibold text-brand-navy">Nine modules</span>
                        <span aria-hidden="true" className="h-3.5 w-px bg-slate-200" />
                        One system
                    </span>

                    <h2 id="features-title" className="mt-6 font-display text-4xl leading-[1.1] font-extrabold tracking-[-0.035em] text-balance text-brand-navy sm:text-[3.5rem] sm:leading-[1.06]">
                        <Word delay={100}>Everything</Word> <Word delay={190}>your</Word> <Word delay={280}>camps</Word>{' '}
                        <Word delay={370}>
                            <span className="relative inline-block whitespace-nowrap">
                                <span className="bg-[linear-gradient(100deg,var(--color-brand-blue)_0%,var(--color-brand-cyan)_25%,var(--color-brand-ink)_50%,var(--color-brand-cyan)_75%,var(--color-brand-blue)_100%)] bg-size-[200%_100%] bg-clip-text pe-[0.08em] font-serif text-[1.08em] font-normal tracking-normal text-transparent italic motion-safe:animate-shimmer">
                                    run on
                                </span>
                                <DrawnUnderline id="features-underline" delay={900} className="-bottom-[0.1em] left-[3%] h-[0.26em] w-[94%]" />
                            </span>
                        </Word>
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-lg text-pretty text-slate-600 motion-safe:animate-word-in sm:text-xl" style={{ animationDelay: '520ms' }}>
                        From the first room to the monthly report, without spreadsheets or paper registers.
                    </p>
                </Reveal>

                <div className="mt-14 grid gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-6">
                    {showcased.map((feature) => (
                        <ShowcasedCard key={feature.title} {...feature} />
                    ))}
                </div>

                <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {listed.map((feature, index) => (
                        <ListedCard key={feature.title} {...feature} delay={index * 100} />
                    ))}
                </div>
            </div>
        </section>
    );
}
