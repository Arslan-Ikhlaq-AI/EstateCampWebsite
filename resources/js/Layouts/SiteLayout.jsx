import BrandLogo from '@/Components/BrandLogo';
import { buttonVariants } from '@/Components/ui/button';
import { cn } from '@/lib/utils';
import { usePage } from '@inertiajs/react';

const navigation = [
    { label: 'Features', href: '#features' },
    { label: 'Coming soon', href: '#coming-soon' },
];

/**
 * The frame of every website page: a sticky frosted-glass header with the logo,
 * section links and the way into the app, and the footer underneath.
 */
export default function SiteLayout({ children }) {
    const { appLinks } = usePage().props;

    return (
        <div className="flex min-h-screen flex-col">
            <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/70 backdrop-blur-xl">
                <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
                    <BrandLogo tagline={false} className="[&_svg]:size-10 [&>span]:text-2xl" />

                    <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
                        {navigation.map((item) => (
                            <a key={item.href} href={item.href} className={buttonVariants({ variant: 'ghost' })}>
                                {item.label}
                            </a>
                        ))}
                    </nav>

                    <div className="flex items-center gap-2">
                        <a href={appLinks.login} className={cn(buttonVariants({ variant: 'ghost' }), 'hidden sm:inline-flex')}>
                            Log in
                        </a>
                        <a href={appLinks.getStarted} className={buttonVariants({ variant: 'brand' })}>
                            Get started
                        </a>
                    </div>
                </div>
            </header>

            <main className="flex-1">{children}</main>

            <footer className="border-t border-slate-200 bg-white">
                <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                    <BrandLogo tagline={false} className="[&_svg]:size-9 [&>span]:text-xl" />
                    <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
                        <a href={appLinks.terms} className="hover:text-slate-900">
                            Terms of Service
                        </a>
                        <a href={appLinks.login} className="hover:text-slate-900">
                            Log in
                        </a>
                    </nav>
                    <p className="text-sm text-slate-500">© {new Date().getFullYear()} EstateCamp. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
