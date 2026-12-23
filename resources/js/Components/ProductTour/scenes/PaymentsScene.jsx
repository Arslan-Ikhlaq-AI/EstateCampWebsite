import { money } from '@/lib/demo-dashboard';
import { tourNewPayment, tourPayments } from '@/lib/demo-tour';
import { cn } from '@/lib/utils';
import { Banknote, Building2, CalendarDays, Check, CreditCard, HandCoins, Hash, Landmark, Plus, ReceiptText, WalletCards } from 'lucide-react';
import { AppFrame, Badge, Card, CardHeading, Field, PageHeader, Row, Segmented, StatCard, Table, Toast, TourButton } from '../AppFrame';
import { Typed, useHot } from '../Stage';

const methods = {
    cash: { label: 'Cash', icon: Banknote },
    transfer: { label: 'Bank transfer', icon: Landmark },
    cheque: { label: 'Cheque', icon: WalletCards },
    card: { label: 'Card', icon: CreditCard },
};

const columns = [
    { label: 'Receipt', className: 'w-[140px]' },
    { label: 'Client', className: 'w-[230px]' },
    { label: 'Method', className: 'w-[120px]' },
    { label: 'Applied to', className: 'w-[110px]' },
    { label: 'Amount', className: 'w-[100px]', align: 'end' },
    { label: 'Status', className: 'ms-auto w-[112px]' },
];

function PaymentRow({ payment, isNew }) {
    const method = methods[payment.method];

    return (
        <Row isNew={isNew}>
            <span className="flex w-[140px] flex-col">
                <span className="font-semibold text-brand-navy">{payment.receipt}</span>
                <span className="text-[11px] text-slate-500">{payment.date}</span>
            </span>
            <span className="w-[230px] truncate">{payment.client}</span>
            <span className="flex w-[120px] items-center gap-1.5 text-slate-600">
                <method.icon className="size-3.5 text-slate-400" />
                {method.label}
            </span>
            <span className="w-[110px] text-slate-600">{payment.invoice}</span>
            <span className="w-[100px] text-end font-semibold tabular-nums">{money(payment.amount)}</span>
            <span className="ms-auto w-[112px]">{payment.status === 'cleared' ? <Badge tone="success">Cleared</Badge> : <Badge tone="gold">Not yet cleared</Badge>}</span>
        </Row>
    );
}

function PaymentsList({ state }) {
    const payments = state.saved ? [{ ...tourNewPayment, invoice: tourNewPayment.invoices[0].number }, ...tourPayments] : tourPayments;
    const received = payments.filter((payment) => payment.status === 'cleared');

    return (
        <>
            <PageHeader
                crumbs={['Payments', 'Payments received']}
                title="Payments received"
                count={state.saved ? 48 : 47}
                description="Money clients paid you, by cash, transfer, cheque or card, and the invoices it paid."
                actions={
                    <TourButton target="record-payment" variant="navy" icon={Plus}>
                        Record payment
                    </TourButton>
                }
            />
            <div className="grid grid-cols-3 gap-3">
                <StatCard
                    icon={HandCoins}
                    tone="success"
                    label="Received this month"
                    value={money(received.reduce((sum, payment) => sum + payment.amount, 0))}
                    detail={`${received.length} payments cleared in October`}
                />
                <StatCard icon={WalletCards} tone="gold" label="Not yet cleared" value={money(1700)} detail="1 cheque at the bank" />
                <StatCard
                    icon={ReceiptText}
                    tone="warning"
                    label="Unpaid invoices"
                    value={money(state.saved ? 39500 - tourNewPayment.amount : 39500)}
                    detail={state.saved ? '4 invoices · 4 overdue' : '5 invoices · 5 overdue'}
                />
            </div>
            <Table columns={columns}>
                {payments.map((payment) => (
                    <PaymentRow key={payment.receipt} payment={payment} isNew={state.saved && payment.receipt === tourNewPayment.receipt} />
                ))}
            </Table>
        </>
    );
}

function ClientOption() {
    const isHot = useHot('client-option');

    return (
        <div className="absolute inset-x-0 top-full z-20 mt-1.5 rounded-xl border border-slate-200 bg-white p-1 shadow-lg shadow-slate-900/10 animate-tour-pop">
            <span data-tour="client-option" className={cn('flex items-center justify-between rounded-lg px-2.5 py-2 text-[12.5px] transition', isHot ? 'bg-brand-cyan/10' : 'bg-slate-50')}>
                <span>
                    <span className="font-bold">Brew</span> Corner Café L.L.C.
                </span>
                <span className="text-[11px] text-slate-500">2 open invoices</span>
            </span>
        </div>
    );
}

function InvoiceOption({ invoice, isChecked }) {
    const target = `invoice-${invoice.number}`;
    const isHot = useHot(target);

    return (
        <span
            data-tour={target}
            className={cn(
                'flex items-center gap-3 rounded-xl border border-slate-200 px-3 py-2.5 text-[12.5px] transition duration-200',
                isHot && !isChecked && 'border-slate-300 bg-slate-50',
                isChecked && 'border-brand-cyan bg-brand-cyan/8',
            )}
        >
            <span className={cn('grid size-4 place-items-center rounded border', isChecked ? 'border-brand-cyan bg-brand-cyan text-white' : 'border-slate-300 bg-white')}>
                {isChecked && <Check className="size-3" strokeWidth={3} />}
            </span>
            <span className="flex flex-1 flex-col">
                <span className="font-semibold text-brand-navy">{invoice.number}</span>
                <span className="text-[11px] text-slate-500">
                    {invoice.label} · {invoice.due}
                </span>
            </span>
            {invoice.overdue && <Badge tone="danger">Overdue</Badge>}
            <span className="w-20 text-end font-semibold tabular-nums">{money(invoice.amount)}</span>
        </span>
    );
}

function PaymentForm({ state }) {
    const payment = tourNewPayment;
    const amount = state.invoiceChosen ? payment.amount : 0;

    return (
        <>
            <PageHeader
                crumbs={['Payments', 'Payments received', 'New']}
                title="Record payment"
                description="Apply it to the client’s open invoices: they are marked paid at once."
                actions={
                    <>
                        <TourButton>Cancel</TourButton>
                        <TourButton target="save-payment" variant="navy" icon={Check}>
                            Save payment
                        </TourButton>
                    </>
                }
            />
            <div className="grid grid-cols-[minmax(0,1fr)_280px] items-start gap-4">
                <div className="flex flex-col gap-3">
                    <Card className="flex flex-col gap-3">
                        <CardHeading title="Payment" description="Who paid, how, and when." />
                        <div className="grid grid-cols-[minmax(0,1fr)_180px] gap-3">
                            <div className="relative">
                                <Field target="pay-client" label="Client" icon={Building2} focused={state.clientQuery !== undefined && !state.client} placeholder="Search clients…">
                                    {state.client ? payment.client : state.clientQuery !== undefined && <Typed text={state.clientQuery} caret />}
                                </Field>
                                {state.clientQuery && !state.client && <ClientOption />}
                            </div>
                            <Field label="Received on" icon={CalendarDays}>
                                {payment.date}
                            </Field>
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <span className="text-[11.5px] font-medium text-slate-600">Method</span>
                            <Segmented
                                targetPrefix="method"
                                value={state.method ?? 'cash'}
                                options={Object.entries(methods).map(([value, method]) => ({ value, label: method.label, icon: method.icon }))}
                            />
                        </div>
                        <div className="grid grid-cols-[minmax(0,1fr)_180px] gap-3">
                            <Field target="pay-reference" label="Transfer reference" icon={Hash} focused={state.reference !== undefined && !state.saved} placeholder="From the bank’s advice">
                                {state.reference !== undefined && <Typed text={state.reference} caret={!state.saved} />}
                            </Field>
                            <Field label="Amount" icon={Banknote}>
                                {amount ? (
                                    <span key={amount} className="font-semibold animate-tour-value">
                                        {money(amount, true)}
                                    </span>
                                ) : (
                                    <span className="text-slate-400">AED 0.00</span>
                                )}
                            </Field>
                        </div>
                    </Card>

                    <Card className="flex flex-col gap-3">
                        <CardHeading title="Open invoices" description="Tick the invoices this payment settles." />
                        {state.client ? (
                            <div className="flex flex-col gap-2 animate-tour-page">
                                {payment.invoices.map((invoice, index) => (
                                    <InvoiceOption key={invoice.number} invoice={invoice} isChecked={state.invoiceChosen && index === 0} />
                                ))}
                            </div>
                        ) : (
                            <p className="rounded-xl border border-dashed border-slate-200 py-6 text-center text-[12px] text-slate-400">Choose a client to see their open invoices.</p>
                        )}
                    </Card>
                </div>

                <Card className="flex flex-col gap-3">
                    <CardHeading title="Receipt" description="Numbered when you save." />
                    <div className="rounded-xl bg-brand-mist p-3 ring-1 ring-brand-cyan/15">
                        <p className="text-[11px] font-medium text-brand-ink">{payment.receipt}</p>
                        <p key={amount} className="mt-0.5 w-fit rounded-md text-[22px] font-bold tracking-tight text-brand-navy tabular-nums animate-tour-value">
                            {money(amount, true)}
                        </p>
                        <p className="text-[11px] text-slate-500">{state.client ? payment.client : 'No client yet'}</p>
                    </div>
                    <div className="flex flex-col divide-y divide-slate-100 text-[12px]">
                        <span className="flex justify-between py-2">
                            <span className="text-slate-500">Applied to</span>
                            <span className="font-semibold">{state.invoiceChosen ? '1 invoice' : '—'}</span>
                        </span>
                        <span className="flex justify-between py-2">
                            <span className="text-slate-500">Left on account</span>
                            <span className="font-semibold">{money(0)}</span>
                        </span>
                        <span className="flex justify-between py-2">
                            <span className="text-slate-500">Method</span>
                            <span className="font-semibold">{methods[state.method ?? 'cash'].label}</span>
                        </span>
                    </div>
                </Card>
            </div>
        </>
    );
}

function PaymentsScreen({ state, host }) {
    const isForm = state.page === 'form';

    return (
        <AppFrame
            host={host}
            path={isForm ? '/payments/create' : '/payments'}
            active="Payments"
            activeChild="Payments received"
            toast={state.saved && <Toast title={`Payment ${tourNewPayment.receipt} recorded`} description={`${tourNewPayment.invoices[0].number} is now paid in full.`} />}
        >
            {isForm ? <PaymentForm state={state} /> : <PaymentsList state={state} />}
        </AppFrame>
    );
}

export default {
    id: 'payments',
    label: 'Payments',
    icon: HandCoins,
    description:
        'The payments received list, then a new payment: the cursor picks a café client, ticks its overdue October invoice, chooses bank transfer and types the reference, then saves. The new receipt tops the list and the month’s figures update.',
    steps: [
        { hold: 1200 },
        { to: 'record-payment', click: true, set: { page: 'form' }, hold: 800 },
        { to: 'pay-client', click: true, set: { clientQuery: 'Brew' }, hold: 900 },
        { to: 'client-option', click: true, set: { client: true }, hold: 700 },
        { to: `invoice-${tourNewPayment.invoices[0].number}`, click: true, set: { invoiceChosen: true }, hold: 700, note: 'Overdue invoices are flagged as you pick them' },
        { to: 'method-transfer', click: true, set: { method: 'transfer' }, hold: 500 },
        { to: 'pay-reference', click: true, set: { reference: tourNewPayment.reference }, hold: 1200 },
        { to: 'save-payment', click: true, set: { page: 'list', saved: true }, hold: 3000, note: 'The receipt is numbered and the month’s figures move' },
    ],
    Screen: PaymentsScreen,
};
