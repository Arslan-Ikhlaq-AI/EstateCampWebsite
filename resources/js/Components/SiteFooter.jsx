import BrandLogo from '@/Components/BrandLogo';
import { useDemoRequest } from '@/Components/DemoRequest';
import { useNavigation, useSectionHref } from '@/lib/site-navigation';
import { usePage } from '@inertiajs/react';
import { ArrowUp } from 'lucide-react';

/** What the Features section covers, each a way back to it. */
const modules = ['Properties & rooms', 'Contracts & clients', 'Cheques & payments', 'Quotations', 'Reports & analysis', 'Team chat'];

const linkClassName =
    'text-[0.9375rem] text-slate-600 decoration-brand-cyan/50 underline-offset-4 transition-colors duration-200 hover:text-brand-navy hover:underline';

/** One titled column of the footer's links. */
function FooterColumn({ id, title, className, children }) {
    return (
        <nav aria-labelledby={id} className={className}>
            <h2 id={id} className="text-sm font-semibold text-brand-navy">
                {title}
            </h2>
            <ul className="mt-4 flex flex-col gap-3">{children}</ul>
        </nav>
    );
}

/**
 * The foot of every page, on the site's pale sky: what EstateCamp is, the
 * sections and modules to jump back to, the ways into the app and who to
 * write to, then the small print and a way back to the top.
 */
export default function SiteFooter() {
    const { appLinks, contactEmails } = usePage().props;
    const demoRequest = useDemoRequest();
    const navigation = useNavigation();
    const sectionHref = useSectionHref();

    return (
        <footer className="border-t border-brand-cyan/15 bg-brand-mist/60">
            <div className="mx-auto max-w-7xl px-5 pt-16 pb-8 sm:px-8 sm:pt-20">
                <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4 lg:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,0.85fr))_minmax(0,1.15fr)] lg:gap-10">
                    <div className="col-span-2 max-w-sm md:col-span-4 lg:col-span-1 lg:max-w-xs">
                        <BrandLogo tagline={false} className="gap-2.5 [&_img]:size-10 [&>span]:text-2xl" />
                        <p className="mt-5 text-pretty text-slate-600">
                            Software for camps, staff housing and property teams. Rooms, contracts, cheques and payments in one place.
                        </p>
                        <p className="mt-5 font-serif text-lg text-brand-ink italic">Made for the people who keep camps running.</p>
                    </div>

                    <FooterColumn id="footer-product" title="Product">
                        {navigation.map(({ label, href }) => (
                            <li key={href}>
                                <a href={href} className={linkClassName}>
                                    {label === 'Product' ? 'Product tour' : label}
                                </a>
                            </li>
                        ))}
                    </FooterColumn>

                    <FooterColumn id="footer-modules" title="Modules">
                        {modules.map((module) => (
                            <li key={module}>
                                <a href={sectionHref('features')} className={linkClassName}>
                                    {module}
                                </a>
                            </li>
                        ))}
                    </FooterColumn>

                    <FooterColumn id="footer-start" title="Get started">
                        <li>
                            <button type="button" aria-haspopup="dialog" onClick={demoRequest.open} className={linkClassName}>
                                Book a demo
                            </button>
                        </li>
                        <li>
                            <a href={appLinks.getStarted} className={linkClassName}>
                                Set up your company
                            </a>
                        </li>
                        <li>
                            <a href={appLinks.login} className={linkClassName}>
                                Log in
                            </a>
                        </li>
                    </FooterColumn>

                    <FooterColumn id="footer-contact" title="Contact" className="col-span-2 md:col-span-1">
                        <li>
                            <span className="block text-sm text-slate-500">Sales and general</span>
                            <a href={`mailto:${contactEmails.contact}`} className={linkClassName}>
                                {contactEmails.contact}
                            </a>
                        </li>
                        <li>
                            <span className="block text-sm text-slate-500">Help and support</span>
                            <a href={`mailto:${contactEmails.support}`} className={linkClassName}>
                                {contactEmails.support}
                            </a>
                        </li>
                    </FooterColumn>
                </div>

                <div className="mt-16 flex flex-col gap-4 border-t border-slate-300/50 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
                    <p className="flex flex-wrap items-center gap-x-5 gap-y-2">
                        <span>© {new Date().getFullYear()} EstateCamp. All rights reserved.</span>
                        <a
                            href={appLinks.terms}
                            className="decoration-brand-cyan/50 underline-offset-4 transition-colors hover:text-brand-navy hover:underline"
                        >
                            Terms of Service
                        </a>
                    </p>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                        <p>
                            In English and{' '}
                            <span lang="ar" dir="rtl">
                                العربية
                            </span>
                        </p>
                        <button
                            type="button"
                            onClick={() => window.scrollTo({ top: 0 })}
                            className="inline-flex items-center gap-1.5 font-medium text-slate-600 transition-colors hover:text-brand-navy"
                        >
                            Back to top
                            <ArrowUp aria-hidden="true" className="size-4" />
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
}
