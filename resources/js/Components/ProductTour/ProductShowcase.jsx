import { useIsOnScreen } from '@/lib/use-is-on-screen';
import { cn } from '@/lib/utils';
import { usePage } from '@inertiajs/react';
import { useEffect, useId, useReducer, useRef, useState } from 'react';
import ChatScene from './scenes/ChatScene';
import ChequesScene from './scenes/ChequesScene';
import ContractsScene from './scenes/ContractsScene';
import DashboardScene from './scenes/DashboardScene';
import PaymentsScene from './scenes/PaymentsScene';
import QuotationsScene from './scenes/QuotationsScene';
import ScoutScene from './scenes/ScoutScene';
import { phaseLength, sceneLength, Stage } from './Stage';

const scenes = [DashboardScene, ScoutScene, ContractsScene, ChequesScene, QuotationsScene, PaymentsScene, ChatScene];

/**
 * Each tab's colour: its icon, and the ring and glow around it when chosen.
 */
const ACCENTS = {
    dashboard: { icon: 'text-brand-cyan', ring: 'ring-brand-cyan/45 shadow-brand-cyan/20', dot: 'bg-brand-cyan' },
    scout: { icon: 'text-gold', ring: 'ring-gold/55 shadow-gold/25', dot: 'bg-gold' },
    contracts: { icon: 'text-brand-blue', ring: 'ring-brand-blue/40 shadow-brand-blue/20', dot: 'bg-brand-blue' },
    cheques: { icon: 'text-violet-500', ring: 'ring-violet-400/45 shadow-violet-500/20', dot: 'bg-violet-500' },
    quotations: { icon: 'text-amber-500', ring: 'ring-amber-400/50 shadow-amber-500/20', dot: 'bg-amber-500' },
    payments: { icon: 'text-emerald-500', ring: 'ring-emerald-400/45 shadow-emerald-500/20', dot: 'bg-emerald-500' },
    chat: { icon: 'text-rose-500', ring: 'ring-rose-400/45 shadow-rose-500/20', dot: 'bg-rose-500' },
};

/**
 * Where the showcase stands: the open tab, the step its cursor is on, and
 * whether the cursor has reached that step's target yet. `still` marks a
 * scene shown as a single frame, when motion is reduced or play is paused.
 * `run` changes whenever a phase must start over, to restart its timer.
 */
function showcaseReducer(position, action) {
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
 * How far through its scene the showcase is at the start and end of the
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

function TabProgress({ position, running, accent }) {
    if (position.still) {
        return null;
    }

    const { from, to, length } = progressOf(position);

    return (
        <span aria-hidden="true" className="absolute inset-x-4 bottom-1 h-[3px] overflow-hidden rounded-full bg-slate-200/70">
            <span
                key={`${position.tab}-${position.index}-${position.arrived}-${position.run}`}
                className={cn('block h-full origin-left rounded-full animate-tour-progress', accent)}
                style={{ '--from': from, '--to': to, animationDuration: `${length}ms`, animationPlayState: running ? 'running' : 'paused' }}
            />
        </span>
    );
}

/**
 * The latest note the scene has reached, for the card floating beside it.
 */
function noteOf(position) {
    const { steps } = scenes[position.tab];

    return steps
        .slice(0, position.index + 1)
        .map((step) => step.note)
        .filter(Boolean)
        .at(-1);
}

/**
 * The tour of the app under the hero: a row of tabs, one for each part of
 * EstateCamp, each playing a short scene of the app at work, a cursor
 * moving and clicking through it. Scenes play in turn and loop while they
 * are on screen, and hold while the pointer rests on the picture; with
 * reduced motion each tab shows a single frame.
 */
export default function ProductShowcase({ className }) {
    const { appLinks } = usePage().props;
    const id = useId();
    const sectionRef = useRef(null);
    const tablistRef = useRef(null);
    const tabRefs = useRef([]);
    const isOnScreen = useIsOnScreen(sectionRef);
    const [playing, setPlaying] = useState(true);
    const [isHeld, setIsHeld] = useState(false);
    const [position, dispatch] = useReducer(showcaseReducer, { tab: 0, index: 0, arrived: false, still: false, run: 0 });
    const scene = scenes[position.tab];
    const accent = ACCENTS[scene.id];
    const running = playing && isOnScreen && !isHeld && !position.still;
    const note = noteOf(position);
    const host = new URL(appLinks.login).host;

    // Known only in the browser: with reduced motion, show a still frame until play is pressed.
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setPlaying(false);
            dispatch({ type: 'select', tab: 0, still: true });
        }
    }, []);

    useEffect(() => {
        if (!running) {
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
    }, [running, position]);

    // Coming back on screen, or being let go, starts the phase over, so the progress bar and the timer agree.
    useEffect(() => {
        if (isOnScreen && !isHeld) {
            dispatch({ type: 'resume' });
        }
    }, [isOnScreen, isHeld]);

    // Keeps the open tab in view in the row of tabs, which scrolls sideways on small screens.
    useEffect(() => {
        const tablist = tablistRef.current;
        const tab = tabRefs.current[position.tab];

        if (tablist.scrollWidth > tablist.clientWidth) {
            tablist.scrollTo({ left: tab.offsetLeft - (tablist.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' });
        }
    }, [position.tab]);

    const selectTab = (tab) => dispatch({ type: 'select', tab, still: !playing });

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
        <div ref={sectionRef} className={cn('relative', className)}>
            <div
                ref={tablistRef}
                role="tablist"
                aria-label="Parts of EstateCamp"
                onKeyDown={handleTabKeyDown}
                className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 py-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
            >
                {scenes.map((item, tab) => {
                    const isSelected = tab === position.tab;
                    const look = ACCENTS[item.id];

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
                                'relative flex h-12 shrink-0 snap-center items-center gap-2 overflow-hidden rounded-2xl px-4 text-[0.9375rem] font-semibold whitespace-nowrap transition duration-300 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:h-[3.25rem] sm:px-5',
                                isSelected
                                    ? cn('bg-white text-brand-navy shadow-lg ring-2', look.ring)
                                    : 'bg-white/55 text-slate-600 ring-1 ring-slate-200/90 backdrop-blur-sm hover:bg-white hover:text-brand-navy',
                            )}
                        >
                            <item.icon className={cn('size-[1.125rem] shrink-0 transition-colors', isSelected ? look.icon : 'text-slate-400')} />
                            {item.label}
                            {isSelected && <TabProgress position={position} running={running} accent={look.dot} />}
                        </button>
                    );
                })}
            </div>

            <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${scene.id}`} className="mt-3 sm:mt-4">
                <p className="sr-only">{scene.description}</p>

                <div
                    className="relative"
                    onPointerEnter={() => setIsHeld(true)}
                    onPointerLeave={() => setIsHeld(false)}
                >
                    <div aria-hidden="true" className="rounded-[1.75rem] border border-brand-blue/20 bg-white/50 p-1.5 shadow-[0_30px_80px_-20px_rgb(37_84_199/0.3)] backdrop-blur-sm sm:p-2.5">
                        <div className="overflow-hidden rounded-[1.25rem] bg-white ring-1 ring-slate-200/80">
                            <Stage scene={scene} index={position.index} arrived={position.arrived} animate={!position.still} host={host} />
                        </div>
                    </div>

                    {note && (
                        <div
                            key={`${scene.id}-${note}`}
                            aria-hidden="true"
                            className="absolute bottom-12 -left-6 hidden max-w-64 items-start gap-3 rounded-2xl bg-white/95 p-3.5 pe-4 text-sm font-medium text-slate-700 shadow-xl ring-1 shadow-brand-navy/10 ring-slate-200/80 backdrop-blur-md motion-safe:animate-tour-toast xl:flex"
                        >
                            <span className={cn('mt-1.5 size-2 shrink-0 rounded-full', accent.dot)} />
                            {note}
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}
