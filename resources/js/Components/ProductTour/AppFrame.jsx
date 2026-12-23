import { demoCompany, demoNavigation } from '@/lib/demo-dashboard';
import { cn } from '@/lib/utils';
import ScoutMark, { ScoutWordmark } from '@/Components/ScoutMark';
import { Bell, Check, ChevronDown, Lock, Search } from 'lucide-react';
import { useHot } from './Stage';

/*
 * The app as the tour draws it, at the canvas's fixed size: no breakpoints
 * here, so a scene looks the same scaled down on a phone as on a desktop.
 */

export const TONES = {
    brand: { icon: 'bg-brand-cyan/12 text-brand-ink', bar: 'bg-brand-gradient' },
    gold: { icon: 'bg-gold/15 text-gold-ink', bar: 'bg-gold' },
    success: { icon: 'bg-emerald-500/12 text-emerald-700', bar: 'bg-emerald-500' },
    warning: { icon: 'bg-amber-500/15 text-amber-700', bar: 'bg-amber-500' },
    danger: { icon: 'bg-rose-500/12 text-rose-700', bar: 'bg-rose-500' },
};

const BADGES = {
    success: 'bg-emerald-500/10 text-emerald-700 ring-emerald-600/15',
    warning: 'bg-amber-500/12 text-amber-800 ring-amber-600/20',
    danger: 'bg-rose-500/10 text-rose-700 ring-rose-600/15',
    info: 'bg-brand-cyan/12 text-brand-ink ring-brand-cyan/25',
    gold: 'bg-gold/15 text-gold-ink ring-gold/30',
    slate: 'bg-slate-100 text-slate-600 ring-slate-500/15',
};

function BrowserBar({ host, path }) {
    return (
        <div className="flex h-[38px] shrink-0 items-center gap-3 border-b border-slate-200 bg-slate-100 px-4">
            <div className="flex w-14 gap-1.5">
                <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                <span className="size-2.5 rounded-full bg-[#febc2e]" />
                <span className="size-2.5 rounded-full bg-[#28c840]" />
            </div>
            <div className="mx-auto flex h-6 w-[440px] items-center justify-center gap-1.5 rounded-md bg-white text-[11.5px] text-slate-500 ring-1 ring-slate-200">
                <Lock className="size-3" />
                {host}
                <span className="-ms-1.5 text-slate-800">{path}</span>
            </div>
            <span className="w-14" />
        </div>
    );
}

function Sidebar({ active, activeChild }) {
    return (
        <div className="flex w-[216px] shrink-0 flex-col gap-4 border-e border-slate-200/80 bg-white p-3">
            <div className="flex items-center gap-2.5 rounded-xl bg-slate-50 p-2 ring-1 ring-slate-200/70">
                <img src={demoCompany.logoUrl} alt="" className="size-9 rounded-lg" />
                <span className="grid min-w-0 leading-tight">
                    <span className="text-[12.5px] font-bold text-brand-navy">{demoCompany.name}</span>
                    <span className="mt-0.5 text-[11px] text-slate-500">{demoCompany.user.role}</span>
                </span>
            </div>

            {demoNavigation.map((group) => (
                <div key={group.label} className="flex flex-col gap-0.5">
                    <p className="px-2.5 pb-1 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">{group.label}</p>
                    {group.items.map(({ title, icon: Icon, children }) => (
                        <SidebarItem key={title} title={title} icon={Icon} isActive={title === active}>
                            {children && (
                                <div className="ms-[17px] mt-0.5 mb-1 flex flex-col border-s border-slate-200 ps-3">
                                    {children.map((child) => (
                                        <span
                                            key={child}
                                            data-tour={`nav-${child}`}
                                            className={cn('py-[3px] text-[12px] text-slate-500', child === activeChild && 'font-semibold text-brand-ink')}
                                        >
                                            {child}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </SidebarItem>
                    ))}
                </div>
            ))}
        </div>
    );
}

function SidebarItem({ title, icon: Icon, isActive, children }) {
    const isHot = useHot(`nav-${title}`);

    return (
        <div>
            <div
                data-tour={`nav-${title}`}
                className={cn(
                    'flex h-[30px] items-center gap-2.5 rounded-lg px-2.5 text-[13px] text-slate-600 transition-colors duration-200',
                    isHot && 'bg-slate-100 text-brand-navy',
                    isActive && 'bg-brand-cyan/10 font-semibold text-brand-navy inset-ring inset-ring-brand-cyan/20',
                )}
            >
                <Icon className={cn('size-4 text-slate-400', isActive && 'text-brand-ink')} />
                {title}
                {children && <ChevronDown className="ms-auto size-3.5 text-slate-400" />}
            </div>
            {children}
        </div>
    );
}

/**
 * The top bar's way to ECScout, the AI assistant, as in the app.
 */
function AskScout() {
    const isHot = useHot('ask-scout');

    return (
        <span
            data-tour="ask-scout"
            className={cn(
                'flex h-8 items-center gap-2 rounded-full border border-brand-cyan/30 bg-linear-to-r from-brand-cyan/10 to-brand-blue/5 ps-1 pe-3 text-[11.5px] font-semibold text-brand-navy transition duration-200',
                isHot && 'border-brand-cyan/60 ring-4 ring-brand-cyan/20',
            )}
        >
            <ScoutMark className="size-6 rounded-full" />
            <span>
                Ask <ScoutWordmark />
            </span>
        </span>
    );
}

function TopBar({ path }) {
    const { user } = demoCompany;

    return (
        <div className="relative flex h-[52px] shrink-0 items-center justify-between gap-3 border-b border-slate-200/80 bg-white px-5">
            <div className="flex h-9 w-72 items-center gap-2 rounded-full border border-slate-200 bg-slate-50/70 px-3.5 text-[12px] text-slate-400">
                <Search className="size-3.5" />
                Search or jump to…
                <kbd className="ms-auto rounded-md border border-slate-200 bg-white px-1.5 py-0.5 font-sans text-[10px] text-slate-500">⌘K</kbd>
            </div>
            <div className="flex items-center gap-2">
                <AskScout />
                <span className="flex h-8 items-center rounded-full border border-slate-200 px-2.5 text-[11px] font-semibold text-slate-600">EN</span>
                <span className="relative grid size-8 place-items-center rounded-full border border-slate-200 text-slate-500">
                    <Bell className="size-3.5" />
                    <span className="absolute top-1.5 right-2 size-1.5 rounded-full bg-gold ring-2 ring-white" />
                </span>
                <span className="flex items-center gap-2 rounded-full border border-slate-200 py-1 ps-1 pe-2.5">
                    <span className="grid size-7 place-items-center rounded-full bg-brand-gradient text-[10px] font-bold text-white">{user.initials}</span>
                    <span className="grid leading-tight">
                        <span className="text-[11px] font-semibold text-brand-navy">{user.name}</span>
                        <span className="text-[10px] text-slate-500">{user.role}</span>
                    </span>
                    <ChevronDown className="size-3.5 text-slate-400" />
                </span>
            </div>
            {/* Runs across once each time the page changes, like the app's progress bar. */}
            <span key={path} className="absolute start-0 -bottom-px h-0.5 w-full origin-left bg-brand-gradient animate-tour-load" />
        </div>
    );
}

/**
 * The app around a page: the browser's address bar, the sidebar with
 * `active` open, the top bar, and the page itself, which fades in whenever
 * `path` changes.
 */
export function AppFrame({ host, path, active, activeChild, toast, children }) {
    return (
        <div className="flex h-full flex-col overflow-hidden bg-white text-start text-slate-900">
            <BrowserBar host={host} path={path} />
            <div className="flex min-h-0 flex-1">
                <Sidebar active={active} activeChild={activeChild} />
                <div className="flex min-w-0 flex-1 flex-col">
                    <TopBar path={path} />
                    <div className="relative min-h-0 flex-1 overflow-hidden bg-slate-50/70">
                        <div key={path} className="flex h-full flex-col gap-4 p-5 animate-tour-page">
                            {children}
                        </div>
                        {toast}
                    </div>
                </div>
            </div>
        </div>
    );
}

export function PageHeader({ crumbs, title, count, badge, description, actions }) {
    return (
        <div className="flex items-end justify-between gap-4">
            <div className="min-w-0">
                <p className="text-[11px] text-slate-400">{crumbs.join('  /  ')}</p>
                <h2 className="mt-1 flex items-center gap-2 text-[22px] leading-tight font-bold tracking-tight text-brand-navy">
                    {title}
                    {count !== undefined && <span className="rounded-full bg-slate-200/70 px-2 py-0.5 text-[11px] font-semibold text-slate-600">{count}</span>}
                    {badge}
                </h2>
                {description && <p className="mt-1 max-w-[540px] truncate text-[12.5px] text-slate-500">{description}</p>}
            </div>
            {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
        </div>
    );
}

export function Card({ className, children, ...props }) {
    return (
        <div className={cn('rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgb(15_23_42/0.04)]', className)} {...props}>
            {children}
        </div>
    );
}

export function CardHeading({ title, description, children }) {
    return (
        <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
                <h3 className="text-[13.5px] font-bold text-brand-navy">{title}</h3>
                {description && <p className="mt-0.5 text-[11.5px] text-slate-500">{description}</p>}
            </div>
            {children}
        </div>
    );
}

const BUTTONS = {
    navy: ['bg-brand-navy text-white shadow-xs', 'bg-brand-navy/85 ring-4 ring-brand-cyan/25'],
    brand: ['bg-brand-gradient text-white shadow-sm shadow-brand-blue/20', 'brightness-110 ring-4 ring-brand-cyan/25'],
    outline: ['border border-slate-200 bg-white text-slate-700 shadow-xs', 'border-slate-300 bg-slate-50 ring-4 ring-slate-200/60'],
};

/**
 * A button the cursor can press: marked `data-tour={target}`, and drawn
 * hovered while the cursor rests on it.
 */
export function TourButton({ target, variant = 'outline', icon: Icon, className, children }) {
    const isHot = useHot(target);
    const [base, hot] = BUTTONS[variant];

    return (
        <span
            data-tour={target}
            className={cn('flex h-8 items-center gap-1.5 rounded-lg px-3 text-[12.5px] font-medium whitespace-nowrap transition duration-200', base, isHot && hot, className)}
        >
            {Icon && <Icon className="size-3.5" />}
            {children}
        </span>
    );
}

export function Badge({ tone = 'slate', icon: Icon, className, children }) {
    return (
        <span className={cn('inline-flex h-[22px] items-center gap-1 rounded-full px-2 text-[11px] font-semibold whitespace-nowrap ring-1 ring-inset', BADGES[tone], className)}>
            {Icon && <Icon className="size-3" />}
            {children}
        </span>
    );
}

/**
 * A figure with its label and icon. Changing `value` flashes it, so a
 * figure that moves after a click catches the eye.
 */
export function StatCard({ target, icon: Icon, tone = 'brand', label, value, detail, meter, hotDetail }) {
    const isHot = useHot(target);

    return (
        <Card data-tour={target} className={cn('flex flex-col gap-2 p-3.5 transition duration-300', isHot && 'border-brand-cyan/50 ring-4 ring-brand-cyan/10')}>
            <div className="flex items-center justify-between gap-2">
                <span className="text-[11.5px] font-medium text-slate-500">{label}</span>
                <span className={cn('grid size-7 shrink-0 place-items-center rounded-lg', TONES[tone].icon)}>
                    <Icon className="size-3.5" />
                </span>
            </div>
            <p key={value} className="w-fit rounded-md text-[19px] font-bold tracking-tight text-brand-navy tabular-nums animate-tour-value">
                {value}
            </p>
            {meter !== undefined && (
                <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                    <div className={cn('h-full origin-left rounded-full animate-tour-grow', TONES[tone].bar)} style={{ width: `${meter}%` }} />
                </div>
            )}
            <p className={cn('truncate text-[11px] text-slate-500', isHot && hotDetail && 'font-semibold text-brand-ink')}>{isHot && hotDetail ? hotDetail : detail}</p>
        </Card>
    );
}

/**
 * A form field. `focused` draws the focus ring; pass what it holds as
 * children, or a `placeholder` while it is empty.
 */
export function Field({ target, label, icon: Icon, focused = false, placeholder, className, children }) {
    const isHot = useHot(target);

    return (
        <div className={cn('flex min-w-0 flex-col gap-1.5', className)}>
            <span className="text-[11.5px] font-medium text-slate-600">{label}</span>
            <span
                data-tour={target}
                className={cn(
                    'flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-[12.5px] text-slate-800 transition duration-200',
                    isHot && !focused && 'border-slate-300',
                    focused && 'border-brand-cyan ring-4 ring-brand-cyan/15',
                )}
            >
                {Icon && <Icon className="size-3.5 shrink-0 text-slate-400" />}
                <span className="min-w-0 truncate">{children || <span className="text-slate-400">{placeholder}</span>}</span>
            </span>
        </div>
    );
}

/**
 * A choice among a few options, as in the app's segmented controls.
 */
export function Segmented({ options, value, targetPrefix }) {
    return (
        <div className="grid auto-cols-fr grid-flow-col gap-1 rounded-xl bg-slate-100 p-1">
            {options.map((option) => (
                <SegmentedOption key={option.value} option={option} isSelected={option.value === value} target={`${targetPrefix}-${option.value}`} />
            ))}
        </div>
    );
}

function SegmentedOption({ option, isSelected, target }) {
    const isHot = useHot(target);
    const Icon = option.icon;

    return (
        <span
            data-tour={target}
            className={cn(
                'flex h-7 items-center justify-center gap-1.5 rounded-lg text-[12px] font-medium text-slate-500 transition duration-200',
                isHot && !isSelected && 'bg-white/60 text-slate-700',
                isSelected && 'bg-white font-semibold text-brand-navy shadow-xs ring-1 ring-slate-900/5',
            )}
        >
            {Icon && <Icon className={cn('size-3.5', isSelected && 'text-brand-cyan')} />}
            {option.label}
        </span>
    );
}

export function Toast({ title, description }) {
    return (
        <div className="absolute right-5 bottom-5 z-30 flex w-[340px] items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-xl shadow-slate-900/10 animate-tour-toast">
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-emerald-500/12 text-emerald-600">
                <Check className="size-4" />
            </span>
            <div className="min-w-0">
                <p className="text-[12.5px] font-semibold text-slate-900">{title}</p>
                <p className="mt-0.5 text-[11.5px] text-slate-500">{description}</p>
            </div>
        </div>
    );
}

/**
 * A table head and rows on a white card, with fixed column widths.
 */
export function Table({ columns, children }) {
    return (
        <Card className="overflow-hidden p-0">
            <div className="flex h-[34px] items-center gap-4 border-b border-slate-100 bg-slate-50/80 px-4 text-[10.5px] font-semibold tracking-wide text-slate-500 uppercase">
                {columns.map((column) => (
                    <span key={column.label} className={cn(column.className, column.align === 'end' && 'text-end')}>
                        {column.label}
                    </span>
                ))}
            </div>
            <div className="flex flex-col divide-y divide-slate-100">{children}</div>
        </Card>
    );
}

export function Row({ isNew = false, className, children }) {
    return <div className={cn('flex h-[46px] items-center gap-4 px-4 text-[12.5px]', isNew && 'animate-tour-flash', className)}>{children}</div>;
}
