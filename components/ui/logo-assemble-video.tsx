'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

/**
 * Plays a pre-rendered particle-assembly clip, then hands off to the real logo.
 *
 * The finished mark is never inside the video: a lossy codec would soften it.
 * The clip ends with the particles settled into the logo's shape, then fades
 * out over the untouched asset, so what you are left looking at is exact.
 */
export function LogoAssembleVideo({
    videoSrc,
    logoSrc,
    alt,
    className,
}: {
    videoSrc: string;
    logoSrc: string;
    alt: string;
    className?: string;
}) {
    const wrapRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [armed, setArmed] = useState(false);
    const [finished, setFinished] = useState(false);

    useEffect(() => {
        const wrap = wrapRef.current;
        if (!wrap) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !armed) setArmed(true);
            },
            { threshold: 0.4 }
        );
        io.observe(wrap);
        return () => io.disconnect();
    }, [armed]);

    // preload="none" fetches nothing until asked; load() starts it and
    // onCanPlay takes over once frames are actually available.
    useEffect(() => {
        if (armed) videoRef.current?.load();
    }, [armed]);

    return (
        <div ref={wrapRef} className={`relative overflow-hidden ${className ?? ''}`}>
            {/* the real mark: always mounted, pixel-exact, and what remains */}
            <Image src={logoSrc} alt={alt} fill className="object-contain p-2" sizes="128px" />

            {armed && (
                <video
                    ref={videoRef}
                    src={videoSrc}
                    muted
                    playsInline
                    preload="none"
                    aria-hidden="true"
                    onCanPlay={(e) => {
                        void e.currentTarget.play().catch(() => {
                            /* autoplay refused: the exact logo is already showing */
                        });
                    }}
                    onEnded={() => setFinished(true)}
                    className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-500 pointer-events-none ${
                        finished ? 'opacity-0' : 'opacity-100'
                    }`}
                />
            )}
        </div>
    );
}
