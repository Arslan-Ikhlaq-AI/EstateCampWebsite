import { cn } from '@/lib/utils';

/**
 * The look of each pipeline status. A status always shows its name beside
 * its colour, so it never rests on colour alone.
 */
export const STATUS_STYLES = {
    new: { badge: 'bg-sky-50 text-sky-700 ring-sky-600/20', dot: 'bg-sky-500' },
    contacted: { badge: 'bg-indigo-50 text-indigo-700 ring-indigo-600/20', dot: 'bg-indigo-500' },
    scheduled: { badge: 'bg-violet-50 text-violet-700 ring-violet-600/20', dot: 'bg-violet-500' },
    won: { badge: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20', dot: 'bg-emerald-500' },
    lost: { badge: 'bg-slate-100 text-slate-600 ring-slate-500/20', dot: 'bg-slate-400' },
};

/**
 * A demo request's status as a small pill.
 */
export default function StatusBadge({ status, className }) {
    const style = STATUS_STYLES[status.value] ?? STATUS_STYLES.lost;

    return (
        <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ring-1 ring-inset', style.badge, className)}>
            <span aria-hidden="true" className={cn('size-1.5 rounded-full', style.dot)} />
            {status.label}
        </span>
    );
}
