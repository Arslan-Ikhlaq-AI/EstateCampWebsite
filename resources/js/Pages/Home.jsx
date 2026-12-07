import DashboardPreview from '@/Components/DashboardPreview';
import { buttonVariants } from '@/Components/ui/button';
import SiteLayout from '@/Layouts/SiteLayout';
import { cn } from '@/lib/utils';
import { Head, usePage } from '@inertiajs/react';
import { ArrowRight, Banknote, BedDouble, Bot, Building2, ChartLine, FileText, Landmark, MessagesSquare, Play, ReceiptText, Users, Wrench } from 'lucide-react';
import { lazy, Suspense, useState } from 'react';

/** The tour only loads when someone asks for it: pointing at "Book a demo" starts the download. */
const loadProductTour = () => import('@/Components/ProductTour/ProductTour');
const ProductTour = lazy(loadProductTour);

const features = [
    { icon: Building2, title: 'Properties & units', text: 'Rooms, shops and apartments by floor or block, with occupancy at a glance.' },
    { icon: BedDouble, title: 'Room allocation', text: 'See which client holds every room, coloured by client type.' },
    { icon: FileText, title: 'Contracts & clients', text: 'Tenant contracts for companies and individuals, with documents and deposits.' },
    { icon: Banknote, title: 'Cheques & payments', text: 'Every cheque by stage, from received to cashed, alongside bank and cash payments.' },
    { icon: Landmark, title: 'Landlords & head leases', text: 'Your own leases, landlord cheques and renewals kept in one record.' },
    { icon: Wrench, title: 'Maintenance contracts', text: 'AMC and pest control visits, with alerts before they fall due.' },
    { icon: Users, title: 'Staff & payroll', text: 'Attendance, leave and monthly salaries, paid in full or in parts.' },
    { icon: ChartLine, title: 'Reports & analysis', text: 'Revenue per property, income against expenses, and printable reports.' },
];

const comingSoon = [
    { icon: ReceiptText, title: 'Quotations', text: 'Send clients priced quotations and turn the accepted ones into contracts.' },
    { icon: MessagesSquare, title: 'Team chat', text: 'Talk with your office, area managers and camp bosses inside EstateCamp.' },
    { icon: Bot, title: 'AI assistant', text: 'Ask questions, find records and create contracts by chatting.' },
];

export default function Home() {
    const { appLinks } = usePage().props;
    const [tour, setTour] = useState({ isLoaded: false, isOpen: false });

    return (
        <SiteLayout>
            <Head title="Camp & property management software">
                <meta
                    head-key="description"
                    name="description"
                    content="EstateCamp runs worker accommodation camps and properties in one place: rooms, contracts, cheques, maintenance, staff and reports."
                />
            </Head>

            <section id="product" className="relative scroll-mt-24 overflow-x-clip px-5 pt-12 sm:px-8 sm:pt-16">
                <div className="mx-auto max-w-4xl text-center">
                    <a
                        href="#coming-soon"
                        className="group inline-flex max-w-full items-center gap-2.5 rounded-full bg-white/70 p-1 pe-4 text-sm font-medium text-slate-700 shadow-xs ring-1 ring-brand-blue/15 backdrop-blur-md transition hover:bg-white hover:ring-brand-blue/30"
                    >
                        <span className="shrink-0 rounded-full bg-brand-gradient px-2.5 py-0.5 text-xs font-semibold text-white shadow-sm">Coming soon</span>
                        <span className="truncate sm:hidden">AI assistant, chat &amp; more</span>
                        <span className="hidden sm:inline">AI assistant, team chat &amp; quotations</span>
                        <ArrowRight className="size-3.5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5" />
                    </a>
                    <h1 className="mt-7 font-display text-[2.625rem] leading-[1.08] font-extrabold tracking-[-0.04em] text-balance text-brand-navy sm:text-7xl sm:leading-none">
                        Run every camp{' '}
                        <span className="relative inline-block whitespace-nowrap">
                            <span className="bg-brand-gradient bg-clip-text pe-[0.08em] font-serif font-normal tracking-normal text-transparent italic">like clockwork</span>
                            {/* A hand-drawn stroke under the words, drawing itself in. */}
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 300 20"
                                preserveAspectRatio="none"
                                fill="none"
                                className="absolute -bottom-[0.12em] left-[2%] h-[0.28em] w-[96%] overflow-visible"
                            >
                                <path
                                    d="M3 15C70 6 160 3 297 9"
                                    pathLength="1"
                                    stroke="url(#hero-underline)"
                                    strokeWidth="5"
                                    strokeLinecap="round"
                                    strokeDasharray="1"
                                    className="motion-safe:animate-draw"
                                />
                                <path
                                    d="M40 18C110 12 190 11 262 14"
                                    pathLength="1"
                                    stroke="url(#hero-underline)"
                                    strokeOpacity="0.45"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    strokeDasharray="1"
                                    className="motion-safe:animate-draw motion-safe:[animation-delay:0.75s]"
                                />
                                <defs>
                                    <linearGradient id="hero-underline" x1="0" x2="300" y1="0" y2="0" gradientUnits="userSpaceOnUse">
                                        <stop stopColor="#f5b415" />
                                        <stop offset="1" stopColor="#f8c94a" />
                                    </linearGradient>
                                </defs>
                            </svg>
                        </span>
                    </h1>
                    <p className="mx-auto mt-7 max-w-2xl text-lg text-pretty text-slate-600 sm:text-xl">
                        Rooms, client contracts, cheques, maintenance and staff in one calm system that your office, area managers and camp bosses share.
                    </p>
                    <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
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
                        <button
                            type="button"
                            aria-haspopup="dialog"
                            onClick={() => setTour({ isLoaded: true, isOpen: true })}
                            onPointerEnter={loadProductTour}
                            onFocus={loadProductTour}
                            className={cn(
                                buttonVariants({ variant: 'glass', size: 'xl' }),
                                'group w-full max-w-72 rounded-full ps-2 pe-7 shadow-lg shadow-brand-navy/5 ring-1 ring-white/80 sm:w-auto',
                            )}
                        >
                            <span className="relative grid size-9 place-items-center rounded-full bg-brand-navy text-white shadow-md shadow-brand-navy/30 transition-transform duration-300 group-hover:scale-105">
                                <span className="absolute inset-0 rounded-full bg-brand-cyan/40 motion-safe:animate-ping motion-safe:[animation-duration:2.4s]" />
                                <Play className="relative size-3.5 translate-x-px fill-current" />
                            </span>
                            Book a demo
                        </button>
                    </div>
                </div>

                <figure className="relative mx-auto mt-16 max-w-6xl sm:mt-20">
                    {/* Clipped at the bottom, so the frame's glow fades out with the preview instead of boxing it in. */}
                    <div className="-mx-5 -mt-12 overflow-hidden px-5 pt-12 sm:-mx-16 sm:px-16">
                        <div className="rounded-[1.75rem] border border-brand-blue/25 bg-white/45 p-2 shadow-[0_30px_80px_-20px_rgb(37_84_199/0.3)] backdrop-blur-sm sm:p-2.5">
                            <div className="h-[34rem] overflow-hidden rounded-[1.25rem] ring-1 ring-slate-200/80 sm:h-[40rem]">
                                <DashboardPreview className="h-full" />
                            </div>
                        </div>
                    </div>
                    <figcaption className="sr-only">
                        The EstateCamp dashboard for a demo company with two properties: occupancy, monthly rent roll, six months of collections, outstanding
                        invoices and the latest payments.
                    </figcaption>
                    <div aria-hidden="true" className="pointer-events-none absolute -inset-x-5 bottom-0 h-56 bg-linear-to-t from-white via-white/85 to-transparent sm:-inset-x-16" />
                </figure>

                {tour.isLoaded && (
                    <Suspense fallback={null}>
                        <ProductTour open={tour.isOpen} onClose={() => setTour((current) => ({ ...current, isOpen: false }))} />
                    </Suspense>
                )}
            </section>

            <section id="features" className="scroll-mt-24 bg-white">
                <div className="mx-auto max-w-7xl px-5 pt-12 pb-24 sm:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-brand-navy sm:text-5xl">Everything your camps run on</h2>
                        <p className="mt-4 text-lg text-slate-600">From the first room to the monthly report, without spreadsheets or paper registers.</p>
                    </div>

                    <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {features.map(({ icon: Icon, title, text }) => (
                            <article
                                key={title}
                                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition duration-200 hover:border-brand-cyan/40 hover:shadow-lg hover:shadow-brand-cyan/10 motion-safe:hover:-translate-y-0.5"
                            >
                                <span className="grid size-11 place-items-center rounded-xl bg-linear-to-br from-brand-cyan/20 to-brand-cyan/5 text-brand-ink inset-ring inset-ring-brand-cyan/20">
                                    <Icon className="size-5" />
                                </span>
                                <h3 className="mt-5 font-display text-lg font-bold text-slate-900">{title}</h3>
                                <p className="mt-2 text-slate-600">{text}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section id="coming-soon" className="scroll-mt-24 border-t border-brand-cyan/15 bg-brand-mist/70">
                <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-brand-navy sm:text-5xl">Coming soon</h2>
                        <p className="mt-4 text-lg text-slate-600">What we are building next for EstateCamp.</p>
                    </div>

                    <div className="mt-16 grid gap-5 md:grid-cols-3">
                        {comingSoon.map(({ icon: Icon, title, text }) => (
                            <article
                                key={title}
                                className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-xs backdrop-blur-sm transition duration-200 hover:border-gold/40 hover:shadow-lg hover:shadow-gold/10 motion-safe:hover:-translate-y-0.5"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="grid size-11 place-items-center rounded-xl bg-gold/15 text-gold-ink">
                                        <Icon className="size-5" />
                                    </span>
                                    <span className="rounded-full bg-gold/15 px-2.5 py-1 text-xs font-semibold text-gold-ink">Coming soon</span>
                                </div>
                                <h3 className="mt-5 font-display text-lg font-bold text-slate-900">{title}</h3>
                                <p className="mt-2 text-slate-600">{text}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </SiteLayout>
    );
}
