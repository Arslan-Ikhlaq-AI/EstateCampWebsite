import { Card, CardHeader } from '@/Components/Admin/Card';
import { Field, Input, Select, Switch } from '@/Components/Admin/FormControls';
import PageHeader from '@/Components/Admin/PageHeader';
import { buttonVariants } from '@/Components/ui/button';
import AdminLayout from '@/Layouts/AdminLayout';
import { plural } from '@/lib/admin';
import { cn } from '@/lib/utils';
import { Head, useForm, usePage } from '@inertiajs/react';
import { AtSign, CircleCheck, Info, LoaderCircle, Send, TriangleAlert, Users } from 'lucide-react';

/** Mailers that keep emails on the server instead of delivering them. */
const UNDELIVERED_MAILERS = ['log', 'array'];

/**
 * The website's own domain for the cPanel preset, or estatecamp.com while
 * it runs on a local address.
 */
function siteDomain(url) {
    try {
        const host = new URL(url).hostname.replace(/^www\./, '');

        return /^[\d.]+$|^localhost$/.test(host) ? 'estatecamp.com' : host;
    } catch {
        return 'estatecamp.com';
    }
}

/**
 * Where emails go out now: the saved SMTP account, or the .env mailer.
 */
function DeliveryStatus({ isActive, settings, fallback }) {
    if (isActive) {
        return (
            <div className="mb-6 flex items-start gap-3 rounded-2xl bg-emerald-50 p-4 ring-1 ring-emerald-200/80">
                <CircleCheck className="mt-0.5 size-5 shrink-0 text-emerald-600" />
                <p className="text-sm text-emerald-900">
                    <span className="font-semibold">Emails are on.</span> They go out through{' '}
                    <span className="font-semibold">
                        {settings.host}:{settings.port}
                    </span>{' '}
                    from <span className="font-semibold">{settings.from_address}</span>.
                </p>
            </div>
        );
    }

    const isUndelivered = UNDELIVERED_MAILERS.includes(fallback.mailer);

    return (
        <div className={cn('mb-6 flex items-start gap-3 rounded-2xl p-4 ring-1', isUndelivered ? 'bg-amber-50 ring-amber-200/80' : 'bg-sky-50 ring-sky-200/80')}>
            {isUndelivered ? <TriangleAlert className="mt-0.5 size-5 shrink-0 text-amber-600" /> : <Info className="mt-0.5 size-5 shrink-0 text-sky-600" />}
            <p className={cn('text-sm', isUndelivered ? 'text-amber-950' : 'text-sky-950')}>
                <span className="font-semibold">The SMTP account below is off.</span> Emails go through the mailer in .env ({fallback.mailer}
                {fallback.host ? `, ${fallback.host}` : ''})
                {isUndelivered ? ', which only writes them to the log: nobody receives them until SMTP is set up here.' : '.'}
            </p>
        </div>
    );
}

/**
 * The SMTP account the website sends from, with presets for the common providers.
 */
function SmtpForm({ settings, encryptionOptions }) {
    const { ziggy } = usePage().props;
    const { has_password: hasPassword, ...saved } = settings;
    const form = useForm({ ...saved, port: saved.port ?? '', host: saved.host ?? '', username: saved.username ?? '', from_address: saved.from_address ?? '', from_name: saved.from_name ?? '', password: '' });
    const domain = siteDomain(ziggy.url);

    const presets = [
        { label: 'Google Workspace', host: 'smtp.gmail.com', port: 587, encryption: 'tls' },
        { label: 'Microsoft 365', host: 'smtp.office365.com', port: 587, encryption: 'tls' },
        { label: 'Zoho Mail', host: 'smtp.zoho.com', port: 465, encryption: 'ssl' },
        { label: 'Namecheap Private Email', host: 'mail.privateemail.com', port: 465, encryption: 'ssl' },
        { label: 'cPanel email', host: `mail.${domain}`, port: 465, encryption: 'ssl' },
    ];

    const submit = (event) => {
        event.preventDefault();
        form.put(route('admin.settings.mail.update'), {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                const values = { ...form.data, password: '' };

                form.setData(values);
                form.setDefaults(values);
            },
        });
    };

    const field = (name) => ({
        id: name,
        value: form.data[name] ?? '',
        error: form.errors[name],
        onChange: (event) => form.setData(name, event.target.value),
    });

    const needsAppPassword = /gmail|office365|outlook/.test(form.data.host);

    return (
        <Card aria-labelledby="smtp-title">
            <CardHeader id="smtp-title" title="SMTP account" description="The mailbox the website sends demo alerts and confirmations from." />

            <form onSubmit={submit} className="flex flex-col">
                <div className="flex flex-col gap-5 p-5 sm:px-6">
                    <Switch
                        id="enabled"
                        checked={form.data.enabled}
                        onChange={(enabled) => form.setData('enabled', enabled)}
                        label="Send emails with this account"
                        description="While it’s off, the MAIL_* settings in .env are used instead."
                    />

                    <div>
                        <p className="text-sm font-medium text-slate-700">Fill in for</p>
                        <div className="mt-2 flex flex-wrap gap-2">
                            {presets.map((preset) => (
                                <button
                                    key={preset.label}
                                    type="button"
                                    onClick={() => form.setData({ ...form.data, host: preset.host, port: preset.port, encryption: preset.encryption })}
                                    className={cn(
                                        'rounded-full px-3 py-1 text-[0.8125rem] font-medium ring-1 transition focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
                                        form.data.host === preset.host ? 'bg-brand-mist text-brand-navy ring-brand-cyan/40' : 'text-slate-600 ring-slate-200 hover:bg-slate-50 hover:text-slate-800',
                                    )}
                                >
                                    {preset.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-6">
                        <Field id="host" label="SMTP server" error={form.errors.host} className="sm:col-span-4">
                            <Input {...field('host')} placeholder="smtp.example.com" autoComplete="off" spellCheck={false} />
                        </Field>
                        <Field id="port" label="Port" error={form.errors.port} className="sm:col-span-2">
                            <Input {...field('port')} type="number" inputMode="numeric" min={1} max={65535} placeholder="587" />
                        </Field>
                        <Field id="encryption" label="Security" error={form.errors.encryption} className="sm:col-span-6">
                            <Select {...field('encryption')}>
                                {encryptionOptions.map((option) => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </Select>
                        </Field>
                        <Field id="username" label="Username" hint="Usually the full email address." error={form.errors.username} optional className="sm:col-span-3">
                            <Input {...field('username')} autoComplete="off" spellCheck={false} hint />
                        </Field>
                        <Field
                            id="password"
                            label="Password"
                            hint={
                                needsAppPassword
                                    ? 'Use an app password from the account’s security settings, not the normal one.'
                                    : hasPassword
                                      ? 'Saved and encrypted. Leave blank to keep it.'
                                      : 'Stored encrypted.'
                            }
                            error={form.errors.password}
                            optional
                            className="sm:col-span-3"
                        >
                            <Input {...field('password')} type="password" autoComplete="new-password" placeholder={hasPassword ? '••••••••••••' : ''} hint />
                        </Field>
                        <Field id="from_address" label="Send from" hint="The address people see the emails come from." error={form.errors.from_address} className="sm:col-span-3">
                            <Input {...field('from_address')} type="email" placeholder="hello@estatecamp.com" spellCheck={false} hint />
                        </Field>
                        <Field id="from_name" label="Sender name" error={form.errors.from_name} optional className="sm:col-span-3">
                            <Input {...field('from_name')} placeholder="EstateCamp" />
                        </Field>
                    </div>

                    <div className="border-t border-slate-100 pt-5">
                        <Switch
                            id="send_confirmation"
                            checked={form.data.send_confirmation}
                            onChange={(sendConfirmation) => form.setData('send_confirmation', sendConfirmation)}
                            label="Email a confirmation to whoever books a demo"
                            description="They get a thank-you with what they sent and what happens next. Replies reach the first address in the alert list."
                        />
                    </div>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-b-2xl border-t border-slate-100 bg-slate-50/70 px-5 py-4 sm:px-6">
                    <p className="text-xs text-slate-500">{form.isDirty ? 'You have unsaved changes.' : 'All changes saved.'}</p>
                    <button type="submit" disabled={form.processing || !form.isDirty} className={buttonVariants({ variant: 'brand' })}>
                        {form.processing && <LoaderCircle className="animate-spin" />}
                        Save settings
                    </button>
                </div>
            </form>
        </Card>
    );
}

/**
 * Who the demo request alerts go to, as DEMO_REQUEST_NOTIFY_EMAILS lists them.
 */
function Recipients({ recipients, invalidRecipients }) {
    return (
        <Card aria-labelledby="recipients-title">
            <CardHeader id="recipients-title" title="Who gets alerts" description={recipients.length > 0 ? `${plural(recipients.length, 'person', 'people')}, each emailed on their own about every new request.` : 'Nobody yet.'} />
            <div className="flex flex-col gap-4 p-5 sm:px-6">
                {recipients.length > 0 ? (
                    <ul className="flex flex-col gap-2">
                        {recipients.map((address) => (
                            <li key={address} className="flex items-center gap-2.5 rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-700 ring-1 ring-slate-200/70">
                                <AtSign className="size-4 shrink-0 text-brand-ink" />
                                <span className="truncate">{address}</span>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <div className="flex items-center gap-3 rounded-xl bg-amber-50 p-3.5 text-sm text-amber-900 ring-1 ring-amber-200/80">
                        <Users className="size-5 shrink-0 text-amber-600" />
                        No addresses yet, so new requests only show up here.
                    </div>
                )}

                {invalidRecipients.length > 0 && (
                    <p className="rounded-lg bg-rose-50 px-3 py-2 text-[0.8125rem] text-rose-700 ring-1 ring-rose-100">
                        Skipped, not valid addresses: <span className="font-semibold break-all">{invalidRecipients.join(', ')}</span>
                    </p>
                )}

                <div className="text-[0.8125rem] text-slate-500">
                    <p>
                        Set them in <span className="font-semibold text-slate-700">.env</span>, separated by commas:
                    </p>
                    <pre className="mt-2 rounded-lg bg-brand-navy px-3 py-2.5 font-mono text-xs leading-relaxed break-all whitespace-pre-wrap text-sky-100">
                        DEMO_REQUEST_NOTIFY_EMAILS=sales@estatecamp.com,support@estatecamp.com,ceo@estatecamp.com
                    </pre>
                    <p className="mt-2">
                        On the server, run <code className="rounded bg-slate-100 px-1 font-mono text-xs text-slate-700">php artisan optimize</code> after changing .env.
                    </p>
                </div>
            </div>
        </Card>
    );
}

function TestEmail() {
    const { auth } = usePage().props;
    const form = useForm({ email: auth.user.email });

    const submit = (event) => {
        event.preventDefault();
        form.post(route('admin.settings.mail.test'), { preserveScroll: true, preserveState: true });
    };

    return (
        <Card aria-labelledby="test-title">
            <CardHeader id="test-title" title="Send a test email" description="Check the saved settings deliver." />
            <form onSubmit={submit} className="flex flex-col gap-3 p-5 sm:px-6">
                <Field id="test_email" label="Send it to" error={form.errors.email}>
                    <Input id="test_email" type="email" value={form.data.email} onChange={(event) => form.setData('email', event.target.value)} error={form.errors.email} />
                </Field>
                <button type="submit" disabled={form.processing} className={cn(buttonVariants({ variant: 'outline' }), 'w-full')}>
                    {form.processing ? <LoaderCircle className="animate-spin" /> : <Send />}
                    {form.processing ? 'Sending…' : 'Send test email'}
                </button>
                <p className="text-xs text-slate-400">It uses the settings as last saved.</p>
            </form>
        </Card>
    );
}

/**
 * How the website sends its emails: the SMTP account, who the alerts go
 * to, and a way to check it all works.
 */
export default function Mail({ settings, isActive, recipients, invalidRecipients, encryptionOptions, fallback }) {
    return (
        <>
            <Head title="Email · Admin" />

            <PageHeader title="Email" description="How the website emails the team about demo requests, and thanks the people who book them." />

            <DeliveryStatus isActive={isActive} settings={settings} fallback={fallback} />

            <div className="grid items-start gap-6 lg:grid-cols-5">
                <div className="lg:col-span-3">
                    <SmtpForm settings={settings} encryptionOptions={encryptionOptions} />
                </div>
                <div className="flex flex-col gap-6 lg:col-span-2">
                    <Recipients recipients={recipients} invalidRecipients={invalidRecipients} />
                    <TestEmail />
                </div>
            </div>
        </>
    );
}

Mail.layout = (page) => <AdminLayout>{page}</AdminLayout>;
