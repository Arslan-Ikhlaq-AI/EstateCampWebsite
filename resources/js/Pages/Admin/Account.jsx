import Avatar from '@/Components/Admin/Avatar';
import { Card, CardHeader } from '@/Components/Admin/Card';
import { Field, Input } from '@/Components/Admin/FormControls';
import PageHeader from '@/Components/Admin/PageHeader';
import { buttonVariants } from '@/Components/ui/button';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import { KeyRound, LoaderCircle } from 'lucide-react';

/**
 * The bar under a form: whether it has changes, and the button that saves them.
 */
function FormFooter({ status, isDisabled, isProcessing, label }) {
    return (
        <div className="flex items-center justify-between gap-3 rounded-b-2xl border-t border-slate-100 bg-slate-50/70 px-5 py-4 sm:px-6">
            <p className="text-xs text-slate-500">{status}</p>
            <button type="submit" disabled={isDisabled} className={buttonVariants({ variant: 'brand' })}>
                {isProcessing && <LoaderCircle className="animate-spin" />}
                {label}
            </button>
        </div>
    );
}

/**
 * The admin's name, as the panel and the timeline show it, and the email they sign in with.
 */
function Details() {
    const { auth } = usePage().props;
    const form = useForm({ name: auth.user.name, email: auth.user.email });

    const submit = (event) => {
        event.preventDefault();
        form.put(route('admin.account.update'), {
            preserveScroll: true,
            onSuccess: (page) => {
                const values = { name: page.props.auth.user.name, email: page.props.auth.user.email };

                // Both at once: reset() in the same tick would still see the old defaults.
                form.setData(values);
                form.setDefaults(values);
            },
        });
    };

    return (
        <Card aria-labelledby="details-title">
            <CardHeader id="details-title" title="Your details" description="How the team sees you in the panel." />
            <form onSubmit={submit} className="flex flex-col">
                <div className="flex flex-col gap-5 p-5 sm:px-6">
                    <div className="flex items-center gap-4">
                        <Avatar name={auth.user.name} className="size-14 text-lg" />
                        <div className="min-w-0">
                            <p className="truncate font-semibold text-slate-800">{auth.user.name}</p>
                            <p className="truncate text-sm text-slate-500">{auth.user.email}</p>
                        </div>
                    </div>
                    <Field id="name" label="Name" error={form.errors.name}>
                        <Input id="name" value={form.data.name} onChange={(event) => form.setData('name', event.target.value)} error={form.errors.name} autoComplete="name" required />
                    </Field>
                    <Field id="email" label="Email" hint="You sign in with this." error={form.errors.email}>
                        <Input
                            id="email"
                            type="email"
                            value={form.data.email}
                            onChange={(event) => form.setData('email', event.target.value)}
                            error={form.errors.email}
                            hint
                            autoComplete="email"
                            spellCheck={false}
                            required
                        />
                    </Field>
                </div>
                <FormFooter
                    status={form.isDirty ? 'You have unsaved changes.' : 'All changes saved.'}
                    isDisabled={form.processing || !form.isDirty}
                    isProcessing={form.processing}
                    label="Save details"
                />
            </form>
        </Card>
    );
}

/**
 * A new password, given with the current one. While the admin still uses
 * the starter password, it says so here.
 */
function Password() {
    const { admin } = usePage().props;
    const form = useForm({ current_password: '', password: '', password_confirmation: '' });

    const submit = (event) => {
        event.preventDefault();
        form.put(route('admin.account.password'), {
            preserveScroll: true,
            onSuccess: () => form.reset(),
            onError: (errors) => {
                if (errors.current_password) {
                    form.reset('current_password');
                }
            },
        });
    };

    const field = (name, autoComplete) => ({
        id: name,
        type: 'password',
        value: form.data[name],
        error: form.errors[name],
        autoComplete,
        onChange: (event) => form.setData(name, event.target.value),
    });

    return (
        <Card aria-labelledby="password-title">
            <CardHeader id="password-title" title="Password" description="At least 10 characters. A short phrase is easy to remember and hard to guess." />
            <form onSubmit={submit} className="flex flex-col">
                <div className="flex flex-col gap-5 p-5 sm:px-6">
                    {admin?.weakPassword && (
                        <div role="status" className="flex items-start gap-3 rounded-xl bg-amber-50 p-3.5 text-sm text-amber-900 ring-1 ring-amber-200/80">
                            <KeyRound className="mt-0.5 size-4.5 shrink-0 text-amber-600" />
                            <p>
                                <span className="font-semibold">You signed in with the starter password.</span> Anyone who knows it could sign in as you, so choose your own now.
                            </p>
                        </div>
                    )}
                    <Field id="current_password" label="Current password" error={form.errors.current_password}>
                        <Input {...field('current_password', 'current-password')} required />
                    </Field>
                    <Field id="password" label="New password" error={form.errors.password}>
                        <Input {...field('password', 'new-password')} minLength={10} required />
                    </Field>
                    <Field id="password_confirmation" label="New password again" error={form.errors.password_confirmation}>
                        <Input {...field('password_confirmation', 'new-password')} minLength={10} required />
                    </Field>
                </div>
                <FormFooter
                    status="You stay signed in on this device."
                    isDisabled={form.processing || form.data.current_password === '' || form.data.password === ''}
                    isProcessing={form.processing}
                    label="Change password"
                />
            </form>
        </Card>
    );
}

/**
 * The signed-in admin's own account: their details and their password.
 */
export default function Account() {
    return (
        <>
            <Head title="Your account · Admin" />

            <PageHeader title="Your account" description="Your name, the email you sign in with, and your password." />

            <div className="grid items-start gap-6 lg:grid-cols-2">
                <Details />
                <Password />
            </div>
        </>
    );
}

Account.layout = (page) => <AdminLayout>{page}</AdminLayout>;
