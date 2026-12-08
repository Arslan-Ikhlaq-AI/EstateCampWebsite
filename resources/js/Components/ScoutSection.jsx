import { DrawnUnderline, Word } from '@/Components/HeroHeadline';
import Reveal from '@/Components/Reveal';
import ScoutMark, { ScoutWordmark } from '@/Components/ScoutMark';
import { useIsOnScreen } from '@/lib/use-is-on-screen';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';

/** How fast a question is written on the notepad, per character. */
const WRITE_MS = 38;

/** How long ECScout reads its records before it answers. */
const READ_MS = 1400;

/** How long each answer shows before the next question, while on screen. */
const ANSWER_MS = 5500;

/**
 * A day of questions a team asks ECScout, in order, and what it answers
 * from a demo company's records. `actions` follow when it has prepared
 * something to approve.
 */
const conversations = [
    {
        time: '8:10 am',
        name: 'Omar',
        role: 'camp manager',
        prompt: 'Which rooms are empty at Al Quoz?',
        reading: 'the rooms at Al Quoz',
        took: '0.6s',
        reply: 'Three rooms are empty at Al Quoz Camp right now.',
        rows: [
            ['Room A-112', 'Block A · sleeps 6'],
            ['Room B-204', 'Block B · sleeps 8'],
            ['Room C-031', 'Block C · sleeps 4'],
        ],
    },
    {
        time: '10:40 am',
        name: 'Mariam',
        role: 'accounts',
        prompt: 'Which cheques are due this week?',
        reading: 'this week’s cheques',
        took: '0.7s',
        reply: 'Four cheques are due this week, AED 96,000 in all.',
        rows: [
            ['Mon · 000412', 'AED 42,500'],
            ['Wed · 000415', 'AED 18,000'],
            ['Thu · 000419', 'AED 21,500'],
            ['Sat · 000423', 'AED 14,000'],
        ],
    },
    {
        time: '1:15 pm',
        name: 'Sara',
        role: 'leasing',
        prompt: 'Renew the client contracts that end soon',
        reading: 'contracts and clients',
        took: '1.1s',
        reply: 'Two contracts end within 30 days. I have prepared their renewals for you to check.',
        rows: [
            ['CTR-2026-0009', 'Al Noor Contracting · 12 rooms'],
            ['CTR-2026-0011', 'Gulf Star Services · 6 rooms'],
        ],
        actions: ['Review and save', 'Not now'],
    },
    {
        time: '4:30 pm',
        name: 'Fatima',
        role: 'finance',
        prompt: 'How did rent collection go last month?',
        reading: 'October’s payments',
        took: '0.9s',
        reply: 'October went well: you collected 94% of the rent due.',
        rows: [
            ['Collected', 'AED 412,500'],
            ['Still due', 'AED 25,500'],
            ['Best camp', 'Al Quoz · 98%'],
        ],
    },
];

const promises = ['Sees only what your permissions open', 'Saves nothing until you approve', 'Works in Claude, ChatGPT or any MCP app'];

function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * A sheet of the notepad, ruled like a notebook: who asked and when, the
 * question in their hand, and, once ECScout has answered, a tick in green
 * ink. A `settled` sheet is drawn finished, without its tick writing in.
 */
function Sheet({ conversation, written, isAnswered, isSettled = false, className, onAnimationEnd }) {
    return (
        <div
            onAnimationEnd={onAnimationEnd}
            className={cn(
                'absolute inset-0 overflow-hidden rounded-md bg-[repeating-linear-gradient(180deg,#fffdf6_0_31px,#dbe6f1_31px_32px)] pt-[69px] ps-14 pe-6 shadow-[0_1px_2px_rgb(15_23_42/0.06),0_24px_50px_-30px_rgb(15_23_42/0.55)] ring-1 ring-slate-900/5',
                className,
            )}
        >
            <span aria-hidden="true" className="absolute inset-y-0 left-10 w-px bg-red-300/80" />
            <p className="font-serif text-[15px] leading-[32px] text-slate-500 italic">
                {conversation.time} · {conversation.name}, {conversation.role}
            </p>
            <p className="font-serif text-[1.75rem] leading-[32px] text-pretty text-blue-900 italic">{written}</p>
            {isAnswered && (
                <p className="mt-8 flex items-center gap-2 font-serif text-xl leading-[32px] text-emerald-700 italic">
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-6">
                        <path
                            d="M2.5 13.5C5 15 7 17.5 8.5 20.5C11.5 13 15.5 7.5 21.5 3"
                            pathLength="1"
                            strokeDasharray="1"
                            stroke="currentColor"
                            strokeWidth="2.25"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className={cn(!isSettled && 'motion-safe:animate-draw')}
                            style={{ animationDuration: '0.5s', animationDelay: '700ms' }}
                        />
                    </svg>
                    <span className={cn(!isSettled && 'motion-safe:animate-word-in')} style={{ animationDelay: '1000ms' }}>
                        sorted in {conversation.took}
                    </span>
                </p>
            )}
        </div>
    );
}

/**
 * The notepad, tilted on the desk, its earlier sheets showing beneath. The
 * sheet for the question being asked is written in; the one before it, if
 * there is one, turns over the top and away.
 */
function Notepad({ conversation, written, isAnswered, previous, onTurned }) {
    return (
        <div className="relative mx-auto h-[19.5rem] w-full max-w-[27rem] -rotate-2">
            <span
                aria-hidden="true"
                className="absolute inset-0 translate-x-2.5 translate-y-2.5 rotate-[2.5deg] rounded-md bg-[#f6f1e2] shadow-[0_24px_44px_-30px_rgb(15_23_42/0.6)] ring-1 ring-slate-900/5"
            />
            <span
                aria-hidden="true"
                className="absolute inset-0 translate-x-1 translate-y-1 rotate-1 rounded-md bg-[#faf6ea] ring-1 ring-slate-900/5"
            />

            <Sheet conversation={conversation} written={written} isAnswered={isAnswered} />
            {previous && (
                <Sheet
                    conversation={previous}
                    written={previous.prompt}
                    isAnswered
                    isSettled
                    className="origin-top motion-safe:animate-page-flip"
                    onAnimationEnd={(event) => event.target === event.currentTarget && onTurned()}
                />
            )}

            <div aria-hidden="true" className="absolute inset-x-8 -top-3 flex justify-between">
                {Array.from({ length: 11 }, (_, index) => (
                    <span key={index} className="relative h-7 w-2">
                        <span className="absolute inset-x-0 top-0 h-5 rounded-full bg-linear-to-b from-slate-300 via-slate-500 to-slate-400 shadow-sm" />
                        <span className="absolute top-4 left-1/2 size-2 -translate-x-1/2 rounded-full bg-slate-700/60" />
                    </span>
                ))}
            </div>
        </div>
    );
}

/** The pen arrow from the notepad to ECScout, drawn in as the question goes across. */
function PenArrow({ isDrawn, turn }) {
    return (
        <div aria-hidden="true" className="hidden text-center lg:block">
            <svg viewBox="0 0 140 80" fill="none" className="mx-auto w-full max-w-[9rem] overflow-visible text-slate-400">
                {isDrawn && (
                    <g key={turn} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path
                            d="M6 56C34 18 90 10 128 34"
                            pathLength="1"
                            strokeDasharray="1"
                            className="motion-safe:animate-draw"
                            style={{ animationDuration: '0.7s', animationDelay: '0ms' }}
                        />
                        <path
                            d="M113 24L129 35L111 42"
                            pathLength="1"
                            strokeDasharray="1"
                            className="motion-safe:animate-draw"
                            style={{ animationDuration: '0.3s', animationDelay: '650ms' }}
                        />
                    </g>
                )}
            </svg>
            <p className={cn('mt-1 font-serif text-lg text-slate-500 italic transition-opacity duration-500', isDrawn ? 'opacity-100' : 'opacity-0')}>
                asks ECScout
            </p>
        </div>
    );
}

/**
 * ECScout's card, framed like the film's: who it is, then, as the question
 * comes in, who is asking, what it is reading, and its answer with the
 * records it found, arriving one by one.
 */
function AnswerCard({ conversation, phase }) {
    return (
        <div className="mx-auto w-full max-w-[27rem] rounded-[1.75rem] bg-white p-2 shadow-[0_1px_2px_rgb(15_23_42/0.05),0_40px_80px_-40px_rgb(30_64_175/0.55)] ring-1 ring-slate-200/80">
            <div className="rounded-[1.35rem] p-4 ring-1 ring-slate-100 sm:p-5">
                <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
                    <span className="flex items-center gap-2.5">
                        <ScoutMark className="size-9 rounded-full" />
                        <span className="leading-tight">
                            <ScoutWordmark withAi className="block font-semibold text-slate-900" />
                            <span className="text-xs text-slate-500">Answers from your live records</span>
                        </span>
                    </span>
                    {phase === 'answered' && (
                        <span className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-700 motion-safe:animate-tour-pop">
                            <Check className="size-3" strokeWidth={3} />
                            {conversation.took}
                        </span>
                    )}
                </div>

                <div className="min-h-[14.5rem] pt-4">
                    {phase === 'writing' && (
                        <p className="flex items-center gap-2 text-sm text-slate-400 motion-safe:animate-tour-toast">
                            {conversation.name} is asking
                            <span aria-hidden="true" className="flex gap-1">
                                {[0, 150, 300].map((delay) => (
                                    <span
                                        key={delay}
                                        className="size-1 rounded-full bg-slate-400 motion-safe:animate-pulse"
                                        style={{ animationDelay: `${delay}ms` }}
                                    />
                                ))}
                            </span>
                        </p>
                    )}

                    {phase === 'reading' && (
                        <div className="motion-safe:animate-tour-toast">
                            <p className="text-sm font-medium text-brand-ink">Reading {conversation.reading}…</p>
                            <div aria-hidden="true" className="mt-4 space-y-3">
                                {[92, 70, 84].map((width) => (
                                    <span
                                        key={width}
                                        className="block h-3 rounded-full bg-[linear-gradient(100deg,var(--color-slate-100)_30%,rgb(28_181_224/0.18)_50%,var(--color-slate-100)_70%)] bg-size-[200%_100%] motion-safe:animate-shimmer motion-safe:[animation-duration:1.4s]"
                                        style={{ width: `${width}%` }}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {phase === 'answered' && (
                        <div>
                            <p className="text-[0.9375rem] text-pretty text-slate-700 motion-safe:animate-tour-toast">{conversation.reply}</p>
                            <ul className="mt-3 divide-y divide-slate-100 rounded-xl ring-1 ring-slate-100">
                                {conversation.rows.map(([label, detail], index) => (
                                    <li
                                        key={label}
                                        className="flex items-center justify-between gap-3 px-3 py-2 text-[0.8125rem] motion-safe:animate-tour-toast"
                                        style={{ animationDelay: `${150 + index * 90}ms` }}
                                    >
                                        <span className="font-medium whitespace-nowrap text-slate-800">{label}</span>
                                        <span className="text-end text-slate-500">{detail}</span>
                                    </li>
                                ))}
                            </ul>
                            {conversation.actions && (
                                <div
                                    aria-hidden="true"
                                    className="mt-3 flex gap-2 motion-safe:animate-tour-toast"
                                    style={{ animationDelay: `${conversation.rows.length * 90 + 250}ms` }}
                                >
                                    <span className="rounded-full bg-brand-royal px-3.5 py-1.5 text-xs font-semibold text-white">
                                        {conversation.actions[0]}
                                    </span>
                                    <span className="rounded-full bg-slate-100 px-3.5 py-1.5 text-xs font-semibold text-slate-600">
                                        {conversation.actions[1]}
                                    </span>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

/**
 * ECScout AI, EstateCamp's assistant, through a working day. A teammate's
 * question is written on the notepad, a pen arrow carries it across, and
 * ECScout reads its records and answers; the question is ticked off and
 * the page turns to the next. Below, the day's timeline, which fills as
 * the day goes on and lets a visitor pick any moment, which stops the
 * turns. Last, the three things to know about how it works.
 */
export default function ScoutSection() {
    const id = useId();
    const stageRef = useRef(null);
    const isOnScreen = useIsOnScreen(stageRef, 0.3);
    const [chosen, setChosen] = useState(0);
    const [previous, setPrevious] = useState(null);
    const [phase, setPhase] = useState('writing');
    const [written, setWritten] = useState(0);
    const [isTurning, setIsTurning] = useState(true);
    const [isHeld, setIsHeld] = useState(false);
    const conversation = conversations[chosen];

    // The question is written in, a character at a time, then goes across to ECScout.
    useEffect(() => {
        if (phase !== 'writing' || !isOnScreen) {
            return undefined;
        }

        if (prefersReducedMotion()) {
            setWritten(conversation.prompt.length);
            setPhase('answered');

            return undefined;
        }

        const isDone = written >= conversation.prompt.length;
        const timer = window.setTimeout(
            () => (isDone ? setPhase('reading') : setWritten(written + 1)),
            isDone ? 400 : written === 0 ? 900 : WRITE_MS,
        );

        return () => window.clearTimeout(timer);
    }, [phase, isOnScreen, written, conversation]);

    useEffect(() => {
        if (phase !== 'reading' || !isOnScreen) {
            return undefined;
        }

        const timer = window.setTimeout(() => setPhase('answered'), READ_MS);

        return () => window.clearTimeout(timer);
    }, [phase, isOnScreen]);

    const play = (index) => {
        if (index === chosen) {
            return;
        }

        setPrevious(prefersReducedMotion() ? null : conversation);
        setChosen(index);
        setWritten(0);
        setPhase('writing');
    };

    const choose = (index) => {
        setIsTurning(false);
        play(index);
    };

    return (
        <section
            id="scout"
            aria-labelledby="scout-title"
            className="relative isolate scroll-mt-24 overflow-hidden bg-linear-to-b from-white via-brand-mist/50 to-white"
        >
            <div
                aria-hidden="true"
                className="absolute top-1/4 -left-56 -z-10 size-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(28_181_224/0.12),transparent)] motion-safe:animate-drift"
            />
            <div
                aria-hidden="true"
                className="absolute -right-40 bottom-1/4 -z-10 size-[36rem] rounded-full bg-[radial-gradient(closest-side,rgb(245_180_21/0.1),transparent)] motion-safe:animate-drift-slow"
            />

            <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
                <Reveal threshold={0.4} className="mx-auto max-w-3xl text-center">
                    <p className="flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.2em] text-brand-ink uppercase motion-safe:animate-word-in">
                        <span aria-hidden="true" className="h-px w-8 bg-linear-to-r from-gold to-gold/0" />
                        <span className="flex items-baseline gap-2">
                            Meet
                            <ScoutWordmark
                                withAi
                                className="font-display text-[0.9375rem] font-bold tracking-[-0.01em] text-brand-navy normal-case"
                            />
                        </span>
                        <span aria-hidden="true" className="h-px w-8 bg-linear-to-l from-gold to-gold/0" />
                    </p>
                    <h2
                        id="scout-title"
                        className="mt-5 font-display text-4xl leading-[1.08] font-extrabold tracking-[-0.035em] text-balance text-brand-navy sm:text-[3.25rem]"
                    >
                        <Word delay={100}>An</Word> <Word delay={160}>assistant</Word> <Word delay={220}>that</Word> <Word delay={280}>knows</Word>{' '}
                        <Word delay={360}>
                            <span className="relative inline-block">
                                <span className="bg-[linear-gradient(100deg,var(--color-brand-blue)_0%,var(--color-brand-cyan)_25%,var(--color-brand-ink)_50%,var(--color-brand-cyan)_75%,var(--color-brand-blue)_100%)] bg-size-[200%_100%] bg-clip-text pe-[0.08em] font-serif text-[1.08em] font-normal tracking-normal text-transparent italic motion-safe:animate-shimmer">
                                    every room
                                </span>
                                <DrawnUnderline id="scout-underline" delay={900} className="-bottom-[0.1em] left-[2%] h-[0.26em] w-[96%]" />
                            </span>
                        </Word>{' '}
                        <Word delay={440}>you</Word> <Word delay={500}>run</Word>
                    </h2>
                    <p
                        className="mx-auto mt-5 max-w-2xl text-lg text-pretty text-slate-600 motion-safe:animate-word-in"
                        style={{ animationDelay: '580ms' }}
                    >
                        Ask the way you would ask a colleague. ECScout reads your live records, answers in seconds, and does the paperwork when you
                        ask.
                    </p>
                </Reveal>

                <div className="scroll-rise">
                    <div
                        ref={stageRef}
                        role="tabpanel"
                        id={`${id}-panel`}
                        aria-labelledby={`${id}-tab-${chosen}`}
                        data-playing={isOnScreen}
                        onPointerEnter={() => setIsHeld(true)}
                        onPointerLeave={() => setIsHeld(false)}
                        className="mt-16 grid items-center gap-10 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_9rem_minmax(0,1fr)] lg:gap-6"
                    >
                        <div className="motion-safe:animate-word-in" style={{ animationDelay: '200ms' }}>
                            <div className="motion-safe:animate-float" style={{ animationDuration: '7s' }}>
                                <Notepad
                                    conversation={conversation}
                                    written={conversation.prompt.slice(0, written)}
                                    isAnswered={phase === 'answered'}
                                    previous={previous}
                                    onTurned={() => setPrevious(null)}
                                />
                            </div>
                        </div>

                        <PenArrow isDrawn={phase !== 'writing'} turn={chosen} />

                        <div className="motion-safe:animate-word-in" style={{ animationDelay: '450ms' }}>
                            <AnswerCard conversation={conversation} phase={phase} />
                        </div>
                    </div>
                </div>

                <div
                    role="tablist"
                    data-playing={isOnScreen}
                    aria-label="A day of questions to ECScout"
                    className="mx-auto mt-16 grid max-w-3xl grid-cols-4 gap-3 sm:gap-6 lg:mt-20"
                >
                    {conversations.map(({ time, name, role }, index) => {
                        const isChosen = index === chosen;
                        const isPast = index < chosen;

                        return (
                            <button
                                key={time}
                                type="button"
                                role="tab"
                                id={`${id}-tab-${index}`}
                                aria-selected={isChosen}
                                aria-controls={`${id}-panel`}
                                onClick={() => choose(index)}
                                className="group relative pt-6 text-start outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                            >
                                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 overflow-hidden rounded-full bg-slate-200">
                                    {isPast && <span className="block size-full bg-brand-royal" />}
                                    {isChosen &&
                                        (isTurning ? (
                                            phase === 'answered' && (
                                                <span
                                                    key={chosen}
                                                    onAnimationEnd={() => play((chosen + 1) % conversations.length)}
                                                    style={{
                                                        animationDuration: `${ANSWER_MS}ms`,
                                                        animationTimingFunction: 'linear',
                                                        animationPlayState: isOnScreen && !isHeld ? 'running' : 'paused',
                                                    }}
                                                    className="block size-full origin-left bg-brand-royal motion-safe:animate-tour-grow"
                                                />
                                            )
                                        ) : (
                                            <span className="block size-full bg-brand-royal" />
                                        ))}
                                </span>
                                <span
                                    aria-hidden="true"
                                    className={cn(
                                        'absolute top-0 left-0 size-3 -translate-y-1/2 rounded-full ring-4 ring-white transition-colors duration-300',
                                        isChosen || isPast ? 'bg-brand-royal' : 'bg-slate-300 group-hover:bg-slate-400',
                                    )}
                                />
                                <span
                                    className={cn(
                                        'block text-sm font-semibold tabular-nums transition-colors sm:text-base',
                                        isChosen ? 'text-brand-navy' : 'text-slate-500 group-hover:text-brand-navy',
                                    )}
                                >
                                    {time}
                                </span>
                                <span className="mt-0.5 block text-xs text-slate-500 sm:text-sm">
                                    {name}, {role}
                                </span>
                            </button>
                        );
                    })}
                </div>

                <Reveal as="ul" threshold={0.5} className="mx-auto mt-14 flex max-w-5xl flex-wrap justify-center gap-x-8 gap-y-3">
                    {promises.map((promise, index) => (
                        <li
                            key={promise}
                            className="flex items-center gap-2 text-slate-600 motion-safe:animate-word-in"
                            style={{ animationDelay: `${index * 140}ms` }}
                        >
                            <span className="grid size-5 place-items-center rounded-full bg-emerald-500/12 text-emerald-700">
                                <Check className="size-3" strokeWidth={3} />
                            </span>
                            {promise}
                        </li>
                    ))}
                </Reveal>
            </div>
        </section>
    );
}
