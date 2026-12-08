import { Word } from '@/Components/HeroHeadline';
import Reveal from '@/Components/Reveal';
import ScoutMark, { ScoutWordmark } from '@/Components/ScoutMark';
import { useIsOnScreen } from '@/lib/use-is-on-screen';
import { cn } from '@/lib/utils';
import { ArrowUp, Check, PlugZap, ShieldCheck, UserRoundCheck } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';

/** How fast a question types itself into ECScout, per character. */
const TYPE_MS = 34;

/** How long ECScout scouts its records before it answers. */
const SCAN_MS = 1700;

/** How long each answer shows before the next question, while on screen. */
const ANSWER_MS = 5500;

/** One turn of the radar's sweep, in seconds; the blips flare in step with it (see `radar-blip` in app.css). */
const SWEEP_S = 6;

/**
 * Records on the radar, as [x, y] in percent of the stage. The dish is the
 * circle 44% across from the middle.
 */
const blips = [
    [62, 21],
    [71, 30],
    [81, 45],
    [74, 59],
    [66, 71],
    [55, 81],
    [44, 85],
    [29, 77],
    [21, 63],
    [17, 50],
    [23, 35],
    [34, 24],
    [47, 31],
    [57, 38],
    [65, 51],
    [52, 63],
    [39, 58],
    [31, 45],
    [44, 43],
    [58, 55],
    [72, 40],
    [28, 30],
    [41, 73],
    [86, 56],
];

/** Where the sweep passes a point, in degrees clockwise from twelve o'clock. */
function angleOf(x, y) {
    return ((Math.atan2(x - 50, 50 - y) * 180) / Math.PI + 360) % 360;
}

/**
 * What a team asks ECScout, and what it finds in a demo company's records.
 * `found` are the records it locks onto on the radar, each labelled on the
 * `side` where the label stays clear of the answer; `actions` follow when
 * it has prepared something to approve.
 */
const conversations = [
    {
        prompt: 'Which rooms are empty at Al Quoz?',
        scope: 'rooms at Al Quoz',
        took: '0.6s',
        reply: 'Three rooms are empty at Al Quoz Camp right now.',
        rows: [
            ['Room A-112', 'Block A · sleeps 6'],
            ['Room B-204', 'Block B · sleeps 8'],
            ['Room C-031', 'Block C · sleeps 4'],
        ],
        found: [
            { x: 26, y: 40, label: 'A-112', side: 'right' },
            { x: 63, y: 25, label: 'B-204', side: 'right' },
            { x: 27, y: 66, label: 'C-031', side: 'left' },
        ],
    },
    {
        prompt: 'Renew the client contracts that end soon',
        scope: 'contracts and clients',
        took: '1.1s',
        reply: 'Two contracts end within 30 days. I have prepared their renewals for you to check.',
        rows: [
            ['CTR-2026-0009', 'Al Noor Contracting · 12 rooms'],
            ['CTR-2026-0011', 'Gulf Star Services · 6 rooms'],
        ],
        actions: ['Review and save', 'Not now'],
        found: [
            { x: 70, y: 33, label: 'CTR-2026-0009', side: 'left' },
            { x: 25, y: 60, label: 'CTR-2026-0011', side: 'left' },
        ],
    },
    {
        prompt: 'How did rent collection go last month?',
        scope: 'October’s payments',
        took: '0.9s',
        reply: 'October went well: you collected 94% of the rent due.',
        rows: [
            ['Collected', 'AED 412,500'],
            ['Still due', 'AED 25,500'],
            ['Best camp', 'Al Quoz · 98%'],
        ],
        found: [
            { x: 38, y: 27, label: 'Al Quoz · 98%', side: 'right' },
            { x: 76, y: 44, label: 'Jebel Ali · 93%', side: 'left' },
            { x: 26, y: 69, label: 'Sonapur · 91%', side: 'left' },
        ],
    },
    {
        prompt: 'Which cheques are due this week?',
        scope: 'cheques',
        took: '0.7s',
        reply: 'Four cheques are due this week, AED 96,000 in all.',
        rows: [
            ['Mon · 000412', 'AED 42,500'],
            ['Wed · 000415', 'AED 18,000'],
            ['Thu · 000419', 'AED 21,500'],
            ['Sat · 000423', 'AED 14,000'],
        ],
        found: [
            { x: 58, y: 23, label: 'Mon · 000412', side: 'right' },
            { x: 79, y: 37, label: 'Wed · 000415', side: 'left' },
            { x: 22, y: 46, label: 'Thu · 000419', side: 'right' },
            { x: 27, y: 71, label: 'Sat · 000423', side: 'left' },
        ],
    },
];

const assurances = [
    { icon: UserRoundCheck, title: 'Works as you', text: 'ECScout sees only the camps and pages your permissions open.' },
    { icon: ShieldCheck, title: 'Asks before it acts', text: 'It prepares contracts and payments, and saves nothing until you approve.' },
    {
        icon: PlugZap,
        title: 'Your own MCP server',
        text: 'Every company gets its own. Connect Claude, ChatGPT or any MCP app, with the same permissions.',
    },
];

/**
 * The lights drifting across the section, each a soft glow of colour on its
 * own path and beat, like a sky at dusk: magenta, lavender, coral, amber,
 * violet and orange.
 */
const lights = [
    { className: '-top-72 -left-56 size-[62rem] bg-[radial-gradient(closest-side,rgb(219_39_119/0.42),transparent)]', duration: 15, delay: 0 },
    { className: '-top-48 left-[38%] size-[52rem] bg-[radial-gradient(closest-side,rgb(196_181_253/0.3),transparent)]', duration: 20, delay: -8 },
    { className: 'top-[8%] -right-72 size-[64rem] bg-[radial-gradient(closest-side,rgb(251_113_133/0.5),transparent)]', duration: 19, delay: -6 },
    { className: 'top-[34%] left-[26%] size-[44rem] bg-[radial-gradient(closest-side,rgb(251_191_36/0.22),transparent)]', duration: 24, delay: -14 },
    { className: '-bottom-96 left-[8%] size-[58rem] bg-[radial-gradient(closest-side,rgb(139_92_246/0.38),transparent)]', duration: 22, delay: -11 },
    { className: '-right-24 -bottom-72 size-[48rem] bg-[radial-gradient(closest-side,rgb(249_115_22/0.38),transparent)]', duration: 17, delay: -4 },
];

function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * The section's backdrop: deep plum, with colour drifting across it, and a
 * shade behind the words so they stay easy to read. It plays only while on
 * screen.
 */
function Aurora() {
    return (
        <Reveal
            aria-hidden="true"
            threshold={0}
            className="absolute inset-0 -z-10 overflow-hidden bg-linear-to-br from-[#1c0a2b] via-[#2e0e38] to-[#43112f]"
        >
            {lights.map(({ className, duration, delay }) => (
                <span
                    key={className}
                    className={cn('absolute rounded-full will-change-transform motion-safe:animate-aurora', className)}
                    style={{ animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
                />
            ))}
            <span className="absolute inset-0 bg-[radial-gradient(ellipse_at_22%_38%,rgb(20_6_28/0.55),transparent_55%)]" />
        </Reveal>
    );
}

/** The lights circling the rim of the radar: how long a lap takes, and which way. */
const orbits = [
    { duration: 14, isReversed: false, className: 'size-2.5 bg-gold shadow-[0_0_14px_4px_rgb(245_180_21/0.7)]' },
    { duration: 22, isReversed: true, className: 'size-2 bg-rose-300 shadow-[0_0_12px_4px_rgb(253_164_175/0.8)]' },
];

/**
 * The radar: a dish of rings with a sweep turning over it, every record a
 * blip that flares as the sweep passes, and lights circling its rim. It
 * arrives turning and growing out of a blur, its rings rippling out and
 * its records lighting one by one. ECScout sits at the middle; while it
 * scouts, it pulses, and once it answers, the records it found lock on in
 * gold, each with a line from the middle and its label.
 */
function Radar({ conversation, phase, turn }) {
    const isScouting = phase === 'scouting';
    const isAnswered = phase === 'answered';

    return (
        <div aria-hidden="true" className="relative aspect-square w-full lg:absolute lg:inset-0">
            <span className="absolute inset-[1.5%] motion-safe:animate-ring-in" style={{ animationDelay: '150ms' }}>
                <span
                    className="absolute inset-0 rounded-full border border-dashed border-white/20 motion-safe:animate-spin"
                    style={{ animationDuration: '60s' }}
                />
            </span>

            <div
                className="absolute inset-[6%] overflow-hidden rounded-full bg-[radial-gradient(circle,rgb(251_113_133/0.22),rgb(28_8_36/0.74)_58%,rgb(28_8_36/0.56)_72%)] shadow-[0_0_90px_-10px_rgb(251_113_133/0.5)] ring-1 ring-white/20 motion-safe:animate-radar-in"
                style={{ animationDelay: '100ms' }}
            >
                {['inset-[12.5%]', 'inset-1/4', 'inset-[37.5%]'].map((inset, index) => (
                    <span
                        key={inset}
                        className={cn('absolute rounded-full ring-1 ring-white/10 motion-safe:animate-ring-in', inset)}
                        style={{ animationDelay: `${900 - index * 180}ms` }}
                    />
                ))}
                <span className="absolute inset-y-0 left-1/2 w-px bg-white/[0.08]" />
                <span className="absolute inset-x-0 top-1/2 h-px bg-white/[0.08]" />
                <div className="absolute inset-0 motion-safe:animate-spin" style={{ animationDuration: `${SWEEP_S}s` }}>
                    <span className="absolute inset-0 rounded-full bg-[conic-gradient(transparent_0deg,transparent_240deg,rgb(253_164_175/0.06)_285deg,rgb(253_164_175/0.45)_359deg,transparent_360deg)]" />
                    <span className="absolute bottom-1/2 left-1/2 h-1/2 w-0.5 -translate-x-1/2 bg-linear-to-t from-rose-300/0 to-rose-200 shadow-[0_0_10px_rgb(253_164_175/0.9)]" />
                </div>
            </div>

            <span className="absolute inset-0 motion-safe:animate-ring-in" style={{ animationDelay: '1000ms' }}>
                {orbits.map(({ duration, isReversed, className }) => (
                    <span
                        key={duration}
                        className="absolute inset-[6%] motion-safe:animate-spin"
                        style={{ animationDuration: `${duration}s`, animationDirection: isReversed ? 'reverse' : 'normal' }}
                    >
                        <span className={cn('absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full', className)} />
                    </span>
                ))}
            </span>

            {blips.map(([x, y], index) => (
                <span
                    key={`${x}-${y}`}
                    className="absolute -translate-x-1/2 -translate-y-1/2 motion-safe:animate-room-in"
                    style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${700 + index * 45}ms` }}
                >
                    <span
                        className="block size-1.5 rounded-full bg-rose-200 opacity-30 shadow-[0_0_8px_rgb(253_164_175/0.9)] motion-safe:animate-radar-blip"
                        style={{ animationDelay: `${(angleOf(x, y) / 360 - 1) * SWEEP_S}s` }}
                    />
                </span>
            ))}

            {isAnswered && (
                <>
                    <svg viewBox="0 0 100 100" fill="none" className="absolute inset-0 size-full">
                        {conversation.found.map(({ x, y }, index) => (
                            <path
                                key={`${turn}-${x}-${y}`}
                                d={`M50 50L${x} ${y}`}
                                pathLength="1"
                                strokeDasharray="1"
                                stroke="#f5b415"
                                strokeOpacity="0.7"
                                strokeWidth="0.3"
                                strokeLinecap="round"
                                className="motion-safe:animate-draw"
                                style={{ animationDuration: '0.5s', animationDelay: `${index * 140}ms` }}
                            />
                        ))}
                    </svg>
                    {conversation.found.map(({ x, y, label, side }, index) => (
                        <span key={`${turn}-${label}`} className="absolute" style={{ left: `${x}%`, top: `${y}%` }}>
                            <span
                                className="absolute size-3.5 -translate-x-1/2 -translate-y-1/2 motion-safe:animate-room-in"
                                style={{ animationDelay: `${index * 140 + 350}ms` }}
                            >
                                <span className="absolute inset-0 rounded-full bg-gold/70 motion-safe:animate-ping" />
                                <span className="absolute inset-0 rounded-full bg-gold shadow-[0_0_16px_rgb(245_180_21/0.95)]" />
                            </span>
                            <span
                                className={cn(
                                    'absolute top-0 -translate-y-1/2 rounded-lg bg-white/15 px-2 py-1 text-xs font-semibold whitespace-nowrap text-white shadow-lg ring-1 ring-white/25 backdrop-blur-md motion-safe:animate-word-in',
                                    side === 'left' ? 'right-3.5' : 'left-3.5',
                                )}
                                style={{ animationDelay: `${index * 140 + 450}ms` }}
                            >
                                {label}
                            </span>
                        </span>
                    ))}
                </>
            )}

            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <span className="block motion-safe:animate-room-in" style={{ animationDelay: '500ms' }}>
                    <span className="absolute -inset-8 rounded-full bg-rose-400/30 blur-2xl motion-safe:animate-pulse" />
                    {isScouting && (
                        <>
                            <span className="absolute inset-0 rounded-full ring-2 ring-rose-300/70 motion-safe:animate-ping" />
                            <span className="absolute -inset-4 rounded-full ring-1 ring-rose-300/40 motion-safe:animate-ping motion-safe:[animation-delay:300ms]" />
                        </>
                    )}
                    <ScoutMark className="relative size-16 rounded-full shadow-[0_0_36px_rgb(251_113_133/0.55)]" />
                </span>
            </span>
        </div>
    );
}

/** ECScout's answer card, its records arriving one by one. */
function Answer({ conversation }) {
    return (
        <div className="rounded-2xl bg-white p-4 text-slate-900 shadow-[0_30px_70px_-24px_rgb(0_0_0/0.75)] ring-1 ring-white/30 motion-safe:animate-tour-toast">
            <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2">
                    <ScoutMark className="size-6 rounded-full" />
                    <ScoutWordmark withAi className="text-sm font-semibold" />
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                    <Check className="size-3.5 text-emerald-500" strokeWidth={3} />
                    Found in {conversation.took}
                </span>
            </div>
            <p className="mt-3 text-[0.9375rem] text-pretty text-slate-700">{conversation.reply}</p>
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
                    <span className="rounded-full bg-brand-royal px-3.5 py-1.5 text-xs font-semibold text-white">{conversation.actions[0]}</span>
                    <span className="rounded-full bg-slate-100 px-3.5 py-1.5 text-xs font-semibold text-slate-600">{conversation.actions[1]}</span>
                </div>
            )}
        </div>
    );
}

/**
 * ECScout AI, EstateCamp's assistant, under drifting colour: a radar sweeping
 * over every record a company keeps, with ECScout at its middle. A question
 * types itself into the ask bar, ECScout scouts, the records it finds lock
 * on in gold, and its answer arrives over the corner of the dish. The
 * questions take turns while on screen; choosing one shows it and stops
 * the turns. Underneath, the three things to know about how it works.
 */
export default function ScoutSection() {
    const id = useId();
    const stageRef = useRef(null);
    const isOnScreen = useIsOnScreen(stageRef, 0.3);
    const [chosen, setChosen] = useState(0);
    const [phase, setPhase] = useState('typing');
    const [typed, setTyped] = useState(0);
    const [isTurning, setIsTurning] = useState(true);
    const [isHeld, setIsHeld] = useState(false);
    const conversation = conversations[chosen];
    const isTyping = phase === 'typing';

    // The question types itself in, a character at a time, then is sent.
    useEffect(() => {
        if (!isTyping || !isOnScreen) {
            return undefined;
        }

        if (prefersReducedMotion()) {
            setTyped(conversation.prompt.length);
            setPhase('answered');

            return undefined;
        }

        const isDone = typed >= conversation.prompt.length;
        const timer = window.setTimeout(() => (isDone ? setPhase('scouting') : setTyped(typed + 1)), isDone ? 350 : typed === 0 ? 800 : TYPE_MS);

        return () => window.clearTimeout(timer);
    }, [isTyping, isOnScreen, typed, conversation]);

    useEffect(() => {
        if (phase !== 'scouting' || !isOnScreen) {
            return undefined;
        }

        const timer = window.setTimeout(() => setPhase('answered'), SCAN_MS);

        return () => window.clearTimeout(timer);
    }, [phase, isOnScreen]);

    const play = (index) => {
        setChosen(index);
        setTyped(0);
        setPhase('typing');
    };

    const choose = (index) => {
        setIsTurning(false);
        play(index);
    };

    return (
        <section id="scout" aria-labelledby="scout-title" className="relative isolate scroll-mt-24 overflow-hidden bg-brand-navy text-white">
            <Aurora />

            <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
                <div className="grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
                    <Reveal threshold={0.4}>
                        <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-brand-sun uppercase motion-safe:animate-word-in">
                            <span aria-hidden="true" className="h-px w-8 bg-linear-to-r from-gold to-gold/0" />
                            <span className="flex items-baseline gap-2">
                                Meet
                                <ScoutWordmark
                                    withAi
                                    onDark
                                    className="font-display text-[0.9375rem] font-bold tracking-[-0.01em] text-white normal-case"
                                />
                            </span>
                        </p>
                        <h2
                            id="scout-title"
                            className="mt-5 font-display text-4xl leading-[1.08] font-extrabold tracking-[-0.035em] text-balance text-white sm:text-[3.25rem]"
                        >
                            <Word delay={100}>An</Word> <Word delay={160}>assistant</Word> <Word delay={220}>that</Word>{' '}
                            <Word delay={280}>knows</Word>{' '}
                            <Word delay={360}>
                                <span className="bg-[linear-gradient(100deg,var(--color-gold)_0%,var(--color-brand-sun)_25%,#fffaf0_50%,var(--color-brand-sun)_75%,var(--color-gold)_100%)] bg-size-[200%_100%] bg-clip-text pe-[0.08em] font-serif text-[1.08em] font-normal tracking-normal text-transparent italic motion-safe:animate-shimmer">
                                    every room
                                </span>
                            </Word>{' '}
                            <Word delay={440}>you</Word> <Word delay={500}>run</Word>
                        </h2>
                        <p
                            className="mt-5 max-w-xl text-lg text-pretty text-rose-50/80 motion-safe:animate-word-in"
                            style={{ animationDelay: '580ms' }}
                        >
                            Ask about your properties, contracts and money in plain words. ECScout scouts your live records, finds what you need in
                            seconds, and does the paperwork when you ask.
                        </p>
                    </Reveal>

                    <div className="w-full scroll-rise lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
                        <div
                            ref={stageRef}
                            role="tabpanel"
                            id={`${id}-panel`}
                            aria-labelledby={`${id}-tab-${chosen}`}
                            data-playing={isOnScreen}
                            onPointerEnter={() => setIsHeld(true)}
                            onPointerLeave={() => setIsHeld(false)}
                            className="relative mx-auto w-full max-w-[38rem] lg:me-0 lg:aspect-square"
                        >
                            <div className="relative z-10 mb-4 lg:absolute lg:top-[2%] lg:left-0 lg:mb-0 lg:w-[80%]">
                                <div
                                    className="flex items-center gap-3 rounded-2xl bg-white/[0.08] p-2 ps-4 shadow-[0_24px_50px_-24px_rgb(0_0_0/0.7)] ring-1 ring-white/15 backdrop-blur-xl motion-safe:animate-slide-in"
                                    style={{ animationDelay: '350ms' }}
                                >
                                    <p className="min-w-0 flex-1 text-[0.9375rem] font-medium text-white">
                                        <span className="sr-only">{conversation.prompt}</span>
                                        <span aria-hidden="true">
                                            {typed === 0 && isTyping ? (
                                                <span className="text-white/40">Ask ECScout about your camps…</span>
                                            ) : (
                                                conversation.prompt.slice(0, typed)
                                            )}
                                            {isTyping && typed > 0 && (
                                                <span className="ms-0.5 inline-block h-[1.1em] w-0.5 translate-y-[0.2em] rounded-full bg-rose-300 motion-safe:animate-tour-caret" />
                                            )}
                                        </span>
                                    </p>
                                    <span
                                        key={isTyping ? 'waiting' : `sent-${chosen}`}
                                        aria-hidden="true"
                                        className={cn(
                                            'grid size-9 shrink-0 place-items-center rounded-xl transition-colors duration-300',
                                            isTyping ? 'bg-white/10 text-white/50' : 'bg-gold text-brand-navy motion-safe:animate-tour-press',
                                        )}
                                    >
                                        <ArrowUp className="size-4" />
                                    </span>
                                </div>
                            </div>

                            <Radar conversation={conversation} phase={phase} turn={chosen} />

                            <div className="relative z-10 -mt-10 max-lg:min-h-[16rem] lg:absolute lg:right-0 lg:bottom-[1%] lg:mt-0 lg:w-[66%]">
                                {phase === 'scouting' && (
                                    <p className="ms-auto flex w-fit items-center gap-2 rounded-full bg-white/[0.08] px-4 py-2 text-sm font-medium text-rose-200 ring-1 ring-white/15 backdrop-blur-md motion-safe:animate-tour-toast">
                                        <span aria-hidden="true" className="flex gap-1">
                                            {[0, 150, 300].map((delay) => (
                                                <span
                                                    key={delay}
                                                    className="size-1.5 rounded-full bg-rose-300 motion-safe:animate-pulse"
                                                    style={{ animationDelay: `${delay}ms` }}
                                                />
                                            ))}
                                        </span>
                                        Scouting {conversation.scope}…
                                    </p>
                                )}
                                {phase === 'answered' && <Answer conversation={conversation} />}
                            </div>
                        </div>
                    </div>

                    <div
                        role="tablist"
                        data-playing={isOnScreen}
                        aria-orientation="vertical"
                        aria-label="Things to ask ECScout"
                        className="space-y-1 border-s border-white/10 lg:col-start-1 lg:row-start-2"
                    >
                        {conversations.map(({ prompt }, index) => {
                            const isChosen = index === chosen;

                            return (
                                <button
                                    key={prompt}
                                    type="button"
                                    role="tab"
                                    id={`${id}-tab-${index}`}
                                    aria-selected={isChosen}
                                    aria-controls={`${id}-panel`}
                                    onClick={() => choose(index)}
                                    style={{ animationDelay: `${300 + index * 120}ms` }}
                                    className={cn(
                                        'relative block w-full rounded-e-2xl py-3.5 ps-6 pe-4 text-start text-[1.0625rem] font-semibold transition duration-300 outline-none focus-visible:ring-2 focus-visible:ring-rose-300/60 motion-safe:animate-slide-in sm:text-lg',
                                        isChosen ? 'bg-white/[0.07] text-white' : 'text-white/45 hover:bg-white/[0.04] hover:text-white/80',
                                    )}
                                >
                                    {prompt}
                                    {isChosen && (
                                        <span
                                            aria-hidden="true"
                                            className="absolute inset-y-1 -start-px w-0.5 overflow-hidden rounded-full bg-white/15"
                                        >
                                            {isTurning ? (
                                                phase === 'answered' && (
                                                    <span
                                                        key={chosen}
                                                        onAnimationEnd={() => play((chosen + 1) % conversations.length)}
                                                        style={{
                                                            animationDuration: `${ANSWER_MS}ms`,
                                                            animationTimingFunction: 'linear',
                                                            animationPlayState: isOnScreen && !isHeld ? 'running' : 'paused',
                                                        }}
                                                        className="block size-full origin-top rounded-full bg-gold motion-safe:animate-tour-rise"
                                                    />
                                                )
                                            ) : (
                                                <span className="block size-full rounded-full bg-gold" />
                                            )}
                                        </span>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <Reveal as="ul" threshold={0.3} className="mt-16 grid gap-4 sm:mt-20 md:grid-cols-3 md:gap-5">
                    {assurances.map(({ icon: Icon, title, text }, index) => (
                        <li
                            key={title}
                            className="flex gap-4 rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white/[0.1] motion-safe:animate-word-in"
                            style={{ animationDelay: `${index * 160}ms` }}
                        >
                            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-linear-to-br from-gold/25 to-rose-400/25 text-brand-sun ring-1 ring-white/15">
                                <Icon className="size-[1.125rem]" />
                            </span>
                            <span>
                                <span className="block font-semibold text-white">{title}</span>
                                <span className="mt-1 block text-pretty text-rose-50/70">{text}</span>
                            </span>
                        </li>
                    ))}
                </Reveal>
            </div>
        </section>
    );
}
