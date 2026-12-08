import { cn } from '@/lib/utils';
import { usePage } from '@inertiajs/react';
import { CircleAlert, CircleCheck, TriangleAlert, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

const TONES = {
    success: { icon: CircleCheck, className: 'text-emerald-600' },
    warning: { icon: TriangleAlert, className: 'text-amber-500' },
    error: { icon: CircleAlert, className: 'text-rose-600' },
};

/**
 * Short messages in the corner after something is saved, sent, or fails:
 * the `toast` the server flashes with Inertia::flash(). They close on
 * their own; errors stay a little longer to be read.
 */
export default function Toaster() {
    const { flash } = usePage();
    const [toasts, setToasts] = useState([]);
    const lastToast = useRef(null);
    const nextId = useRef(0);
    const timers = useRef(new Map());

    const dismiss = useCallback((id) => {
        clearTimeout(timers.current.get(id));
        timers.current.delete(id);
        setToasts((current) => current.filter((toast) => toast.id !== id));
    }, []);

    useEffect(() => {
        const pending = timers.current;

        return () => pending.forEach((timer) => clearTimeout(timer));
    }, []);

    useEffect(() => {
        const toast = flash?.toast;

        if (!toast || toast === lastToast.current) {
            return;
        }

        lastToast.current = toast;
        const id = ++nextId.current;
        setToasts((current) => [...current.slice(-2), { ...toast, id }]);

        timers.current.set(
            id,
            setTimeout(() => dismiss(id), toast.type === 'error' ? 9000 : 5000),
        );
    }, [flash, dismiss]);

    return (
        <div aria-live="polite" className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex flex-col items-end gap-2 sm:inset-x-auto sm:right-6 sm:bottom-6">
            {toasts.map((toast) => {
                const tone = TONES[toast.type] ?? TONES.success;
                const Icon = tone.icon;

                return (
                    <div
                        key={toast.id}
                        role={toast.type === 'error' ? 'alert' : 'status'}
                        className="pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-xl bg-white p-3.5 pe-2.5 shadow-lg ring-1 shadow-brand-navy/10 ring-slate-200 motion-safe:animate-tour-toast"
                    >
                        <Icon className={cn('mt-0.5 size-5 shrink-0', tone.className)} />
                        <p className="min-w-0 flex-1 text-sm break-words text-slate-700">{toast.message}</p>
                        <button
                            type="button"
                            onClick={() => dismiss(toast.id)}
                            className="grid size-7 shrink-0 place-items-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                        >
                            <X className="size-4" />
                            <span className="sr-only">Dismiss</span>
                        </button>
                    </div>
                );
            })}
        </div>
    );
}
