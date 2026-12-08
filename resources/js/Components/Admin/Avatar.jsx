import { initials } from '@/lib/admin';
import { cn } from '@/lib/utils';

const TINTS = [
    'bg-sky-100 text-sky-800',
    'bg-indigo-100 text-indigo-800',
    'bg-violet-100 text-violet-800',
    'bg-emerald-100 text-emerald-800',
    'bg-amber-100 text-amber-900',
    'bg-rose-100 text-rose-800',
    'bg-cyan-100 text-cyan-900',
];

/**
 * Someone's initials in a circle, tinted the same way every time for the same name.
 */
export default function Avatar({ name, className }) {
    const tint = TINTS[[...name].reduce((sum, character) => sum + character.charCodeAt(0), 0) % TINTS.length];

    return (
        <span aria-hidden="true" className={cn('grid size-9 shrink-0 place-items-center rounded-full text-xs font-bold', tint, className)}>
            {initials(name)}
        </span>
    );
}
