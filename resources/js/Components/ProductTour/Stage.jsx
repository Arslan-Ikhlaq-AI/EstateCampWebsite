import { cn } from '@/lib/utils';
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';

/**
 * Every scene is drawn at this size and scaled to fit, so the cursor's
 * moves land on the same spot at any screen width.
 */
export const CANVAS_WIDTH = 1180;
export const CANVAS_HEIGHT = 720;

/** How long the cursor takes to glide to its next target. */
export const MOVE_MS = 850;

const TYPE_MS = 55;

const TourContext = createContext({ hot: null, animate: false });

/**
 * Whether the cursor is resting on the element marked `data-tour={target}`,
 * so the scene can draw it hovered or pressed.
 */
export function useHot(target) {
    return useContext(TourContext).hot === target;
}

/**
 * How long a phase of a step lasts: the glide to its target (none when it
 * has no target), then the hold once it has arrived.
 */
export function phaseLength(step, arrived) {
    if (arrived) {
        return step.hold;
    }

    return step.to ? MOVE_MS : 0;
}

export function sceneLength(steps) {
    return steps.reduce((total, step) => total + phaseLength(step, false) + phaseLength(step, true), 0);
}

/**
 * Where a scene stands: every earlier step's changes, plus the current
 * step's once the cursor has arrived and clicked.
 *
 * @param {Array<{ set?: object }>} steps
 */
function sceneState(steps, index, arrived) {
    return steps.slice(0, arrived ? index + 1 : index).reduce((state, step) => ({ ...state, ...step.set }), {});
}

/**
 * Text that types itself out, a letter at a time, from when it appears and
 * whenever it changes. Text that only grows carries on from what is already
 * shown. A still frame shows it whole.
 */
export function Typed({ text = '', caret = false }) {
    const { animate } = useContext(TourContext);
    const [typed, setTyped] = useState(() => ({ text, length: animate ? 0 : text.length }));

    if (typed.text !== text) {
        setTyped({ text, length: animate && text.startsWith(typed.text) ? typed.length : animate ? 0 : text.length });
    }

    useEffect(() => {
        if (!animate || typed.length >= text.length) {
            return undefined;
        }

        const timer = window.setTimeout(() => setTyped((current) => ({ ...current, length: current.length + 1 })), TYPE_MS);

        return () => window.clearTimeout(timer);
    }, [animate, typed, text]);

    return (
        <>
            {text.slice(0, animate ? typed.length : text.length)}
            {caret && <Caret />}
        </>
    );
}

export function Caret() {
    return <span className="ms-px inline-block h-[1.15em] w-[1.5px] translate-y-[0.2em] bg-brand-navy motion-safe:animate-tour-caret" />;
}

/**
 * The pointer, with its tip at the top-left corner of the element.
 */
function Pointer({ pressed }) {
    return (
        <svg viewBox="0 0 24 24" className={cn('-ms-[6px] -mt-[3.5px] size-7 drop-shadow-[0_3px_6px_rgb(0_8_81/0.35)]', pressed && 'animate-tour-press')}>
            <path
                d="M5.5 3.2v16.1c0 .5.6.8 1 .4l3.9-3.7 2.6 5.8c.2.4.6.5 1 .4l2-.9c.4-.2.5-.6.4-1l-2.6-5.7 5.3-.4c.5 0 .7-.6.4-1L6.4 2.8c-.4-.3-.9-.1-.9.4z"
                fill="#000851"
                stroke="#fff"
                strokeWidth="1.5"
                strokeLinejoin="round"
            />
        </svg>
    );
}

/**
 * One scene of the tour, played at a fixed size and scaled to the width it
 * is given. `steps` drive it: each may glide the cursor to the element
 * marked `data-tour={step.to}`, click it, and `set` what the screen shows
 * from then on. The screen is drawn by `scene.Screen` from that state; it is
 * a picture for sighted people, hidden from screen readers.
 */
export function Stage({ scene, index, arrived, animate, host }) {
    const frameRef = useRef(null);
    const canvasRef = useRef(null);
    const [scale, setScale] = useState(0);
    const [cursor, setCursor] = useState({ x: CANVAS_WIDTH * 0.78, y: CANVAS_HEIGHT * 0.82, isLost: false });
    const step = scene.steps[index];
    const state = sceneState(scene.steps, index, arrived);
    const hot = arrived ? step.to : null;

    useLayoutEffect(() => {
        const frame = frameRef.current;
        const observer = new ResizeObserver(() => setScale(frame.clientWidth / CANVAS_WIDTH));

        observer.observe(frame);

        return () => observer.disconnect();
    }, []);

    // Measured after the screen has drawn this step, so a target that has only just appeared can be found.
    useLayoutEffect(() => {
        if (!step.to || !scale) {
            return;
        }

        const target = canvasRef.current.querySelector(`[data-tour="${step.to}"]`);

        // A still frame shows a step after its click, when what was clicked may be gone.
        if (!target) {
            setCursor((current) => ({ ...current, isLost: true }));

            return;
        }

        const canvasBox = canvasRef.current.getBoundingClientRect();
        const box = target.getBoundingClientRect();
        const [across, down] = step.at ?? [0.5, 0.55];

        setCursor({
            x: (box.left - canvasBox.left + box.width * across) / scale,
            y: (box.top - canvasBox.top + box.height * down) / scale,
            isLost: false,
        });
    }, [scene, index, step, scale]);

    const clicked = arrived && step.click;

    return (
        <div ref={frameRef} className="relative aspect-[1180/720] w-full overflow-hidden">
            <div
                ref={canvasRef}
                data-tour-canvas
                className={cn('absolute top-0 left-0 origin-top-left select-none', !scale && 'invisible')}
                style={{ width: CANVAS_WIDTH, height: CANVAS_HEIGHT, transform: `scale(${scale})` }}
            >
                <TourContext value={{ hot, animate }}>
                    <scene.Screen state={state} host={host} />
                </TourContext>

                <div
                    className={cn('pointer-events-none absolute top-0 left-0 z-50', !animate && (cursor.isLost || !step.to) && 'hidden')}
                    style={{
                        transform: `translate(${cursor.x}px, ${cursor.y}px)`,
                        transition: animate ? `transform ${MOVE_MS}ms cubic-bezier(0.65, 0, 0.35, 1)` : 'none',
                    }}
                >
                    {clicked && <span key={`ripple-${scene.id}-${index}`} className="absolute -top-5 -left-5 size-10 rounded-full border-2 border-brand-cyan animate-tour-ripple" />}
                    <Pointer key={clicked ? `pointer-${scene.id}-${index}` : 'pointer'} pressed={clicked} />
                </div>
            </div>
        </div>
    );
}
