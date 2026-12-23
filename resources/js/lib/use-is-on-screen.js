import { useEffect, useState } from 'react';

/**
 * Whether the element in `ref` is on screen, with at least `threshold` of it
 * showing. False until the browser has looked, so also false on the server.
 */
export function useIsOnScreen(ref, threshold = 0.25) {
    const [isOnScreen, setIsOnScreen] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => setIsOnScreen(entry.isIntersecting), { threshold });

        observer.observe(ref.current);

        return () => observer.disconnect();
    }, [ref, threshold]);

    return isOnScreen;
}
