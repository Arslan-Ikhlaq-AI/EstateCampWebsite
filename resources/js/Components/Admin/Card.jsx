import { cn } from '@/lib/utils';

/**
 * The admin panel's white panel, on the misty page background.
 */
export function Card({ className, children, ...props }) {
    return (
        <section className={cn('rounded-2xl bg-white shadow-xs ring-1 ring-slate-200/70', className)} {...props}>
            {children}
        </section>
    );
}

/**
 * A card's title row: the title and a line about it, with actions on the right.
 */
export function CardHeader({ title, description, action, className, id }) {
    return (
        <div className={cn('flex items-start justify-between gap-4 px-5 pt-5 sm:px-6', className)}>
            <div className="min-w-0">
                <h2 id={id} className="font-display text-[0.9375rem] font-semibold text-brand-navy">
                    {title}
                </h2>
                {description && <p className="mt-0.5 text-sm text-slate-500">{description}</p>}
            </div>
            {action && <div className="shrink-0">{action}</div>}
        </div>
    );
}
