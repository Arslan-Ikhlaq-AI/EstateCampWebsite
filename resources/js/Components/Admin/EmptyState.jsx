import { cn } from '@/lib/utils';

/**
 * What a list shows while it has nothing in it, and what to do about it.
 */
export default function EmptyState({ icon: Icon, title, description, action, className }) {
    return (
        <div className={cn('flex flex-col items-center px-6 py-14 text-center', className)}>
            <span className="grid size-12 place-items-center rounded-2xl bg-brand-mist text-brand-ink ring-1 ring-brand-cyan/20">
                <Icon className="size-5" />
            </span>
            <p className="mt-4 font-display font-semibold text-brand-navy">{title}</p>
            {description && <p className="mt-1 max-w-sm text-sm text-pretty text-slate-500">{description}</p>}
            {action && <div className="mt-5">{action}</div>}
        </div>
    );
}
