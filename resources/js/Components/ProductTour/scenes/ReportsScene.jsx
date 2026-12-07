import { money } from '@/lib/demo-dashboard';
import { tourIncome } from '@/lib/demo-tour';
import { cn } from '@/lib/utils';
import {
    ArrowDownLeft,
    ArrowRight,
    ArrowUpRight,
    CalendarRange,
    ChartColumnBig,
    Check,
    ChevronDown,
    Download,
    DoorOpen,
    LayoutDashboard,
    Printer,
    Scale,
    UsersRound,
    Wallet,
    Wrench,
} from 'lucide-react';
import { AppFrame, Card, CardHeading, PageHeader, StatCard, Toast, TourButton } from '../AppFrame';
import { useHot } from '../Stage';

const reports = [
    { id: 'summary', group: 'Company', title: 'Company summary', text: 'Everything in the company at a glance for a period.', icon: LayoutDashboard },
    { id: 'income', group: 'Finance', title: 'Income & expenditure', text: 'What came in and went out, by kind, on a cash basis.', icon: Scale },
    { id: 'receivables', group: 'Finance', title: 'Receivables', text: 'Who owes what today, and for how long.', icon: Wallet },
    { id: 'occupancy', group: 'Operations', title: 'Occupancy', text: 'Rooms let and empty, property by property.', icon: DoorOpen },
    { id: 'maintenance', group: 'Operations', title: 'Maintenance', text: 'Problems reported, jobs finished and bills paid.', icon: Wrench },
    { id: 'staff', group: 'People', title: 'Staff & payroll', text: 'Headcount, attendance and salaries for any period.', icon: UsersRound },
];

const periods = ['This month', 'Last month', 'This quarter', 'Last 6 months', 'This year'];

function ReportCard({ report }) {
    const target = `report-${report.id}`;
    const isHot = useHot(target);
    const Icon = report.icon;

    return (
        <Card data-tour={target} className={cn('flex flex-col gap-3 transition duration-300', isHot && '-translate-y-0.5 border-brand-cyan/50 shadow-lg shadow-brand-cyan/10')}>
            <div className="flex items-center justify-between">
                <span className="grid size-10 place-items-center rounded-xl bg-linear-to-br from-brand-cyan/20 to-brand-cyan/5 text-brand-ink inset-ring inset-ring-brand-cyan/20">
                    <Icon className="size-5" />
                </span>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10.5px] font-semibold text-slate-500">{report.group}</span>
            </div>
            <div>
                <h3 className="text-[14px] font-bold text-brand-navy">{report.title}</h3>
                <p className="mt-1 text-[12px] text-slate-500">{report.text}</p>
            </div>
            <span className={cn('mt-auto flex items-center gap-1 text-[12px] font-semibold text-brand-ink', isHot && 'gap-1.5')}>
                Open report
                <ArrowRight className="size-3.5" />
            </span>
        </Card>
    );
}

function ReportsIndex() {
    return (
        <>
            <PageHeader
                crumbs={['Insights', 'Reports']}
                title="Reports"
                description="Your company’s figures in one place, for any period, ready to print or export."
            />
            <div className="grid grid-cols-3 gap-3">
                {reports.map((report) => (
                    <ReportCard key={report.id} report={report} />
                ))}
            </div>
            <Card className="flex items-center gap-6 bg-brand-mist/60 py-3 text-[12px] text-slate-600">
                <span className="flex items-center gap-2">
                    <CalendarRange className="size-4 text-brand-ink" />
                    Any period
                </span>
                <span className="flex items-center gap-2">
                    <Printer className="size-4 text-brand-ink" />
                    Print or save as PDF, on your letterhead
                </span>
                <span className="flex items-center gap-2">
                    <Download className="size-4 text-brand-ink" />
                    Export to Excel
                </span>
            </Card>
        </>
    );
}

function PeriodMenu({ selected }) {
    return (
        <div className="absolute top-full right-0 z-20 mt-1.5 w-48 rounded-xl border border-slate-200 bg-white p-1 shadow-lg shadow-slate-900/10 animate-tour-pop">
            {periods.map((period) => (
                <PeriodOption key={period} period={period} isSelected={period === selected} />
            ))}
        </div>
    );
}

function PeriodOption({ period, isSelected }) {
    const target = `period-${period}`;
    const isHot = useHot(target);

    return (
        <span data-tour={target} className={cn('flex items-center justify-between rounded-lg px-2.5 py-1.5 text-[12px] text-slate-700', isHot && 'bg-brand-cyan/10 text-brand-navy')}>
            {period}
            {isSelected && <Check className="size-3.5 text-brand-ink" />}
        </span>
    );
}

function ShareBars({ title, description, rows, tone }) {
    return (
        <div>
            <CardHeading title={title} description={description} />
            <div className="mt-2.5 flex flex-col gap-2">
                {rows.map((row, index) => (
                    <div key={row.label} className="text-[11.5px]">
                        <div className="flex justify-between text-slate-600">
                            <span>{row.label}</span>
                            <span className="font-semibold text-slate-800 tabular-nums">{row.share}%</span>
                        </div>
                        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-100">
                            <div className={cn('h-full origin-left rounded-full animate-tour-grow', tone)} style={{ width: `${row.share}%`, animationDelay: `${index * 90}ms` }} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function IncomeReport({ state }) {
    const report = state.period === 'This year' ? tourIncome.year : tourIncome.halfYear;
    const moneyIn = report.months.reduce((sum, month) => sum + month.in, 0);
    const moneyOut = report.months.reduce((sum, month) => sum + month.out, 0);
    const top = 90000;

    return (
        <>
            <PageHeader
                crumbs={['Reports', 'Income & expenditure']}
                title="Income & expenditure"
                description="What came in and went out, by kind, on a cash basis: money counts when it actually moved."
                actions={
                    <>
                        <div className="relative">
                            <TourButton target="period" icon={CalendarRange}>
                                {report.label}
                                <ChevronDown className="size-3.5 text-slate-400" />
                            </TourButton>
                            {state.menuOpen && <PeriodMenu selected={report.label} />}
                        </div>
                        <TourButton icon={Printer}>Print / PDF</TourButton>
                        <TourButton target="export" icon={Download}>
                            Export
                        </TourButton>
                    </>
                }
            />
            <div className="grid grid-cols-3 gap-3">
                <StatCard icon={ArrowDownLeft} tone="success" label="Money in" value={money(moneyIn)} detail={report.range} />
                <StatCard icon={ArrowUpRight} tone="gold" label="Money out" value={money(moneyOut)} detail={report.range} />
                <StatCard icon={Scale} label="Net cash flow" value={money(moneyIn - moneyOut)} detail="More came in than went out" />
            </div>
            <div className="grid grid-cols-[minmax(0,1fr)_260px] items-start gap-4">
                <Card>
                    <CardHeading title="Cash flow" description={`Money in and out each month · ${report.range}`}>
                        <span className="flex gap-3 text-[11px] text-slate-500">
                            <span className="flex items-center gap-1.5">
                                <span className="size-2 rounded-full bg-brand-blue" />
                                In
                            </span>
                            <span className="flex items-center gap-1.5">
                                <span className="size-2 rounded-full bg-gold" />
                                Out
                            </span>
                        </span>
                    </CardHeading>
                    <div key={report.label} className="mt-4 flex h-[190px] items-end gap-2 border-b border-slate-200">
                        {report.months.map((month, index) => (
                            <div key={month.month} className="flex h-full flex-1 flex-col items-center justify-end">
                                <div className="flex h-full w-full items-end justify-center gap-1">
                                    <span
                                        className="w-full max-w-4 origin-bottom rounded-t-md bg-linear-to-t from-brand-ink to-brand-blue animate-tour-rise"
                                        style={{ height: `${(month.in / top) * 100}%`, animationDelay: `${index * 60}ms` }}
                                    />
                                    <span
                                        className="w-full max-w-4 origin-bottom rounded-t-md bg-gold animate-tour-rise"
                                        style={{ height: `${(month.out / top) * 100}%`, animationDelay: `${index * 60 + 30}ms` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-1.5 flex gap-2 text-center text-[10.5px] text-slate-400">
                        {report.months.map((month) => (
                            <span key={month.month} className="flex-1">
                                {month.month}
                            </span>
                        ))}
                    </div>
                </Card>
                <Card key={report.label} className="flex flex-col gap-4">
                    <ShareBars title="Where money came from" description="Money in by source" rows={report.sources} tone="bg-brand-gradient" />
                    <ShareBars title="Where money went" description="Money out by kind" rows={report.spending} tone="bg-gold" />
                </Card>
            </div>
        </>
    );
}

function ReportsScreen({ state, host }) {
    const isIncome = state.page === 'income';

    return (
        <AppFrame
            host={host}
            path={isIncome ? '/reports/income' : '/reports'}
            active="Reports"
            toast={state.exported && <Toast title="income-expenditure.csv downloaded" description="Every table in the report, ready for Excel or Google Sheets." />}
        >
            {isIncome ? <IncomeReport state={state} /> : <ReportsIndex />}
        </AppFrame>
    );
}

export default {
    id: 'reports',
    label: 'Reports',
    icon: ChartColumnBig,
    summary: 'Income, receivables, occupancy and payroll for any period, ready to print or export.',
    description:
        'The reports page, then the income and expenditure report: money in, money out and net cash flow, a monthly cash-flow chart and where money came from and went. The cursor switches the period from the last six months to this year and exports the report.',
    steps: [
        { hold: 1300 },
        { to: 'report-income', click: true, set: { page: 'income' }, hold: 1700 },
        { to: 'period', click: true, set: { menuOpen: true }, hold: 700 },
        { to: 'period-This year', click: true, set: { menuOpen: false, period: 'This year' }, hold: 2000 },
        { to: 'export', click: true, set: { exported: true }, hold: 2800 },
    ],
    Screen: ReportsScreen,
};
