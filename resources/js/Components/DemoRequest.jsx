import ScoutMark from '@/Components/ScoutMark';
import { buttonVariants } from '@/Components/ui/button';
import { cn } from '@/lib/utils';
import { useForm, usePage } from '@inertiajs/react';
import { ArrowRight, CalendarCheck, CircleAlert, CircleCheck, LoaderCircle, MessagesSquare, Sparkles, X } from 'lucide-react';
import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState } from 'react';

const ROOMS = [
    { value: 'up_to_1000', label: 'Up to 1000' },
    { value: '1001_to_5000', label: '1001–5000' },
    { value: '5001_to_10000', label: '5001–10000' },
    { value: 'over_10000', label: 'Over 10000' },
];

const PROMISES = [
    { icon: CalendarCheck, title: 'A walk through the whole app', text: 'Rooms, contracts, cheques, quotations and payments, shown on a company like yours.' },
    { icon: Sparkles, title: 'ECScout AI on your questions', text: 'See the assistant answer, analyse and prepare the paperwork.' },
    { icon: MessagesSquare, title: 'Answers on setting up', text: 'Bring your questions on pricing, your team and moving your records in.' },
];

const DemoRequestContext = createContext({ open: () => {} });

/**
 * Opens the "Book a demo" form from anywhere inside the site layout.
 */
export function useDemoRequest() {
    return useContext(DemoRequestContext);
}

/**
 * The "Book a demo" form for the pages it wraps, with the way to open it.
 */
export function DemoRequestProvider({ children }) {
    const [isOpen, setIsOpen] = useState(false);
    const open = useCallback(() => setIsOpen(true), []);
    const value = useMemo(() => ({ open }), [open]);

    return (
        <DemoRequestContext value={value}>
            {children}
            <DemoRequestDialog open={isOpen} onClose={() => setIsOpen(false)} />
        </DemoRequestContext>
    );
}

function TextField({ id, label, error, optional = false, className, ...props }) {
    return (
        <div className={cn('flex flex-col gap-1.5', className)}>
            <label htmlFor={id} className="flex items-baseline justify-between text-sm font-medium text-slate-700">
                {label}
                {optional && <span className="text-xs font-normal text-slate-400">Optional</span>}
            </label>
            <input
                id={id}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${id}-error` : undefined}
                className="h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-[0.9375rem] text-slate-900 shadow-xs transition outline-none placeholder:text-slate-400 hover:border-slate-300 focus:border-brand-cyan focus:ring-4 focus:ring-brand-cyan/15 aria-invalid:border-rose-400 aria-invalid:focus:ring-rose-500/15"
                {...props}
            />
            {error && (
                <p id={`${id}-error`} className="text-[0.8125rem] text-rose-600">
                    {error}
                </p>
            )}
        </div>
    );
}

function SentMessage({ name, email, onClose }) {
    const { appLinks } = usePage().props;
    const firstName = name.trim().split(/\s+/)[0];

    return (
        <div className="flex flex-col items-center px-2 py-10 text-center motion-safe:animate-tour-page sm:py-16">
            <span className="grid size-16 place-items-center rounded-full bg-emerald-500/10 text-emerald-600 ring-8 ring-emerald-500/5">
                <CircleCheck className="size-8" />
            </span>
            <h2 className="mt-6 font-display text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl">Thank you, {firstName}!</h2>
            <p className="mt-3 max-w-sm text-pretty text-slate-600">
                Your request is with our team. We will contact you at <span className="font-semibold text-slate-800">{email}</span> to arrange your demo.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button type="button" onClick={onClose} className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'rounded-full')}>
                    Done
                </button>
                <a href={appLinks.getStarted} className={cn(buttonVariants({ variant: 'brand', size: 'lg' }), 'group rounded-full')}>
                    Start using EstateCamp now
                    <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
                </a>
            </div>
        </div>
    );
}

/**
 * The "Book a demo" form, in a dialog: who is asking, how to reach them and
 * how many rooms they run. It is saved for the team to follow up in the
 * admin panel, and emailed to them. Built on the native dialog, so focus,
 * Escape and the backdrop come from the browser.
 */
function DemoRequestDialog({ open, onClose }) {
    const { appLinks } = usePage().props;
    const dialogRef = useRef(null);
    const id = useId();
    const [isSent, setIsSent] = useState(false);
    const form = useForm({ name: '', email: '', phone: '', company: '', rooms: '', message: '', website: '' });

    useEffect(() => {
        const dialog = dialogRef.current;

        if (open && !dialog.open) {
            dialog.showModal();
        }

        if (!open && dialog.open) {
            dialog.close();
        }
    }, [open]);

    const handleClose = () => {
        onClose();

        if (isSent) {
            setIsSent(false);
            form.reset();
        }
    };

    const submit = (event) => {
        event.preventDefault();
        form.post(route('demo-requests.store'), {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => setIsSent(true),
        });
    };

    const change = (name, value) => {
        form.setData(name, value);
        form.clearErrors(name, 'form');
    };

    const fieldProps = (name) => ({
        id: `${id}-${name}`,
        name,
        value: form.data[name],
        error: form.errors[name],
        onChange: (event) => change(name, event.target.value),
    });

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby={`${id}-title`}
            onClose={handleClose}
            onClick={(event) => event.target === event.currentTarget && dialogRef.current.close()}
            className="m-auto max-h-none w-[min(60rem,calc(100vw-1.5rem))] max-w-none scale-96 overflow-visible bg-transparent p-0 opacity-0 transition-[opacity,scale,display,overlay] transition-discrete duration-300 ease-out backdrop:bg-brand-navy/0 backdrop:transition-[background-color,backdrop-filter,display,overlay] backdrop:transition-discrete backdrop:duration-300 open:scale-100 open:opacity-100 open:backdrop:bg-brand-navy/45 open:backdrop:backdrop-blur-sm starting:open:scale-96 starting:open:opacity-0 starting:open:backdrop:bg-brand-navy/0 starting:open:backdrop:backdrop-blur-none"
        >
            <div className="grid max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-[1.75rem] bg-white shadow-2xl ring-1 ring-brand-navy/10 md:grid-cols-[21rem_minmax(0,1fr)]">
                <aside className="relative isolate hidden flex-col overflow-hidden bg-linear-to-br from-brand-royal via-[#2149bb] to-brand-blue p-8 text-white md:flex">
                    <div aria-hidden="true" className="absolute -top-24 -right-24 -z-10 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(28_181_224/0.45),transparent)]" />
                    <div aria-hidden="true" className="absolute -bottom-32 -left-20 -z-10 size-80 rounded-full bg-[radial-gradient(closest-side,rgb(245_180_21/0.22),transparent)]" />
                    <ScoutMark className="size-11 rounded-2xl" />
                    <p className="mt-6 font-display text-2xl leading-tight font-bold tracking-tight">
                        See EstateCamp run{' '}
                        <span className="font-serif text-[1.15em] font-normal tracking-normal text-brand-sun italic">your camps</span>
                    </p>
                    <ul className="mt-8 flex flex-col gap-6">
                        {PROMISES.map(({ icon: Icon, title, text }) => (
                            <li key={title} className="flex gap-3.5">
                                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/10 text-brand-cyan ring-1 ring-white/15">
                                    <Icon className="size-4" />
                                </span>
                                <span>
                                    <span className="block text-[0.9375rem] font-semibold">{title}</span>
                                    <span className="mt-0.5 block text-sm text-pretty text-white/65">{text}</span>
                                </span>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-auto pt-10 text-sm text-white/60">
                        Already with us?{' '}
                        <a href={appLinks.login} className="font-semibold text-white underline-offset-4 hover:underline">
                            Log in
                        </a>
                    </p>
                </aside>

                <div className="relative p-5 sm:p-8">
                    <button
                        type="button"
                        onClick={() => dialogRef.current.close()}
                        className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200 hover:text-brand-navy focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                    >
                        <X className="size-4.5" />
                        <span className="sr-only">Close</span>
                    </button>

                    {isSent ? (
                        <SentMessage name={form.data.name} email={form.data.email} onClose={() => dialogRef.current.close()} />
                    ) : (
                        <form onSubmit={submit} noValidate className="flex flex-col gap-5">
                            <div className="pe-12">
                                <h2 id={`${id}-title`} className="font-display text-2xl font-bold tracking-tight text-brand-navy sm:text-[1.75rem]">
                                    Book a demo
                                </h2>
                                <p className="mt-1.5 text-pretty text-slate-600">Tell us a little about your company, and our team will contact you to arrange a time.</p>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <TextField label="Full name" autoComplete="name" required maxLength={120} {...fieldProps('name')} />
                                <TextField label="Company" autoComplete="organization" required maxLength={160} {...fieldProps('company')} />
                                <TextField label="Work email" type="email" autoComplete="email" required maxLength={190} {...fieldProps('email')} />
                                <TextField label="Phone" type="tel" autoComplete="tel" required placeholder="+971 50 123 4567" maxLength={40} {...fieldProps('phone')} />
                            </div>

                            <fieldset aria-describedby={form.errors.rooms ? `${id}-rooms-error` : undefined}>
                                <legend className="text-sm font-medium text-slate-700">Rooms you manage</legend>
                                <div className="mt-1.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                                    {ROOMS.map((option) => (
                                        <label key={option.value} className="relative">
                                            <input
                                                type="radio"
                                                name="rooms"
                                                value={option.value}
                                                checked={form.data.rooms === option.value}
                                                onChange={() => change('rooms', option.value)}
                                                className="peer sr-only"
                                            />
                                            <span className="flex h-11 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-[0.9375rem] font-medium text-slate-600 shadow-xs transition peer-checked:border-brand-cyan peer-checked:bg-brand-cyan/8 peer-checked:font-semibold peer-checked:text-brand-navy peer-checked:ring-4 peer-checked:ring-brand-cyan/12 peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50 hover:border-slate-300">
                                                {option.label}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                                {form.errors.rooms && (
                                    <p id={`${id}-rooms-error`} className="mt-1.5 text-[0.8125rem] text-rose-600">
                                        {form.errors.rooms}
                                    </p>
                                )}
                            </fieldset>

                            <div className="flex flex-col gap-1.5">
                                <label htmlFor={`${id}-message`} className="flex items-baseline justify-between text-sm font-medium text-slate-700">
                                    What would you like to see?
                                    <span className="text-xs font-normal text-slate-400">Optional</span>
                                </label>
                                <textarea
                                    id={`${id}-message`}
                                    name="message"
                                    rows={3}
                                    maxLength={2000}
                                    value={form.data.message}
                                    onChange={(event) => change('message', event.target.value)}
                                    aria-invalid={form.errors.message ? true : undefined}
                                    placeholder="For example: we run three labour camps and collect most rent by cheque."
                                    className="resize-none rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[0.9375rem] text-slate-900 shadow-xs transition outline-none placeholder:text-slate-400 hover:border-slate-300 focus:border-brand-cyan focus:ring-4 focus:ring-brand-cyan/15"
                                />
                                {form.errors.message && <p className="text-[0.8125rem] text-rose-600">{form.errors.message}</p>}
                            </div>

                            {/* Left empty by people, who never see it; bots fill it in. */}
                            <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
                                <label htmlFor={`${id}-website`}>Website</label>
                                <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" value={form.data.website} onChange={(event) => form.setData('website', event.target.value)} />
                            </div>

                            {form.errors.form && (
                                <p role="alert" className="flex items-start gap-2.5 rounded-xl bg-rose-50 px-3.5 py-3 text-sm text-rose-700 ring-1 ring-rose-200">
                                    <CircleAlert className="mt-0.5 size-4 shrink-0" />
                                    {form.errors.form}
                                </p>
                            )}

                            <div className="flex flex-col-reverse items-center gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-between">
                                <p className="text-center text-xs text-pretty text-slate-500 sm:text-start">We only use these details to contact you about EstateCamp.</p>
                                <button
                                    type="submit"
                                    disabled={form.processing}
                                    className={cn(buttonVariants({ variant: 'brand', size: 'lg' }), 'group w-full shrink-0 rounded-full sm:w-auto')}
                                >
                                    {form.processing ? <LoaderCircle className="animate-spin" /> : <CalendarCheck />}
                                    {form.processing ? 'Sending…' : 'Request a demo'}
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </dialog>
    );
}
