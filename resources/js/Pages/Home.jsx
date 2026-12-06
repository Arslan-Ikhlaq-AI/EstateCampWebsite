import { buttonVariants } from '@/Components/ui/button';
import SiteLayout from '@/Layouts/SiteLayout';
import { Head, usePage } from '@inertiajs/react';
import { ArrowRight, Banknote, BedDouble, Bot, Building2, ChartLine, FileText, Landmark, MessagesSquare, ReceiptText, Users, Wrench } from 'lucide-react';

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

    return (
        <SiteLayout>
            <Head title="Camp & property management software">
                <meta
                    head-key="description"
                    name="description"
                    content="EstateCamp runs worker accommodation camps and properties in one place: rooms, contracts, cheques, maintenance, staff and reports."
                />
            </Head>

            <section className="relative isolate overflow-hidden bg-linear-to-b from-brand-mist to-white text-brand-navy">
                <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_50%_0%,rgb(28_181_224/0.28),transparent),radial-gradient(35%_50%_at_6%_85%,rgb(37_84_199/0.1),transparent),radial-gradient(30%_45%_at_95%_75%,rgb(245_180_21/0.1),transparent)] [mask-image:linear-gradient(to_bottom,black_65%,transparent)]"
                />
                <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-[radial-gradient(rgb(0_8_81/0.07)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(60%_55%_at_50%_30%,black,transparent)]"
                />

                <div className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 sm:py-32">
                    <p className="mx-auto w-fit rounded-full bg-white/70 px-4 py-1.5 text-xs font-medium text-brand-ink shadow-xs backdrop-blur-md inset-ring inset-ring-brand-cyan/25 sm:text-sm">
                        Worker accommodation &amp; property management
                    </p>
                    <h1 className="mt-6 font-display text-5xl font-extrabold tracking-[-0.035em] text-balance sm:text-7xl">
                        Run every camp from{' '}
                        <span className="bg-brand-gradient box-decoration-clone bg-clip-text pe-[0.08em] font-serif font-normal tracking-normal text-transparent italic">
                            one place
                        </span>
                    </h1>
                    <p className="mx-auto mt-6 max-w-2xl text-lg text-pretty text-slate-600">
                        Rooms, client contracts, cheques, maintenance and staff in one system that your office, area managers and camp bosses share.
                    </p>
                    <div className="mt-10 flex flex-wrap justify-center gap-3">
                        <a href={appLinks.getStarted} className={buttonVariants({ variant: 'brand', size: 'xl' })}>
                            Get started
                            <ArrowRight />
                        </a>
                        <a href={appLinks.login} className={buttonVariants({ variant: 'glass', size: 'xl' })}>
                            Log in
                        </a>
                    </div>
                </div>
            </section>

            <section id="features" className="scroll-mt-18 bg-white">
                <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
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

            <section id="coming-soon" className="scroll-mt-18 border-t border-brand-cyan/15 bg-brand-mist/70">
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
