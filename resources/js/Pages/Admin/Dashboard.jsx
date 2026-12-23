import Avatar from '@/Components/Admin/Avatar';
import { Card, CardHeader } from '@/Components/Admin/Card';
import EmptyState from '@/Components/Admin/EmptyState';
import PageHeader from '@/Components/Admin/PageHeader';
import RequestsChart from '@/Components/Admin/RequestsChart';
import StatusBadge, { STATUS_STYLES } from '@/Components/Admin/StatusBadge';
import { buttonVariants } from '@/Components/ui/button';
import AdminLayout from '@/Layouts/AdminLayout';
import { firstName, plural } from '@/lib/admin';
import { cn } from '@/lib/utils';
import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowDownRight, ArrowRight, ArrowUpRight, CalendarClock, CalendarX2, Inbox, Minus, Sparkles, TriangleAlert, Trophy } from 'lucide-react';

/** Mailers that keep emails on the server instead of delivering them. */
const UNDELIVERED_MAILERS = ['log', 'array'];

/**
 * One headline figure: what it counts, the number, and a line of context.
 */
function StatTile({ label, value, icon: Icon, href, children }) {
    const content = (
        <>
            <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-slate-500">{label}</p>
                <span className="grid size-8 place-items-center rounded-lg bg-brand-mist text-brand-ink ring-1 ring-brand-cyan/15">
                    <Icon className="size-4" />
                </span>
            </div>
            <p className="mt-3 font-display text-3xl font-semibold tracking-tight text-brand-navy">{value}</p>
            <div className="mt-1.5 text-[0.8125rem] text-slate-500">{children}</div>
        </>
    );

    const className = 'block rounded-2xl bg-white p-5 shadow-xs ring-1 ring-slate-200/70';

    return href ? (
        <Link href={href} className={cn(className, 'transition hover:-translate-y-px hover:shadow-md hover:ring-slate-300/70 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none')}>
            {content}
        </Link>
    ) : (
        <div className={className}>{content}</div>
    );
}

/** How this period's requests compare with the one before. */
function PeriodChange({ current, previous, days }) {
    const change = current - previous;

    if (change === 0) {
        return (
            <span className="inline-flex items-center gap-1">
                <Minus className="size-3.5 text-slate-400" />
                Same as the {days} days before
            </span>
        );
    }

    const isUp = change > 0;
    const Icon = isUp ? ArrowUpRight : ArrowDownRight;

    return (
        <span className="inline-flex items-center gap-1">
            <span className={cn('inline-flex items-center gap-0.5 font-semibold', isUp ? 'text-emerald-600' : 'text-rose-600')}>
                <Icon className="size-3.5" />
                {isUp ? '+' : '−'}
                {Math.abs(change)}
            </span>
            vs the {days} days before
        </span>
    );
}

/**
 * Shown until alerts can reach the team: who to email, and how to send.
 */
function SetupNotice({ setup }) {
    const needsRecipients = setup.recipients === 0;
    const needsSmtp = !setup.smtpActive && UNDELIVERED_MAILERS.includes(setup.defaultMailer);

    if (!needsRecipients && !needsSmtp) {
        return null;
    }

    return (
        <div className="mb-6 flex flex-col gap-4 rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-200/80 sm:flex-row sm:items-center">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-amber-100 text-amber-700">
                <TriangleAlert className="size-5" />
            </span>
            <div className="min-w-0 flex-1 text-sm">
                <p className="font-semibold text-amber-950">Email alerts aren’t fully set up yet</p>
                <ul className="mt-1 list-disc ps-4 text-amber-900/80">
                    {needsRecipients && (
                        <li>
                            Nobody is listed to be alerted: add the team’s addresses to <code className="rounded bg-amber-100 px-1 font-mono text-xs">DEMO_REQUEST_NOTIFY_EMAILS</code> in .env, separated by commas.
                        </li>
                    )}
                    {needsSmtp && <li>No SMTP account is switched on, so emails are only written to the log.</li>}
                </ul>
            </div>
            <Link href={route('admin.settings.mail.edit')} className={cn(buttonVariants({ variant: 'outline' }), 'shrink-0')}>
                Set up email
                <ArrowRight />
            </Link>
        </div>
    );
}

/**
 * A row of the pipeline or size breakdown: its name, count, and a thin bar
 * of its share, all in the one blue.
 */
function ShareRow({ label, count, total, href, dot }) {
    const share = total > 0 ? (count / total) * 100 : 0;

    return (
        <Link href={href} className="group -mx-2 block rounded-lg px-2 py-2 transition hover:bg-slate-50 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none">
            <div className="flex items-center justify-between gap-3 text-sm">
                <span className="flex items-center gap-2 font-medium text-slate-700 group-hover:text-brand-navy">
                    {dot && <span aria-hidden="true" className={cn('size-2 rounded-full', dot)} />}
                    {label}
                </span>
                <span className="font-semibold text-slate-900 tabular-nums">{count}</span>
            </div>
            <div aria-hidden="true" className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-brand-blue/10">
                <div className="h-full rounded-full bg-brand-blue transition-[width] duration-700" style={{ width: `${share}%` }} />
            </div>
        </Link>
    );
}

function RequestRow({ request }) {
    return (
        <li>
            <Link
                href={route('admin.demo-requests.show', request.id)}
                className="flex items-center gap-3 px-5 py-3.5 transition hover:bg-slate-50 focus-visible:bg-slate-50 focus-visible:outline-none sm:px-6"
            >
                <Avatar name={request.name} />
                <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                        <span className={cn('truncate text-sm text-slate-900', request.is_unread ? 'font-bold' : 'font-semibold')}>{request.name}</span>
                        {request.is_unread && <span className="size-2 shrink-0 rounded-full bg-brand-cyan" title="Unread" />}
                    </span>
                    <span className="block truncate text-[0.8125rem] text-slate-500">
                        {request.company} · {request.rooms.label}
                    </span>
                </span>
                <span className="hidden shrink-0 sm:block">
                    <StatusBadge status={request.status} />
                </span>
                <span className="w-24 shrink-0 text-end text-xs text-slate-400">{request.received_at.ago}</span>
            </Link>
        </li>
    );
}

function UpcomingDemo({ request }) {
    const [day, month] = request.scheduled_at.date.split(' ');

    return (
        <li>
            <Link href={route('admin.demo-requests.show', request.id)} className="-mx-2 flex items-center gap-3 rounded-lg px-2 py-2 transition hover:bg-slate-50 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none">
                <span className="flex w-11 shrink-0 flex-col items-center rounded-lg bg-violet-50 py-1 ring-1 ring-violet-200/70">
                    <span className="text-[0.625rem] font-bold tracking-wider text-violet-600 uppercase">{month}</span>
                    <span className="text-lg leading-tight font-bold text-violet-900">{day}</span>
                </span>
                <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-slate-900">{request.company}</span>
                    <span className="block truncate text-[0.8125rem] text-slate-500">
                        {request.scheduled_at.time} · {request.name}
                    </span>
                </span>
            </Link>
        </li>
    );
}

/**
 * The admin panel's overview of demo requests.
 */
export default function Dashboard({ stats, periodDays, daily, pipeline, sizes, recent, upcoming, setup }) {
    const { auth } = usePage().props;
    const winRate = stats.closed > 0 ? `${Math.round((stats.won / stats.closed) * 100)}%` : '—';
    const sizeTotal = sizes.reduce((sum, size) => sum + size.count, 0);

    return (
        <>
            <Head title="Overview · Admin" />

            <PageHeader
                title={`Welcome back, ${firstName(auth.user.name)}`}
                description="How demo requests are coming in, and where each one stands."
                actions={
                    <Link href={route('admin.demo-requests.index')} className={buttonVariants({ variant: 'brand' })}>
                        <Inbox />
                        All requests
                    </Link>
                }
            />

            <SetupNotice setup={setup} />

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatTile label="New requests" value={stats.new} icon={Sparkles} href={route('admin.demo-requests.index', { status: 'new' })}>
                    {stats.unread > 0 ? (
                        <span>
                            <span className="font-semibold text-brand-ink">{stats.unread} unread</span> waiting for the team
                        </span>
                    ) : (
                        'All caught up'
                    )}
                </StatTile>
                <StatTile label={`Last ${periodDays} days`} value={stats.period} icon={Inbox}>
                    <PeriodChange current={stats.period} previous={stats.previousPeriod} days={periodDays} />
                </StatTile>
                <StatTile label="Upcoming demos" value={stats.upcomingDemos} icon={CalendarClock} href={route('admin.demo-requests.index', { status: 'scheduled' })}>
                    {upcoming[0] ? `Next: ${upcoming[0].scheduled_at.label}` : 'None booked yet'}
                </StatTile>
                <StatTile label="Win rate" value={winRate} icon={Trophy}>
                    {stats.closed > 0 ? `${stats.won} won of ${plural(stats.closed, 'closed request')}` : 'No requests won or lost yet'}
                </StatTile>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-3">
                <Card className="lg:col-span-2" aria-labelledby="chart-title">
                    <CardHeader id="chart-title" title="Requests per day" description={`Last ${periodDays} days · ${plural(stats.period, 'request')}`} />
                    <RequestsChart data={daily} />
                </Card>

                <Card aria-labelledby="pipeline-title">
                    <CardHeader id="pipeline-title" title="Pipeline" description={`${plural(stats.total, 'request')} in total`} />
                    <div className="px-5 pt-3 pb-4 sm:px-6">
                        {pipeline.map((stage) => (
                            <ShareRow
                                key={stage.value}
                                label={stage.label}
                                count={stage.count}
                                total={stats.total}
                                dot={STATUS_STYLES[stage.value]?.dot}
                                href={route('admin.demo-requests.index', { status: stage.value })}
                            />
                        ))}
                    </div>
                </Card>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-3">
                <Card className="overflow-hidden lg:col-span-2" aria-labelledby="latest-title">
                    <CardHeader
                        id="latest-title"
                        title="Latest requests"
                        description="The newest demo requests from the website."
                        action={
                            <Link href={route('admin.demo-requests.index')} className={buttonVariants({ variant: 'ghost' })}>
                                View all
                                <ArrowRight />
                            </Link>
                        }
                    />
                    {recent.length > 0 ? (
                        <ul className="mt-3 divide-y divide-slate-100 border-t border-slate-100">
                            {recent.map((request) => (
                                <RequestRow key={request.id} request={request} />
                            ))}
                        </ul>
                    ) : (
                        <EmptyState icon={Inbox} title="No demo requests yet" description="When someone books a demo on the website, it shows up here and the team gets an email." />
                    )}
                </Card>

                <div className="flex flex-col gap-6">
                    <Card aria-labelledby="upcoming-title">
                        <CardHeader id="upcoming-title" title="Upcoming demos" />
                        {upcoming.length > 0 ? (
                            <ul className="flex flex-col gap-1 px-5 pt-3 pb-4 sm:px-6">
                                {upcoming.map((request) => (
                                    <UpcomingDemo key={request.id} request={request} />
                                ))}
                            </ul>
                        ) : (
                            <EmptyState icon={CalendarX2} title="No demos booked" description="Move a request to “Demo scheduled” to see it here." className="py-8" />
                        )}
                    </Card>

                    <Card aria-labelledby="sizes-title">
                        <CardHeader id="sizes-title" title="Company size" description="Rooms each company manages." />
                        <div className="px-5 pt-3 pb-4 sm:px-6">
                            {sizes.map((size) => (
                                <ShareRow key={size.value} label={size.label} count={size.count} total={sizeTotal} href={route('admin.demo-requests.index', { rooms: size.value })} />
                            ))}
                        </div>
                    </Card>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = (page) => <AdminLayout>{page}</AdminLayout>;
