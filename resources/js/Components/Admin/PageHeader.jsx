import { Link } from '@inertiajs/react';
import { ChevronRight } from 'lucide-react';

/**
 * The top of an admin page: where it sits, its title and what it is for,
 * with the page's actions on the right.
 */
export default function PageHeader({ title, description, breadcrumbs = [], actions }) {
    return (
        <header className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
                {breadcrumbs.length > 0 && (
                    <nav aria-label="Breadcrumb" className="mb-2 flex items-center gap-1 text-sm text-slate-500">
                        {breadcrumbs.map((crumb) => (
                            <span key={crumb.href} className="flex items-center gap-1">
                                <Link href={crumb.href} className="rounded transition hover:text-brand-navy focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none">
                                    {crumb.label}
                                </Link>
                                <ChevronRight className="size-3.5 text-slate-300" />
                            </span>
                        ))}
                    </nav>
                )}
                <h1 className="font-display text-2xl font-bold tracking-tight text-brand-navy sm:text-[1.75rem]">{title}</h1>
                {description && <p className="mt-1 text-pretty text-slate-500">{description}</p>}
            </div>
            {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
        </header>
    );
}
