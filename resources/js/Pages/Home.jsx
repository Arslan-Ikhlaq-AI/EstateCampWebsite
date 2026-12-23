import { useDemoRequest } from '@/Components/DemoRequest';
import FeaturesSection from '@/Components/FeaturesSection';
import HeroHeadline, { DrawnUnderline, shimmerClassName, Word } from '@/Components/HeroHeadline';
import ProductShowcase from '@/Components/ProductTour/ProductShowcase';
import QuestionList, { FaqStructuredData } from '@/Components/QuestionList';
import Reveal from '@/Components/Reveal';
import ScoutMark, { ScoutWordmark } from '@/Components/ScoutMark';
import ScoutSection from '@/Components/ScoutSection';
import StorySection from '@/Components/StorySection';
import { buttonVariants } from '@/Components/ui/button';
import SiteLayout from '@/Layouts/SiteLayout';
import { cn } from '@/lib/utils';
import { Head, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    Banknote,
    BedDouble,
    Building2,
    CalendarCheck,
    Check,
    Crown,
    FileText,
    Gift,
    HardHat,
    IdCard,
    Languages,
    LockKeyhole,
    MapPinned,
    MessageCircleQuestion,
    MessagesSquare,
    PlugZap,
    ShieldCheck,
} from 'lucide-react';

const pillIcons = [
    { icon: BedDouble, tone: 'from-brand-royal to-brand-blue' },
    { icon: FileText, tone: 'from-brand-ink to-brand-cyan' },
    { icon: Banknote, tone: 'from-gold to-[#fbd25a]' },
];

const promises = [
    { icon: Languages, label: 'Arabic & English' },
    { icon: ShieldCheck, label: 'AI that asks before it changes anything' },
    { icon: PlugZap, label: 'Works with Claude, ChatGPT & MCP apps' },
];

/**
 * The roles EstateCamp gives a company's people, from the owner to the
 * staff on site, as the app names them.
 */
const roles = [
    { icon: Crown, name: 'Super Admin', who: 'Owns the account', text: 'Every module and setting, and who may open and do what.', tone: 'from-gold to-amber-500' },
    { icon: Building2, name: 'Office Admin', who: 'Runs the office', text: 'Every camp and page: contracts, money, quotations and reports.', tone: 'from-brand-blue to-brand-royal' },
    { icon: MapPinned, name: 'Area Manager', who: 'Looks after a group of camps', text: 'Their camps’ rooms, tenants, money and maintenance.', tone: 'from-brand-cyan to-brand-ink' },
    { icon: HardHat, name: 'Camp Boss', who: 'Runs one camp', text: 'Its rooms and residents, rent collection, cash and maintenance.', tone: 'from-violet-400 to-violet-600' },
    { icon: IdCard, name: 'Staff', who: 'Everyone on the payroll', text: 'Check in and out, ask for leave and see their own pay.', tone: 'from-emerald-400 to-emerald-600' },
];

const teamPromises = [
    { icon: LockKeyhole, title: 'Permissions page by page', text: 'Choose what each person may open and change, and switch whole pages off for the company.' },
    { icon: MessagesSquare, title: 'One conversation', text: 'Team chat links the office with every camp, with photos, files and read receipts.' },
    { icon: Languages, title: 'Arabic & English', text: 'Everyone works in their own language, with Arabic laid out right to left.' },
];

/** The free months every plan starts with, in words: "first month" or "first 2 months". */
const freePeriod = (months) => (months === 1 ? 'first month' : `first ${months} months`);

const questions = (freeMonths) => [
    {
        topic: 'ECScout AI',
        question: 'What can ECScout AI see and change?',
        answer: 'ECScout works as the person using it: it sees only the camps and pages their permissions open. It can look things up, add figures and prepare contracts, payments and quotations, but it saves nothing until you approve it.',
    },
    {
        topic: 'Integrations',
        question: 'Can we connect Claude, ChatGPT or our own AI tools?',
        answer: 'Yes. Every company has its own MCP server, the one ECScout uses. Any AI app that supports MCP can connect to it with an access key, and gets the same permissions as the person who connects it.',
    },
    {
        topic: 'Language',
        question: 'Is EstateCamp available in Arabic?',
        answer: 'Yes. The whole app works in English and in Arabic, laid out right to left, and each person picks their own language.',
    },
    {
        topic: 'Permissions',
        question: 'Can each person see only their own camps?',
        answer: 'Yes. Area managers see the camps given to them and camp bosses their own camp. You decide, page by page, what each person may open and change.',
    },
    {
        topic: 'Cheques',
        question: 'Does it handle post-dated cheques?',
        answer: 'Yes. Every cheque from clients and to landlords is tracked from the day it is received to the day it clears, with what to deposit today and what has bounced.',
    },
    {
        topic: 'Getting started',
        question: 'How do we get started?',
        answer: `Press Get started to set up your company, or book a demo and our team will walk you through EstateCamp with your own camps in mind.${freeMonths > 0 ? ` Every plan is free for the ${freePeriod(freeMonths)}, and there is nothing to pay when you sign up.` : ''}`,
    },
];

/**
 * A "Book a demo" button: opens the form to ask for one.
 */
function DemoButton({ className, children }) {
    const demoRequest = useDemoRequest();

    return (
        <button type="button" aria-haspopup="dialog" onClick={demoRequest.open} className={className}>
            {children}
        </button>
    );
}

/**
 * The free first month, under the hero's buttons: a quiet line with a gold
 * hairline rather than a banner, leading on to the prices.
 */
function FreeMonthNote({ freeMonths }) {
    return (
        <a
            href={route('pricing')}
            className="group mt-6 inline-flex max-w-full items-center gap-3 rounded-full border border-transparent py-1 ps-1 pe-4 text-start text-sm text-slate-600 shadow-[0_10px_28px_-16px_rgb(138_90_0/0.45)] backdrop-blur-md transition duration-300 [background:linear-gradient(rgb(255_255_255/0.86),rgb(255_255_255/0.86))_padding-box,linear-gradient(115deg,rgb(245_180_21/0.65),rgb(248_225_160/0.5)_55%,rgb(30_64_175/0.18))_border-box] hover:-translate-y-px hover:shadow-[0_14px_32px_-14px_rgb(138_90_0/0.5)] motion-safe:animate-word-in motion-safe:[animation-delay:860ms] sm:mt-7"
        >
            <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-linear-to-br from-[#fdeebd] to-brand-sun text-gold-ink ring-1 ring-gold/40">
                <Gift className="size-4" />
            </span>
            <span className="leading-snug">
                Your <span className="font-serif text-[1.0625em] text-gold-ink italic">{freePeriod(freeMonths)}</span> is{' '}
                <span className="font-semibold text-brand-navy">free on every plan</span>
                <span className="hidden text-slate-500 sm:inline"> · nothing to pay when you sign up</span>
            </span>
            <span aria-hidden="true" className="hidden h-4 w-px bg-slate-300/80 md:block" />
            <span className="hidden items-center gap-1 font-semibold whitespace-nowrap text-brand-royal md:flex">
                See pricing
                <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 rtl:rotate-180" />
            </span>
        </a>
    );
}

/**
 * The pill above the headline: who EstateCamp is for, behind a hairline that
 * runs from royal through cyan to gold, with three of its modules stacked in
 * front and a quiet way on to the features.
 */
function HeroPill() {
    return (
        <a
            href="#features"
            className="group mb-7 inline-flex items-center gap-2.5 rounded-full border border-transparent p-1 pe-3.5 text-[0.8125rem] whitespace-nowrap shadow-[0_10px_30px_-14px_rgb(30_64_175/0.4)] backdrop-blur-md transition duration-300 [background:linear-gradient(rgb(255_255_255/0.82),rgb(255_255_255/0.82))_padding-box,linear-gradient(115deg,rgb(30_64_175/0.32),rgb(28_181_224/0.28)_50%,rgb(245_180_21/0.5))_border-box] hover:-translate-y-px hover:shadow-[0_16px_36px_-14px_rgb(30_64_175/0.5)] motion-safe:animate-word-in sm:mb-8 sm:gap-3 sm:pe-4 sm:text-sm"
        >
            <span aria-hidden="true" className="flex -space-x-2">
                {pillIcons.map(({ icon: Icon, tone }, index) => (
                    <span
                        key={tone}
                        style={{ animationDelay: `${200 + index * 120}ms` }}
                        className={cn('grid size-6.5 place-items-center rounded-full bg-linear-to-br text-white shadow-sm ring-2 ring-white motion-safe:animate-word-in sm:size-7', tone)}
                    >
                        <Icon className="size-3.5" />
                    </span>
                ))}
            </span>
            <span className="font-medium text-slate-600">
                Built for <span className="font-serif text-[1.0625em] text-brand-royal italic">camps</span>
                <span className="hidden sm:inline">, staff housing</span> &amp; property teams
            </span>
            <span aria-hidden="true" className="hidden h-4 w-px bg-slate-300/80 sm:block" />
            <span className="hidden items-center gap-1 font-semibold text-brand-royal sm:flex">
                Explore
                <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
        </a>
    );
}

function Hero() {
    const { appLinks, freeMonths } = usePage().props;

    return (
        <section id="product" className="relative scroll-mt-24 overflow-x-clip px-5 pt-10 pb-20 sm:px-8 sm:pt-14 sm:pb-28 lg:pt-16">
            <div className="mx-auto max-w-4xl text-center">
                <HeroPill />
                <HeroHeadline />

                <p className="mx-auto mt-5 max-w-2xl text-lg text-pretty text-slate-600 motion-safe:animate-word-in motion-safe:[animation-delay:650ms] sm:text-xl">
                    Rooms, contracts, cheques, quotations, payments and your team in one place, with ECScout AI doing the paperwork.
                </p>

                <div className="mt-7 flex flex-col items-center justify-center gap-3 motion-safe:animate-word-in motion-safe:[animation-delay:780ms] sm:flex-row sm:gap-4">
                    <a
                        href={appLinks.getStarted}
                        className={cn(
                            buttonVariants({ variant: 'brand', size: 'xl' }),
                            'group w-full max-w-72 rounded-full px-8 shadow-xl shadow-brand-blue/30 ring-4 ring-brand-blue/10 hover:shadow-brand-blue/40 sm:w-auto',
                        )}
                    >
                        Get started
                        <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
                    </a>
                    <DemoButton
                        className={cn(buttonVariants({ variant: 'glass', size: 'xl' }), 'group w-full max-w-72 rounded-full ps-2 pe-7 shadow-lg shadow-brand-navy/5 ring-1 ring-white/80 sm:w-auto')}
                    >
                        <span className="relative grid size-9 place-items-center rounded-full bg-linear-to-br from-brand-blue to-brand-royal text-white shadow-md shadow-brand-royal/30 transition-transform duration-300 group-hover:scale-105">
                            <span className="absolute inset-0 rounded-full bg-brand-cyan/40 motion-safe:animate-ping motion-safe:[animation-duration:2.4s]" />
                            <CalendarCheck className="relative size-4" />
                        </span>
                        Book a demo
                    </DemoButton>
                </div>

                {freeMonths > 0 && <FreeMonthNote freeMonths={freeMonths} />}
            </div>

            <ProductShowcase className="mx-auto mt-8 max-w-6xl motion-safe:animate-word-in motion-safe:[animation-delay:900ms] sm:mt-10" />

        </section>
    );
}

/**
 * Who works in EstateCamp: each role, from the owner to the staff on site,
 * joined by a line with light running along it, and how a team shares it.
 */
function TeamsSection() {
    return (
        <section id="teams" aria-labelledby="teams-title" className="scroll-mt-24 border-y border-brand-cyan/15 bg-linear-to-b from-brand-mist/80 to-white">
            <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 id="teams-title" className="font-display text-4xl font-bold tracking-[-0.03em] text-balance text-brand-navy sm:text-5xl">
                        One system for your{' '}
                        <span className="bg-brand-gradient bg-clip-text pe-[0.06em] font-serif text-[1.08em] font-normal tracking-normal text-transparent italic">whole team</span>
                    </h2>
                    <p className="mt-4 text-lg text-pretty text-slate-600">Everyone signs in with their own role, and sees the camps and pages they need.</p>
                </div>

                <div className="relative mt-16">
                    <svg aria-hidden="true" viewBox="0 0 1000 2" preserveAspectRatio="none" fill="none" className="absolute inset-x-[10%] top-8 hidden h-0.5 w-[80%] overflow-visible lg:block">
                        <defs>
                            <linearGradient id="teams-line" x1="0" x2="1000" y1="0" y2="0" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#f5b415" />
                                <stop offset="0.5" stopColor="#1cb5e0" />
                                <stop offset="1" stopColor="#10b981" />
                            </linearGradient>
                        </defs>
                        <path d="M0 1H1000" stroke="url(#teams-line)" strokeOpacity="0.35" strokeWidth="2" />
                        <path
                            d="M0 1H1000"
                            pathLength="1000"
                            stroke="url(#teams-line)"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeDasharray="90 910"
                            strokeDashoffset="1000"
                            className="drop-shadow-[0_0_6px_rgb(28_181_224/0.7)] motion-safe:animate-line-flow"
                        />
                    </svg>

                    <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
                        {roles.map(({ icon: Icon, name, who, text, tone }) => (
                            <li
                                key={name}
                                className="group flex flex-col items-center rounded-2xl border border-slate-200/80 bg-white/80 p-6 text-center shadow-xs backdrop-blur-sm transition duration-300 hover:border-brand-cyan/40 hover:shadow-lg hover:shadow-brand-cyan/10 motion-safe:hover:-translate-y-1 lg:border-transparent lg:bg-transparent lg:shadow-none lg:backdrop-blur-none"
                            >
                                <span className={cn('grid size-16 place-items-center rounded-2xl bg-linear-to-br text-white shadow-lg ring-4 ring-white transition-transform duration-300 group-hover:scale-105', tone)}>
                                    <Icon className="size-7" />
                                </span>
                                <h3 className="mt-5 font-display text-lg font-bold text-brand-navy">{name}</h3>
                                <p className="text-sm font-medium text-brand-ink">{who}</p>
                                <p className="mt-2 text-sm text-pretty text-slate-600">{text}</p>
                            </li>
                        ))}
                    </ol>
                </div>

                <div className="mt-14 grid gap-4 md:grid-cols-3">
                    {teamPromises.map(({ icon: Icon, title, text }) => (
                        <div key={title} className="flex gap-4 rounded-2xl bg-white p-5 shadow-xs ring-1 ring-slate-200/80">
                            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-cyan/12 text-brand-ink">
                                <Icon className="size-5" />
                            </span>
                            <span>
                                <span className="block font-semibold text-slate-900">{title}</span>
                                <span className="mt-0.5 block text-sm text-pretty text-slate-600">{text}</span>
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

/**
 * Common questions, numbered, each opening in place, one at a time. Beside
 * them the heading, which stays in view on wide screens, and a way to ask
 * the team anything else.
 */
function FaqSection() {
    const { appLinks, freeMonths } = usePage().props;

    return (
        <section id="faq" aria-labelledby="faq-title" className="relative isolate scroll-mt-24 overflow-hidden bg-white">
            <div aria-hidden="true" className="absolute top-1/4 -right-56 -z-10 size-[42rem] rounded-full bg-[radial-gradient(closest-side,rgb(28_181_224/0.1),transparent)] motion-safe:animate-drift-slow" />
            <div aria-hidden="true" className="absolute -bottom-48 -left-48 -z-10 size-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(245_180_21/0.08),transparent)] motion-safe:animate-drift" />

            <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
                <Reveal threshold={0.3} className="lg:sticky lg:top-28 lg:self-start">
                    <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-brand-ink uppercase motion-safe:animate-word-in">
                        <span aria-hidden="true" className="h-px w-8 bg-linear-to-r from-gold to-gold/0" />
                        Questions &amp; answers
                    </p>
                    <h2 id="faq-title" className="mt-5 font-display text-4xl leading-[1.08] font-extrabold tracking-[-0.035em] text-balance text-brand-navy sm:text-[3.25rem]">
                        <Word delay={100}>Questions,</Word>{' '}
                        <Word delay={200}>
                            <span className="relative inline-block">
                                <span className={shimmerClassName}>answered</span>
                                <DrawnUnderline id="faq-underline" delay={800} className="-bottom-[0.1em] left-[3%] h-[0.26em] w-[94%]" />
                            </span>
                        </Word>
                    </h2>
                    <p className="mt-5 max-w-md text-lg text-pretty text-slate-600 motion-safe:animate-word-in" style={{ animationDelay: '320ms' }}>
                        What teams ask us most before they move their camps to EstateCamp.
                    </p>

                    <div
                        className="relative isolate mt-10 max-w-md overflow-hidden rounded-[1.5rem] bg-white p-6 shadow-[0_1px_2px_rgb(15_23_42/0.04),0_24px_48px_-30px_rgb(30_64_175/0.35)] ring-1 ring-slate-200/80 motion-safe:animate-word-in"
                        style={{ animationDelay: '440ms' }}
                    >
                        <div aria-hidden="true" className="absolute -top-20 -right-20 -z-10 size-48 rounded-full bg-[radial-gradient(closest-side,rgb(28_181_224/0.16),transparent)]" />
                        <div className="flex items-center gap-4">
                            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-brand-blue to-brand-royal text-white shadow-lg shadow-brand-royal/25">
                                <MessageCircleQuestion className="size-5" />
                            </span>
                            <div>
                                <p className="font-display text-lg font-bold text-slate-900">Still have a question?</p>
                                <p className="text-sm text-pretty text-slate-500">Ask our team on a demo, with your own camps in mind.</p>
                            </div>
                        </div>
                        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                            <DemoButton className={cn(buttonVariants({ variant: 'brand', size: 'lg' }), 'rounded-full px-5')}>
                                <CalendarCheck />
                                Book a demo
                            </DemoButton>
                            <a href={appLinks.getStarted} className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-royal transition-colors hover:text-brand-navy">
                                Or get started
                                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                            </a>
                        </div>
                    </div>
                </Reveal>

                <Reveal
                    threshold={0.15}
                    style={{ animationDelay: '150ms' }}
                    className="flex flex-col gap-1 self-start rounded-[1.75rem] bg-white/80 p-2 shadow-[0_1px_2px_rgb(15_23_42/0.04),0_30px_60px_-36px_rgb(30_64_175/0.35)] ring-1 ring-slate-200/70 backdrop-blur-sm motion-safe:animate-word-in"
                >
                    <QuestionList questions={questions(freeMonths)} />
                </Reveal>
            </div>
        </section>
    );
}

/** The light sweeping across the closing band, in the 1200 × 600 box of its drawing. */
const closingLines = ['M-60 430C240 300 470 540 760 400S1120 200 1260 270', 'M-60 520C280 420 520 620 820 480S1170 320 1260 380'];

/**
 * A few moments from the app, floating beside the closing call: ECScout
 * offering to chase cheques, a cheque clearing, a room taken.
 */
function ClosingMoments() {
    return (
        <div aria-hidden="true" className="relative hidden h-[26rem] lg:block">
            <div className="absolute top-2 left-0 w-80 motion-safe:animate-word-in" style={{ animationDelay: '500ms' }}>
                <div className="-rotate-3 motion-safe:animate-float">
                    <div className="rounded-2xl bg-white/95 p-4 text-slate-700 shadow-2xl ring-1 shadow-black/20 ring-white/60">
                        <div className="flex items-center gap-2.5">
                            <ScoutMark className="size-7 rounded-full" />
                            <ScoutWordmark withAi className="text-sm font-semibold text-brand-navy" />
                            <span className="ms-auto text-[11px] text-slate-400">just now</span>
                        </div>
                        <p className="mt-3 text-sm text-pretty text-slate-600">4 cheques are due this week. Shall I remind the clients?</p>
                        <div className="mt-3.5 flex gap-2">
                            <span className="rounded-full bg-brand-royal px-3 py-1 text-xs font-semibold text-white">Yes, remind them</span>
                            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">Not now</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="absolute top-44 right-0 w-72 motion-safe:animate-word-in" style={{ animationDelay: '750ms' }}>
                <div className="rotate-2 motion-safe:animate-float" style={{ animationDelay: '-1.6s' }}>
                    <div className="flex items-center gap-3 rounded-2xl bg-white/95 p-3.5 shadow-2xl ring-1 shadow-black/20 ring-white/60">
                        <span className="grid size-10 place-items-center rounded-xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200">
                            <Check className="size-5" strokeWidth={2.5} />
                        </span>
                        <div>
                            <p className="text-sm font-semibold text-slate-800">Cheque cleared</p>
                            <p className="text-xs text-slate-500">000412 · AED 42,500</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-0 left-14 w-72 motion-safe:animate-word-in" style={{ animationDelay: '1000ms' }}>
                <div className="-rotate-1 motion-safe:animate-float" style={{ animationDelay: '-3.2s' }}>
                    <div className="rounded-2xl bg-white/95 p-3.5 shadow-2xl ring-1 shadow-black/20 ring-white/60">
                        <div className="flex items-center gap-3">
                            <span className="grid size-10 place-items-center rounded-xl bg-brand-blue/10 text-brand-blue">
                                <BedDouble className="size-5" />
                            </span>
                            <div>
                                <p className="text-sm font-semibold text-slate-800">Room A-105 taken</p>
                                <p className="text-xs text-slate-500">Al Quoz Camp · sleeps 8</p>
                            </div>
                        </div>
                        <div className="mt-3 flex items-center gap-2.5 text-[11px] text-slate-500">
                            <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                                <span className="block h-full w-[94%] rounded-full bg-linear-to-r from-brand-blue to-brand-cyan" />
                            </span>
                            94% occupied
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

/**
 * The last call before the footer: a band of the brand's blues with light
 * sweeping through it, the invitation and both ways in on one side, and a
 * few moments from the app floating on the other.
 */
function ClosingSection() {
    const { appLinks, freeMonths } = usePage().props;

    return (
        <section aria-labelledby="closing-title" className="bg-white px-3 pb-20 sm:px-5 sm:pb-28">
            <Reveal
                threshold={0.3}
                className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-linear-to-br from-[#16399c] via-brand-royal to-[#1d6fc8] px-6 py-16 text-white sm:px-12 sm:py-20 lg:px-16 lg:py-20"
            >
                <div aria-hidden="true" className="absolute -top-40 -right-24 -z-10 size-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(28_181_224/0.5),transparent)] motion-safe:animate-drift-slow" />
                <div aria-hidden="true" className="absolute -bottom-56 -left-32 -z-10 size-[36rem] rounded-full bg-[radial-gradient(closest-side,rgb(245_180_21/0.22),transparent)] motion-safe:animate-drift" />
                <div aria-hidden="true" className="absolute top-1/2 right-[12%] -z-10 hidden size-[30rem] -translate-y-1/2 rounded-full border border-white/10 lg:block" />
                <div aria-hidden="true" className="absolute top-1/2 right-[12%] -z-10 hidden size-[42rem] translate-x-24 -translate-y-1/2 rounded-full border border-white/[0.06] lg:block" />
                <svg aria-hidden="true" viewBox="0 0 1200 600" preserveAspectRatio="none" fill="none" className="absolute inset-0 -z-10 size-full">
                    <defs>
                        <linearGradient id="closing-line" x1="0" x2="1200" y1="0" y2="0" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#fff" stopOpacity="0" />
                            <stop offset="0.5" stopColor="#fff" stopOpacity="0.3" />
                            <stop offset="1" stopColor="#f8e1a0" stopOpacity="0" />
                        </linearGradient>
                    </defs>
                    {closingLines.map((line) => (
                        <path key={line} d={line} stroke="url(#closing-line)" strokeWidth="1.25" />
                    ))}
                    {closingLines.map((line, index) => (
                        <path
                            key={`${line}-spark`}
                            d={line}
                            pathLength="1000"
                            stroke="#f8e1a0"
                            strokeOpacity="0.8"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeDasharray="60 940"
                            strokeDashoffset="1000"
                            className="motion-safe:animate-line-flow"
                            style={{ animationDelay: `${index * -4}s`, animationDuration: `${10 + index * 3}s` }}
                        />
                    ))}
                </svg>
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grain opacity-[0.07] mix-blend-overlay" />

                <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
                    <div className="text-center lg:text-start">
                        <p className="flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.2em] text-brand-sun uppercase motion-safe:animate-word-in lg:justify-start">
                            <span aria-hidden="true" className="h-px w-8 bg-linear-to-r from-brand-sun to-brand-sun/0" />
                            Ready when you are
                        </p>
                        <h2 id="closing-title" className="mt-5 font-display text-4xl leading-[1.08] font-extrabold tracking-[-0.035em] text-balance sm:text-[3.5rem]">
                            <Word delay={100}>See</Word> <Word delay={180}>EstateCamp</Word> <Word delay={260}>run</Word>{' '}
                            <Word delay={340}>
                                <span className="relative inline-block whitespace-nowrap">
                                    <span className="pe-[0.06em] font-serif text-[1.08em] font-normal tracking-normal text-brand-sun italic">your camps</span>
                                    <DrawnUnderline id="closing-underline" delay={900} className="-bottom-[0.1em] left-[3%] h-[0.26em] w-[94%]" />
                                </span>
                            </Word>
                        </h2>
                        <p className="mx-auto mt-5 max-w-xl text-lg text-pretty text-white/80 motion-safe:animate-word-in lg:mx-0" style={{ animationDelay: '460ms' }}>
                            Book a demo with our team, or start setting up your company today
                            {freeMonths > 0 ? (
                                <>
                                    , with your <span className="font-semibold text-brand-sun">{freePeriod(freeMonths)} free</span>.
                                </>
                            ) : (
                                '.'
                            )}
                        </p>

                        <div
                            className="mx-auto mt-9 flex max-w-72 flex-col items-center gap-3 motion-safe:animate-word-in sm:max-w-none sm:flex-row sm:justify-center sm:gap-4 lg:justify-start"
                            style={{ animationDelay: '580ms' }}
                        >
                            <DemoButton className={cn(buttonVariants({ variant: 'inverse', size: 'xl' }), 'w-full rounded-full shadow-xl shadow-black/15 sm:w-auto')}>
                                <CalendarCheck className="text-brand-royal" />
                                Book a demo
                            </DemoButton>
                            <a
                                href={appLinks.getStarted}
                                className={cn(buttonVariants({ size: 'xl' }), 'group w-full rounded-full bg-white/12 ring-1 ring-white/35 backdrop-blur-sm hover:bg-white/22 sm:w-auto')}
                            >
                                Get started
                                <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
                            </a>
                        </div>

                        <ul
                            className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-sm text-white/75 motion-safe:animate-word-in lg:justify-start"
                            style={{ animationDelay: '700ms' }}
                        >
                            {[...(freeMonths > 0 ? [{ icon: Gift, label: `${freePeriod(freeMonths).replace(/^first /, 'First ')} free on every plan` }] : []), ...promises].map(({ icon: Icon, label }) => (
                                <li key={label} className="flex items-center gap-2">
                                    <Icon className="size-4 text-brand-sun" />
                                    {label}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <ClosingMoments />
                </div>
            </Reveal>
        </section>
    );
}

export default function Home() {
    // The name and description search engines show, set in config/estatecamp.php.
    const { meta, freeMonths } = usePage().props;
    const homeQuestions = questions(freeMonths);

    return (
        <SiteLayout>
            <Head title={meta.title}>
                <meta head-key="description" name="description" content={meta.description} />
            </Head>

            <FaqStructuredData questions={homeQuestions} />
            <Hero />
            <StorySection />
            <ScoutSection />
            <FeaturesSection />
            <TeamsSection />
            <FaqSection />
            <ClosingSection />
        </SiteLayout>
    );
}
