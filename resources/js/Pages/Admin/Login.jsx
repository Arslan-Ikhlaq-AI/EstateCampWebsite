import { Field, Input } from '@/Components/Admin/FormControls';
import { BrandMark, BrandWordmark } from '@/Components/BrandLogo';
import ScoutMark from '@/Components/ScoutMark';
import { buttonVariants } from '@/Components/ui/button';
import { cn } from '@/lib/utils';
import { Head, Link, useForm } from '@inertiajs/react';
import { BellRing, CalendarCheck, Eye, EyeOff, LoaderCircle, LockKeyhole, Workflow } from 'lucide-react';
import { useState } from 'react';

const HIGHLIGHTS = [
    { icon: BellRing, title: 'Every request, the moment it lands', text: 'The team is emailed as soon as someone books a demo.' },
    { icon: Workflow, title: 'One pipeline from new to won', text: 'Move each lead along, book the demo, and keep notes for the team.' },
    { icon: CalendarCheck, title: 'Nothing slips', text: 'Unread requests, upcoming demos and the full history in one place.' },
];

/**
 * Signing in to the admin panel: the form on the left, what the panel is
 * for on the right.
 */
export default function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const form = useForm({ email: '', password: '', remember: true });

    const submit = (event) => {
        event.preventDefault();
        form.post(route('admin.login.store'), { onFinish: () => form.reset('password') });
    };

    return (
        <div className="grid min-h-dvh bg-white lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
            <Head title="Sign in · Admin">
                <meta name="robots" content="noindex, nofollow" />
            </Head>

            <main className="flex flex-col px-6 py-8 sm:px-12">
                <Link href={route('home')} className="group/brand flex w-fit items-center gap-2.5 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
                    <BrandMark className="size-10" />
                    <BrandWordmark className="text-2xl" />
                </Link>

                <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">
                    <span className="grid size-12 place-items-center rounded-2xl bg-brand-mist text-brand-ink ring-1 ring-brand-cyan/20">
                        <LockKeyhole className="size-5" />
                    </span>
                    <h1 className="mt-6 font-display text-[1.75rem] font-bold tracking-tight text-brand-navy">Sign in to the admin panel</h1>
                    <p className="mt-2 text-slate-500">Follow up demo requests and manage the website’s emails.</p>

                    <form onSubmit={submit} noValidate className="mt-8 flex flex-col gap-5">
                        <Field id="email" label="Email" error={form.errors.email}>
                            <Input
                                id="email"
                                type="email"
                                autoComplete="username"
                                autoFocus
                                value={form.data.email}
                                onChange={(event) => form.setData('email', event.target.value)}
                                error={form.errors.email}
                                className="h-11"
                            />
                        </Field>

                        <Field id="password" label="Password" error={form.errors.password}>
                            <div className="relative">
                                <Input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    autoComplete="current-password"
                                    value={form.data.password}
                                    onChange={(event) => form.setData('password', event.target.value)}
                                    error={form.errors.password}
                                    className="h-11 pe-11"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((shown) => !shown)}
                                    className="absolute inset-y-0 end-0 grid w-11 place-items-center rounded-e-lg text-slate-400 transition hover:text-slate-600 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                                >
                                    {showPassword ? <EyeOff className="size-4.5" /> : <Eye className="size-4.5" />}
                                    <span className="sr-only">{showPassword ? 'Hide password' : 'Show password'}</span>
                                </button>
                            </div>
                        </Field>

                        <label className="flex w-fit cursor-pointer items-center gap-2.5 text-sm text-slate-600">
                            <input
                                type="checkbox"
                                checked={form.data.remember}
                                onChange={(event) => form.setData('remember', event.target.checked)}
                                className="size-4 rounded border-slate-300 accent-brand-blue"
                            />
                            Keep me signed in on this device
                        </label>

                        <button type="submit" disabled={form.processing} className={cn(buttonVariants({ variant: 'brand', size: 'lg' }), 'mt-1 w-full')}>
                            {form.processing && <LoaderCircle className="animate-spin" />}
                            {form.processing ? 'Signing in…' : 'Sign in'}
                        </button>
                    </form>

                    <p className="mt-8 text-sm text-pretty text-slate-500">No account yet? Ask whoever runs the website to add you.</p>
                </div>

                <p className="text-xs text-slate-400">© {new Date().getFullYear()} EstateCamp</p>
            </main>

            <aside className="relative isolate hidden flex-col justify-between overflow-hidden bg-linear-to-br from-brand-royal via-[#2149bb] to-brand-blue p-12 text-white lg:flex">
                <div aria-hidden="true" className="absolute -top-32 -right-32 -z-10 size-[28rem] rounded-full bg-[radial-gradient(closest-side,rgb(28_181_224/0.45),transparent)] motion-safe:animate-drift" />
                <div aria-hidden="true" className="absolute -bottom-40 -left-24 -z-10 size-[32rem] rounded-full bg-[radial-gradient(closest-side,rgb(245_180_21/0.2),transparent)] motion-safe:animate-drift-slow" />
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grain opacity-[0.07] mix-blend-overlay" />

                <ScoutMark className="size-12 rounded-2xl" />

                <div className="max-w-md">
                    <p className="font-display text-4xl leading-tight font-bold tracking-tight text-balance">
                        Every demo request,{' '}
                        <span className="font-serif text-[1.12em] font-normal tracking-normal text-brand-sun italic">followed up</span>
                    </p>
                    <ul className="mt-10 flex flex-col gap-6">
                        {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
                            <li key={title} className="flex gap-4">
                                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-brand-cyan ring-1 ring-white/15">
                                    <Icon className="size-4.5" />
                                </span>
                                <span>
                                    <span className="block font-semibold">{title}</span>
                                    <span className="mt-0.5 block text-sm text-pretty text-white/65">{text}</span>
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

                <p className="text-sm text-white/50">EstateCamp · Property &amp; camp management</p>
            </aside>
        </div>
    );
}
