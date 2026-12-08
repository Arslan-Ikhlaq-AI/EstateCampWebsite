import BrandLogo from '@/Components/BrandLogo';
import { useDemoRequest } from '@/Components/DemoRequest';
import { buttonVariants } from '@/Components/ui/button';
import { navigation } from '@/lib/site-navigation';
import { cn } from '@/lib/utils';
import { usePage } from '@inertiajs/react';
import { ArrowUp, ArrowUpRight, CalendarCheck, Languages, LifeBuoy, Mail } from 'lucide-react';

/** What the Features section covers, each a way back to it. */
const modules = ['Properties & rooms', 'Contracts & clients', 'Cheques & payments', 'Quotations', 'Reports & analysis', 'Team chat'];

const linkClassName = 'group inline-flex items-center gap-1 text-[0.9375rem] text-slate-600 transition-colors duration-200 hover:text-brand-navy';

/** A footer link's arrow, sliding in on hover. */
function LinkArrow() {
    return <ArrowUpRight aria-hidden="true" className="size-3.5 -translate-x-1 text-brand-ink opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100" />;
}

/** One titled column of the footer's links. */
function FooterColumn({ id, title, children }) {
    return (
        <nav aria-labelledby={id}>
            <h2 id={id} className="text-xs font-semibold tracking-[0.18em] text-slate-400 uppercase">
                {title}
            </h2>
            <ul className="mt-5 flex flex-col gap-3.5">{children}</ul>
        </nav>
    );
}

/**
 * The foot of every page: what EstateCamp is, with a way to book a demo, the
 * sections and modules to jump back to, the ways into the app, and the
 * name drawn large and fading underneath.
 */
export default function SiteFooter() {
    const { appLinks, contactEmails } = usePage().props;
    const demoRequest = useDemoRequest();

    return (
        <footer className="relative isolate overflow-hidden bg-white">
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-brand-cyan/50 to-transparent" />
            <div aria-hidden="true" className="absolute -top-48 left-1/2 -z-10 h-96 w-[64rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(28_181_224/0.09),transparent)]" />

            <div className="mx-auto max-w-7xl px-5 pt-16 sm:px-8 sm:pt-20">
                <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4 lg:grid-cols-[minmax(0,1.6fr)_repeat(4,minmax(0,1fr))] lg:gap-10">
                    <div className="col-span-2 max-w-sm md:col-span-4 lg:col-span-1">
                        <BrandLogo tagline={false} className="gap-2.5 [&_img]:size-11 [&>span]:text-2xl" />
                        <p className="mt-5 text-pretty text-slate-600">
                            The AI-powered system for camps, staff housing and property teams: rooms, contracts, cheques, quotations, payments and your team in one place.
                        </p>
                        <div className="mt-7 flex flex-wrap items-center gap-3">
                            <button type="button" aria-haspopup="dialog" onClick={demoRequest.open} className={cn(buttonVariants({ variant: 'brand', size: 'lg' }), 'rounded-full px-5')}>
                                <CalendarCheck />
                                Book a demo
                            </button>
                            <span className="inline-flex h-10 items-center gap-2 rounded-full bg-slate-50 px-4 text-sm text-slate-600 ring-1 ring-slate-200/80">
                                <Languages aria-hidden="true" className="size-4 text-brand-ink" />
                                English
                                <span aria-hidden="true" className="size-1 rounded-full bg-slate-300" />
                                <span lang="ar" dir="rtl">
                                    العربية
                                </span>
                            </span>
                        </div>
                    </div>

                    <FooterColumn id="footer-explore" title="Explore">
                        {navigation.map(({ label, href }) => (
                            <li key={href}>
                                <a href={href} className={linkClassName}>
                                    {label === 'Product' ? 'Product tour' : label}
                                    <LinkArrow />
                                </a>
                            </li>
                        ))}
                    </FooterColumn>

                    <FooterColumn id="footer-modules" title="Modules">
                        {modules.map((module) => (
                            <li key={module}>
                                <a href="#features" className={linkClassName}>
                                    {module}
                                    <LinkArrow />
                                </a>
                            </li>
                        ))}
                    </FooterColumn>

                    <FooterColumn id="footer-start" title="Get going">
                        <li>
                            <button type="button" aria-haspopup="dialog" onClick={demoRequest.open} className={linkClassName}>
                                Book a demo
                                <LinkArrow />
                            </button>
                        </li>
                        <li>
                            <a href={appLinks.getStarted} className={linkClassName}>
                                Set up your company
                                <LinkArrow />
                            </a>
                        </li>
                        <li>
                            <a href={appLinks.login} className={linkClassName}>
                                Log in
                                <LinkArrow />
                            </a>
                        </li>
                        <li>
                            <a href={appLinks.terms} className={linkClassName}>
                                Terms of Service
                                <LinkArrow />
                            </a>
                        </li>
                    </FooterColumn>

                    <FooterColumn id="footer-contact" title="Contact">
                        <li>
                            <span className="block text-xs text-slate-400">Sales &amp; general</span>
                            <a href={`mailto:${contactEmails.contact}`} className={cn(linkClassName, 'mt-1 break-all')}>
                                <Mail aria-hidden="true" className="size-4 shrink-0 text-brand-ink" />
                                {contactEmails.contact}
                            </a>
                        </li>
                        <li>
                            <span className="block text-xs text-slate-400">Help &amp; support</span>
                            <a href={`mailto:${contactEmails.support}`} className={cn(linkClassName, 'mt-1 break-all')}>
                                <LifeBuoy aria-hidden="true" className="size-4 shrink-0 text-brand-ink" />
                                {contactEmails.support}
                            </a>
                        </li>
                    </FooterColumn>
                </div>

                <div className="mt-16 flex flex-col gap-4 border-t border-slate-200/80 py-6 text-sm text-slate-500 lg:flex-row lg:items-center lg:justify-between">
                    <p>© {new Date().getFullYear()} EstateCamp. All rights reserved.</p>
                    <p className="flex items-center gap-2">
                        <span aria-hidden="true" className="size-1.5 rounded-full bg-gold" />
                        Made for camps, staff housing &amp; property teams
                    </p>
                    <button
                        type="button"
                        onClick={() => window.scrollTo({ top: 0 })}
                        className="group inline-flex items-center gap-2.5 self-start font-medium whitespace-nowrap text-slate-600 transition-colors hover:text-brand-navy lg:self-auto"
                    >
                        Back to top
                        <span className="grid size-8 place-items-center rounded-full bg-white ring-1 ring-slate-200 transition duration-300 group-hover:-translate-y-0.5 group-hover:ring-brand-cyan/50">
                            <ArrowUp className="size-4" />
                        </span>
                    </button>
                </div>
            </div>

            <div aria-hidden="true" className="pointer-events-none overflow-hidden select-none">
                <p className="-mb-[0.24em] text-center font-display text-[20vw] leading-none font-semibold tracking-[-0.035em] whitespace-nowrap text-brand-blue/[0.09] mask-[linear-gradient(to_bottom,black_35%,transparent_95%)] lg:text-[15.5rem]">
                    Estate<span className="font-serif font-normal tracking-[-0.02em] italic">Camp</span>
                </p>
            </div>
        </footer>
    );
}
