import { money } from '@/lib/demo-dashboard';
import { tourContracts, tourContractSummary, tourNewContract } from '@/lib/demo-tour';
import { cn } from '@/lib/utils';
import { Banknote, Building2, CalendarClock, CalendarDays, Check, DoorOpen, FileSignature, FileStack, Pencil, Plus, ReceiptText, ShieldCheck, User } from 'lucide-react';
import { AppFrame, Badge, Card, CardHeading, Field, PageHeader, Row, Segmented, StatCard, Table, Toast, TourButton } from '../AppFrame';
import { Typed, useHot } from '../Stage';

const columns = [
    { label: 'Contract', className: 'w-[250px]' },
    { label: 'Type', className: 'w-[92px]' },
    { label: 'Term', className: 'w-[190px]' },
    { label: 'Rents', className: 'w-[120px]' },
    { label: 'Monthly value', className: 'w-[100px]', align: 'end' },
    { label: 'Status', className: 'ms-auto w-[64px]' },
];

function PartyType({ type }) {
    return type === 'company' ? (
        <Badge tone="info" icon={Building2}>
            Company
        </Badge>
    ) : (
        <Badge tone="slate" icon={User}>
            Individual
        </Badge>
    );
}

function ContractRow({ contract }) {
    return (
        <Row>
            <span className="flex w-[250px] min-w-0 flex-col">
                <span className="font-semibold text-brand-navy">{contract.number}</span>
                <span className="truncate text-[11.5px] text-slate-500">{contract.client}</span>
            </span>
            <span className="w-[92px]">
                <PartyType type={contract.type} />
            </span>
            <span className="flex w-[190px] flex-col">
                <span>{contract.term}</span>
                {contract.daysLeft && <span className="text-[11px] text-slate-500">{contract.daysLeft} days left</span>}
            </span>
            <span className="w-[120px] text-slate-600">{contract.rents}</span>
            <span className="w-[100px] text-end font-semibold tabular-nums">{money(contract.monthly)}</span>
            <span className="ms-auto w-[64px]">{contract.status === 'active' ? <Badge tone="success">Active</Badge> : <Badge tone="slate">Draft</Badge>}</span>
        </Row>
    );
}

/**
 * The contracts list, as the app opens it from the sidebar.
 */
export function ContractsList() {
    const summary = tourContractSummary;

    return (
        <>
            <PageHeader
                crumbs={['Tenants', 'Contracts']}
                title="Contracts"
                count={11}
                description="What each client rents from you, at what rate, and how many people live under it."
                actions={
                    <TourButton target="new-contract" variant="navy" icon={Plus}>
                        New contract
                    </TourButton>
                }
            />
            <div className="grid grid-cols-4 gap-3">
                <StatCard icon={FileSignature} label="Active contracts" value={summary.active} detail={`${summary.drafts} drafts waiting to be signed`} />
                <StatCard icon={Banknote} tone="gold" label="Monthly rent" value={money(summary.monthly)} detail="From active contracts, before VAT" />
                <StatCard
                    icon={DoorOpen}
                    tone="success"
                    label="Rooms let"
                    value={summary.roomsLet}
                    meter={Math.round((summary.people / summary.capacity) * 100)}
                    detail={`${summary.people} people in rooms that sleep ${summary.capacity}`}
                />
                <StatCard icon={CalendarClock} label="Ending in 60 days" value={summary.endingSoon} detail="Active contracts to renew" />
            </div>
            <Table columns={columns}>
                {tourContracts.map((contract) => (
                    <ContractRow key={contract.number} contract={contract} />
                ))}
            </Table>
        </>
    );
}

function UnitTile({ unit, isChosen }) {
    const target = `unit-${unit.name}`;
    const isHot = useHot(target);
    const isTaken = Boolean(unit.status);

    return (
        <span
            data-tour={target}
            className={cn(
                'relative flex h-[58px] flex-col justify-center rounded-xl border px-3 transition duration-200',
                isTaken ? 'border-dashed border-slate-200 bg-slate-50 text-slate-400' : 'border-slate-200 bg-white',
                isHot && !isChosen && 'border-brand-cyan/60',
                isChosen && 'border-brand-cyan bg-brand-cyan/8 ring-4 ring-brand-cyan/12',
            )}
        >
            <span className={cn('text-[13px] font-bold', isTaken ? 'text-slate-400' : 'text-brand-navy')}>{unit.name}</span>
            <span className="text-[11px]">{isTaken ? (unit.status === 'let' ? 'Let' : 'Held by a draft') : `${money(unit.rate)} / month`}</span>
            {isChosen && (
                <span className="absolute top-2 right-2 grid size-4.5 place-items-center rounded-full bg-brand-cyan text-white animate-tour-pop">
                    <Check className="size-3" strokeWidth={3} />
                </span>
            )}
        </span>
    );
}

function ClientOption() {
    const isHot = useHot('client-option');

    return (
        <div className="absolute inset-x-0 top-full z-20 mt-1.5 rounded-xl border border-slate-200 bg-white p-1 shadow-lg shadow-slate-900/10 animate-tour-pop">
            <span data-tour="client-option" className={cn('flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-[12.5px] transition', isHot ? 'bg-brand-cyan/10' : 'bg-slate-50')}>
                <span>
                    <span className="font-bold">Gulf</span> Builders Contracting L.L.C.
                </span>
                <PartyType type="company" />
            </span>
            <span className="flex items-center gap-2 px-2.5 py-2 text-[12px] text-slate-500">
                <Plus className="size-3.5" />
                Add “Gulf” as a new client
            </span>
        </div>
    );
}

function SummaryLine({ label, children }) {
    return (
        <div className="flex items-start justify-between gap-3 py-2 text-[12px]">
            <span className="text-slate-500">{label}</span>
            <span className="text-end font-semibold text-slate-800">{children}</span>
        </div>
    );
}

function ContractForm({ state }) {
    const contract = tourNewContract;
    const chosen = state.units ?? [];
    const monthly = contract.units.filter((unit) => chosen.includes(unit.name)).reduce((total, unit) => total + unit.rate, 0);
    const paymentsPerYear = state.paymentsPerYear ?? 12;

    return (
        <>
            <PageHeader
                crumbs={['Tenants', 'Contracts', 'New']}
                title="New contract"
                description="The contract is active as soon as it is saved. Its units are taken from the start date to the end date."
                actions={
                    <>
                        <TourButton>Cancel</TourButton>
                        <TourButton target="save" variant="navy" icon={Check}>
                            Save contract
                        </TourButton>
                    </>
                }
            />
            <div className="grid min-h-0 grid-cols-[minmax(0,1fr)_280px] items-start gap-4">
                <div className="flex flex-col gap-3">
                    <Card className="flex flex-col gap-3">
                        <CardHeading title="Client" description="Who rents, and the contract’s registration." />
                        <div className="grid grid-cols-[minmax(0,1fr)_200px] gap-3">
                            <div className="relative">
                                <Field target="client-field" label="Client" icon={Building2} focused={state.clientQuery !== undefined && !state.client} placeholder="Search clients…">
                                    {state.client ? contract.client : state.clientQuery !== undefined && <Typed text={state.clientQuery} caret />}
                                </Field>
                                {state.clientQuery && !state.client && <ClientOption />}
                            </div>
                            <Field label="Ejari number" placeholder="EJ-2026-…" />
                        </div>
                    </Card>

                    <Card className="flex flex-col gap-3">
                        <CardHeading title="Term and billing" description="How long the contract runs and how often it is invoiced." />
                        <div className="grid grid-cols-[1fr_1fr_220px] items-end gap-3">
                            <Field label="Start date" icon={CalendarDays}>
                                {contract.start}
                            </Field>
                            <Field label="End date" icon={CalendarDays}>
                                {contract.end}
                            </Field>
                            <div className="flex flex-col gap-1.5">
                                <span className="text-[11.5px] font-medium text-slate-600">Payments a year</span>
                                <Segmented
                                    targetPrefix="payments"
                                    value={paymentsPerYear}
                                    options={[1, 2, 4, 12].map((count) => ({ value: count, label: count }))}
                                />
                            </div>
                        </div>
                    </Card>

                    <Card className="flex flex-col gap-3">
                        <CardHeading title="What is rented" description="Tap the units this client takes. Units already let are greyed out.">
                            <span className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-[12px] font-medium text-slate-700">
                                <Building2 className="size-3.5 text-slate-400" />
                                {contract.property}
                            </span>
                        </CardHeading>
                        <div className="flex gap-4 border-b border-slate-100 text-[12px] font-medium text-slate-500">
                            <span className="pb-2">Rooms · 0 free</span>
                            <span className="-mb-px border-b-2 border-brand-cyan pb-2 font-semibold text-brand-navy">Apartments · 3 free</span>
                            <span className="pb-2">Shops · 0 free</span>
                        </div>
                        <div className="grid grid-cols-6 gap-2">
                            {contract.units.map((unit) => (
                                <UnitTile key={unit.name} unit={unit} isChosen={chosen.includes(unit.name)} />
                            ))}
                        </div>
                    </Card>
                </div>

                <Card className="flex flex-col">
                    <CardHeading title="Summary" description="Worked out as you fill the form." />
                    <div className="mt-2 flex flex-col divide-y divide-slate-100">
                        <SummaryLine label="Client">{state.client ? 'Gulf Builders' : '—'}</SummaryLine>
                        <SummaryLine label="Term">12 months</SummaryLine>
                        <SummaryLine label="Units">{chosen.length ? chosen.join(', ') : '—'}</SummaryLine>
                        <SummaryLine label="Payments">
                            {monthly ? (
                                <span key={`${paymentsPerYear}-${monthly}`} className="animate-tour-value">
                                    {paymentsPerYear} × {money((monthly * 12) / paymentsPerYear)}
                                </span>
                            ) : (
                                '—'
                            )}
                        </SummaryLine>
                        <SummaryLine label="Security deposit">{monthly ? money(monthly) : '—'}</SummaryLine>
                    </div>
                    <div className="mt-3 rounded-xl bg-brand-mist p-3 ring-1 ring-brand-cyan/15">
                        <p className="text-[11px] font-medium text-brand-ink">Monthly value</p>
                        <p key={monthly} className="mt-0.5 w-fit rounded-md text-[22px] font-bold tracking-tight text-brand-navy tabular-nums animate-tour-value">
                            {money(monthly)}
                        </p>
                        <p className="text-[11px] text-slate-500">{money(monthly * 12)} a year, before VAT</p>
                    </div>
                </Card>
            </div>
        </>
    );
}

function ContractPage() {
    const contract = tourNewContract;
    const units = contract.units.filter((unit) => ['B-302', 'B-304'].includes(unit.name));
    const monthly = units.reduce((total, unit) => total + unit.rate, 0);
    const perCheque = (monthly * 12) / contract.chequeDates.length;

    return (
        <>
            <PageHeader
                crumbs={['Tenants', 'Contracts', contract.number]}
                title={contract.number}
                badge={<Badge tone="success">Active</Badge>}
                description={`${contract.client} · Company client`}
                actions={
                    <>
                        <TourButton icon={ReceiptText}>Invoice Nov 2026</TourButton>
                        <TourButton icon={Pencil}>Edit</TourButton>
                    </>
                }
            />
            <div className="grid grid-cols-4 gap-3">
                <StatCard icon={Banknote} tone="gold" label="Monthly value" value={money(monthly)} detail="Before VAT" />
                <StatCard icon={CalendarDays} label="Term" value="12 months" detail={`${contract.start} – ${contract.end}`} />
                <StatCard icon={ShieldCheck} tone="success" label="Security deposit" value={money(monthly)} detail="Held until the contract ends" />
                <StatCard icon={DoorOpen} label="Rents" value="2 apartments" detail={contract.property} />
            </div>
            <div className="grid grid-cols-[minmax(0,1fr)_280px] items-start gap-4">
                <Card>
                    <CardHeading title="Payment schedule" description={`${contract.chequeDates.length} cheques of ${money(perCheque)}, one a quarter`} />
                    <div className="mt-3 flex flex-col divide-y divide-slate-100">
                        {contract.chequeDates.map((date, index) => (
                            <div key={date} className="flex items-center gap-4 py-2.5 text-[12.5px] animate-tour-page" style={{ animationDelay: `${300 + index * 140}ms` }}>
                                <span className="grid size-7 place-items-center rounded-lg bg-slate-100 text-[11px] font-bold text-slate-600">{index + 1}</span>
                                <span className="w-32 font-medium">{date}</span>
                                <span className="flex-1 text-slate-500">Rent · cheque from client</span>
                                <span className="font-semibold tabular-nums">{money(perCheque)}</span>
                                <Badge tone="slate">To collect</Badge>
                            </div>
                        ))}
                    </div>
                </Card>
                <Card>
                    <CardHeading title="What is rented" description={contract.property} />
                    <div className="mt-3 flex flex-col gap-2">
                        {units.map((unit) => (
                            <div key={unit.name} className="flex items-center gap-3 rounded-xl bg-slate-50 p-2.5 ring-1 ring-slate-200/70">
                                <span className="grid size-8 place-items-center rounded-lg bg-brand-cyan/12 text-brand-ink">
                                    <Building2 className="size-4" />
                                </span>
                                <span className="flex-1">
                                    <span className="block text-[12.5px] font-bold text-brand-navy">Apartment {unit.name}</span>
                                    <span className="text-[11px] text-slate-500">Whole apartment</span>
                                </span>
                                <span className="text-[12px] font-semibold tabular-nums">{money(unit.rate)}</span>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </>
    );
}

const pages = {
    list: { path: '/contracts', Page: ContractsList },
    form: { path: '/contracts/create', Page: ContractForm },
    show: { path: '/contracts/12', Page: ContractPage },
};

function ContractsScreen({ state, host }) {
    const { path, Page } = pages[state.page ?? 'list'];

    return (
        <AppFrame
            host={host}
            path={path}
            active="Contracts"
            toast={state.saved && <Toast title={`Contract ${tourNewContract.number} saved`} description="It is active, and its 4 cheques are scheduled." />}
        >
            <Page state={state} />
        </AppFrame>
    );
}

export default {
    id: 'contracts',
    label: 'Contracts',
    icon: FileStack,
    description:
        'The contracts list, then a new contract: the cursor picks a company client, four payments a year and two free apartments, and saves. The contract page opens with four cheques scheduled.',
    steps: [
        { hold: 1300 },
        { to: 'new-contract', click: true, set: { page: 'form' }, hold: 900, note: 'Only free units can be picked, so nothing is let twice' },
        { to: 'client-field', click: true, set: { clientQuery: 'Gulf' }, hold: 1000 },
        { to: 'client-option', click: true, set: { client: true }, hold: 600 },
        { to: 'payments-4', click: true, set: { paymentsPerYear: 4 }, hold: 600 },
        { to: 'unit-B-302', click: true, set: { units: ['B-302'] }, hold: 500 },
        { to: 'unit-B-304', click: true, set: { units: ['B-302', 'B-304'] }, hold: 1100 },
        { to: 'save', click: true, set: { page: 'show', saved: true }, hold: 3200, note: 'Four cheques scheduled, each with its due date' },
    ],
    Screen: ContractsScreen,
};
