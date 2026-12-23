import { tourChat, tourTeam } from '@/lib/demo-tour';
import { cn } from '@/lib/utils';
import { AirVent, Building2, Check, CheckCheck, ChevronLeft, FileText, MessagesSquare, Minus, Paperclip, Search, SendHorizontal, Smile, X } from 'lucide-react';
import { AppFrame } from '../AppFrame';
import { Typed, useHot } from '../Stage';
import { Dashboard } from './DashboardScene';

function Avatar({ person, size = 'size-9', presence }) {
    return (
        <span className={cn('relative grid shrink-0 place-items-center rounded-full bg-linear-to-br text-[11px] font-bold text-white', size, person.tone)}>
            {person.initials}
            {presence && (
                <span className={cn('absolute -end-0.5 -bottom-0.5 size-3 rounded-full ring-2 ring-white', presence === 'online' ? 'bg-emerald-500' : 'bg-amber-400')} />
            )}
        </span>
    );
}

function Unread({ count }) {
    return <span className="grid h-5 min-w-5 place-items-center rounded-full bg-brand-cyan px-1.5 text-[10.5px] font-bold text-white">{count}</span>;
}

function Conversation({ target, avatar, title, subtitle, time, unread, isBold }) {
    const isHot = useHot(target);

    return (
        <span data-tour={target} className={cn('flex items-center gap-3 rounded-xl px-2.5 py-2 transition duration-200', isHot && 'bg-slate-100')}>
            {avatar}
            <span className="flex min-w-0 flex-1 flex-col">
                <span className="flex items-center justify-between gap-2">
                    <span className="truncate text-[12.5px] font-semibold text-slate-900">{title}</span>
                    <span className="shrink-0 text-[10.5px] text-slate-400">{time}</span>
                </span>
                <span className="flex items-center justify-between gap-2">
                    <span className={cn('truncate text-[11.5px]', isBold ? 'font-medium text-slate-800' : 'text-slate-500')}>{subtitle}</span>
                    {unread > 0 && <Unread count={unread} />}
                </span>
            </span>
        </span>
    );
}

function Inbox({ state }) {
    const { joseph, fatima, mariam, vikram } = tourTeam;

    return (
        <>
            <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-3">
                <span className="flex flex-1 flex-col">
                    <span className="text-[14px] font-bold text-brand-navy">Team chat</span>
                    <span className="flex items-center gap-1.5 text-[11px] text-slate-500">
                        <span className="size-1.5 rounded-full bg-emerald-500" />5 online now
                    </span>
                </span>
                <Minus className="size-4 text-slate-400" />
                <X className="size-4 text-slate-400" />
            </div>
            <div className="flex flex-col gap-2.5 px-3 pt-3">
                <span className="flex h-8 items-center gap-2 rounded-lg bg-slate-100 px-2.5 text-[11.5px] text-slate-400">
                    <Search className="size-3.5" />
                    Search people and messages
                </span>
                <span className="flex gap-1.5 text-[11px] font-semibold">
                    <span className="rounded-full bg-brand-navy px-2.5 py-1 text-white">All</span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-600">Unread</span>
                </span>
            </div>
            <div key={state.seen ? 'seen' : 'new'} className="flex flex-col gap-0.5 p-2 animate-tour-page">
                <Conversation
                    target="convo-room"
                    avatar={
                        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-gradient text-white">
                            <Building2 className="size-4" />
                        </span>
                    }
                    title="Company room"
                    subtitle="Vikram: Water tank cleaning at Al Quoz moved…"
                    time="09:12"
                    unread={3}
                    isBold
                />
                <Conversation
                    target="convo-joseph"
                    avatar={<Avatar person={joseph} presence="away" />}
                    title={joseph.name}
                    subtitle={state.seen ? `Joseph: ${tourChat.answer}` : 'Photo attached'}
                    time={state.seen ? 'Now' : '07:49'}
                    unread={state.seen ? 0 : 2}
                    isBold={!state.seen}
                />
                <Conversation
                    target="convo-fatima"
                    avatar={<Avatar person={fatima} presence="online" />}
                    title={fatima.name}
                    subtitle="Al Marsa opened our lease proposal 3 times"
                    time="10:02"
                    unread={0}
                />
                <Conversation target="convo-mariam" avatar={<Avatar person={mariam} presence="online" />} title={mariam.name} subtitle="You: I’ll call FreshFold about the cheque" time="Yesterday" unread={0} />
                <Conversation target="convo-vikram" avatar={<Avatar person={vikram} presence="online" />} title={vikram.name} subtitle="Pest control visit is booked for Monday" time="Yesterday" unread={0} />
            </div>
        </>
    );
}

function ThreadHeader({ avatar, title, subtitle }) {
    const isHot = useHot('chat-back');

    return (
        <div className="flex items-center gap-2.5 border-b border-slate-100 px-3 py-2.5">
            <span data-tour="chat-back" className={cn('grid size-7 place-items-center rounded-lg text-slate-500 transition', isHot && 'bg-slate-100 text-brand-navy')}>
                <ChevronLeft className="size-4" />
            </span>
            {avatar}
            <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-[13px] font-bold text-brand-navy">{title}</span>
                <span className="truncate text-[11px] text-slate-500">{subtitle}</span>
            </span>
            <Minus className="size-4 text-slate-400" />
            <X className="size-4 text-slate-400" />
        </div>
    );
}

function Bubble({ isMine, time, status, children }) {
    const Tick = status === 'sent' ? Check : CheckCheck;

    return (
        <div className={cn('flex flex-col gap-1 animate-tour-page', isMine ? 'items-end' : 'items-start')}>
            <div
                className={cn(
                    'max-w-[85%] rounded-2xl px-3 py-2 text-[12px] leading-snug',
                    isMine ? 'rounded-ee-md bg-brand-navy text-white' : 'rounded-es-md bg-slate-100 text-slate-800',
                )}
            >
                {children}
            </div>
            <span className="flex items-center gap-1 px-1 text-[10px] text-slate-400">
                {time}
                {status && (
                    <span key={status} className={cn('flex items-center gap-0.5 animate-tour-pop', status === 'read' && 'text-brand-cyan')}>
                        <Tick className="size-3" />
                        {status === 'sent' ? 'Sent' : status === 'delivered' ? 'Delivered' : 'Read'}
                    </span>
                )}
            </span>
        </div>
    );
}

function Composer({ draft, placeholder }) {
    const isTyping = Boolean(draft);
    const isFieldHot = useHot('chat-input');
    const isSendHot = useHot('chat-send');

    return (
        <div className="flex items-center gap-2 border-t border-slate-100 px-3 py-2.5">
            <Paperclip className="size-4 text-slate-400" />
            <span
                data-tour="chat-input"
                className={cn(
                    'flex h-9 min-w-0 flex-1 items-center rounded-full border bg-slate-50 px-3 text-[12px] transition duration-200',
                    isTyping || isFieldHot ? 'border-brand-cyan/60 bg-white ring-3 ring-brand-cyan/15' : 'border-slate-200',
                )}
            >
                <span className="min-w-0 truncate">{isTyping ? <Typed text={draft} caret /> : <span className="text-slate-400">{placeholder}</span>}</span>
                <Smile className="ms-auto size-4 shrink-0 text-slate-400" />
            </span>
            <span
                data-tour="chat-send"
                className={cn('grid size-9 shrink-0 place-items-center rounded-full text-white transition duration-200', isTyping ? 'bg-brand-navy' : 'bg-slate-300', isSendHot && 'ring-4 ring-brand-cyan/25')}
            >
                <SendHorizontal className="size-4" />
            </span>
        </div>
    );
}

function JosephThread({ state }) {
    const { joseph } = tourTeam;

    return (
        <>
            <ThreadHeader avatar={<Avatar person={joseph} size="size-8" presence="away" />} title={joseph.name} subtitle={joseph.role} />
            <div className="flex min-h-0 flex-1 flex-col justify-end gap-2.5 overflow-hidden px-3 py-3">
                <p className="self-center rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-medium text-slate-500">Today</p>
                <Bubble time="07:48">Good morning. The AC in room A-102 is not cooling, the residents complained.</Bubble>
                <Bubble time="07:49">
                    <span className="-mx-1 -mt-0.5 block overflow-hidden rounded-xl">
                        <span className="grid h-[96px] w-[210px] place-items-center bg-linear-to-br from-slate-300 via-slate-200 to-sky-100">
                            <AirVent className="size-10 text-slate-500" strokeWidth={1.25} />
                        </span>
                    </span>
                    <span className="mt-1.5 block text-[10.5px] text-slate-500">IMG_2041.jpg · 1.2 MB</span>
                </Bubble>
                {state.sent && (
                    <Bubble isMine time="09:41" status={state.sent}>
                        {tourChat.reply}
                    </Bubble>
                )}
                {state.typing && (
                    <p className="flex items-center gap-1.5 px-1 text-[11px] text-slate-500 animate-tour-page">
                        <span className="flex gap-0.5">
                            {[0, 1, 2].map((dot) => (
                                <span key={dot} className="size-1 rounded-full bg-slate-400 motion-safe:animate-bounce" style={{ animationDelay: `${dot * 120}ms` }} />
                            ))}
                        </span>
                        Joseph is typing…
                    </p>
                )}
                {state.answered && <Bubble time="09:42">{tourChat.answer}</Bubble>}
            </div>
            <Composer draft={state.draft} placeholder="Message Joseph…" />
        </>
    );
}

function CompanyRoom() {
    return (
        <>
            <ThreadHeader
                avatar={
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-gradient text-white">
                        <Building2 className="size-4" />
                    </span>
                }
                title="Company room"
                subtitle="Whole company · 24 members · 5 online"
            />
            <div className="flex min-h-0 flex-1 flex-col justify-end gap-3 overflow-hidden px-3 py-3">
                {tourChat.room.map((message) => {
                    const person = tourTeam[message.from];

                    return (
                        <div key={message.time} className="flex gap-2 animate-tour-page">
                            <Avatar person={person} size="size-7" />
                            <div className="flex min-w-0 flex-col gap-1">
                                <span className="flex items-baseline gap-1.5 text-[11px]">
                                    <span className="font-semibold text-slate-800">{person.name}</span>
                                    <span className="text-slate-400">{message.time}</span>
                                </span>
                                <p className="w-fit rounded-2xl rounded-ss-md bg-slate-100 px-3 py-2 text-[12px] leading-snug text-slate-800">{message.text}</p>
                                {message.file && (
                                    <span className="flex w-fit items-center gap-2 rounded-xl border border-slate-200 px-2.5 py-1.5 text-[11px]">
                                        <FileText className="size-4 text-rose-500" />
                                        <span className="font-medium">{message.file}</span>
                                        <span className="text-slate-400">248 KB</span>
                                    </span>
                                )}
                                {message.reaction && <span className="w-fit rounded-full border border-slate-200 bg-white px-1.5 py-0.5 text-[10.5px]">{message.reaction}</span>}
                            </div>
                        </div>
                    );
                })}
            </div>
            <Composer placeholder="Message everyone…" />
        </>
    );
}

function Launcher({ isOpen }) {
    const isHot = useHot('chat-launcher');

    return (
        <span
            data-tour="chat-launcher"
            className={cn(
                'absolute right-5 bottom-5 z-30 grid size-14 place-items-center rounded-full bg-linear-to-br from-brand-cyan to-brand-navy text-white shadow-lg shadow-brand-navy/30 transition duration-200',
                isHot && 'ring-4 ring-brand-cyan/30',
            )}
        >
            {isOpen ? <X className="size-5" /> : <MessagesSquare className="size-6" />}
            {!isOpen && <span className="absolute -top-0.5 -right-0.5 grid size-5 place-items-center rounded-full bg-gold text-[10.5px] font-bold text-brand-navy ring-2 ring-white">5</span>}
        </span>
    );
}

function ChatWindow({ state }) {
    let view = <Inbox state={state} />;

    if (state.panel === 'joseph') {
        view = <JosephThread state={state} />;
    } else if (state.panel === 'room') {
        view = <CompanyRoom />;
    }

    return (
        <div className="absolute right-5 bottom-[88px] z-30 flex h-[500px] w-[372px] origin-bottom-right flex-col overflow-hidden rounded-2xl bg-white shadow-2xl shadow-brand-navy/20 ring-1 ring-slate-900/10 animate-tour-pop">
            <div key={state.panel} className="flex min-h-0 flex-1 flex-col animate-tour-page">
                {view}
            </div>
        </div>
    );
}

function ChatScreen({ state, host }) {
    return (
        <AppFrame
            host={host}
            path="/dashboard"
            active="Dashboard"
            toast={
                <>
                    {state.panel && <ChatWindow state={state} />}
                    <Launcher isOpen={Boolean(state.panel)} />
                </>
            }
        >
            <Dashboard state={{}} />
        </AppFrame>
    );
}

export default {
    id: 'chat',
    label: 'Team chat',
    icon: MessagesSquare,
    description:
        'The team chat, opened over the dashboard: a camp boss has sent a photo of an air conditioner that is not cooling. The cursor replies, the message is delivered and read, and the camp boss answers. Then it opens the company room, where the whole team shares news and files.',
    steps: [
        { hold: 1100 },
        { to: 'chat-launcher', click: true, set: { panel: 'list' }, hold: 1300, note: 'Chat opens over any page, so no one leaves their work' },
        { to: 'convo-joseph', click: true, set: { panel: 'joseph' }, hold: 1900 },
        { to: 'chat-input', click: true, set: { draft: tourChat.reply }, hold: tourChat.reply.length * 55 + 500 },
        { to: 'chat-send', click: true, set: { draft: '', sent: 'sent' }, hold: 700 },
        { set: { sent: 'delivered' }, hold: 700 },
        { set: { sent: 'read', typing: true }, hold: 1600, note: 'Sent, delivered and read, from the camp to the office' },
        { set: { typing: false, answered: true }, hold: 1700 },
        { to: 'chat-back', click: true, set: { panel: 'list', seen: true }, hold: 900 },
        { to: 'convo-room', click: true, set: { panel: 'room' }, hold: 2800 },
    ],
    poster: 7,
    Screen: ChatScreen,
};
