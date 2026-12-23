import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';

/**
 * The address of a YouTube, Vimeo or Google Drive player that starts
 * playing at `startAt` seconds (Drive's player always starts at the top).
 */
function playerUrl(embedUrl, startAt) {
    const url = new URL(embedUrl);

    if (url.hostname.endsWith('youtube-nocookie.com') || url.hostname.endsWith('youtube.com')) {
        url.searchParams.set('autoplay', '1');
        url.searchParams.set('start', String(Math.floor(startAt ?? 0)));
    } else if (url.hostname.endsWith('vimeo.com')) {
        url.searchParams.set('autoplay', '1');
        url.hash = `t=${Math.floor(startAt ?? 0)}s`;
    }

    return url.toString();
}

/**
 * A video in a dialog over the page. Built on the native dialog, so focus,
 * Escape and the backdrop come from the browser. A video file plays when
 * opened, from `startAt` seconds when given and else from where it was
 * left, and pauses when closed; an `embedUrl` (YouTube,
 * Vimeo or Google Drive) plays in that site's own player, which is only
 * loaded while the dialog is open.
 */
export default function VideoDialog({ open, onClose, label, src, poster, captions, embedUrl = null, startAt = null }) {
    const dialogRef = useRef(null);
    const videoRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        const video = videoRef.current;

        if (open && !dialog.open) {
            dialog.showModal();
        }

        if (open && video) {
            const play = () => {
                if (startAt !== null) {
                    video.currentTime = startAt;
                }

                video.play().catch(() => {});
            };

            if (video.readyState > 0 || startAt === null) {
                play();
            } else {
                video.addEventListener('loadedmetadata', play, { once: true });
                video.load();
            }
        }

        if (!open && dialog.open) {
            dialog.close();
        }
    }, [open, startAt]);

    return (
        <dialog
            ref={dialogRef}
            aria-label={label}
            onClose={() => {
                videoRef.current?.pause();
                onClose();
            }}
            onClick={(event) => event.target === event.currentTarget && dialogRef.current.close()}
            className="m-auto max-h-none w-[min(72rem,calc(100vw-1.5rem))] max-w-none scale-96 overflow-visible bg-transparent p-0 opacity-0 transition-[opacity,scale,display,overlay] transition-discrete duration-300 ease-out backdrop:bg-brand-navy/0 backdrop:transition-[background-color,backdrop-filter,display,overlay] backdrop:transition-discrete backdrop:duration-300 open:scale-100 open:opacity-100 open:backdrop:bg-brand-navy/70 open:backdrop:backdrop-blur-sm starting:open:scale-96 starting:open:opacity-0 starting:open:backdrop:bg-brand-navy/0 starting:open:backdrop:backdrop-blur-none"
        >
            <div className="flex justify-end pb-3">
                <button
                    type="button"
                    onClick={() => dialogRef.current.close()}
                    className="grid size-10 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-sm transition hover:bg-white/25 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                    <X className="size-4.5" />
                    <span className="sr-only">Close</span>
                </button>
            </div>
            <div className="overflow-hidden rounded-[1.25rem] bg-brand-navy shadow-2xl ring-1 ring-white/10 sm:rounded-[1.75rem]">
                {embedUrl ? (
                    open && (
                        <iframe
                            src={playerUrl(embedUrl, startAt)}
                            title={label}
                            allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                            allowFullScreen
                            className="block aspect-video w-full border-0"
                        />
                    )
                ) : (
                    <video ref={videoRef} src={src} poster={poster} controls playsInline preload="none" className="block aspect-video w-full">
                        {captions && <track kind="captions" src={captions} srcLang="en" label="English" />}
                    </video>
                )}
            </div>
        </dialog>
    );
}
