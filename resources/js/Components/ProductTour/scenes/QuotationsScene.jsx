import { demoCompany, money } from '@/lib/demo-dashboard';
import { tourNewQuotation, tourQuotations } from '@/lib/demo-tour';
import { cn } from '@/lib/utils';
import {
    Building2,
    CalendarDays,
    Check,
    Eye,
    FileSignature,
    Handshake,
    Landmark,
    Mail,
    Megaphone,
    Plus,
    ScrollText,
    Send,
    Timer,
    UsersRound,
} from 'lucide-react';
import { AppFrame, Badge, Card, CardHeading, Field, PageHeader, Row, Segmented, Table, Toast, TourButton } from '../AppFrame';
import { Typed, useHot } from '../Stage';

const KINDS = {
    landlord: { label: 'Lease proposal', title: 'Lease proposals', audience: 'To landlords, to lease their buildings', icon: Landmark, tone: 'bg-violet-500/10 text-violet-700' },
    client: { label: 'Accommodation quote', title: 'Accommodation quotes', audience: 'To companies, to house their staff', icon: Building2, tone: 'bg-brand-cyan/12 text-brand-ink' },
    marketing: { label: 'Marketing offer', title: 'Marketing offers', audience: 'To prospects, with your latest rates', icon: Megaphone, tone: 'bg-gold/15 text-gold-ink' },
};

const STATUSES = {
    draft: { label: 'Draft', tone: 'slate' },
    sent: { label: 'Sent', tone: 'info' },
    viewed: { label: 'Opened', tone: 'warning' },
    accepted: { label: 'Accepted', tone: 'success' },
    declined: { label: 'Declined', tone: 'danger' },
};

const quote = tourNewQuotation;
const yearly = quote.monthly * quote.months;

function KindCard({ kind, summary }) {
    const { title, audience, icon: Icon, tone } = KINDS[kind];

    return (
        <Card className="flex items-start gap-3 p-3.5">
            <span className={cn('grid size-9 shrink-0 place-items-center rounded-xl', tone)}>
                <Icon className="size-4" />
            </span>
            <span className="flex min-w-0 flex-col">
                <span className="text-[13px] font-bold text-brand-navy">{title}</span>
                <span className="text-[11px] text-slate-500">{audience}</span>
                <span className="mt-1.5 text-[11.5px] font-semibold text-slate-700">{summary}</span>
            </span>
        </Card>
    );
}

function QuotationRow({ quotation, isNew }) {
    const { label, icon: Icon, tone } = KINDS[quotation.kind];
    const status = STATUSES[quotation.status];

    return (
        <Row isNew={isNew}>
            <span className="w-[104px] font-semibold text-brand-navy">{quotation.number}</span>
            <span className="flex min-w-0 flex-1 items-center gap-2.5">
                <span className={cn('grid size-7 shrink-0 place-items-center rounded-lg', tone)}>
                    <Icon className="size-3.5" />
                </span>
                <span className="flex min-w-0 flex-col leading-tight">
                    <span className="truncate font-medium">{quotation.title}</span>
                    <span className="truncate text-[11px] text-slate-500">
                        {label} · {quotation.to}
                    </span>
                </span>
            </span>
            <span className="w-[150px] text-end font-semibold tabular-nums">{quotation.amount}</span>
            <span className="flex w-[130px] items-center justify-end gap-1.5">
                {quotation.views && (
                    <span className="flex items-center gap-1 text-[11px] text-slate-500">
                        <Eye className="size-3" />
                        {quotation.views}
                    </span>
                )}
                <Badge tone={status.tone}>{status.label}</Badge>
            </span>
        </Row>
    );
}

function QuotationsList() {
    return (
        <>
            <PageHeader
                crumbs={['Quotations']}
                title="Quotations"
                count={tourQuotations.length}
                description="Offers you send to landlords, to companies and to prospects. See who opened them, and what they decided."
                actions={
                    <TourButton target="new-quotation" variant="navy" icon={Plus}>
                        New quotation
                    </TourButton>
                }
            />
            <div className="grid grid-cols-3 gap-3">
                <KindCard kind="landlord" summary="1 open · AED 780,000 a year" />
                <KindCard kind="client" summary="Won: AED 8,600 a month" />
                <KindCard kind="marketing" summary="38 companies reached · 6 interested" />
            </div>
            <Table
                columns={[
                    { label: 'Number', className: 'w-[104px]' },
                    { label: 'Quotation', className: 'flex-1' },
                    { label: 'Value', className: 'w-[150px]', align: 'end' },
                    { label: 'Status', className: 'w-[130px]', align: 'end' },
                ]}
            >
                {tourQuotations.map((quotation) => (
                    <QuotationRow key={quotation.number} quotation={quotation} />
                ))}
            </Table>
        </>
    );
}

/**
 * The quotation as the client will read it, filled in as the form is.
 */
function QuotationDocument({ state }) {
    const payments = state.payments ?? 1;

    return (
        <div className="flex h-full flex-col rounded-xl bg-white p-5 shadow-[0_18px_40px_-18px_rgb(0_8_81/0.35)] ring-1 ring-slate-200">
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
                <span className="flex items-center gap-2.5">
                    <img src={demoCompany.logoUrl} alt="" className="size-9 rounded-lg" />
                    <span className="flex flex-col leading-tight">
                        <span className="text-[12px] font-bold text-brand-navy">{demoCompany.name}</span>
                        <span className="text-[10.5px] text-slate-500">Al Quoz Industrial Area 3, Dubai</span>
                    </span>
                </span>
                <span className="flex flex-col items-end leading-tight">
                    <span className="text-[10px] font-semibold tracking-wider text-brand-ink uppercase">Accommodation quote</span>
                    <span className="text-[12px] font-bold text-brand-navy">{quote.number}</span>
                </span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3 text-[11px]">
                <div>
                    <p className="text-slate-400">Prepared for</p>
                    <p key={state.client ? 'client' : 'empty'} className={cn('font-semibold', state.client ? 'text-slate-800 animate-tour-value' : 'text-slate-300')}>
                        {state.client ? quote.client : 'Choose a client'}
                    </p>
                </div>
                <div className="text-end">
                    <p className="text-slate-400">Valid until</p>
                    <p className="font-semibold text-slate-800">29 Oct 2026</p>
                </div>
            </div>
            <div className="mt-3 overflow-hidden rounded-lg border border-slate-200">
                {[
                    [quote.room, `${money(quote.monthly)} / month`],
                    ['Electricity, water & internet', 'Included'],
                    ['Weekly cleaning & maintenance', 'Included'],
                ].map(([item, price]) => (
                    <div key={item} className="flex items-center justify-between gap-3 border-b border-slate-100 px-3 py-2 text-[11px] last:border-b-0">
                        <span className="text-slate-700">{item}</span>
                        <span className="font-semibold text-slate-800 tabular-nums">{price}</span>
                    </div>
                ))}
            </div>
            <div className="mt-3 flex flex-col gap-1.5 rounded-lg bg-brand-mist/70 px-3 py-2.5 text-[11px]">
                <span className="flex justify-between">
                    <span className="text-slate-500">Term</span>
                    <span className="font-semibold">{quote.months} months, from 1 Nov 2026</span>
                </span>
                <span className="flex justify-between">
                    <span className="text-slate-500">Payments</span>
                    <span key={payments} className="rounded font-semibold tabular-nums animate-tour-value">
                        {payments} {payments === 1 ? 'cheque' : 'cheques'} of {money(yearly / payments)}
                    </span>
                </span>
                <span className="mt-1 flex justify-between border-t border-brand-cyan/15 pt-1.5 text-[12.5px]">
                    <span className="font-semibold text-brand-navy">Total for the year</span>
                    <span className="font-bold text-brand-navy tabular-nums">{money(yearly)}</span>
                </span>
            </div>
            <p className="mt-auto pt-3 text-[10px] text-slate-400">Accept online with one click. Prices are in UAE dirhams and exclude VAT.</p>
        </div>
    );
}

function ClientOption() {
    const isHot = useHot('client-option');

    return (
        <div className="absolute inset-x-0 top-full z-20 mt-1.5 rounded-xl border border-slate-200 bg-white p-1 shadow-lg shadow-slate-900/10 animate-tour-pop">
            <span data-tour="client-option" className={cn('flex items-center justify-between rounded-lg px-2.5 py-2 text-[12.5px] transition', isHot ? 'bg-brand-cyan/10' : 'bg-slate-50')}>
                <span>
                    <span className="font-bold">Sahara</span> Steel Fabrication L.L.C.
                </span>
                <span className="text-[11px] text-slate-500">Prospect</span>
            </span>
        </div>
    );
}

function QuotationForm({ state }) {
    return (
        <>
            <PageHeader
                crumbs={['Quotations', 'New']}
                title="New accommodation quote"
                description="Fill it in on the left; the right shows exactly what the client will read."
                actions={
                    <>
                        <TourButton>Save draft</TourButton>
                        <TourButton target="send-quote" variant="brand" icon={Send}>
                            Send quotation
                        </TourButton>
                    </>
                }
            />
            <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_400px] gap-4">
                <Card className="flex flex-col gap-3.5">
                    <CardHeading title="Kind of quotation" description="Who it goes to decides what it offers." />
                    <Segmented
                        targetPrefix="kind"
                        value="client"
                        options={Object.entries(KINDS).map(([value, kind]) => ({ value, label: kind.label, icon: kind.icon }))}
                    />
                    <div className="relative">
                        <Field target="quote-client" label="Client" icon={UsersRound} focused={state.clientQuery !== undefined && !state.client} placeholder="Search clients and prospects…">
                            {state.client ? quote.client : state.clientQuery !== undefined && <Typed text={state.clientQuery} caret />}
                        </Field>
                        {state.clientQuery && !state.client && <ClientOption />}
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <Field label="Property" icon={Building2}>
                            {quote.property}
                        </Field>
                        <Field label="Rooms" icon={ScrollText}>
                            {quote.room}
                        </Field>
                        <Field label="Monthly rent" icon={Handshake}>
                            {money(quote.monthly)}
                        </Field>
                        <Field label="Valid for" icon={CalendarDays}>
                            14 days
                        </Field>
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <span className="text-[11.5px] font-medium text-slate-600">Cheques a year</span>
                        <Segmented targetPrefix="payments" value={state.payments ?? 1} options={[1, 2, 4, 12].map((value) => ({ value, label: String(value) }))} />
                    </div>
                </Card>
                <div className="min-h-0 rounded-2xl bg-slate-200/50 p-3">
                    <QuotationDocument state={state} />
                </div>
            </div>
        </>
    );
}

function ActivityItem({ icon: Icon, tone, title, time }) {
    return (
        <li className="flex gap-2.5 animate-tour-page">
            <span className={cn('grid size-7 shrink-0 place-items-center rounded-full ring-4 ring-white', tone)}>
                <Icon className="size-3.5" />
            </span>
            <span className="flex flex-1 items-start justify-between gap-2 pt-1">
                <span className="text-[12px] font-medium text-slate-800">{title}</span>
                <span className="text-[11px] text-slate-400 tabular-nums">{time}</span>
            </span>
        </li>
    );
}

function QuotationPage({ state }) {
    const status = STATUSES[state.status];
    const isAccepted = state.status === 'accepted';
    const isOpened = state.status === 'viewed' || isAccepted;

    return (
        <>
            <PageHeader
                crumbs={['Quotations', quote.number]}
                title={quote.number}
                badge={
                    <Badge key={state.status} tone={status.tone} className="animate-tour-pop">
                        {status.label}
                    </Badge>
                }
                description={`Accommodation quote for ${quote.client}`}
                actions={
                    <TourButton target="make-contract" variant={isAccepted ? 'brand' : 'outline'} icon={FileSignature} className={cn(!isAccepted && 'opacity-50')}>
                        Turn into a contract
                    </TourButton>
                }
            />
            <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_330px] gap-4">
                <div className="min-h-0 rounded-2xl bg-slate-200/50 p-3">
                    <QuotationDocument state={{ client: true, payments: 4 }} />
                </div>
                <div className="flex flex-col gap-3">
                    <div className="grid grid-cols-2 gap-3">
                        <Card className="p-3">
                            <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
                                <Eye className="size-3.5" />
                                Opened
                            </p>
                            <p key={state.status} className="mt-1 w-fit rounded text-[18px] font-bold text-brand-navy tabular-nums animate-tour-value">
                                {isAccepted ? '3 times' : isOpened ? 'Once' : 'Not yet'}
                            </p>
                        </Card>
                        <Card className="p-3">
                            <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
                                <Timer className="size-3.5" />
                                Time reading
                            </p>
                            <p className="mt-1 text-[18px] font-bold text-brand-navy tabular-nums">{isAccepted ? '6 min' : isOpened ? '2 min' : '–'}</p>
                        </Card>
                    </div>
                    <Card className="flex flex-col gap-3">
                        <CardHeading title="Activity" description="Every step, as it happens." />
                        <ol className="flex flex-col gap-3">
                            {isAccepted && <ActivityItem icon={Check} tone="bg-emerald-500/12 text-emerald-700" title="Accepted by Sahara Steel" time="11:42" />}
                            {isOpened && <ActivityItem icon={Eye} tone="bg-amber-500/15 text-amber-700" title="Opened by Sahara Steel" time="10:31" />}
                            <ActivityItem icon={Mail} tone="bg-brand-cyan/12 text-brand-ink" title={`Sent to ${quote.contact}`} time="10:04" />
                            <ActivityItem icon={ScrollText} tone="bg-slate-100 text-slate-600" title="Created by Omar Rahman" time="10:03" />
                        </ol>
                    </Card>
                </div>
            </div>
        </>
    );
}

function QuotationsScreen({ state, host }) {
    const toast = state.converted ? (
        <Toast key="contract" title={`Draft contract ${quote.contract} created`} description="The client, rooms, rent and cheques came from the quotation." />
    ) : (
        state.page === 'show' && state.status === 'sent' && <Toast key="sent" title="Quotation sent" description={`Emailed to ${quote.contact}, with a link to accept online.`} />
    );

    if (state.page === 'form') {
        return (
            <AppFrame host={host} path="/quotations/create" active="Quotations">
                <QuotationForm state={state} />
            </AppFrame>
        );
    }

    if (state.page === 'show') {
        return (
            <AppFrame host={host} path={`/quotations/${quote.number}`} active="Quotations" toast={toast}>
                <QuotationPage state={state} />
            </AppFrame>
        );
    }

    return (
        <AppFrame host={host} path="/quotations" active="Quotations">
            <QuotationsList />
        </AppFrame>
    );
}

export default {
    id: 'quotations',
    label: 'Quotations',
    icon: ScrollText,
    description:
        'The quotations page, then a new accommodation quote: the cursor picks a prospect and four cheques a year while the preview fills in, and sends it. The quotation is opened, then accepted, and the cursor turns it into a draft contract.',
    steps: [
        { hold: 1300 },
        { to: 'new-quotation', click: true, set: { page: 'form' }, hold: 900, note: 'The preview is exactly what your client reads' },
        { to: 'quote-client', click: true, set: { clientQuery: 'Sahara' }, hold: 1000 },
        { to: 'client-option', click: true, set: { client: true }, hold: 900 },
        { to: 'payments-4', click: true, set: { payments: 4 }, hold: 1300 },
        { to: 'send-quote', click: true, set: { page: 'show', status: 'sent' }, hold: 1700 },
        { set: { status: 'viewed' }, hold: 1700, note: 'See the moment it is opened, and for how long' },
        { set: { status: 'accepted' }, hold: 1400 },
        { to: 'make-contract', click: true, set: { converted: true }, hold: 3000 },
    ],
    poster: 7,
    Screen: QuotationsScreen,
};
