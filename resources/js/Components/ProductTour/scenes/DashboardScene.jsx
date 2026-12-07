import { demoActivity, demoCompany, demoFinance, demoRooms, money, percent } from '@/lib/demo-dashboard';
import { cn } from '@/lib/utils';
import { Banknote, FileSignature, HandCoins, LayoutDashboard, Percent, ReceiptText } from 'lucide-react';
import { AppFrame, Card, CardHeading, StatCard, TourButton } from '../AppFrame';
import { useHot } from '../Stage';
import { ContractsList } from './ContractsScene';

const SCALE = 90000;

function Collections({ tooltip }) {
    const invoiced = demoFinance.trend.reduce((sum, month) => sum + month.invoiced, 0);
    const collected = demoFinance.trend.reduce((sum, month) => sum + month.collected, 0);

    return (
        <Card className="flex flex-col">
            <CardHeading title="Collections" description="Invoiced and collected over the last six months">
                <span className="shrink-0 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                    Collection rate {percent(collected, invoiced)}%
                </span>
            </CardHeading>
            <div className="mt-3 flex gap-4 text-[11px] text-slate-500">
                <span className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-brand-cyan/35" />
                    Invoiced
                </span>
                <span className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-brand-blue" />
                    Collected
                </span>
            </div>
            <div className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3">
                <div className="flex h-[230px] flex-col justify-between text-end text-[10px] text-slate-400">
                    {['90k', '60k', '30k', '0'].map((tick) => (
                        <span key={tick} className="-my-1.5">
                            {tick}
                        </span>
                    ))}
                </div>
                <div className="relative h-[230px]">
                    {[0, 1, 2, 3].map((line) => (
                        <span key={line} className="absolute inset-x-0 border-t border-dashed border-slate-200" style={{ top: `${(line / 3) * 100}%` }} />
                    ))}
                    <div className="relative grid h-full grid-cols-6 items-end">
                        {demoFinance.trend.map((month, index) => (
                            <MonthBars key={month.month} month={month} index={index} isShown={tooltip === month.month} />
                        ))}
                    </div>
                </div>
                <span />
                <div className="mt-2 grid grid-cols-6 text-center text-[10.5px] text-slate-400">
                    {demoFinance.trend.map((month) => (
                        <span key={month.month} className={cn(tooltip === month.month && 'font-semibold text-brand-navy')}>
                            {month.month}
                        </span>
                    ))}
                </div>
            </div>
        </Card>
    );
}

function MonthBars({ month, index, isShown }) {
    const isHot = useHot(`chart-${month.month}`);
    const top = Math.max(month.invoiced, month.collected) / SCALE;

    return (
        <div data-tour={`chart-${month.month}`} className={cn('relative flex h-full items-end justify-center gap-1.5 rounded-lg transition', isHot && 'bg-brand-cyan/6')}>
            <span
                className="w-4 origin-bottom rounded-t-md bg-brand-cyan/35 animate-tour-rise"
                style={{ height: `${(month.invoiced / SCALE) * 100}%`, animationDelay: `${index * 70}ms` }}
            />
            <span
                className="w-4 origin-bottom rounded-t-md bg-linear-to-t from-brand-ink to-brand-blue animate-tour-rise"
                style={{ height: `${(month.collected / SCALE) * 100}%`, animationDelay: `${index * 70 + 40}ms` }}
            />
            {isShown && (
                <span
                    className="absolute left-1/2 z-10 w-[168px] -translate-x-1/2 rounded-xl bg-brand-navy p-2.5 text-[11px] text-white shadow-xl animate-tour-pop"
                    style={{ bottom: `calc(${top * 100}% + 10px)` }}
                >
                    <span className="block font-semibold">{month.month} 2026</span>
                    <span className="mt-1 flex justify-between text-white/70">
                        Invoiced <span className="text-white tabular-nums">{money(month.invoiced)}</span>
                    </span>
                    <span className="flex justify-between text-white/70">
                        Collected <span className="text-white tabular-nums">{money(month.collected)}</span>
                    </span>
                </span>
            )}
        </div>
    );
}

function describe(event) {
    if (event.type === 'invoice') {
        return { icon: ReceiptText, tone: 'bg-brand-cyan/12 text-brand-ink', title: `Invoice issued to ${event.subject}` };
    }

    return event.status === 'pending'
        ? { icon: HandCoins, tone: 'bg-gold/20 text-gold-ink', title: `Payment pending from ${event.subject}` }
        : { icon: HandCoins, tone: 'bg-emerald-500/12 text-emerald-700', title: `${event.subject} paid` };
}

function ActivityFilter({ label, isSelected }) {
    const target = `activity-${label}`;
    const isHot = useHot(target);

    return (
        <span
            data-tour={target}
            className={cn('rounded-lg py-1.5 transition duration-200', isHot && !isSelected && 'bg-white/70 text-slate-700', isSelected && 'bg-brand-navy text-white shadow-xs')}
        >
            {label}
        </span>
    );
}

function Activity({ filter }) {
    const events = filter === 'Money' ? demoActivity.filter((event) => event.type === 'payment') : demoActivity;

    return (
        <Card className="flex flex-col gap-3">
            <CardHeading title="Recent activity" description="The latest payments, invoices and contracts" />
            <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100/80 p-1 text-center text-[11px] font-medium text-slate-500">
                {['All', 'Money', 'Contracts'].map((label) => (
                    <ActivityFilter key={label} label={label} isSelected={label === filter} />
                ))}
            </div>
            <ol key={filter} className="flex flex-col animate-tour-page">
                {events.map((event, index) => {
                    const { icon: Icon, tone, title } = describe(event);

                    return (
                        <li key={event.reference} className="relative flex gap-2.5 pb-3">
                            {index < events.length - 1 && <span className="absolute start-[15px] top-9 bottom-0 w-px bg-slate-200" />}
                            <span className={cn('relative grid size-[30px] shrink-0 place-items-center rounded-full ring-4 ring-white', tone)}>
                                <Icon className="size-3.5" />
                            </span>
                            <span className="flex min-w-0 flex-1 flex-col gap-0.5 pt-0.5">
                                <span className="truncate text-[12px] leading-snug font-medium text-slate-800">{title}</span>
                                <span className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
                                    <span className="truncate">
                                        {event.reference} · {event.date}
                                    </span>
                                    <span className="shrink-0 font-semibold text-slate-700 tabular-nums">{money(event.amount, true)}</span>
                                </span>
                            </span>
                        </li>
                    );
                })}
            </ol>
        </Card>
    );
}

function Dashboard({ state }) {
    const { user } = demoCompany;
    const occupancy = percent(demoRooms.occupied, demoRooms.inService);

    return (
        <>
            <div className="flex items-end justify-between gap-3">
                <div>
                    <p className="text-[11px] font-medium text-brand-ink">{demoCompany.today}</p>
                    <p className="mt-0.5 text-[22px] font-bold tracking-tight text-brand-navy">
                        Good morning, <span className="text-brand-ink">{user.firstName}</span>
                    </p>
                    <p className="mt-0.5 text-[12px] text-slate-500">Here's how {demoCompany.name} is running today.</p>
                </div>
                <div className="flex items-center gap-2">
                    <TourButton icon={HandCoins}>Record payment</TourButton>
                    <TourButton variant="navy" icon={FileSignature}>
                        New contract
                    </TourButton>
                </div>
            </div>

            <div className="grid grid-cols-4 gap-3">
                <StatCard
                    icon={Percent}
                    label="Occupancy"
                    value={`${occupancy}%`}
                    meter={occupancy}
                    detail={`${demoRooms.occupied} of ${demoRooms.inService} rooms in service are occupied`}
                />
                <StatCard icon={Banknote} tone="gold" label="Monthly rent roll" value={money(demoRooms.rentRoll)} meter={100} detail={`100% of ${money(demoRooms.potentialRent)} potential`} />
                <StatCard
                    icon={HandCoins}
                    tone="success"
                    label="Collected this month"
                    value={money(demoFinance.collectedThisMonth)}
                    meter={percent(demoFinance.collectedThisMonth, demoFinance.invoicedThisMonth)}
                    detail={`${money(demoFinance.invoicedThisMonth)} invoiced this month`}
                />
                <StatCard
                    target="stat-outstanding"
                    icon={ReceiptText}
                    tone="warning"
                    label="Outstanding"
                    value={money(demoFinance.overdue.amount)}
                    detail={`Overdue on ${demoFinance.overdue.count} invoices`}
                    hotDetail={`View the ${demoFinance.overdue.count} overdue invoices →`}
                />
            </div>

            <div className="grid min-h-0 grid-cols-[minmax(0,1fr)_300px] items-start gap-4">
                <Collections tooltip={state.tooltip} />
                <Activity filter={state.filter ?? 'All'} />
            </div>
        </>
    );
}

function DashboardScreen({ state, host }) {
    if (state.page === 'contracts') {
        return (
            <AppFrame host={host} path="/contracts" active="Contracts">
                <ContractsList />
            </AppFrame>
        );
    }

    return (
        <AppFrame host={host} path="/dashboard" active="Dashboard">
            <Dashboard state={state} />
        </AppFrame>
    );
}

export default {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    summary: 'Occupancy, rent roll, collections and what is overdue, the moment you sign in.',
    description:
        'The dashboard: occupancy, rent roll, money collected and outstanding, a six-month collections chart and recent activity. The cursor reads two months on the chart, filters the activity to payments, points at the overdue figure and opens the contracts page from the sidebar.',
    steps: [
        { hold: 1400 },
        { to: 'chart-Aug', set: { tooltip: 'Aug' }, hold: 1800 },
        { to: 'chart-Oct', set: { tooltip: 'Oct' }, hold: 1400 },
        { to: 'activity-Money', click: true, set: { tooltip: null, filter: 'Money' }, hold: 1400 },
        { to: 'stat-outstanding', hold: 1600 },
        { to: 'nav-Contracts', click: true, set: { page: 'contracts' }, hold: 1800 },
    ],
    // The frame shown when motion is reduced: before the cursor leaves for another page.
    poster: 4,
    Screen: DashboardScreen,
};
