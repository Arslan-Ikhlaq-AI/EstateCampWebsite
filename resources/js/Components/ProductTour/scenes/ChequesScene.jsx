import { money } from '@/lib/demo-dashboard';
import { tourCheques } from '@/lib/demo-tour';
import { cn } from '@/lib/utils';
import {
    ArrowDownLeft,
    ArrowUpRight,
    BadgeCheck,
    CalendarDays,
    CircleAlert,
    HandCoins,
    Landmark,
    PenLine,
    Undo2,
    WalletCards,
} from 'lucide-react';
import { AppFrame, Badge, Card, Field, PageHeader, Row, StatCard, Table, Toast, TourButton } from '../AppFrame';
import { useHot } from '../Stage';

/**
 * Each stage a cheque goes through, named and coloured as the app does.
 */
const statuses = {
    overdue_received: { label: 'Deposit now', tone: 'warning', icon: CircleAlert },
    received: { label: 'In hand', tone: 'info', icon: HandCoins },
    deposited: { label: 'At the bank', tone: 'info', icon: Landmark },
    cleared: { label: 'Cleared', tone: 'success', icon: BadgeCheck },
    bounced: { label: 'Bounced', tone: 'danger', icon: Undo2 },
    pending_issued: { label: 'To write', tone: 'gold', icon: PenLine },
};

const UPDATED = '201010';

const columns = [
    { label: 'Cheque', className: 'w-[150px]' },
    { label: 'From / to', className: 'w-[250px]' },
    { label: 'Cheque date', className: 'w-[100px]' },
    { label: 'Amount', className: 'w-[100px]', align: 'end' },
    { label: 'Status', className: 'w-[110px]' },
];

function DirectionTab({ value, label, icon: Icon, isSelected }) {
    const target = `tab-${value}`;
    const isHot = useHot(target);

    return (
        <span
            data-tour={target}
            className={cn(
                'flex h-8 items-center gap-2 rounded-xl px-3.5 text-[12.5px] font-medium text-slate-500 transition duration-200',
                isHot && !isSelected && 'text-slate-800',
                isSelected && 'bg-white text-brand-navy shadow-xs ring-1 ring-slate-900/5',
            )}
        >
            <Icon className={cn('size-4', isSelected && 'text-brand-cyan')} />
            {label}
        </span>
    );
}

function ChequeRow({ cheque, isUpdated }) {
    const status = statuses[cheque.status];
    const target = `update-${cheque.number}`;
    const isHot = useHot(target);
    const canUpdate = !['cleared', 'bounced'].includes(cheque.status);

    return (
        <Row isNew={isUpdated}>
            <span className="flex w-[150px] flex-col">
                <span className="font-semibold text-brand-navy tabular-nums">#{cheque.number}</span>
                <span className="truncate text-[11px] text-slate-500">{cheque.bank}</span>
            </span>
            <span className="flex w-[250px] min-w-0 items-center gap-2">
                <span className={cn('grid size-6 shrink-0 place-items-center rounded-full', cheque.direction === 'received' ? 'bg-emerald-500/10 text-emerald-700' : 'bg-gold/15 text-gold-ink')}>
                    {cheque.direction === 'received' ? <ArrowDownLeft className="size-3.5" /> : <ArrowUpRight className="size-3.5" />}
                </span>
                <span className="flex min-w-0 flex-col">
                    <span className="truncate">{cheque.party}</span>
                    <span className="text-[11px] text-slate-500">{cheque.direction === 'received' ? 'From a client' : 'To a landlord'}</span>
                </span>
            </span>
            <span className="w-[100px] text-slate-600">{cheque.date}</span>
            <span className="w-[100px] text-end font-semibold tabular-nums">{money(cheque.amount)}</span>
            <span key={cheque.status} className="w-[110px] animate-tour-pop">
                <Badge tone={status.tone} icon={status.icon}>
                    {status.label}
                </Badge>
            </span>
            {canUpdate && (
                <span
                    data-tour={target}
                    className={cn(
                        'ms-auto rounded-lg border border-slate-200 px-2.5 py-1 text-[11.5px] font-medium text-slate-600 transition duration-200',
                        isHot && 'border-brand-cyan/50 bg-brand-cyan/8 text-brand-navy',
                    )}
                >
                    Update status
                </span>
            )}
        </Row>
    );
}

function StatusOption({ value, isChosen }) {
    const status = statuses[value];
    const target = `status-${value}`;
    const isHot = useHot(target);

    return (
        <span
            data-tour={target}
            className={cn(
                'flex items-center gap-2.5 rounded-xl border border-slate-200 px-3 py-2 text-[12.5px] font-medium transition duration-200',
                isHot && !isChosen && 'border-slate-300 bg-slate-50',
                isChosen && 'border-brand-cyan bg-brand-cyan/8 ring-4 ring-brand-cyan/12',
            )}
        >
            <span className={cn('grid size-4 place-items-center rounded-full border-2', isChosen ? 'border-brand-cyan' : 'border-slate-300')}>
                {isChosen && <span className="size-1.5 rounded-full bg-brand-cyan" />}
            </span>
            <status.icon className="size-4 text-slate-400" />
            {status.label}
        </span>
    );
}

function StatusDialog({ choice }) {
    return (
        <div className="absolute inset-0 z-20 grid place-items-center bg-brand-navy/15 backdrop-blur-[1.5px] animate-tour-page">
            <div className="w-[420px] rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl shadow-slate-900/20 animate-tour-pop">
                <p className="text-[15px] font-bold text-brand-navy">Update cheque #{UPDATED}</p>
                <p className="mt-0.5 text-[12px] text-slate-500">Gulf Builders Contracting L.L.C. · {money(14700)} · dated 1 Oct 2026</p>
                <p className="mt-4 text-[11.5px] font-medium text-slate-600">New status</p>
                <div className="mt-1.5 flex flex-col gap-1.5">
                    {['deposited', 'cleared', 'bounced'].map((value) => (
                        <StatusOption key={value} value={value} isChosen={value === choice} />
                    ))}
                </div>
                <Field className="mt-3" label="Deposited on" icon={CalendarDays}>
                    15 Oct 2026
                </Field>
                <p className="mt-2 text-[11.5px] text-slate-500">{choice ? 'The cheque goes to the bank on this date.' : 'Choose where the cheque is now.'}</p>
                <div className="mt-4 flex justify-end gap-2">
                    <TourButton>Cancel</TourButton>
                    <TourButton target="dialog-submit" variant="navy">
                        Update status
                    </TourButton>
                </div>
            </div>
        </div>
    );
}

function ChequesScreen({ state, host }) {
    const direction = state.direction ?? 'all';
    const cheques = tourCheques
        .map((cheque) => (state.deposited && cheque.number === UPDATED ? { ...cheque, status: 'deposited' } : cheque))
        .filter((cheque) => direction === 'all' || cheque.direction === direction);
    const toDeposit = tourCheques.filter((cheque) => cheque.status === 'overdue_received' && !(state.deposited && cheque.number === UPDATED));

    return (
        <AppFrame
            host={host}
            path={direction === 'all' ? '/cheques' : '/cheques?direction=received'}
            active="Payments"
            activeChild="Cheques"
            toast={state.deposited && <Toast title={`Cheque #${UPDATED} is at the bank`} description="It counts as received once it clears." />}
        >
            <PageHeader
                crumbs={['Payments', 'Cheques']}
                title="Cheques"
                count={38}
                description="Every cheque you collect from clients and write to landlords, from the day it is due to the day it clears."
            />
            <div className="flex w-fit gap-1 rounded-2xl bg-slate-200/50 p-1 ring-1 ring-slate-900/[0.04]">
                <DirectionTab value="all" label="All cheques" icon={WalletCards} isSelected={direction === 'all'} />
                <DirectionTab value="received" label="From clients" icon={ArrowDownLeft} isSelected={direction === 'received'} />
                <DirectionTab value="issued" label="To landlords" icon={ArrowUpRight} isSelected={direction === 'issued'} />
            </div>
            <div className="grid grid-cols-4 gap-3">
                <StatCard
                    target="stat-deposit"
                    icon={Landmark}
                    tone="warning"
                    label="To deposit now"
                    value={money(toDeposit.reduce((sum, cheque) => sum + cheque.amount, 0))}
                    detail={`${toDeposit.length} ${toDeposit.length === 1 ? 'cheque' : 'cheques'} dated today or earlier`}
                    hotDetail="Take these to the bank today"
                />
                <StatCard icon={HandCoins} label="Post-dated in hand" value={money(61450)} detail="14 cheques waiting for their date" />
                <StatCard icon={BadgeCheck} tone="success" label="Cleared this month" value={money(20475)} detail="1 client cheque" />
                <StatCard icon={Undo2} tone="danger" label="Bounced" value={money(15120)} detail="1 needs a replacement" />
            </div>
            <Table columns={columns}>
                {cheques.map((cheque) => (
                    <ChequeRow key={cheque.number} cheque={cheque} isUpdated={state.deposited && cheque.number === UPDATED} />
                ))}
            </Table>
            {state.dialogOpen && <StatusDialog choice={state.choice} />}
        </AppFrame>
    );
}

export default {
    id: 'cheques',
    label: 'Cheques',
    icon: WalletCards,
    description:
        'The cheques page: cheques to deposit now, post-dated cheques in hand, cleared and bounced. The cursor shows only cheques from clients, opens a cheque dated 1 October and moves it to the bank; its status and the figures update.',
    steps: [
        { hold: 1200 },
        { to: 'stat-deposit', hold: 1300, note: 'Cheques due for deposit, the moment they are due' },
        { to: 'tab-received', click: true, set: { direction: 'received' }, hold: 900 },
        { to: `update-${UPDATED}`, click: true, set: { dialogOpen: true }, hold: 800 },
        { to: 'status-deposited', click: true, set: { choice: 'deposited' }, hold: 800 },
        { to: 'dialog-submit', click: true, set: { dialogOpen: false, deposited: true }, hold: 3000, note: 'The status and the totals update at once' },
    ],
    Screen: ChequesScreen,
};
