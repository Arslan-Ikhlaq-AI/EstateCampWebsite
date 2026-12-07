import { demoActivity, demoCompany, demoFinance, demoNavigation, demoProperties, demoRooms, money, percent } from '@/lib/demo-dashboard';
import { cn } from '@/lib/utils';
import { Banknote, Bell, ChevronDown, FileSignature, HandCoins, Percent, ReceiptText, Search } from 'lucide-react';

const TONES = {
    brand: { icon: 'bg-brand-cyan/12 text-brand-ink', bar: 'bg-brand-gradient' },
    gold: { icon: 'bg-gold/15 text-gold-ink', bar: 'bg-gold' },
    success: { icon: 'bg-emerald-500/12 text-emerald-700', bar: 'bg-emerald-500' },
    warning: { icon: 'bg-amber-500/15 text-amber-700', bar: 'bg-amber-500' },
};

function Card({ className, children }) {
    return <div className={cn('rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgb(15_23_42/0.04)]', className)}>{children}</div>;
}

function CardHeading({ title, description, children }) {
    return (
        <div className="flex items-start justify-between gap-3">
            <div>
                <h3 className="text-sm font-bold text-brand-navy">{title}</h3>
                <p className="mt-0.5 text-xs text-slate-500">{description}</p>
            </div>
            {children}
        </div>
    );
}

function Sidebar({ active }) {
    return (
        <div className="hidden w-56 shrink-0 flex-col gap-5 border-e border-slate-200/80 bg-white p-3.5 lg:flex">
            <div className="flex items-center gap-2.5 rounded-xl bg-slate-50 p-2 ring-1 ring-slate-200/70">
                <img src={demoCompany.logoUrl} alt="" className="size-9 rounded-lg" />
                <span className="grid min-w-0 leading-tight">
                    <span className="text-[0.8125rem] font-bold text-brand-navy">{demoCompany.name}</span>
                    <span className="mt-0.5 text-[0.6875rem] text-slate-500">{demoCompany.user.role}</span>
                </span>
            </div>

            {demoNavigation.map((group) => (
                <div key={group.label} className="flex flex-col gap-0.5">
                    <p className="px-2.5 pb-1 text-[0.625rem] font-semibold tracking-wider text-slate-400 uppercase">{group.label}</p>
                    {group.items.map(({ title, icon: Icon, children }) => (
                        <div key={title}>
                            <div
                                className={cn(
                                    'flex h-8 items-center gap-2.5 rounded-lg px-2.5 text-[0.8125rem] text-slate-600',
                                    title === active && 'bg-brand-cyan/10 font-semibold text-brand-navy inset-ring inset-ring-brand-cyan/20',
                                )}
                            >
                                <Icon className={cn('size-4 text-slate-400', title === active && 'text-brand-ink')} />
                                {title}
                                {children && <ChevronDown className="ms-auto size-3.5 text-slate-400" />}
                            </div>
                            {children && (
                                <div className="ms-[1.0625rem] mt-0.5 mb-1 flex flex-col border-s border-slate-200 ps-3">
                                    {children.map((child) => (
                                        <span key={child} className="py-1 text-xs text-slate-500">
                                            {child}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );
}

function TopBar() {
    const { user } = demoCompany;

    return (
        <div className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-slate-200/80 bg-white px-4 sm:px-5">
            <div className="flex h-9 w-full max-w-72 items-center gap-2 rounded-full border border-slate-200 bg-slate-50/70 px-3.5 text-xs text-slate-400">
                <Search className="size-3.5" />
                Search or jump to…
                <kbd className="ms-auto hidden rounded-md border border-slate-200 bg-white px-1.5 py-0.5 font-sans text-[0.625rem] text-slate-500 sm:block">⌘K</kbd>
            </div>
            <div className="flex shrink-0 items-center gap-2">
                <span className="hidden h-8 items-center rounded-full border border-slate-200 px-2.5 text-[0.6875rem] font-semibold text-slate-600 sm:flex">EN</span>
                <span className="relative grid size-8 place-items-center rounded-full border border-slate-200 text-slate-500">
                    <Bell className="size-3.5" />
                    <span className="absolute top-1.5 right-2 size-1.5 rounded-full bg-gold ring-2 ring-white" />
                </span>
                <span className="flex items-center gap-2 rounded-full border border-slate-200 py-1 ps-1 pe-1 sm:pe-2.5">
                    <span className="grid size-7 place-items-center rounded-full bg-brand-gradient text-[0.625rem] font-bold text-white">{user.initials}</span>
                    <span className="hidden leading-tight sm:grid">
                        <span className="text-[0.6875rem] font-semibold text-brand-navy">{user.name}</span>
                        <span className="text-[0.625rem] text-slate-500">{user.role}</span>
                    </span>
                    <ChevronDown className="hidden size-3.5 text-slate-400 sm:block" />
                </span>
            </div>
        </div>
    );
}

function Stat({ icon: Icon, tone, label, value, meter, detail }) {
    return (
        <Card className="flex flex-col gap-2.5 p-3.5 sm:p-4">
            <div className="flex items-center justify-between gap-2">
                <span className="text-[0.6875rem] font-medium text-slate-500 sm:text-xs">{label}</span>
                <span className={cn('grid size-7 shrink-0 place-items-center rounded-lg', TONES[tone].icon)}>
                    <Icon className="size-3.5" />
                </span>
            </div>
            <p className="text-lg font-bold tracking-tight text-brand-navy sm:text-xl">{value}</p>
            {meter !== undefined && (
                <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                    <div className={cn('h-full rounded-full', TONES[tone].bar)} style={{ width: `${meter}%` }} />
                </div>
            )}
            <p className="text-[0.6875rem] leading-snug text-slate-500">{detail}</p>
        </Card>
    );
}

function Collections() {
    const scale = 90000;
    const invoiced = demoFinance.trend.reduce((sum, month) => sum + month.invoiced, 0);
    const collected = demoFinance.trend.reduce((sum, month) => sum + month.collected, 0);

    return (
        <Card>
            <CardHeading title="Collections" description="Invoiced and collected over the last six months">
                <span className="shrink-0 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[0.6875rem] font-semibold text-emerald-700">
                    Collection rate {percent(collected, invoiced)}%
                </span>
            </CardHeading>

            <div className="mt-3 flex gap-4 text-[0.6875rem] text-slate-500">
                <span className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-brand-cyan/35" />
                    Invoiced
                </span>
                <span className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-brand-blue" />
                    Collected
                </span>
            </div>

            <div className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3">
                <div className="flex h-36 flex-col justify-between text-end text-[0.625rem] text-slate-400">
                    {['90k', '60k', '30k', '0'].map((tick) => (
                        <span key={tick} className="-my-1.5">
                            {tick}
                        </span>
                    ))}
                </div>
                <div className="relative h-36">
                    {[0, 1, 2, 3].map((line) => (
                        <span key={line} className="absolute inset-x-0 border-t border-dashed border-slate-200" style={{ top: `${(line / 3) * 100}%` }} />
                    ))}
                    <div className="relative grid h-full grid-cols-6 items-end">
                        {demoFinance.trend.map((month) => (
                            <div key={month.month} className="flex h-full items-end justify-center gap-1">
                                <span className="w-2.5 rounded-t-md bg-brand-cyan/35 sm:w-3.5" style={{ height: `${(month.invoiced / scale) * 100}%` }} />
                                <span
                                    className="w-2.5 rounded-t-md bg-linear-to-t from-brand-ink to-brand-blue sm:w-3.5"
                                    style={{ height: `${(month.collected / scale) * 100}%` }}
                                />
                            </div>
                        ))}
                    </div>
                </div>
                <span />
                <div className="mt-2 grid grid-cols-6 text-center text-[0.625rem] text-slate-400">
                    {demoFinance.trend.map((month) => (
                        <span key={month.month}>{month.month}</span>
                    ))}
                </div>
            </div>
        </Card>
    );
}

function Properties() {
    return (
        <Card>
            <CardHeading title="Properties" description="Occupancy and rent across your portfolio" />
            <div className="mt-3 flex flex-col divide-y divide-slate-100">
                {demoProperties.map((property) => {
                    const inService = property.rooms - property.outOfService;

                    return (
                        <div key={property.name} className="flex items-center gap-3 py-2.5">
                            <img src={property.coverUrl} alt="" className="h-11 w-18 shrink-0 rounded-lg object-cover" />
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-xs font-semibold text-brand-navy">{property.name}</p>
                                <p className="truncate text-[0.6875rem] text-slate-500">
                                    {property.area} · {property.ownership}
                                </p>
                            </div>
                            <div className="hidden w-28 sm:block">
                                <div className="flex justify-between text-[0.625rem] text-slate-500">
                                    <span>
                                        {property.occupied}/{inService} rooms
                                    </span>
                                    <span>{percent(property.occupied, inService)}%</span>
                                </div>
                                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-100">
                                    <div className="h-full rounded-full bg-brand-gradient" style={{ width: `${percent(property.occupied, inService)}%` }} />
                                </div>
                            </div>
                            <p className="w-20 shrink-0 text-end text-xs font-semibold text-brand-navy">{money(property.rentRoll)}</p>
                        </div>
                    );
                })}
            </div>
        </Card>
    );
}

/**
 * Words, icon and colour for one event, as the app's activity feed shows them.
 */
function describe(event) {
    if (event.type === 'invoice') {
        return { icon: ReceiptText, tone: 'bg-brand-cyan/12 text-brand-ink', title: `Invoice issued to ${event.subject}` };
    }

    return event.status === 'pending'
        ? { icon: HandCoins, tone: 'bg-gold/20 text-gold-ink', title: `Payment pending from ${event.subject}` }
        : { icon: HandCoins, tone: 'bg-emerald-500/12 text-emerald-700', title: `${event.subject} paid` };
}

function Activity() {
    return (
        <Card className="flex flex-col gap-3">
            <CardHeading title="Recent activity" description="The latest payments, invoices and contracts" />
            <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100/80 p-1 text-center text-[0.6875rem] font-medium text-slate-500">
                <span className="rounded-lg bg-brand-navy py-1.5 text-white shadow-xs">All</span>
                <span className="py-1.5">Money</span>
                <span className="py-1.5">Contracts</span>
            </div>
            <ol className="flex flex-col">
                {demoActivity.map((event, index) => {
                    const { icon: Icon, tone, title } = describe(event);

                    return (
                        <li key={event.reference} className="relative flex gap-2.5 pb-3.5">
                            {index < demoActivity.length - 1 && <span className="absolute start-3.75 top-9 bottom-0 w-px bg-slate-200" />}
                            <span className={cn('relative grid size-7.5 shrink-0 place-items-center rounded-full ring-4 ring-white', tone)}>
                                <Icon className="size-3.5" />
                            </span>
                            <span className="flex min-w-0 flex-1 flex-col gap-0.5 pt-0.5">
                                <span className="text-xs leading-snug font-medium text-slate-800">{title}</span>
                                <span className="flex items-center justify-between gap-2 text-[0.6875rem] text-slate-500">
                                    <span className="truncate">
                                        {event.reference} · {event.date}
                                    </span>
                                    <span className="shrink-0 font-semibold text-slate-700">{money(event.amount, true)}</span>
                                </span>
                            </span>
                        </li>
                    );
                })}
            </ol>
        </Card>
    );
}

/**
 * A still of the EstateCamp dashboard as the demo company's super admin
 * sees it, drawn in markup so it stays sharp at every size. The figures
 * come from lib/demo-dashboard.js. It is hidden from screen readers and
 * holds nothing to focus or click: describe it in a caption beside it.
 */
export default function DashboardPreview({ className }) {
    const { user } = demoCompany;
    const rentShare = percent(demoRooms.rentRoll, demoRooms.potentialRent);

    return (
        <div aria-hidden="true" className={cn('flex bg-white text-start select-none', className)}>
            <Sidebar active="Dashboard" />

            <div className="flex min-w-0 flex-1 flex-col">
                <TopBar />

                <div className="flex flex-1 flex-col gap-4 overflow-hidden bg-slate-50/60 p-4 sm:p-5">
                    <div className="flex flex-wrap items-end justify-between gap-3">
                        <div>
                            <p className="text-[0.6875rem] font-medium text-brand-ink">{demoCompany.today}</p>
                            <p className="mt-0.5 text-lg font-bold tracking-tight text-brand-navy sm:text-2xl">
                                Good morning, <span className="text-brand-ink">{user.firstName}</span>
                            </p>
                            <p className="mt-0.5 text-xs text-slate-500">Here's how {demoCompany.name} is running today.</p>
                        </div>
                        <div className="hidden items-center gap-2 sm:flex">
                            <span className="flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700">
                                <HandCoins className="size-3.5" />
                                Record payment
                            </span>
                            <span className="flex h-8 items-center gap-1.5 rounded-lg bg-brand-navy px-3 text-xs font-medium text-white">
                                <FileSignature className="size-3.5" />
                                New contract
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                        <Stat
                            icon={Percent}
                            tone="brand"
                            label="Occupancy"
                            value={`${percent(demoRooms.occupied, demoRooms.inService)}%`}
                            meter={percent(demoRooms.occupied, demoRooms.inService)}
                            detail={`${demoRooms.occupied} of ${demoRooms.inService} rooms in service are occupied`}
                        />
                        <Stat
                            icon={Banknote}
                            tone="gold"
                            label="Monthly rent roll"
                            value={money(demoRooms.rentRoll)}
                            meter={rentShare}
                            detail={`${rentShare}% of ${money(demoRooms.potentialRent)} potential`}
                        />
                        <Stat
                            icon={HandCoins}
                            tone="success"
                            label="Collected this month"
                            value={money(demoFinance.collectedThisMonth)}
                            meter={percent(demoFinance.collectedThisMonth, demoFinance.invoicedThisMonth)}
                            detail={`${money(demoFinance.invoicedThisMonth)} invoiced this month`}
                        />
                        <Stat
                            icon={ReceiptText}
                            tone="warning"
                            label="Outstanding"
                            value={money(demoFinance.overdue.amount)}
                            detail={`${money(demoFinance.overdue.amount)} overdue on ${demoFinance.overdue.count} invoices`}
                        />
                    </div>

                    <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_17rem] xl:grid-cols-[minmax(0,1fr)_19rem]">
                        <div className="flex min-w-0 flex-col gap-4">
                            <Collections />
                            <Properties />
                        </div>
                        <Activity />
                    </div>
                </div>
            </div>
        </div>
    );
}
