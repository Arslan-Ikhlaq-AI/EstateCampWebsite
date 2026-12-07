import { buttonVariants } from '@/Components/ui/button';
import { cn } from '@/lib/utils';
import { usePage } from '@inertiajs/react';
import { ArrowRight, Pause, Play, X } from 'lucide-react';
import { useEffect, useId, useReducer, useRef, useState } from 'react';
import ChequesScene from './scenes/ChequesScene';
import ContractsScene from './scenes/ContractsScene';
import DashboardScene from './scenes/DashboardScene';
import PaymentsScene from './scenes/PaymentsScene';
import ReportsScene from './scenes/ReportsScene';
import { phaseLength, sceneLength, Stage } from './Stage';

const scenes = [DashboardScene, ContractsScene, ReportsScene, ChequesScene, PaymentsScene];

/**
 * Where the tour stands: the open tab, the step its cursor is on, and
 * whether the cursor has reached that step's target yet. `still` marks a
 * scene shown as a single frame, when motion is reduced or the tour paused.
 * `run` changes whenever a phase must start over, to restart its timer.
 */
function tourReducer(position, action) {
    switch (action.type) {
        case 'select': {
            const { steps, poster } = scenes[action.tab];

            return action.still
                ? { tab: action.tab, index: poster ?? steps.length - 1, arrived: true, still: true, run: position.run + 1 }
                : { tab: action.tab, index: 0, arrived: false, still: false, run: position.run + 1 };
        }
        case 'arrive':
            return { ...position, arrived: true };
        case 'next':
            return { ...position, index: position.index + 1, arrived: false };
        case 'resume':
            return { ...position, run: position.run + 1 };
        default:
            return position;
    }
}

/**
 * How far through its scene the tour is at the start and end of the
 * current phase, as fractions, for the open tab's progress bar.
 */
function progressOf(position) {
    const { steps } = scenes[position.tab];
    const total = sceneLength(steps);
    const before = steps.slice(0, position.index).reduce((sum, step) => sum + phaseLength(step, false) + phaseLength(step, true), 0);
    const step = steps[position.index];
    const start = before + (position.arrived ? phaseLength(step, false) : 0);
    const length = phaseLength(step, position.arrived);

    return { from: start / total, to: (start + length) / total, length };
}

function TabProgress({ position, playing }) {
    if (position.still) {
        return null;
    }

    const { from, to, length } = progressOf(position);

    return (
        <span
            key={`${position.tab}-${position.index}-${position.arrived}-${position.run}`}
            className="absolute inset-x-3 bottom-1 h-0.5 origin-left rounded-full bg-brand-gradient animate-tour-progress"
            style={{ '--from': from, '--to': to, animationDuration: `${length}ms`, animationPlayState: playing ? 'running' : 'paused' }}
        />
    );
}

/**
 * The demo the hero's "Book a demo" opens: a tab for each part of the app,
 * each playing a short scene of the app at work, a cursor moving and
 * clicking through it. Scenes play in turn and loop; with reduced motion
 * each tab shows a single frame until the visitor presses play. Built on
 * the native dialog, so focus, Escape and the backdrop come from the
 * browser.
 */
export default function ProductTour({ open, onClose }) {
    const { appLinks } = usePage().props;
    const dialogRef = useRef(null);
    const tabRefs = useRef([]);
    const id = useId();
    const [prefersStill] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const [playing, setPlaying] = useState(!prefersStill);
    const [position, dispatch] = useReducer(tourReducer, { tab: 0, index: 0, arrived: false, still: false, run: 0 });
    const scene = scenes[position.tab];
    const host = new URL(appLinks.login).host;

    useEffect(() => {
        const dialog = dialogRef.current;

        if (open && !dialog.open) {
            dialog.showModal();
            setPlaying(!prefersStill);
            dispatch({ type: 'select', tab: 0, still: prefersStill });
        }

        if (!open && dialog.open) {
            dialog.close();
        }
    }, [open, prefersStill]);

    useEffect(() => {
        if (!open || !playing || position.still) {
            return undefined;
        }

        const { steps } = scenes[position.tab];
        const step = steps[position.index];

        const timer = window.setTimeout(() => {
            if (!position.arrived) {
                dispatch({ type: 'arrive' });
            } else if (position.index < steps.length - 1) {
                dispatch({ type: 'next' });
            } else {
                dispatch({ type: 'select', tab: (position.tab + 1) % scenes.length, still: false });
            }
        }, phaseLength(step, position.arrived));

        return () => window.clearTimeout(timer);
    }, [open, playing, position]);

    const selectTab = (tab) => dispatch({ type: 'select', tab, still: !playing });

    const togglePlaying = () => {
        if (playing) {
            setPlaying(false);

            return;
        }

        setPlaying(true);
        dispatch(position.still ? { type: 'select', tab: position.tab, still: false } : { type: 'resume' });
    };

    const handleTabKeyDown = (event) => {
        const moves = { ArrowRight: position.tab + 1, ArrowLeft: position.tab - 1, Home: 0, End: scenes.length - 1 };

        if (!(event.key in moves)) {
            return;
        }

        event.preventDefault();
        const tab = (moves[event.key] + scenes.length) % scenes.length;
        selectTab(tab);
        tabRefs.current[tab]?.focus();
    };

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby={`${id}-title`}
            onClose={onClose}
            onClick={(event) => event.target === event.currentTarget && dialogRef.current.close()}
            className="m-auto max-h-none w-[min(76rem,calc(100vw-1.5rem))] max-w-none scale-96 overflow-visible bg-transparent p-0 opacity-0 transition-[opacity,scale,display,overlay] transition-discrete duration-300 ease-out backdrop:bg-brand-navy/0 backdrop:transition-[background-color,backdrop-filter,display,overlay] backdrop:transition-discrete backdrop:duration-300 open:scale-100 open:opacity-100 open:backdrop:bg-brand-navy/45 open:backdrop:backdrop-blur-sm starting:open:scale-96 starting:open:opacity-0 starting:open:backdrop:bg-brand-navy/0 starting:open:backdrop:backdrop-blur-none"
        >
            <div className="flex max-h-[calc(100dvh-1.5rem)] flex-col gap-4 overflow-y-auto rounded-[1.75rem] bg-white p-3 shadow-2xl ring-1 ring-brand-navy/10 sm:p-5">
                <div className="flex items-start justify-between gap-4 px-1">
                    <div className="min-w-0">
                        <h2 id={`${id}-title`} className="font-display text-xl font-bold tracking-tight text-brand-navy sm:text-2xl">
                            See EstateCamp at work
                        </h2>
                        <p key={scene.id} className="mt-1 text-sm text-pretty text-slate-500 motion-safe:animate-tour-page">
                            {scene.summary}
                        </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                        <button
                            type="button"
                            onClick={togglePlaying}
                            className="grid size-10 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:bg-slate-50 hover:text-brand-navy focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                        >
                            {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
                            <span className="sr-only">{playing ? 'Pause the tour' : 'Play the tour'}</span>
                        </button>
                        <a href={appLinks.getStarted} className={cn(buttonVariants({ variant: 'brand', size: 'lg' }), 'hidden h-10 rounded-full sm:inline-flex')}>
                            Get started
                            <ArrowRight />
                        </a>
                        <button
                            type="button"
                            onClick={() => dialogRef.current.close()}
                            className="grid size-10 place-items-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200 hover:text-brand-navy focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                        >
                            <X className="size-4.5" />
                            <span className="sr-only">Close</span>
                        </button>
                    </div>
                </div>

                <div role="tablist" aria-label="Parts of EstateCamp" onKeyDown={handleTabKeyDown} className="grid grid-cols-5 gap-1 rounded-2xl bg-slate-100/80 p-1">
                    {scenes.map((item, tab) => {
                        const isSelected = tab === position.tab;

                        return (
                            <button
                                key={item.id}
                                ref={(element) => {
                                    tabRefs.current[tab] = element;
                                }}
                                type="button"
                                role="tab"
                                id={`${id}-tab-${item.id}`}
                                aria-selected={isSelected}
                                aria-controls={`${id}-panel`}
                                tabIndex={isSelected ? 0 : -1}
                                onClick={() => selectTab(tab)}
                                className={cn(
                                    'relative flex h-11 items-center justify-center gap-2 overflow-hidden rounded-xl px-0 text-[0.6875rem] font-semibold text-slate-500 transition duration-200 outline-none hover:text-brand-navy focus-visible:ring-3 focus-visible:ring-ring/50 sm:h-12 sm:px-1 sm:text-sm',
                                    isSelected && 'bg-white text-brand-navy shadow-sm ring-1 ring-brand-navy/[0.06]',
                                )}
                            >
                                <item.icon className={cn('hidden size-4 shrink-0 sm:block', isSelected ? 'text-brand-cyan' : 'text-slate-400')} />
                                <span className="truncate">{item.label}</span>
                                {isSelected && <TabProgress position={position} playing={playing} />}
                            </button>
                        );
                    })}
                </div>

                <div
                    role="tabpanel"
                    id={`${id}-panel`}
                    aria-labelledby={`${id}-tab-${scene.id}`}
                    className="mx-auto w-full max-w-[calc((100dvh-16rem)*1180/720)] min-w-0"
                >
                    <p className="sr-only">{scene.description}</p>
                    <div aria-hidden="true" className="overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_-24px_rgb(0_8_81/0.35)] ring-1 ring-slate-200">
                        <Stage scene={scene} index={position.index} arrived={position.arrived} animate={!position.still} host={host} />
                    </div>
                    <p className="mt-3 text-center text-xs text-slate-400">Horizon Facilities Management is a demo company: its people, clients and figures are made up.</p>
                </div>
            </div>
        </dialog>
    );
}
