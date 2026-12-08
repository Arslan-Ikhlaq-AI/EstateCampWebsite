import { useIsOnScreen } from '@/lib/use-is-on-screen';
import { useRef } from 'react';

/**
 * A part of the page whose animations wait until it is on screen and pause
 * when it leaves (see `[data-playing]` in app.css). `as` picks the element,
 * `threshold` how much of it must show first.
 */
export default function Reveal({ as: Element = 'div', threshold = 0.2, ...props }) {
    const ref = useRef(null);
    const isOnScreen = useIsOnScreen(ref, threshold);

    return <Element ref={ref} data-playing={isOnScreen} {...props} />;
}
