import Avatar from '@/Components/Admin/Avatar';
import { Card, CardHeader } from '@/Components/Admin/Card';
import ConfirmDialog from '@/Components/Admin/ConfirmDialog';
import { Field, Input, Textarea } from '@/Components/Admin/FormControls';
import PageHeader from '@/Components/Admin/PageHeader';
import StatusBadge, { STATUS_STYLES } from '@/Components/Admin/StatusBadge';
import { buttonVariants } from '@/Components/ui/button';
import AdminLayout from '@/Layouts/AdminLayout';
import { firstName } from '@/lib/admin';
import { cn } from '@/lib/utils';
import { Head, router, useForm } from '@inertiajs/react';
import { ArrowRightLeft, Check, Copy, Inbox, LoaderCircle, Mail, MailCheck, MailWarning, MessageCircle, Phone, StickyNote, Trash2 } from 'lucide-react';
import { useState } from 'react';

const STATUS_HINTS = {
    new: 'Nobody has been in touch yet',
    contacted: 'The team has been in touch',
    scheduled: 'A demo is booked',
    won: 'Became a customer',
    lost: 'Not going ahead',
};

const ACTIVITY_ICONS = {
    received: { icon: Inbox, className: 'bg-sky-50 text-sky-600 ring-sky-200' },
    email_sent: { icon: MailCheck, className: 'bg-emerald-50 text-emerald-600 ring-emerald-200' },
    email_failed: { icon: MailWarning, className: 'bg-rose-50 text-rose-600 ring-rose-200' },
    status_changed: { icon: ArrowRightLeft, className: 'bg-indigo-50 text-indigo-600 ring-indigo-200' },
    note: { icon: StickyNote, className: 'bg-amber-50 text-amber-600 ring-amber-200' },
};

/**
 * A button that copies `value`, and says so for a moment.
 */
function CopyButton({ value, label }) {
    const [isCopied, setIsCopied] = useState(false);

    const copy = async () => {
        await navigator.clipboard?.writeText(value);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 1500);
    };

    return (
        <button
            type="button"
            onClick={copy}
            title={isCopied ? 'Copied' : `Copy ${label}`}
            className="grid size-7 shrink-0 place-items-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
            {isCopied ? <Check className="size-3.5 text-emerald-600" /> : <Copy className="size-3.5" />}
            <span className="sr-only">{isCopied ? 'Copied' : `Copy ${label}`}</span>
        </button>
    );
}

function Detail({ label, children }) {
    return (
        <div className="min-w-0">
            <dt className="text-[0.8125rem] text-slate-500">{label}</dt>
            <dd className="mt-1 flex min-w-0 items-center gap-1 font-medium text-slate-900">{children}</dd>
        </div>
    );
}

/**
 * Where the request stands: pick a status, and when the demo is booked, its date and time.
 */
function StatusCard({ demoRequest, statuses, timezoneLabel }) {
    const form = useForm({ status: demoRequest.status.value, scheduled_at: demoRequest.scheduled_at?.input ?? '' });

    const submit = (event) => {
        event.preventDefault();
        form.patch(route('admin.demo-requests.update', demoRequest.id), {
            preserveScroll: true,
            preserveState: true,
            onSuccess: (page) => {
                const saved = page.props.demoRequest;
                const values = { status: saved.status.value, scheduled_at: saved.scheduled_at?.input ?? '' };

                // Both at once: reset() in the same tick would still see the old defaults.
                form.setData(values);
                form.setDefaults(values);
            },
        });
    };

    return (
        <Card aria-labelledby="status-title">
            <CardHeader id="status-title" title="Status" description="Move the request along as it progresses." />
            <form onSubmit={submit} className="flex flex-col gap-4 p-5 sm:px-6">
                <fieldset>
                    <legend className="sr-only">Status</legend>
                    <div className="flex flex-col gap-1.5">
                        {statuses.map((status) => {
                            const isChecked = form.data.status === status.value;

                            return (
                                <label
                                    key={status.value}
                                    className={cn(
                                        'flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 ring-1 transition has-focus-visible:ring-3 has-focus-visible:ring-ring/50',
                                        isChecked ? 'bg-brand-mist/70 ring-brand-cyan/40' : 'ring-slate-200 hover:bg-slate-50',
                                    )}
                                >
                                    <input
                                        type="radio"
                                        name="status"
                                        value={status.value}
                                        checked={isChecked}
                                        onChange={() => form.setData('status', status.value)}
                                        className="sr-only"
                                    />
                                    <span aria-hidden="true" className={cn('size-2.5 shrink-0 rounded-full', STATUS_STYLES[status.value]?.dot)} />
                                    <span className="min-w-0 flex-1">
                                        <span className="block text-sm font-semibold text-slate-800">{status.label}</span>
                                        <span className="block text-xs text-slate-500">{STATUS_HINTS[status.value]}</span>
                                    </span>
                                    <span
                                        aria-hidden="true"
                                        className={cn('grid size-5 shrink-0 place-items-center rounded-full ring-1 transition', isChecked ? 'bg-brand-blue text-white ring-brand-blue' : 'ring-slate-300')}
                                    >
                                        {isChecked && <Check className="size-3" strokeWidth={3} />}
                                    </span>
                                </label>
                            );
                        })}
                    </div>
                    {form.errors.status && <p className="mt-1.5 text-[0.8125rem] text-rose-600">{form.errors.status}</p>}
                </fieldset>

                {form.data.status === 'scheduled' && (
                    <Field id="scheduled_at" label="When is the demo?" hint={`In ${timezoneLabel}.`} error={form.errors.scheduled_at}>
                        <Input
                            id="scheduled_at"
                            type="datetime-local"
                            value={form.data.scheduled_at}
                            onChange={(event) => form.setData('scheduled_at', event.target.value)}
                            error={form.errors.scheduled_at}
                            hint
                        />
                    </Field>
                )}

                <button type="submit" disabled={!form.isDirty || form.processing} className={cn(buttonVariants(), 'w-full')}>
                    {form.processing && <LoaderCircle className="animate-spin" />}
                    Save status
                </button>

                {demoRequest.contacted_at && <p className="text-center text-xs text-slate-500">First contacted {demoRequest.contacted_at.label}</p>}
            </form>
        </Card>
    );
}

/**
 * The request's history, newest first, with a box to add a note at the top.
 */
function Activity({ demoRequest, activities }) {
    const form = useForm({ body: '' });

    const submit = (event) => {
        event?.preventDefault();
        form.post(route('admin.demo-requests.notes.store', demoRequest.id), {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => form.reset(),
        });
    };

    return (
        <Card aria-labelledby="activity-title">
            <CardHeader id="activity-title" title="Activity" description="Notes for the team, emails sent and status changes." />

            <form onSubmit={submit} className="px-5 pt-4 sm:px-6">
                <Field id="note" error={form.errors.body}>
                    <label htmlFor="note" className="sr-only">
                        Add a note
                    </label>
                    <Textarea
                        id="note"
                        rows={3}
                        maxLength={5000}
                        value={form.data.body}
                        onChange={(event) => form.setData('body', event.target.value)}
                        onKeyDown={(event) => (event.metaKey || event.ctrlKey) && event.key === 'Enter' && submit()}
                        error={form.errors.body}
                        placeholder={`What happened with ${firstName(demoRequest.name)}? A call, a follow-up, who is handling it…`}
                        className="resize-y"
                    />
                </Field>
                <div className="mt-2 flex items-center justify-between gap-3">
                    <p className="hidden text-xs text-slate-400 sm:block">Ctrl + Enter to add</p>
                    <button type="submit" disabled={form.processing || form.data.body.trim() === ''} className={buttonVariants()}>
                        {form.processing && <LoaderCircle className="animate-spin" />}
                        Add note
                    </button>
                </div>
            </form>

            <ol className="relative mt-4 px-5 pb-6 sm:px-6">
                {activities.map((activity, index) => {
                    const look = ACTIVITY_ICONS[activity.type] ?? ACTIVITY_ICONS.status_changed;
                    const Icon = look.icon;

                    return (
                        <li key={activity.id} className="relative flex gap-3.5 pt-4">
                            {index < activities.length - 1 && <span aria-hidden="true" className="absolute top-12 bottom-0 left-4 w-px -translate-x-1/2 bg-slate-200" />}
                            <span className={cn('relative grid size-8 shrink-0 place-items-center rounded-full ring-1', look.className)}>
                                <Icon className="size-4" />
                            </span>
                            <div className="min-w-0 flex-1 pt-1">
                                <p className="text-sm text-slate-800">
                                    <span className="font-semibold">{activity.title}</span>
                                    {activity.by && <span className="text-slate-500"> · {activity.by}</span>}
                                </p>
                                <time dateTime={activity.at.iso} title={activity.at.label} className="text-xs text-slate-400">
                                    {activity.at.ago}
                                </time>
                                {activity.recipients.length > 0 && <p className="mt-1.5 text-xs break-words text-slate-500">To {activity.recipients.join(', ')}</p>}
                                {activity.body && activity.type === 'note' && (
                                    <p className="mt-2 rounded-xl rounded-tl-sm bg-amber-50/70 px-3.5 py-2.5 text-sm whitespace-pre-line text-slate-700 ring-1 ring-amber-100">{activity.body}</p>
                                )}
                                {activity.body && activity.type === 'email_failed' && (
                                    <p className="mt-2 rounded-lg bg-rose-50 px-3 py-2 font-mono text-xs break-words text-rose-700 ring-1 ring-rose-100">{activity.body}</p>
                                )}
                            </div>
                        </li>
                    );
                })}
            </ol>
        </Card>
    );
}

/**
 * One demo request: who asked and how to reach them, what they want to
 * see, where it stands, and everything that has happened to it.
 */
export default function Show({ demoRequest, activities, statuses, timezoneLabel }) {
    const [isConfirming, setIsConfirming] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const destroy = () =>
        router.delete(route('admin.demo-requests.destroy', demoRequest.id), {
            onStart: () => setIsDeleting(true),
            onFinish: () => setIsDeleting(false),
        });

    return (
        <>
            <Head title={`${demoRequest.name} · Demo requests`} />

            <PageHeader
                breadcrumbs={[{ label: 'Demo requests', href: route('admin.demo-requests.index') }]}
                title={
                    <span className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        {demoRequest.name}
                        <StatusBadge status={demoRequest.status} className="text-[0.8125rem]" />
                    </span>
                }
                description={`${demoRequest.company} · received ${demoRequest.received_at.label} (${demoRequest.received_at.ago})`}
                actions={
                    <>
                        <a href={`mailto:${demoRequest.email}`} className={buttonVariants({ variant: 'brand' })}>
                            <Mail />
                            Email
                        </a>
                        <a href={demoRequest.phone_href} className={buttonVariants({ variant: 'outline' })}>
                            <Phone />
                            Call
                        </a>
                        <a href={demoRequest.whatsapp_url} target="_blank" rel="noreferrer" className={buttonVariants({ variant: 'outline' })}>
                            <MessageCircle />
                            WhatsApp
                        </a>
                        <button type="button" onClick={() => setIsConfirming(true)} className={cn(buttonVariants({ variant: 'ghost' }), 'text-rose-600 hover:bg-rose-50 hover:text-rose-700')}>
                            <Trash2 />
                            <span className="sr-only sm:not-sr-only">Delete</span>
                        </button>
                    </>
                }
            />

            <div className="grid items-start gap-6 lg:grid-cols-3">
                <div className="flex flex-col gap-6 lg:col-span-2">
                    <Card aria-labelledby="details-title">
                        <CardHeader id="details-title" title="Request" />
                        <div className="flex items-center gap-4 px-5 pt-4 sm:px-6">
                            <Avatar name={demoRequest.name} className="size-12 text-sm" />
                            <div className="min-w-0">
                                <p className="truncate font-display text-lg font-semibold text-brand-navy">{demoRequest.company}</p>
                                <p className="text-sm text-slate-500">{demoRequest.rooms.label}</p>
                            </div>
                        </div>
                        <dl className="grid gap-x-6 gap-y-5 px-5 py-5 text-sm sm:grid-cols-2 sm:px-6">
                            <Detail label="Name">{demoRequest.name}</Detail>
                            <Detail label="Company size">{demoRequest.rooms.label}</Detail>
                            <Detail label="Email">
                                <a href={`mailto:${demoRequest.email}`} className="truncate text-brand-blue hover:underline">
                                    {demoRequest.email}
                                </a>
                                <CopyButton value={demoRequest.email} label="email" />
                            </Detail>
                            <Detail label="Phone">
                                <a href={demoRequest.phone_href} className="truncate text-brand-blue tabular-nums hover:underline">
                                    {demoRequest.phone}
                                </a>
                                <CopyButton value={demoRequest.phone} label="phone number" />
                            </Detail>
                            <Detail label="Received">{demoRequest.received_at.label}</Detail>
                            <Detail label="Demo">
                                {demoRequest.scheduled_at ? <span className="text-violet-700">{demoRequest.scheduled_at.label}</span> : <span className="font-normal text-slate-400">Not booked yet</span>}
                            </Detail>
                        </dl>
                        <div className="border-t border-slate-100 px-5 py-5 sm:px-6">
                            <p className="text-[0.8125rem] text-slate-500">What they want to see</p>
                            {demoRequest.message ? (
                                <blockquote className="mt-2 border-s-3 border-brand-cyan bg-brand-mist/50 px-4 py-3 text-[0.9375rem] whitespace-pre-line text-slate-800">{demoRequest.message}</blockquote>
                            ) : (
                                <p className="mt-1 text-sm text-slate-400">They didn’t leave a message.</p>
                            )}
                        </div>
                    </Card>

                    <Activity demoRequest={demoRequest} activities={activities} />
                </div>

                <div className="lg:sticky lg:top-8">
                    <StatusCard key={demoRequest.id} demoRequest={demoRequest} statuses={statuses} timezoneLabel={timezoneLabel} />
                </div>
            </div>

            <ConfirmDialog
                open={isConfirming}
                onClose={() => setIsConfirming(false)}
                onConfirm={destroy}
                processing={isDeleting}
                title={`Delete ${firstName(demoRequest.name)}’s request?`}
                description="The request, its notes and its history are deleted for good. To keep a record, move it to Lost instead."
                confirmLabel="Delete request"
            />
        </>
    );
}

Show.layout = (page) => <AdminLayout>{page}</AdminLayout>;
