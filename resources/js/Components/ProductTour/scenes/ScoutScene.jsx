import ScoutMark, { ScoutWordmark } from '@/Components/ScoutMark';
import { demoCompany, demoFinance, money } from '@/lib/demo-dashboard';
import { tourNewPayment, tourOverdue, tourScout } from '@/lib/demo-tour';
import { cn } from '@/lib/utils';
import {
    ArrowLeft,
    ArrowUp,
    ChartNoAxesCombined,
    Check,
    CircleCheck,
    FilePlus2,
    Lock,
    MessageCircleQuestion,
    Mic,
    Paperclip,
    PencilLine,
    PlugZap,
    Search,
    ShieldCheck,
    Sparkles,
    SquarePen,
    WalletCards,
} from 'lucide-react';
import { Badge } from '../AppFrame';
import { Typed, useHot } from '../Stage';

const STARTER_LOOKS = {
    Ask: { icon: MessageCircleQuestion, tone: 'bg-brand-cyan/12 text-brand-ink' },
    Create: { icon: FilePlus2, tone: 'bg-violet-500/10 text-violet-700' },
    Analyse: { icon: ChartNoAxesCombined, tone: 'bg-emerald-500/12 text-emerald-700' },
    Check: { icon: WalletCards, tone: 'bg-gold/15 text-gold-ink' },
};

const overdueTotal = tourOverdue.reduce((sum, invoice) => sum + invoice.amount, 0);

/**
 * Text with **bold** parts, as ECScout writes its answers.
 */
function RichText({ text }) {
    return (
        <p className="text-[13px] leading-[1.6] text-slate-700">
            {text.split(/\*\*(.+?)\*\*/g).map((part, index) =>
                index % 2 ? (
                    <strong key={index} className="font-semibold text-slate-900">
                        {part}
                    </strong>
                ) : (
                    part
                ),
            )}
        </p>
    );
}

function History({ active }) {
    return (
        <div className="flex w-[244px] shrink-0 flex-col gap-3 border-e border-slate-200/80 bg-slate-50/80 p-3">
            <span className="flex h-9 items-center justify-center gap-2 rounded-xl bg-brand-navy text-[12.5px] font-semibold text-white shadow-xs">
                <SquarePen className="size-3.5" />
                New chat
            </span>
            <span className="flex h-8 items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 text-[11.5px] text-slate-400">
                <Search className="size-3.5" />
                Search chats
            </span>
            {active && (
                <div className="flex flex-col gap-0.5 animate-tour-page">
                    <p className="px-2 pb-1 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">Now</p>
                    <span className="truncate rounded-lg bg-white px-2 py-1.5 text-[12px] font-semibold text-brand-navy shadow-xs ring-1 ring-slate-200">{active}</span>
                </div>
            )}
            {tourScout.history.map((group) => (
                <div key={group.group} className="flex flex-col gap-0.5">
                    <p className="px-2 pb-1 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">{group.group}</p>
                    {group.titles.map((title) => (
                        <span key={title} className="truncate rounded-lg px-2 py-1.5 text-[12px] text-slate-600">
                            {title}
                        </span>
                    ))}
                </div>
            ))}
        </div>
    );
}

function Composer({ draft, compact }) {
    const isTyping = draft !== undefined && draft !== '';
    const isFieldHot = useHot('composer');
    const isSendHot = useHot('send');

    return (
        <div
            className={cn(
                'flex flex-col gap-2 rounded-2xl border bg-white p-3 shadow-[0_8px_24px_-12px_rgb(0_8_81/0.18)] transition duration-200',
                isTyping || isFieldHot ? 'border-brand-cyan/60 ring-4 ring-brand-cyan/12' : 'border-slate-200',
            )}
        >
            <p data-tour="composer" className={cn('px-1 text-[13px]', compact ? 'min-h-5' : 'min-h-10')}>
                {isTyping ? (
                    <span className="text-slate-800">
                        <Typed text={draft} caret />
                    </span>
                ) : (
                    <span className="text-slate-400">Ask about your camps, or tell ECScout what to do…</span>
                )}
            </p>
            <div className="flex items-center gap-2 text-slate-400">
                <Paperclip className="size-4" />
                <Mic className="size-4" />
                <span className="ms-1 flex h-6 items-center gap-1 rounded-full bg-slate-100 px-2 text-[10.5px] font-semibold text-slate-600">
                    <PlugZap className="size-3 text-brand-ink" />
                    18 tools
                </span>
                <span className="flex h-6 items-center gap-1 rounded-full bg-emerald-500/10 px-2 text-[10.5px] font-semibold text-emerald-700">
                    <ShieldCheck className="size-3" />
                    Asks before changes
                </span>
                <span
                    data-tour="send"
                    className={cn(
                        'ms-auto grid size-8 place-items-center rounded-full text-white transition duration-200',
                        isTyping ? 'bg-brand-navy' : 'bg-slate-300',
                        isSendHot && 'ring-4 ring-brand-cyan/25',
                    )}
                >
                    <ArrowUp className="size-4" />
                </span>
            </div>
        </div>
    );
}

function Welcome({ draft }) {
    return (
        <div className="mx-auto flex h-full w-[640px] flex-col justify-center animate-tour-page">
            <div className="flex flex-col items-center text-center">
                <ScoutMark className="size-14 rounded-2xl shadow-xl shadow-brand-navy/25" />
                <p className="mt-5 text-[30px] leading-tight font-bold tracking-tight text-brand-navy">
                    Good morning,{' '}
                    <span className="bg-linear-to-r from-brand-cyan to-brand-navy bg-clip-text text-transparent">{demoCompany.user.firstName}</span>
                </p>
                <p className="mt-2 max-w-[520px] text-[13.5px] text-slate-500">
                    What can I do for {demoCompany.name} today? Ask about your properties, contracts and money, or ask me to do the paperwork.
                </p>
            </div>
            <div className="mt-7">
                <Composer draft={draft} />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
                {tourScout.starters.map((starter) => {
                    const { icon: Icon, tone } = STARTER_LOOKS[starter.label];

                    return (
                        <span key={starter.label} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-xs">
                            <span className={cn('grid size-8 shrink-0 place-items-center rounded-lg', tone)}>
                                <Icon className="size-4" />
                            </span>
                            <span className="flex flex-col">
                                <span className="text-[12px] font-semibold text-brand-navy">{starter.label}</span>
                                <span className="text-[11.5px] leading-snug text-slate-500">{starter.prompt}</span>
                            </span>
                        </span>
                    );
                })}
            </div>
        </div>
    );
}

function Question({ text }) {
    return (
        <div className="flex justify-end animate-tour-page">
            <p className="max-w-[78%] rounded-3xl rounded-ee-lg bg-brand-cyan/10 px-4 py-2.5 text-[13px] text-slate-800 ring-1 ring-brand-cyan/15">{text}</p>
        </div>
    );
}

function ToolsUsed({ count, seconds }) {
    return (
        <span className="flex h-8 w-fit items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-[11.5px] text-slate-500">
            <span className="grid size-5 place-items-center rounded-md bg-emerald-500/12 text-emerald-700">
                <Check className="size-3.5" />
            </span>
            Used {count} tools · {seconds}s
        </span>
    );
}

function Answer({ children }) {
    return (
        <div className="flex gap-3.5 animate-tour-page">
            <ScoutMark className="mt-0.5 size-8 rounded-lg" />
            <div className="flex min-w-0 flex-1 flex-col gap-3">{children}</div>
        </div>
    );
}

function Thinking() {
    return (
        <div className="flex gap-3.5 animate-tour-page">
            <ScoutMark className="mt-0.5 size-8 rounded-lg motion-safe:animate-pulse" />
            <div className="flex flex-1 flex-col gap-2.5 pt-1">
                <p className="flex items-center gap-2 text-[12.5px] font-medium text-brand-ink">
                    <PlugZap className="size-4" />
                    ECScout is reading your records…
                </p>
                <span className="h-2.5 w-11/12 rounded-full bg-slate-100 motion-safe:animate-pulse" />
                <span className="h-2.5 w-3/4 rounded-full bg-slate-100 motion-safe:animate-pulse" />
                <span className="h-2.5 w-1/2 rounded-full bg-slate-100 motion-safe:animate-pulse" />
            </div>
        </div>
    );
}

function OverdueAnswer() {
    const [first] = tourOverdue;

    return (
        <Answer>
            <ToolsUsed count={2} seconds="1.2" />
            <RichText
                text={`**${tourOverdue.length} invoices** are overdue, **${money(overdueTotal)}** in all. **FreshFold Laundry** owes the most: ${money(first.amount)} since its cheque bounced ${first.daysLate} days ago.`}
            />
            <div className="grid grid-cols-3 gap-2">
                {[
                    ['Overdue invoices', tourOverdue.length],
                    ['Amount overdue', money(overdueTotal)],
                    ['Oldest', `${first.daysLate} days`],
                ].map(([label, value], index) => (
                    <div key={label} className="rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-xs">
                        <p className="text-[10.5px] font-medium text-slate-500">{label}</p>
                        <p className={cn('text-[16px] font-bold tracking-tight text-brand-navy tabular-nums', index === 1 && 'text-brand-ink')}>{value}</p>
                    </div>
                ))}
            </div>
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <div className="grid h-7 grid-cols-[110px_minmax(0,1fr)_70px_96px] items-center gap-3 bg-brand-cyan/6 px-3 text-[10.5px] font-semibold text-slate-500">
                    <span>Invoice</span>
                    <span>Client</span>
                    <span className="text-end">Late</span>
                    <span className="text-end">Amount</span>
                </div>
                {tourOverdue.map((invoice) => (
                    <div key={invoice.number} className="grid h-[30px] grid-cols-[110px_minmax(0,1fr)_70px_96px] items-center gap-3 border-t border-slate-100 px-3 text-[11.5px]">
                        <span className="font-medium text-brand-navy">{invoice.number}</span>
                        <span className="flex min-w-0 items-center gap-2">
                            <span className="truncate">{invoice.client}</span>
                            {invoice.note && (
                                <Badge tone={invoice.note === 'Cheque bounced' ? 'danger' : 'warning'} className="h-[18px] text-[10px]">
                                    {invoice.note}
                                </Badge>
                            )}
                        </span>
                        <span className="text-end text-slate-500 tabular-nums">{invoice.daysLate} days</span>
                        <span className="text-end font-semibold tabular-nums">{money(invoice.amount)}</span>
                    </div>
                ))}
            </div>
        </Answer>
    );
}

function PaymentRecord({ approved }) {
    const isApproveHot = useHot('approve');
    const payment = tourNewPayment;

    return (
        <div className={cn('overflow-hidden rounded-2xl border bg-white shadow-xs transition duration-300', approved ? 'border-emerald-500/40' : 'border-gold/50')}>
            <div className={cn('flex items-center justify-between gap-3 px-4 py-2.5', approved ? 'bg-emerald-500/8' : 'bg-gold/10')}>
                <span className="flex items-center gap-2.5">
                    <span className={cn('grid size-8 place-items-center rounded-lg', approved ? 'bg-emerald-500/15 text-emerald-700' : 'bg-gold/20 text-gold-ink')}>
                        {approved ? <CircleCheck className="size-4" /> : <WalletCards className="size-4" />}
                    </span>
                    <span className="flex flex-col">
                        <span className="text-[13px] font-semibold text-brand-navy">{approved ? `${payment.receipt} saved` : `Payment ${payment.receipt}`}</span>
                        <span className="text-[11px] text-slate-500">Brew Corner Café L.L.C. · Bank transfer</span>
                    </span>
                </span>
                <Badge key={approved ? 'saved' : 'waiting'} tone={approved ? 'success' : 'gold'} className="animate-tour-pop">
                    {approved ? 'Approved' : 'Waiting for your OK'}
                </Badge>
            </div>
            <dl className="grid grid-cols-4 gap-3 border-t border-slate-100 px-4 py-3 text-[11.5px]">
                {[
                    ['Amount', money(payment.amount)],
                    ['Received', payment.date],
                    ['Reference', payment.reference],
                    ['Settles', payment.invoices[0].number],
                ].map(([label, value]) => (
                    <div key={label} className="flex flex-col gap-0.5">
                        <dt className="text-slate-500">{label}</dt>
                        <dd className="font-semibold text-slate-800 tabular-nums">{value}</dd>
                    </div>
                ))}
            </dl>
            {!approved && (
                <div className="flex items-center gap-2 border-t border-slate-100 px-4 py-2.5">
                    <span
                        data-tour="approve"
                        className={cn(
                            'flex h-8 items-center gap-1.5 rounded-lg bg-brand-navy px-3 text-[12px] font-semibold text-white transition duration-200',
                            isApproveHot && 'bg-brand-navy/85 ring-4 ring-brand-cyan/25',
                        )}
                    >
                        <Check className="size-3.5" />
                        Approve &amp; save
                    </span>
                    <span className="flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-[12px] font-medium text-slate-600">
                        <PencilLine className="size-3.5" />
                        Change something
                    </span>
                    <span className="ms-auto flex items-center gap-1.5 text-[11px] text-slate-500">
                        <Lock className="size-3" />
                        Nothing is saved until you approve it
                    </span>
                </div>
            )}
        </div>
    );
}

function PaymentAnswer({ approved }) {
    return (
        <Answer>
            <ToolsUsed count={2} seconds="0.9" />
            <RichText text="I found the café’s open October invoice and matched the transfer to it. Check the payment before I save it." />
            <PaymentRecord approved={approved} />
            {approved && (
                <div className="animate-tour-page">
                    <RichText text={`Saved. INV-2026-0031 is paid, and overdue is down to **${money(demoFinance.overdue.amount - tourNewPayment.amount)}**.`} />
                </div>
            )}
        </Answer>
    );
}

function Chat({ state }) {
    const [first, second] = tourScout.questions;

    return (
        <div className="flex h-full flex-col">
            <div className="flex min-h-0 flex-1 flex-col justify-end gap-5 overflow-hidden px-10 pt-6 pb-4">
                <Question text={first} />
                {state.answered >= 1 && <OverdueAnswer />}
                {state.asked >= 2 && <Question text={second} />}
                {state.answered >= 2 && <PaymentAnswer approved={state.approved} />}
                {state.thinking && <Thinking />}
            </div>
            <div className="shrink-0 px-10 pb-3">
                <Composer draft={state.draft} compact />
                <p className="mt-2 text-center text-[10.5px] text-slate-400">ECScout can make mistakes. Check figures before you act on them.</p>
            </div>
        </div>
    );
}

function ScoutScreen({ state, host }) {
    const isChatting = state.asked >= 1;

    return (
        <div className="flex h-full flex-col overflow-hidden bg-white text-start text-slate-900">
            <div className="flex h-[38px] shrink-0 items-center gap-3 border-b border-slate-200 bg-slate-100 px-4">
                <div className="flex w-14 gap-1.5">
                    <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                    <span className="size-2.5 rounded-full bg-[#febc2e]" />
                    <span className="size-2.5 rounded-full bg-[#28c840]" />
                </div>
                <div className="mx-auto flex h-6 w-[440px] items-center justify-center gap-1.5 rounded-md bg-white text-[11.5px] text-slate-500 ring-1 ring-slate-200">
                    <Lock className="size-3" />
                    {host}
                    <span className="-ms-1.5 text-slate-800">/assistant</span>
                </div>
                <span className="w-14" />
            </div>
            <div className="flex min-h-0 flex-1">
                <History active={isChatting ? 'Overdue invoices' : null} />
                <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex h-[56px] shrink-0 items-center gap-3 border-b border-slate-200/80 px-5">
                        <span className="flex h-8 items-center gap-1.5 rounded-full bg-brand-gradient px-3 text-[12px] font-semibold text-white shadow-sm">
                            <ArrowLeft className="size-3.5" />
                            Back to the app
                        </span>
                        <span className="h-6 w-px bg-slate-200" />
                        <ScoutMark className="size-7 rounded-lg" />
                        <span className="text-[14px] font-semibold text-brand-navy">{isChatting ? 'Overdue invoices' : <ScoutWordmark withAi />}</span>
                        <span className="ms-auto flex h-8 items-center gap-2 rounded-lg border border-slate-200 px-3 text-[11.5px] font-medium text-slate-600">
                            <span className="size-2 rounded-full bg-emerald-500 ring-3 ring-emerald-500/20" />
                            MCP server connected
                        </span>
                    </div>
                    <div className="min-h-0 flex-1 bg-linear-to-b from-white to-slate-50/60">{isChatting ? <Chat state={state} /> : <Welcome draft={state.draft} />}</div>
                </div>
            </div>
        </div>
    );
}

const [firstQuestion, secondQuestion] = tourScout.questions;

/** Long enough for `text` to type itself out, and a moment to read it. */
const typingHold = (text) => text.length * 55 + 500;

export default {
    id: 'scout',
    label: 'ECScout AI',
    icon: Sparkles,
    description:
        'ECScout AI, the assistant: the cursor asks which invoices are overdue, and ECScout answers from the company’s records with totals and a table. Then it is asked to record a bank transfer; ECScout prepares the payment and waits, and the cursor approves it.',
    steps: [
        { hold: 1300, note: 'ECScout works through your company’s own MCP server' },
        { to: 'composer', click: true, set: { draft: firstQuestion }, hold: typingHold(firstQuestion) },
        { to: 'send', click: true, set: { asked: 1, draft: '', thinking: true }, hold: 1500, note: 'It reads only what your permissions open' },
        { set: { thinking: false, answered: 1 }, hold: 4200 },
        { to: 'composer', click: true, set: { draft: secondQuestion }, hold: typingHold(secondQuestion) },
        { to: 'send', click: true, set: { asked: 2, draft: '', thinking: true }, hold: 1300 },
        { set: { thinking: false, answered: 2 }, hold: 2300, note: 'Nothing is saved until you approve it' },
        { to: 'approve', click: true, set: { approved: true }, hold: 3200 },
    ],
    poster: 6,
    Screen: ScoutScreen,
};
