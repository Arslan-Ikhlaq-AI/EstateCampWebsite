import { cn } from '@/lib/utils';
import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Where the page sits in a paginated list, with the pages around it.
 * Takes a Laravel paginator as Inertia sends it.
 */
export default function Pagination({ paginator, noun = 'results' }) {
    const { from, to, total, links, prev_page_url: previous, next_page_url: next } = paginator;
    const pages = links.slice(1, -1);

    if (total === 0) {
        return null;
    }

    const arrowClassName = 'grid size-9 place-items-center rounded-lg text-slate-600 ring-1 ring-slate-200 transition hover:bg-slate-50 hover:text-brand-navy focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none';

    return (
        <nav aria-label="Pagination" className="flex flex-col items-center justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:px-6">
            <p className="text-sm text-slate-500">
                Showing <span className="font-semibold text-slate-700 tabular-nums">{from}</span>–<span className="font-semibold text-slate-700 tabular-nums">{to}</span> of{' '}
                <span className="font-semibold text-slate-700 tabular-nums">{total}</span> {noun}
            </p>
            {pages.length > 1 && (
                <div className="flex items-center gap-1.5">
                    {previous ? (
                        <Link href={previous} preserveScroll className={arrowClassName}>
                            <ChevronLeft className="size-4" />
                            <span className="sr-only">Previous page</span>
                        </Link>
                    ) : (
                        <span className={cn(arrowClassName, 'pointer-events-none opacity-40')}>
                            <ChevronLeft className="size-4" />
                        </span>
                    )}
                    {pages.map((link, index) =>
                        link.url ? (
                            <Link
                                key={`${link.label}-${index}`}
                                href={link.url}
                                preserveScroll
                                aria-current={link.active ? 'page' : undefined}
                                className={cn(
                                    'hidden h-9 min-w-9 place-items-center rounded-lg px-2 text-sm font-medium tabular-nums transition focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none sm:grid',
                                    link.active ? 'bg-brand-royal text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-brand-navy',
                                )}
                            >
                                {link.label}
                            </Link>
                        ) : (
                            <span key={`gap-${index}`} className="hidden px-1 text-slate-400 sm:inline">
                                …
                            </span>
                        ),
                    )}
                    {next ? (
                        <Link href={next} preserveScroll className={arrowClassName}>
                            <ChevronRight className="size-4" />
                            <span className="sr-only">Next page</span>
                        </Link>
                    ) : (
                        <span className={cn(arrowClassName, 'pointer-events-none opacity-40')}>
                            <ChevronRight className="size-4" />
                        </span>
                    )}
                </div>
            )}
        </nav>
    );
}
