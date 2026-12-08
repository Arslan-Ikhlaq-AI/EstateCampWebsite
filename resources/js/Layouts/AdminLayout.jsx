import Avatar from '@/Components/Admin/Avatar';
import Toaster from '@/Components/Admin/Toaster';
import { BrandMark, BrandWordmark } from '@/Components/BrandLogo';
import { buttonVariants } from '@/Components/ui/button';
import { cn } from '@/lib/utils';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { ArrowUpRight, Inbox, KeyRound, LayoutDashboard, LogOut, Mail, Menu, UserRound, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

/**
 * The admin panel's sections, grouped as the sidebar shows them. `count`
 * names a figure from the shared `admin` prop shown beside the link.
 */
const sections = [
    {
        title: 'Sales',
        items: [
            { label: 'Overview', route: 'admin.dashboard', match: 'admin.dashboard', icon: LayoutDashboard },
            { label: 'Demo requests', route: 'admin.demo-requests.index', match: 'admin.demo-requests.*', icon: Inbox, count: 'newRequests' },
        ],
    },
    {
        title: 'Settings',
        items: [
            { label: 'Email', route: 'admin.settings.mail.edit', match: 'admin.settings.mail.*', icon: Mail },
            { label: 'Your account', route: 'admin.account.edit', match: 'admin.account.*', icon: UserRound },
        ],
    },
];

function Brand() {
    return (
        <Link href={route('admin.dashboard')} className="group/brand flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
            <BrandMark className="size-9" />
            <BrandWordmark className="text-[1.35rem]" />
            <span className="ms-0.5 rounded-md bg-brand-mist px-1.5 py-0.5 text-[0.6875rem] font-semibold tracking-wide text-brand-ink uppercase ring-1 ring-brand-cyan/20">Admin</span>
        </Link>
    );
}

function Navigation() {
    const { admin } = usePage().props;

    return (
        <nav aria-label="Admin" className="flex flex-col gap-6">
            {sections.map((section) => (
                <div key={section.title}>
                    <p className="px-3 text-[0.6875rem] font-semibold tracking-[0.14em] text-slate-400 uppercase">{section.title}</p>
                    <ul className="mt-2 flex flex-col gap-0.5">
                        {section.items.map(({ label, route: name, match, icon: Icon, count }) => {
                            const isCurrent = route().current(match);
                            const figure = count ? admin?.[count] : 0;

                            return (
                                <li key={name}>
                                    <Link
                                        href={route(name)}
                                        aria-current={isCurrent ? 'page' : undefined}
                                        className={cn(
                                            'group flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium transition outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
                                            isCurrent ? 'bg-brand-mist text-brand-navy ring-1 ring-brand-cyan/20' : 'text-slate-600 hover:bg-slate-100 hover:text-brand-navy',
                                        )}
                                    >
                                        <Icon className={cn('size-4.5', isCurrent ? 'text-brand-ink' : 'text-slate-400 group-hover:text-slate-500')} />
                                        <span className="flex-1">{label}</span>
                                        {figure > 0 && (
                                            <span className="min-w-6 rounded-full bg-brand-blue px-1.5 py-0.5 text-center text-[0.6875rem] font-bold text-white tabular-nums" title={`${figure} new`}>
                                                {figure}
                                            </span>
                                        )}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            ))}
        </nav>
    );
}

function Account() {
    const { auth } = usePage().props;

    return (
        <div className="flex flex-col gap-1 border-t border-slate-200/80 p-3">
            <a
                href={route('home')}
                target="_blank"
                rel="noreferrer"
                className="group flex h-9 items-center gap-3 rounded-lg px-3 text-sm font-medium text-slate-600 transition outline-none hover:bg-slate-100 hover:text-brand-navy focus-visible:ring-3 focus-visible:ring-ring/50"
            >
                <ArrowUpRight className="size-4.5 text-slate-400 group-hover:text-slate-500" />
                View website
            </a>
            <div className="mt-1 flex items-center gap-1 rounded-xl bg-slate-50 p-1.5 ring-1 ring-slate-200/70">
                <Link
                    href={route('admin.account.edit')}
                    className="flex min-w-0 flex-1 items-center gap-3 rounded-lg p-1 transition outline-none hover:bg-white focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                    <Avatar name={auth.user.name} className="size-8" />
                    <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-slate-800">{auth.user.name}</span>
                        <span className="block truncate text-xs text-slate-500">{auth.user.email}</span>
                    </span>
                </Link>
                <Link
                    href={route('admin.logout')}
                    method="post"
                    as="button"
                    className="grid size-8 shrink-0 place-items-center rounded-lg text-slate-400 transition hover:bg-white hover:text-rose-600 hover:shadow-xs focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                    <LogOut className="size-4" />
                    <span className="sr-only">Sign out</span>
                </Link>
            </div>
        </div>
    );
}

/**
 * A reminder on every page while the admin signed in with a weak password,
 * such as the starter one the seeder gives, until they choose their own.
 */
function WeakPasswordNotice() {
    const { admin } = usePage().props;

    if (!admin?.weakPassword || route().current('admin.account.*')) {
        return null;
    }

    return (
        <div role="status" className="mb-6 flex flex-col gap-3 rounded-2xl bg-amber-50 p-4 ring-1 ring-amber-200/80 sm:flex-row sm:items-center sm:gap-4">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-amber-100 text-amber-700">
                <KeyRound className="size-4.5" />
            </span>
            <p className="flex-1 text-sm text-amber-900">
                <span className="font-semibold">You’re using the starter password.</span> Choose your own so only you can sign in with this account.
            </p>
            <Link href={route('admin.account.edit')} className={cn(buttonVariants(), 'self-start sm:self-auto')}>
                Change password
            </Link>
        </div>
    );
}

/**
 * The menu as a drawer from the left on small screens, closed again when a
 * link takes the admin to another page.
 */
function MobileMenu() {
    const dialogRef = useRef(null);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (isOpen && !dialog.open) {
            dialog.showModal();
        }

        if (!isOpen && dialog.open) {
            dialog.close();
        }
    }, [isOpen]);

    useEffect(() => router.on('navigate', () => setIsOpen(false)), []);

    return (
        <>
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="grid size-10 place-items-center rounded-lg text-slate-600 ring-1 ring-slate-200 transition hover:bg-slate-50 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
                <Menu className="size-5" />
                <span className="sr-only">Open menu</span>
            </button>
            <dialog
                ref={dialogRef}
                aria-label="Menu"
                onClose={() => setIsOpen(false)}
                onClick={(event) => event.target === event.currentTarget && dialogRef.current.close()}
                className="m-0 h-dvh max-h-none w-[min(18rem,85vw)] -translate-x-full bg-transparent p-0 transition-[translate,display,overlay] transition-discrete duration-300 ease-out backdrop:bg-brand-navy/0 backdrop:transition-[background-color,display,overlay] backdrop:transition-discrete backdrop:duration-300 open:translate-x-0 open:backdrop:bg-brand-navy/40 starting:open:-translate-x-full starting:open:backdrop:bg-brand-navy/0"
            >
                <div className="flex h-full flex-col bg-white shadow-2xl">
                    <div className="flex h-16 items-center justify-between gap-2 border-b border-slate-200/80 px-4">
                        <Brand />
                        <button
                            type="button"
                            onClick={() => dialogRef.current.close()}
                            className="grid size-9 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                        >
                            <X className="size-5" />
                            <span className="sr-only">Close menu</span>
                        </button>
                    </div>
                    <div className="flex-1 overflow-y-auto px-3 py-5">
                        <Navigation />
                    </div>
                    <Account />
                </div>
            </dialog>
        </>
    );
}

/**
 * The frame of every admin page: the sidebar with the sections, the new
 * requests waiting, and the signed-in admin; a top bar with the menu on
 * small screens; a reminder to replace a weak password; and the toasts. Kept by Inertia between admin pages, so
 * the sidebar stays put. Search engines are asked to leave it out.
 */
export default function AdminLayout({ children }) {
    return (
        <div className="min-h-dvh bg-[#f5f8fc]">
            <Head>
                <meta name="robots" content="noindex, nofollow" />
            </Head>

            <aside className="fixed inset-y-0 start-0 z-30 hidden w-64 flex-col border-e border-slate-200/80 bg-white lg:flex">
                <div className="flex h-18 items-center px-5">
                    <Brand />
                </div>
                <div className="flex-1 overflow-y-auto px-3 py-4">
                    <Navigation />
                </div>
                <Account />
            </aside>

            <div className="lg:ps-64">
                <div className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-slate-200/80 bg-white/85 px-4 backdrop-blur-md sm:px-6 lg:hidden">
                    <Brand />
                    <MobileMenu />
                </div>

                <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
                    <WeakPasswordNotice />
                    {children}
                </main>
            </div>

            <Toaster />
        </div>
    );
}
