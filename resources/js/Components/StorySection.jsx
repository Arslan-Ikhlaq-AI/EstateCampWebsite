import { DrawnUnderline, Word } from '@/Components/HeroHeadline';
import Reveal from '@/Components/Reveal';
import { cn } from '@/lib/utils';
import { BellRing, ChartNoAxesColumn, Check, FileSpreadsheet, Play, Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

/** The film, its poster and its captions, in public/videos. */
const STORY_VIDEO = {
    src: '/videos/estatecamp-story.mp4',
    poster: '/videos/estatecamp-story-poster.webp',
    captions: '/videos/estatecamp-story.en.vtt',
    length: '1:35',
};

/**
 * One thread across the stage: tangled among the papers on the left, into
 * the film in the middle, and out the other side as three straight lanes,
 * one to each tidy result. Drawn in a 1200×460 box stretched to the stage.
 */
const TANGLE =
    'M0 250C70 244 96 176 160 186C236 198 226 300 166 302C96 304 112 200 204 170C300 140 336 262 276 292C222 318 192 240 262 222C330 204 380 252 470 238';
const LANES = ['M730 232C820 232 836 120 930 120L990 120', 'M730 232L990 232', 'M730 232C820 232 836 344 930 344L990 344'];

/** The old way, scattered on the left; each drifts on its own beat. */
function Papers() {
    return (
        <>
            <Drifting className="top-[7%] left-[1%]" delay={150} float={-1.2} rotate="-6deg">
                <div className="w-44 overflow-hidden rounded-xl bg-white shadow-[0_18px_40px_-22px_rgb(15_23_42/0.45)] ring-1 ring-slate-200">
                    <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-2.5 py-1.5 text-[10.5px] font-semibold text-slate-600">
                        <span className="grid size-4.5 place-items-center rounded bg-emerald-600 text-white">
                            <FileSpreadsheet className="size-3" />
                        </span>
                        rooms_v7_FINAL.xlsx
                    </div>
                    <div className="grid grid-cols-[1.4fr_1fr_1fr] text-[9.5px] text-slate-500 [&>span]:border-r [&>span]:border-b [&>span]:border-slate-100 [&>span]:px-2 [&>span]:py-1">
                        <span className="font-semibold text-slate-700">Room</span>
                        <span className="font-semibold text-slate-700">Beds</span>
                        <span className="font-semibold text-slate-700">Rent</span>
                        <span>A-101</span>
                        <span>6</span>
                        <span>3,000</span>
                        <span>A-102</span>
                        <span>??</span>
                        <span>3,000</span>
                    </div>
                </div>
            </Drifting>

            <Drifting className="top-[5%] left-[18%] xl:left-[14%]" delay={300} float={-2.6} rotate="7deg">
                <div className="w-34 rounded-sm bg-linear-to-b from-amber-200 to-amber-300 p-3.5 font-serif text-[15px] leading-tight text-amber-950 italic shadow-[0_18px_34px_-20px_rgb(120_53_15/0.55)]">
                    Where’s the Al Noor contract?
                </div>
            </Drifting>

            <Drifting className="top-[40%] left-[7%] xl:left-[11%]" delay={450} float={-3.8} rotate="4deg">
                <div className="relative w-48 overflow-hidden rounded-r-lg border-l-[6px] border-red-900 bg-[repeating-linear-gradient(180deg,#fffdf6_0_21px,#d6e4f0_21px_22px)] py-1.5 ps-6 pe-3 font-serif text-[14px] leading-[22px] text-blue-900 italic shadow-[0_18px_40px_-22px_rgb(15_23_42/0.45)]">
                    <span aria-hidden="true" className="absolute inset-y-0 left-4 w-px bg-red-300" />
                    <span className="block">Rent register, March</span>
                    <span className="block">Al Noor 42,500 · cheque??</span>
                    <span className="block">
                        Occupied: <span className="rounded-full ring-2 ring-red-500/80">90?</span>
                    </span>
                </div>
            </Drifting>

            <Drifting className="top-[70%] left-[1%]" delay={600} float={-0.6} rotate="-3deg">
                <div className="w-44 rounded-lg bg-[linear-gradient(135deg,#eef7f2,#f8fcfa)] p-2.5 shadow-[0_18px_40px_-22px_rgb(15_23_42/0.45)] ring-1 ring-emerald-900/15">
                    <div className="flex items-center justify-between text-[9px] font-bold tracking-wide text-emerald-900">
                        Gulf Trust Bank
                        <span className="rounded-full px-1 font-serif text-[12px] font-normal text-blue-900 italic ring-2 ring-red-500/80">15/03</span>
                    </div>
                    <div className="mt-1.5 border-b border-emerald-900/20 font-serif text-[13px] text-blue-900 italic">Pay Al Noor Properties</div>
                    <div className="mt-1.5 text-end text-[11px] font-bold text-slate-800">AED 42,500</div>
                </div>
            </Drifting>
        </>
    );
}

/** The new way, lined up on the right: what the team gets back. */
const results = [
    { icon: BellRing, tint: 'bg-amber-100 text-gold-ink', title: 'Cheque 000412', text: 'Reminded 3 days early', top: 'top-[26%]' },
    { icon: Search, tint: 'bg-sky-100 text-brand-ink', title: 'CTR-2026-0009', text: 'Found in a second', top: 'top-[50%]' },
    { icon: ChartNoAxesColumn, tint: 'bg-indigo-100 text-brand-royal', title: 'Year-end report', text: 'Ready to download', top: 'top-[74%]' },
];

function Results() {
    return results.map(({ icon: Icon, tint, title, text, top }, index) => (
        <div key={title} className={cn('absolute right-0 -translate-y-1/2', top)}>
            <div className="motion-safe:animate-word-in" style={{ animationDelay: `${1500 + index * 260}ms` }}>
                <div className="flex w-60 items-center gap-3 rounded-2xl bg-white p-2.5 pe-3.5 shadow-[0_1px_2px_rgb(15_23_42/0.04),0_18px_40px_-24px_rgb(30_64_175/0.45)] ring-1 ring-slate-200/80 xl:w-64">
                    <span className={cn('grid size-10 shrink-0 place-items-center rounded-xl', tint)}>
                        <Icon className="size-4.5" />
                    </span>
                    <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-slate-900">{title}</span>
                        <span className="block truncate text-xs text-slate-500">{text}</span>
                    </span>
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-emerald-500 text-white">
                        <Check className="size-3" strokeWidth={3} />
                    </span>
                </div>
            </div>
        </div>
    ));
}

/**
 * A paper on the stage: it arrives after `delay` ms, then floats gently,
 * `float` seconds into its own cycle, turned by `rotate`.
 */
function Drifting({ className, delay, float, rotate, children }) {
    return (
        <div className={cn('absolute', className)}>
            <div className="motion-safe:animate-word-in" style={{ animationDelay: `${delay}ms` }}>
                <div className="motion-safe:animate-float" style={{ animationDelay: `${float}s`, animationDuration: '6s' }}>
                    <div style={{ rotate }}>{children}</div>
                </div>
            </div>
        </div>
    );
}

/** The thread itself, drawn in when the stage comes into view. */
function Thread() {
    return (
        <svg aria-hidden="true" viewBox="0 0 1200 460" preserveAspectRatio="none" fill="none" className="absolute inset-0 -z-10 size-full">
            <defs>
                <linearGradient id="story-lane" x1="730" x2="990" y1="0" y2="0" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#1cb5e0" />
                    <stop offset="1" stopColor="#1e40af" />
                </linearGradient>
            </defs>
            <path
                d={TANGLE}
                pathLength="1"
                strokeDasharray="1"
                stroke="#94a3b8"
                strokeWidth="1.5"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                className="motion-safe:animate-draw"
                style={{ animationDuration: '2.4s', animationDelay: '200ms' }}
            />
            {LANES.map((lane, index) => (
                <path
                    key={lane}
                    d={lane}
                    pathLength="1"
                    strokeDasharray="1"
                    stroke="url(#story-lane)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    className="motion-safe:animate-draw"
                    style={{ animationDuration: '1.1s', animationDelay: `${1100 + index * 180}ms` }}
                />
            ))}
            {LANES.map((lane, index) => (
                <path
                    key={`${lane}-spark`}
                    d={lane}
                    pathLength="1000"
                    stroke="#1cb5e0"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray="70 930"
                    strokeDashoffset="1000"
                    vectorEffect="non-scaling-stroke"
                    className="drop-shadow-[0_0_5px_rgb(28_181_224/0.7)] motion-safe:animate-line-flow motion-reduce:hidden"
                    style={{ animationDelay: `${index * -2.2}s`, animationDuration: '4.5s' }}
                />
            ))}
        </svg>
    );
}

/** The film's card: its poster, and the way to play it. */
function FilmCard({ onPlay, className }) {
    return (
        <button
            type="button"
            onClick={onPlay}
            aria-label={`Play the EstateCamp story, ${STORY_VIDEO.length} with sound`}
            className={cn(
                'group block w-full rounded-[1.75rem] bg-white p-2 text-start shadow-[0_1px_2px_rgb(15_23_42/0.05),0_40px_80px_-40px_rgb(30_64_175/0.55)] ring-1 ring-slate-200/80 transition duration-500 outline-none hover:-translate-y-1 hover:shadow-[0_1px_2px_rgb(15_23_42/0.05),0_50px_90px_-40px_rgb(30_64_175/0.65)] focus-visible:ring-3 focus-visible:ring-ring/50',
                className,
            )}
        >
            <span className="relative block aspect-video overflow-hidden rounded-[1.35rem] bg-brand-mist">
                <img
                    src={STORY_VIDEO.poster}
                    alt=""
                    width="1280"
                    height="720"
                    loading="lazy"
                    className="size-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                />
                <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-brand-navy/55 via-brand-navy/5 to-transparent" />
                <span aria-hidden="true" className="absolute inset-0 grid place-items-center">
                    <span className="relative grid size-16 place-items-center rounded-full bg-white/95 text-brand-royal shadow-[0_18px_40px_-12px_rgb(0_8_81/0.6)] transition duration-500 group-hover:scale-110">
                        <span className="absolute inset-0 rounded-full ring-2 ring-white/70 motion-safe:animate-ping motion-safe:[animation-duration:2.4s]" />
                        <Play className="size-6 translate-x-0.5 fill-current" />
                    </span>
                </span>
                <span className="absolute inset-x-4 bottom-3 flex items-end justify-between gap-3 text-white">
                    <span>
                        <span className="block text-sm font-semibold">Watch the story</span>
                        <span className="block text-xs text-white/75">From paper to one calm system</span>
                    </span>
                    <span className="rounded-full bg-white/15 px-2 py-0.5 text-xs font-semibold tabular-nums ring-1 ring-white/25 backdrop-blur-sm">{STORY_VIDEO.length}</span>
                </span>
            </span>
        </button>
    );
}

/**
 * The film, in a dialog over the page. Built on the native dialog, so
 * focus, Escape and the backdrop come from the browser; it plays when
 * opened and pauses when closed.
 */
function FilmDialog({ open, onClose }) {
    const dialogRef = useRef(null);
    const videoRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (open && !dialog.open) {
            dialog.showModal();
            videoRef.current?.play().catch(() => {});
        }

        if (!open && dialog.open) {
            dialog.close();
        }
    }, [open]);

    return (
        <dialog
            ref={dialogRef}
            aria-label="The EstateCamp story"
            onClose={() => {
                videoRef.current?.pause();
                onClose();
            }}
            onClick={(event) => event.target === event.currentTarget && dialogRef.current.close()}
            className="m-auto max-h-none w-[min(72rem,calc(100vw-1.5rem))] max-w-none scale-96 overflow-visible bg-transparent p-0 opacity-0 transition-[opacity,scale,display,overlay] transition-discrete duration-300 ease-out backdrop:bg-brand-navy/0 backdrop:transition-[background-color,backdrop-filter,display,overlay] backdrop:transition-discrete backdrop:duration-300 open:scale-100 open:opacity-100 open:backdrop:bg-brand-navy/70 open:backdrop:backdrop-blur-sm starting:open:scale-96 starting:open:opacity-0 starting:open:backdrop:bg-brand-navy/0 starting:open:backdrop:backdrop-blur-none"
        >
            <div className="flex justify-end pb-3">
                <button
                    type="button"
                    onClick={() => dialogRef.current.close()}
                    className="grid size-10 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-sm transition hover:bg-white/25 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                    <X className="size-4.5" />
                    <span className="sr-only">Close</span>
                </button>
            </div>
            <div className="overflow-hidden rounded-[1.25rem] bg-brand-navy shadow-2xl ring-1 ring-white/10 sm:rounded-[1.75rem]">
                <video ref={videoRef} src={STORY_VIDEO.src} poster={STORY_VIDEO.poster} controls playsInline preload="none" className="block aspect-video w-full">
                    <track kind="captions" src={STORY_VIDEO.captions} srcLang="en" label="English" />
                </video>
            </div>
        </dialog>
    );
}

const columns = [
    {
        tone: 'bg-slate-400',
        eyebrow: 'Today',
        title: 'Lost in paper',
        text: 'Rooms in spreadsheets, rent in registers, cheque dates in someone’s notebook. Every camp keeps its own copy, and none of them agree.',
    },
    {
        tone: 'bg-brand-cyan',
        eyebrow: 'With EstateCamp',
        title: 'One place for all of it',
        text: 'Rooms, contracts, cheques, payments, salaries and documents in one system, with reminders before every cheque date.',
    },
    {
        tone: 'bg-gold',
        eyebrow: 'With ECScout AI',
        title: 'Answers in seconds',
        text: 'Ask for any figure, cheque or document in plain words. Reports and year-end figures are ready when you are.',
    },
];

/**
 * Why camps move to EstateCamp, told twice: on a stage, as a thread that
 * tangles through the old papers, passes through the film and comes out as
 * three straight lanes to tidy results; and in the film itself, which
 * opens in a dialog. On small screens the stage gives way to the film's
 * card alone.
 */
export default function StorySection() {
    const [isPlaying, setIsPlaying] = useState(false);

    return (
        <section id="story" aria-labelledby="story-title" className="relative isolate scroll-mt-24 overflow-hidden bg-white">
            <div aria-hidden="true" className="absolute top-1/3 -left-60 -z-10 size-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(28_181_224/0.09),transparent)] motion-safe:animate-drift" />
            <div aria-hidden="true" className="absolute -right-48 bottom-0 -z-10 size-[36rem] rounded-full bg-[radial-gradient(closest-side,rgb(245_180_21/0.08),transparent)] motion-safe:animate-drift-slow" />

            <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
                <Reveal threshold={0.4} className="mx-auto max-w-3xl text-center">
                    <p className="flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.2em] text-brand-ink uppercase motion-safe:animate-word-in">
                        <span aria-hidden="true" className="h-px w-8 bg-linear-to-r from-gold to-gold/0" />
                        Why EstateCamp
                        <span aria-hidden="true" className="h-px w-8 bg-linear-to-l from-gold to-gold/0" />
                    </p>
                    <h2 id="story-title" className="mt-5 font-display text-4xl leading-[1.08] font-extrabold tracking-[-0.035em] text-balance text-brand-navy sm:text-[3.25rem]">
                        <Word delay={100}>Camps</Word> <Word delay={160}>still</Word> <Word delay={220}>run</Word> <Word delay={280}>on</Word>{' '}
                        <Word delay={360}>
                            <span className="relative inline-block">
                                <span className="bg-[linear-gradient(100deg,var(--color-brand-blue)_0%,var(--color-brand-cyan)_25%,var(--color-brand-ink)_50%,var(--color-brand-cyan)_75%,var(--color-brand-blue)_100%)] bg-size-[200%_100%] bg-clip-text pe-[0.08em] font-serif text-[1.08em] font-normal tracking-normal text-transparent italic motion-safe:animate-shimmer">
                                    paper and memory
                                </span>
                                <DrawnUnderline id="story-underline" delay={900} className="-bottom-[0.1em] left-[2%] h-[0.26em] w-[96%]" />
                            </span>
                        </Word>
                    </h2>
                    <p className="mx-auto mt-5 max-w-2xl text-lg text-pretty text-slate-600 motion-safe:animate-word-in" style={{ animationDelay: '480ms' }}>
                        Cheque dates slip, documents go missing and the year end takes weeks. EstateCamp puts it all in one place, and ECScout AI finds what you need.
                    </p>
                </Reveal>

                <Reveal threshold={0.3} className="relative mt-14 hidden h-[29rem] lg:block">
                    <Thread />
                    <Papers />
                    <div className="absolute top-1/2 left-1/2 w-[22rem] -translate-x-1/2 -translate-y-1/2 xl:w-[26rem]">
                        <div className="motion-safe:animate-word-in" style={{ animationDelay: '800ms' }}>
                            <FilmCard onPlay={() => setIsPlaying(true)} />
                        </div>
                    </div>
                    <Results />
                </Reveal>

                <Reveal threshold={0.3} className="mx-auto mt-12 max-w-xl lg:hidden">
                    <div className="motion-safe:animate-word-in">
                        <FilmCard onPlay={() => setIsPlaying(true)} />
                    </div>
                </Reveal>

                <Reveal as="ul" threshold={0.3} className="mt-14 grid gap-10 md:grid-cols-3 md:gap-0 lg:mt-12">
                    {columns.map(({ tone, eyebrow, title, text }, index) => (
                        <li
                            key={title}
                            className="relative motion-safe:animate-word-in md:px-8 md:not-first:border-s md:not-first:border-slate-200 md:first:ps-0 md:last:pe-0"
                            style={{ animationDelay: `${index * 140}ms` }}
                        >
                            <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-slate-500 uppercase">
                                <span aria-hidden="true" className={cn('size-1.5 rounded-full', tone)} />
                                {eyebrow}
                            </p>
                            <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] text-brand-navy">{title}</h3>
                            <p className="mt-2 text-pretty text-slate-600">{text}</p>
                        </li>
                    ))}
                </Reveal>
            </div>

            <FilmDialog open={isPlaying} onClose={() => setIsPlaying(false)} />
        </section>
    );
}
