import { cn } from '@/lib/utils';
import { ChevronDown } from 'lucide-react';

const controlClassName =
    'w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.9375rem] text-slate-900 shadow-xs transition outline-none placeholder:text-slate-400 hover:border-slate-300 focus:border-brand-cyan focus:ring-4 focus:ring-brand-cyan/15 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400 aria-invalid:border-rose-400 aria-invalid:focus:ring-rose-500/15';

/**
 * A form field: its label, the control, a hint under it, and its error in place of the hint.
 */
export function Field({ id, label, hint, error, optional = false, className, children }) {
    return (
        <div className={cn('flex flex-col gap-1.5', className)}>
            {label && (
                <label htmlFor={id} className="flex items-baseline justify-between gap-2 text-sm font-medium text-slate-700">
                    {label}
                    {optional && <span className="text-xs font-normal text-slate-400">Optional</span>}
                </label>
            )}
            {children}
            {error ? (
                <p id={`${id}-error`} className="text-[0.8125rem] text-rose-600">
                    {error}
                </p>
            ) : (
                hint && (
                    <p id={`${id}-hint`} className="text-[0.8125rem] text-slate-500">
                        {hint}
                    </p>
                )
            )}
        </div>
    );
}

/** The attributes that tie a control to its field's error or hint. */
function describedBy(id, error, hint) {
    if (error) {
        return { 'aria-invalid': true, 'aria-describedby': `${id}-error` };
    }

    return hint ? { 'aria-describedby': `${id}-hint` } : {};
}

export function Input({ id, error, hint, className, ...props }) {
    return <input id={id} className={cn(controlClassName, 'h-10', className)} {...describedBy(id, error, hint)} {...props} />;
}

export function Textarea({ id, error, hint, className, ...props }) {
    return <textarea id={id} className={cn(controlClassName, 'py-2.5', className)} {...describedBy(id, error, hint)} {...props} />;
}

export function Select({ id, error, hint, className, children, ...props }) {
    return (
        <div className="relative">
            <select id={id} className={cn(controlClassName, 'h-10 appearance-none pe-9', className)} {...describedBy(id, error, hint)} {...props}>
                {children}
            </select>
            <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-slate-400" />
        </div>
    );
}

/**
 * An on/off switch with its label and a line about what it does.
 */
export function Switch({ id, checked, onChange, label, description, disabled = false }) {
    return (
        <div className="flex items-start justify-between gap-4">
            <span className="min-w-0">
                <label htmlFor={id} className="block text-sm font-medium text-slate-800">
                    {label}
                </label>
                {description && <span className="mt-0.5 block text-[0.8125rem] text-pretty text-slate-500">{description}</span>}
            </span>
            <button
                id={id}
                type="button"
                role="switch"
                aria-checked={checked}
                disabled={disabled}
                onClick={() => onChange(!checked)}
                className={cn(
                    'relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50',
                    checked ? 'bg-brand-blue' : 'bg-slate-200',
                )}
            >
                <span className={cn('inline-block size-5 rounded-full bg-white shadow-sm ring-1 ring-black/5 transition-transform duration-200', checked ? 'translate-x-5.5' : 'translate-x-0.5')} />
            </button>
        </div>
    );
}
