import { cn } from '@/lib/utils';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

/** What the headline's last word cycles through, after "for". */
const WORDS = ['camps', 'properties', 'contracts', 'payments', 'your team'];

const ROTATE_MS = 2600;

/** A headline's accent: the serif italic with light running through it. */
export const shimmerClassName =
    'bg-[linear-gradient(100deg,var(--color-brand-blue)_0%,var(--color-brand-cyan)_25%,var(--color-brand-ink)_50%,var(--color-brand-cyan)_75%,var(--color-brand-blue)_100%)] bg-size-[200%_100%] bg-clip-text pe-[0.08em] font-serif text-[1.08em] font-normal tracking-normal text-transparent italic motion-safe:animate-shimmer';

/**
 * One word of a headline, rising out of a blur `delay` ms after it starts
 * playing.
 */
export function Word({ delay, className, children }) {
    return (
        <span className={cn('inline-block motion-safe:animate-word-in', className)} style={{ animationDelay: `${delay}ms` }}>
            {children}
        </span>
    );
}

/**
 * ECScout's four-pointed star, in gold, twinkling.
 */
function Sparkle({ className, delay }) {
    return (
        <svg viewBox="1.5 3.5 19 19" className={cn('absolute motion-safe:animate-twinkle', className)} style={{ animationDelay: `${delay}ms` }}>
            <defs>
                <linearGradient id="hero-sparkle" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#fde9a8" />
                    <stop offset="1" stopColor="#f5b415" />
                </linearGradient>
            </defs>
            <path d="M11 3.5Q11.65 12.35 20.5 13Q11.65 13.65 11 22.5Q10.35 13.65 1.5 13Q10.35 12.35 11 3.5Z" fill="url(#hero-sparkle)" />
        </svg>
    );
}

/**
 * A hand-drawn gold underline, a stroke and a fainter one under it, that
 * draws itself in from `delay` ms. Placed by `className` under a relative
 * parent; `id` names its gradient and must be unique on the page.
 */
export function DrawnUnderline({ id, delay = 0, className }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 300 20" preserveAspectRatio="none" fill="none" className={cn('absolute overflow-visible', className)}>
            <path
                d="M3 15C70 6 160 3 297 9"
                pathLength="1"
                stroke={`url(#${id})`}
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray="1"
                className="motion-safe:animate-draw"
                style={{ animationDelay: `${delay}ms` }}
            />
            <path
                d="M40 18C110 12 190 11 262 14"
                pathLength="1"
                stroke={`url(#${id})`}
                strokeOpacity="0.45"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="1"
                className="motion-safe:animate-draw"
                style={{ animationDelay: `${delay + 500}ms` }}
            />
            <defs>
                <linearGradient id={id} x1="0" x2="300" y1="0" y2="0" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#f5b415" />
                    <stop offset="1" stopColor="#f8c94a" />
                </linearGradient>
            </defs>
        </svg>
    );
}

/**
 * "AI-powered", in the serif italic with light running through it, two gold
 * stars and a hand-drawn underline that draws itself in.
 */
function AiPowered() {
    return (
        <span className="relative inline-block whitespace-nowrap">
            <span className="bg-[linear-gradient(100deg,var(--color-brand-blue)_0%,var(--color-brand-cyan)_25%,var(--color-brand-ink)_50%,var(--color-brand-cyan)_75%,var(--color-brand-blue)_100%)] bg-[length:200%_100%] bg-clip-text pe-[0.08em] font-serif font-normal tracking-normal text-transparent italic motion-safe:animate-shimmer">
                AI-powered
            </span>
            <Sparkle className="-top-[0.12em] -right-[0.3em] size-[0.36em]" delay={1300} />
            <Sparkle className="top-[0.05em] -left-[0.22em] size-[0.2em]" delay={2100} />
            <DrawnUnderline id="hero-underline" delay={900} className="-bottom-[0.12em] left-[2%] h-[0.28em] w-[96%]" />
        </span>
    );
}

/**
 * The headline's last word, swapped for the next every few seconds: the old
 * word rises away, the new one rises in, and the space between them eases
 * to the new word's width so the line stays centred. It holds still when
 * motion is reduced.
 */
function RotatingWord({ words }) {
    const wordRefs = useRef([]);
    const [index, setIndex] = useState(0);
    const [width, setWidth] = useState();

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return undefined;
        }

        let timer;
        // Waits for the headline to finish rising in before the first swap.
        const start = window.setTimeout(() => {
            timer = window.setInterval(() => setIndex((current) => (current + 1) % words.length), ROTATE_MS);
        }, 1400);

        return () => {
            window.clearTimeout(start);
            window.clearInterval(timer);
        };
    }, [words.length]);

    // Measured again when the window resizes, since the headline's size changes with it.
    useLayoutEffect(() => {
        const measure = () => setWidth(wordRefs.current[index].offsetWidth);

        measure();
        window.addEventListener('resize', measure);

        return () => window.removeEventListener('resize', measure);
    }, [index]);

    return (
        <span
            className="-mb-[0.16em] inline-grid overflow-x-visible overflow-y-clip pb-[0.16em] align-baseline transition-[width] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]"
            style={width ? { width } : undefined}
        >
            {words.map((word, wordIndex) => {
                const place = (wordIndex - index + words.length) % words.length;

                return (
                    <span
                        key={word}
                        ref={(element) => {
                            wordRefs.current[wordIndex] = element;
                        }}
                        className={cn(
                            'col-start-1 row-start-1 justify-self-start bg-brand-gradient bg-clip-text pe-[0.04em] whitespace-nowrap text-transparent transition-[translate,opacity,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
                            place === 0 && 'translate-y-0 opacity-100 blur-[0px]',
                            place === words.length - 1 && '-translate-y-[75%] opacity-0 blur-[6px]',
                            place !== 0 && place !== words.length - 1 && 'translate-y-[75%] opacity-0 blur-[6px]',
                        )}
                    >
                        {word}
                    </span>
                );
            })}
        </span>
    );
}

/**
 * The home page's headline: "The AI-powered system for …", its words rising
 * in one after another, and the last one cycling through what EstateCamp
 * runs. Screen readers and search engines get it as one plain sentence.
 */
export default function HeroHeadline({ className }) {
    return (
        <h1 className={cn('font-display text-[2.625rem] leading-[1.08] font-extrabold tracking-[-0.04em] text-brand-navy sm:text-[4.25rem] sm:leading-[1.05]', className)}>
            <span className="sr-only">The AI-powered system for camps &amp; properties</span>
            <span aria-hidden="true" className="block text-balance">
                <Word delay={0}>The</Word> <Word delay={110}>
                    <AiPowered />
                </Word> <Word delay={220}>system</Word>
            </span>
            <span aria-hidden="true" className="block">
                <Word delay={330}>for</Word>{' '}
                <Word delay={440}>
                    <RotatingWord words={WORDS} />
                </Word>
            </span>
        </h1>
    );
}
