import BrandLogo from '@/Components/BrandLogo';
import { DemoRequestProvider, useDemoRequest } from '@/Components/DemoRequest';
import SiteFooter from '@/Components/SiteFooter';
import VideoDialog from '@/Components/VideoDialog';
import { buttonVariants } from '@/Components/ui/button';
import { useNavigation } from '@/lib/site-navigation';
import { cn } from '@/lib/utils';
import { usePage } from '@inertiajs/react';
import { ArrowRight, CalendarCheck, Menu, Play, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

/**
 * Sweeping lines across the backdrop, in the 1440 × 900 box of its drawing.
 */
const flowLines = [
    'M-80 470C200 340 430 560 720 470S1210 260 1520 360',
    'M-80 560C240 440 500 660 790 560S1250 380 1520 460',
    'M-80 650C280 560 560 760 860 650S1290 500 1520 570',
];

/**
 * The colour behind the header and the top of every page: soft dawn light
 * in the brand's sky, periwinkle and sun tones, drifting slowly, a few
 * lines sweeping across with light running along them, and a fine grain,
 * all fading into white further down.
 */
function Backdrop() {
    return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[64rem] overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-b from-[#e8f4ff] via-[#f4f8ff] to-white" />

            <div className="absolute -top-72 -left-56 size-[48rem] rounded-full bg-[radial-gradient(closest-side,rgb(28_181_224/0.42),transparent)] motion-safe:animate-drift" />
            <div className="absolute -top-64 -right-64 size-[54rem] rounded-full bg-[radial-gradient(closest-side,rgb(99_102_241/0.26),transparent)] motion-safe:animate-drift-slow" />
            <div className="absolute top-40 right-[6%] size-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(244_114_182/0.14),transparent)] motion-safe:animate-drift-slower" />
            <div className="absolute top-72 left-1/2 h-[30rem] w-[64rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(248_225_160/0.6),transparent)] motion-safe:animate-drift-slow" />

            <svg
                viewBox="0 0 1440 900"
                preserveAspectRatio="xMidYMin slice"
                fill="none"
                className="absolute inset-x-0 top-0 h-[56rem] w-full [mask-image:radial-gradient(42%_30%_at_50%_34%,transparent_35%,black_80%)]"
            >
                <defs>
                    <linearGradient id="backdrop-line" x1="0" x2="1440" y1="0" y2="0" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#1cb5e0" stopOpacity="0" />
                        <stop offset="0.18" stopColor="#1cb5e0" stopOpacity="0.55" />
                        <stop offset="0.5" stopColor="#2554c7" stopOpacity="0.35" />
                        <stop offset="0.82" stopColor="#f5b415" stopOpacity="0.6" />
                        <stop offset="1" stopColor="#f5b415" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="backdrop-spark" x1="0" x2="1440" y1="0" y2="0" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#1cb5e0" />
                        <stop offset="0.5" stopColor="#5b7cff" />
                        <stop offset="1" stopColor="#f5b415" />
                    </linearGradient>
                </defs>
                {flowLines.map((line) => (
                    <path key={line} d={line} stroke="url(#backdrop-line)" strokeWidth="1.25" />
                ))}
                {flowLines.map((line, index) => (
                    <path
                        key={`${line}-spark`}
                        d={line}
                        pathLength="1000"
                        stroke="url(#backdrop-spark)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeDasharray="70 930"
                        strokeDashoffset="1000"
                        className="drop-shadow-[0_0_6px_rgb(28_181_224/0.7)] motion-safe:animate-line-flow"
                        style={{ animationDelay: `${index * -3.1}s`, animationDuration: `${9 + index * 2}s` }}
                    />
                ))}
            </svg>

            <div className="absolute inset-0 bg-grain opacity-[0.05] mix-blend-multiply" />
            <div className="absolute inset-x-0 bottom-0 h-96 bg-linear-to-b from-transparent to-white" />
        </div>
    );
}

/**
 * Whether the page has scrolled away from the top, to lift the header off
 * the backdrop.
 */
function useIsScrolled() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const update = () => setIsScrolled(window.scrollY > 8);

        update();
        window.addEventListener('scroll', update, { passive: true });

        return () => window.removeEventListener('scroll', update);
    }, []);

    return isScrolled;
}

/**
 * The link of the page in view, or else of the section crossing the middle
 * of the screen, if any.
 */
function useCurrentLink(navigation) {
    const { url } = usePage();
    const page = navigation.find((item) => !item.section && item.href === url.split(/[?#]/)[0]);
    const [current, setCurrent] = useState(null);

    useEffect(() => {
        const sections = navigation.map((item) => item.section && document.getElementById(item.section)).filter(Boolean);
        const observer = new IntersectionObserver(
            (entries) => {
                entries.filter((entry) => entry.isIntersecting).forEach((entry) => setCurrent(`#${entry.target.id}`));
            },
            { rootMargin: '-45% 0px -50% 0px' },
        );

        sections.forEach((section) => observer.observe(section));

        return () => observer.disconnect();
    }, []);

    return page?.href ?? current;
}

/**
 * The section links, on a soft track. A white pill slides under the link
 * being pointed at, and rests on the section in view.
 */
function SectionNav({ navigation, current }) {
    const linkRefs = useRef({});
    const [pointed, setPointed] = useState(null);
    const [pill, setPill] = useState(null);
    const marked = pointed ?? current;

    useEffect(() => {
        const link = marked && linkRefs.current[marked];

        setPill(link ? { left: link.offsetLeft, width: link.offsetWidth } : null);
    }, [marked]);

    return (
        <nav
            aria-label="Main"
            onMouseLeave={() => setPointed(null)}
            className="relative hidden items-center rounded-full bg-brand-navy/[0.035] p-1 ring-1 ring-brand-navy/[0.06] ring-inset lg:flex"
        >
            <span
                aria-hidden="true"
                className={cn(
                    'absolute inset-y-1 rounded-full bg-white shadow-[0_1px_3px_rgb(0_8_81/0.1),0_4px_12px_-4px_rgb(0_8_81/0.12)] ring-1 ring-brand-navy/[0.05] transition-[left,width,opacity] duration-300 ease-out',
                    !pill && 'opacity-0',
                )}
                style={pill ?? undefined}
            />
            {navigation.map((item) => (
                <a
                    key={item.href}
                    ref={(element) => {
                        linkRefs.current[item.href] = element;
                    }}
                    href={item.href}
                    aria-current={item.href === current ? (item.section ? 'true' : 'page') : undefined}
                    onMouseEnter={() => setPointed(item.href)}
                    onFocus={() => setPointed(item.href)}
                    onBlur={() => setPointed(null)}
                    className={cn(
                        'relative rounded-full px-3 py-1.5 text-[0.9375rem] font-medium whitespace-nowrap transition-colors duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
                        item.href === marked ? 'text-brand-navy' : 'text-slate-600',
                    )}
                >
                    {item.label}
                </a>
            ))}
        </nav>
    );
}

/**
 * The menu on small screens: the section links, booking a demo and the way
 * into the app, in a card under the header.
 */
function MobileMenu({ navigation, appLinks, hasVideo, onPlayVideo, onNavigate }) {
    const demoRequest = useDemoRequest();

    return (
        <div
            id="site-menu"
            className="mx-auto mt-2 max-w-6xl rounded-3xl border border-white/80 bg-white/90 p-2 shadow-xl shadow-brand-navy/10 backdrop-blur-xl animate-menu-in lg:hidden"
        >
            <nav aria-label="Main" className="flex flex-col">
                {navigation.map((item) => (
                    <a
                        key={item.href}
                        href={item.href}
                        onClick={onNavigate}
                        className="flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium text-slate-700 transition-colors hover:bg-brand-mist hover:text-brand-navy"
                    >
                        {item.label}
                        <ArrowRight className="size-4 text-slate-300" />
                    </a>
                ))}
            </nav>
            <div className="mt-1 grid grid-cols-2 gap-2 border-t border-slate-100 p-2 pt-3">
                <button
                    type="button"
                    onClick={() => {
                        onNavigate();
                        hasVideo ? onPlayVideo() : demoRequest.open();
                    }}
                    aria-haspopup="dialog"
                    className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'rounded-full')}
                >
                    {hasVideo ? (
                        <>
                            <PlayBadge />
                            How to use
                        </>
                    ) : (
                        'Book a demo'
                    )}
                </button>
                <a href={appLinks.getStarted} className={cn(buttonVariants({ variant: 'brand', size: 'lg' }), 'rounded-full')}>
                    Get started
                </a>
            </div>
        </div>
    );
}

/** The small round play mark beside "How to use". */
function PlayBadge() {
    return (
        <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full bg-linear-to-br from-brand-cyan to-brand-royal text-white shadow-sm shadow-brand-royal/30">
            <Play className="size-2.5 translate-x-px fill-current" />
        </span>
    );
}

/**
 * The header's ways in: the video on how to use EstateCamp (or, without
 * one, booking a demo), and getting started in the app.
 */
function HeaderActions({ appLinks, hasVideo, onPlayVideo }) {
    const demoRequest = useDemoRequest();

    return (
        <>
            <button
                type="button"
                onClick={hasVideo ? onPlayVideo : demoRequest.open}
                aria-haspopup="dialog"
                className="group hidden h-11 items-center gap-2 rounded-full px-3 text-[0.9375rem] font-medium whitespace-nowrap text-slate-600 transition-colors hover:bg-white/70 hover:text-brand-navy focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none sm:flex lg:hidden xl:flex"
            >
                {hasVideo ? (
                    <>
                        <PlayBadge />
                        How to use
                    </>
                ) : (
                    <>
                        <CalendarCheck className="size-4 text-brand-ink" />
                        Book a demo
                    </>
                )}
            </button>
            <a href={appLinks.getStarted} className={cn(buttonVariants({ variant: 'brand' }), 'group hidden h-11 rounded-full ps-5 pe-4 text-[0.9375rem] sm:inline-flex')}>
                Get started
                <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
        </>
    );
}

/**
 * The frame of every website page: the colourful backdrop, a floating
 * frosted-glass header with the logo, the section links in the middle and
 * the ways in, and the footer underneath. Anything inside can open the
 * "Book a demo" form with useDemoRequest().
 */
export default function SiteLayout({ children }) {
    return (
        <DemoRequestProvider>
            <SiteFrame>{children}</SiteFrame>
        </DemoRequestProvider>
    );
}

function SiteFrame({ children }) {
    const { appLinks, walkthrough: video } = usePage().props;
    const isScrolled = useIsScrolled();
    const navigation = useNavigation();
    const current = useCurrentLink(navigation);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isVideoOpen, setIsVideoOpen] = useState(false);
    const playVideo = () => setIsVideoOpen(true);

    useEffect(() => {
        if (!isMenuOpen) {
            return undefined;
        }

        const closeOnEscape = (event) => event.key === 'Escape' && setIsMenuOpen(false);
        window.addEventListener('keydown', closeOnEscape);

        return () => window.removeEventListener('keydown', closeOnEscape);
    }, [isMenuOpen]);

    return (
        <div className="relative isolate flex min-h-screen flex-col">
            <Backdrop />

            <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
                <div
                    className={cn(
                        'mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 rounded-full border ps-4 pe-2 backdrop-blur-xl backdrop-saturate-150 transition-[background-color,border-color,box-shadow] duration-300 lg:grid lg:grid-cols-[1fr_auto_1fr]',
                        isScrolled || isMenuOpen
                            ? 'border-slate-200/70 bg-white/85 shadow-[0_10px_30px_-12px_rgb(0_8_81/0.2)]'
                            : 'border-white/80 bg-white/55 shadow-[0_1px_2px_rgb(0_8_81/0.04),0_8px_24px_-16px_rgb(0_8_81/0.12)]',
                    )}
                >
                    <BrandLogo tagline={false} className="gap-2.5 [&_img]:size-10 [&>span]:text-[1.375rem]" />

                    <SectionNav navigation={navigation} current={current} />

                    <div className="flex items-center justify-end gap-1 sm:gap-2">
                        <HeaderActions appLinks={appLinks} hasVideo={Boolean(video)} onPlayVideo={playVideo} />
                        <button
                            type="button"
                            aria-expanded={isMenuOpen}
                            aria-controls="site-menu"
                            onClick={() => setIsMenuOpen((open) => !open)}
                            className="grid size-11 place-items-center rounded-full text-brand-navy transition-colors hover:bg-white/80 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none lg:hidden"
                        >
                            {isMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
                            <span className="sr-only">Menu</span>
                        </button>
                    </div>
                </div>

                {isMenuOpen && <MobileMenu navigation={navigation} appLinks={appLinks} hasVideo={Boolean(video)} onPlayVideo={playVideo} onNavigate={() => setIsMenuOpen(false)} />}
            </header>

            <main className="flex-1">{children}</main>

            <SiteFooter />

            {video && (
                <VideoDialog
                    open={isVideoOpen}
                    onClose={() => setIsVideoOpen(false)}
                    label="How to use EstateCamp"
                    src={video.embedUrl ? undefined : video.url}
                    poster={video.poster}
                    embedUrl={video.embedUrl}
                />
            )}
        </div>
    );
}
