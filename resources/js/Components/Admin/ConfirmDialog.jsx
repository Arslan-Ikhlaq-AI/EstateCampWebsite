import { buttonVariants } from '@/Components/ui/button';
import { cn } from '@/lib/utils';
import { LoaderCircle, TriangleAlert } from 'lucide-react';
import { useEffect, useId, useRef } from 'react';

/**
 * Asks before something that can't be undone, such as deleting a request.
 * Built on the native dialog, so focus and Escape come from the browser.
 */
export default function ConfirmDialog({ open, onClose, onConfirm, title, description, confirmLabel = 'Delete', processing = false }) {
    const dialogRef = useRef(null);
    const id = useId();

    useEffect(() => {
        const dialog = dialogRef.current;

        if (open && !dialog.open) {
            dialog.showModal();
        }

        if (!open && dialog.open) {
            dialog.close();
        }
    }, [open]);

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby={`${id}-title`}
            aria-describedby={`${id}-description`}
            onClose={onClose}
            onClick={(event) => event.target === event.currentTarget && dialogRef.current.close()}
            className="m-auto w-[min(28rem,calc(100vw-2rem))] scale-96 rounded-2xl bg-white p-0 opacity-0 shadow-2xl ring-1 ring-brand-navy/10 transition-[opacity,scale,display,overlay] transition-discrete duration-200 backdrop:bg-brand-navy/0 backdrop:transition-[background-color,display,overlay] backdrop:transition-discrete backdrop:duration-200 open:scale-100 open:opacity-100 open:backdrop:bg-brand-navy/40 starting:open:scale-96 starting:open:opacity-0 starting:open:backdrop:bg-brand-navy/0"
        >
            <div className="flex gap-4 p-6">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-rose-50 text-rose-600 ring-1 ring-rose-100">
                    <TriangleAlert className="size-5" />
                </span>
                <div>
                    <h2 id={`${id}-title`} className="font-display text-lg font-semibold text-brand-navy">
                        {title}
                    </h2>
                    <p id={`${id}-description`} className="mt-1.5 text-sm text-pretty text-slate-600">
                        {description}
                    </p>
                </div>
            </div>
            <div className="flex flex-col-reverse gap-2 border-t border-slate-100 bg-slate-50/70 px-6 py-4 sm:flex-row sm:justify-end">
                <button type="button" onClick={() => dialogRef.current.close()} className={buttonVariants({ variant: 'outline' })}>
                    Cancel
                </button>
                <button type="button" onClick={onConfirm} disabled={processing} className={cn(buttonVariants(), 'bg-rose-600 hover:bg-rose-600/90')}>
                    {processing && <LoaderCircle className="animate-spin" />}
                    {confirmLabel}
                </button>
            </div>
        </dialog>
    );
}
