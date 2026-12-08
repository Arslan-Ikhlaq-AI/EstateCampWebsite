import Avatar from '@/Components/Admin/Avatar';
import { Card } from '@/Components/Admin/Card';
import EmptyState from '@/Components/Admin/EmptyState';
import { Select } from '@/Components/Admin/FormControls';
import PageHeader from '@/Components/Admin/PageHeader';
import Pagination from '@/Components/Admin/Pagination';
import StatusBadge from '@/Components/Admin/StatusBadge';
import { buttonVariants } from '@/Components/ui/button';
import AdminLayout from '@/Layouts/AdminLayout';
import { cleanFilters } from '@/lib/admin';
import { cn } from '@/lib/utils';
import { Head, Link, router } from '@inertiajs/react';
import { ChevronRight, Download, Inbox, Search, SearchX, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

/**
 * The status tabs above the list, each with how many requests it holds.
 */
function StatusTabs({ statuses, counts, current, onChange }) {
    const tabs = [{ value: 'all', label: 'All' }, ...statuses];

    return (
        <div role="tablist" aria-label="Filter by status" className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1">
            {tabs.map((tab) => {
                const isCurrent = tab.value === current;

                return (
                    <button
                        key={tab.value}
                        type="button"
                        role="tab"
                        aria-selected={isCurrent}
                        onClick={() => onChange(tab.value)}
                        className={cn(
                            'flex h-9 shrink-0 items-center gap-2 rounded-lg px-3 text-sm font-medium whitespace-nowrap transition outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
                            isCurrent ? 'bg-white text-brand-navy shadow-xs ring-1 ring-slate-200' : 'text-slate-500 hover:bg-white/70 hover:text-slate-800',
                        )}
                    >
                        {tab.label}
                        <span className={cn('rounded-full px-1.5 py-px text-xs font-semibold tabular-nums', isCurrent ? 'bg-brand-mist text-brand-ink' : 'bg-slate-200/60 text-slate-500')}>
                            {counts[tab.value] ?? 0}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}

function UnreadDot() {
    return (
        <span className="size-2 shrink-0 rounded-full bg-brand-cyan" title="Unread">
            <span className="sr-only">Unread</span>
        </span>
    );
}

/**
 * Every demo request from the website: tabs by status, a search across
 * names, companies, emails and phones, a filter by company size, and the
 * list to export as it is filtered.
 */
export default function Index({ requests, counts, filters, statuses, roomOptions }) {
    const [search, setSearch] = useState(filters.search);
    const lastSearch = useRef(filters.search);
    const isFiltered = filters.status !== 'all' || filters.search !== '' || filters.rooms !== '';

    const visit = (changes) =>
        router.get(route('admin.demo-requests.index'), cleanFilters({ status: filters.status, search, rooms: filters.rooms, ...changes }), {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });

    useEffect(() => {
        if (search === lastSearch.current) {
            return;
        }

        const timer = setTimeout(() => {
            lastSearch.current = search;
            visit({ search });
        }, 300);

        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [search]);

    const clear = () => {
        setSearch('');
        lastSearch.current = '';
        router.get(route('admin.demo-requests.index'), {}, { preserveScroll: true, replace: true });
    };

    const open = (request) => router.visit(route('admin.demo-requests.show', request.id));

    return (
        <>
            <Head title="Demo requests · Admin" />

            <PageHeader
                title="Demo requests"
                description="Everyone who booked a demo on the website, newest first."
                actions={
                    <a href={route('admin.demo-requests.export', cleanFilters(filters))} className={buttonVariants({ variant: 'outline' })}>
                        <Download />
                        Export CSV
                    </a>
                }
            />

            <StatusTabs statuses={statuses} counts={counts} current={filters.status} onChange={(status) => visit({ status })} />

            <Card className="mt-4 overflow-hidden">
                <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:px-6">
                    <div className="relative flex-1">
                        <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
                        <label htmlFor="search" className="sr-only">
                            Search requests
                        </label>
                        <input
                            id="search"
                            type="search"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search by name, company, email or phone"
                            className="h-10 w-full rounded-lg border border-slate-200 bg-white ps-9 pe-3 text-[0.9375rem] text-slate-900 shadow-xs transition outline-none placeholder:text-slate-400 hover:border-slate-300 focus:border-brand-cyan focus:ring-4 focus:ring-brand-cyan/15"
                        />
                    </div>
                    <div className="flex gap-2 sm:w-56">
                        <div className="flex-1">
                            <label htmlFor="rooms" className="sr-only">
                                Company size
                            </label>
                            <Select id="rooms" value={filters.rooms} onChange={(event) => visit({ rooms: event.target.value })}>
                                <option value="">Any size</option>
                                {roomOptions.map((option) => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </Select>
                        </div>
                    </div>
                    {isFiltered && (
                        <button type="button" onClick={clear} className={cn(buttonVariants({ variant: 'ghost' }), 'shrink-0')}>
                            <X />
                            Clear
                        </button>
                    )}
                </div>

                {requests.data.length === 0 ? (
                    isFiltered ? (
                        <EmptyState
                            icon={SearchX}
                            title="No requests match"
                            description="Try another search, or clear the filters to see every request."
                            action={
                                <button type="button" onClick={clear} className={buttonVariants({ variant: 'outline' })}>
                                    Clear filters
                                </button>
                            }
                        />
                    ) : (
                        <EmptyState icon={Inbox} title="No demo requests yet" description="When someone books a demo on the website, it shows up here and the team gets an email." />
                    )
                ) : (
                    <>
                        <table className="hidden w-full text-start text-sm md:table">
                            <thead>
                                <tr className="border-b border-slate-100 bg-slate-50/60 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                                    <th scope="col" className="px-6 py-3 text-start font-semibold">
                                        Request
                                    </th>
                                    <th scope="col" className="px-4 py-3 text-start font-semibold">
                                        Contact
                                    </th>
                                    <th scope="col" className="hidden px-4 py-3 text-start font-semibold xl:table-cell">
                                        Size
                                    </th>
                                    <th scope="col" className="px-4 py-3 text-start font-semibold">
                                        Status
                                    </th>
                                    <th scope="col" className="px-4 py-3 text-start font-semibold">
                                        Received
                                    </th>
                                    <th scope="col" className="w-10 pe-4">
                                        <span className="sr-only">Open</span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {requests.data.map((request) => (
                                    <tr key={request.id} onClick={() => open(request)} className={cn('group cursor-pointer transition hover:bg-slate-50/80', request.is_unread && 'bg-brand-mist/40')}>
                                        <td className="px-6 py-3.5">
                                            <div className="flex items-center gap-3">
                                                <Avatar name={request.name} />
                                                <div className="min-w-0">
                                                    <div className="flex items-center gap-2">
                                                        <Link
                                                            href={route('admin.demo-requests.show', request.id)}
                                                            onClick={(event) => event.stopPropagation()}
                                                            className={cn('truncate text-slate-900 outline-none hover:text-brand-blue focus-visible:underline', request.is_unread ? 'font-bold' : 'font-semibold')}
                                                        >
                                                            {request.name}
                                                        </Link>
                                                        {request.is_unread && <UnreadDot />}
                                                    </div>
                                                    <p className="truncate text-[0.8125rem] text-slate-500">{request.company}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="max-w-56 px-4 py-3.5">
                                            <p className="truncate text-slate-700">{request.email}</p>
                                            <p className="truncate text-[0.8125rem] text-slate-500 tabular-nums">{request.phone}</p>
                                        </td>
                                        <td className="hidden px-4 py-3.5 whitespace-nowrap text-slate-600 xl:table-cell">{request.rooms.label}</td>
                                        <td className="px-4 py-3.5">
                                            <StatusBadge status={request.status} />
                                            {request.status.value === 'scheduled' && request.scheduled_at && (
                                                <p className="mt-1 text-xs whitespace-nowrap text-violet-700">{request.scheduled_at.label}</p>
                                            )}
                                        </td>
                                        <td className="px-4 py-3.5 whitespace-nowrap">
                                            <p className="text-slate-700">{request.received_at.date}</p>
                                            <p className="text-[0.8125rem] text-slate-400">{request.received_at.ago}</p>
                                        </td>
                                        <td className="pe-4">
                                            <ChevronRight className="size-4 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-slate-500" />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <ul className="divide-y divide-slate-100 md:hidden">
                            {requests.data.map((request) => (
                                <li key={request.id}>
                                    <Link
                                        href={route('admin.demo-requests.show', request.id)}
                                        className={cn('flex gap-3 px-4 py-4 transition hover:bg-slate-50 focus-visible:bg-slate-50 focus-visible:outline-none', request.is_unread && 'bg-brand-mist/40')}
                                    >
                                        <Avatar name={request.name} />
                                        <span className="min-w-0 flex-1">
                                            <span className="flex items-center gap-2">
                                                <span className={cn('truncate text-slate-900', request.is_unread ? 'font-bold' : 'font-semibold')}>{request.name}</span>
                                                {request.is_unread && <UnreadDot />}
                                                <span className="ms-auto shrink-0 text-xs text-slate-400">{request.received_at.ago}</span>
                                            </span>
                                            <span className="block truncate text-[0.8125rem] text-slate-500">
                                                {request.company} · {request.rooms.label}
                                            </span>
                                            <span className="mt-2 block">
                                                <StatusBadge status={request.status} />
                                            </span>
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </>
                )}

                <Pagination paginator={requests} noun="requests" />
            </Card>
        </>
    );
}

Index.layout = (page) => <AdminLayout>{page}</AdminLayout>;
