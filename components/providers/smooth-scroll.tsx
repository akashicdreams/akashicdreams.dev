'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

/**
 * Smooth scrolling, which is most of what makes a site feel considered.
 *
 * Deliberately skipped for anyone who asked for reduced motion, and on
 * touch devices, where the native momentum scroll already feels right and
 * hijacking it tends to feel worse, not better.
 */
export function SmoothScroll() {
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (!window.matchMedia('(pointer: fine)').matches) return;

        const lenis = new Lenis({
            duration: 1.05,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
            touchMultiplier: 1.6,
        });

        let frame = 0;
        const raf = (time: number) => {
            lenis.raf(time);
            frame = requestAnimationFrame(raf);
        };
        frame = requestAnimationFrame(raf);

        // in-page anchors should use the same easing rather than jumping
        const onClick = (e: MouseEvent) => {
            const link = (e.target as HTMLElement | null)?.closest?.('a[href^="#"]');
            if (!link) return;
            const id = link.getAttribute('href');
            if (!id || id === '#') return;
            const target = document.querySelector(id);
            if (!target) return;
            e.preventDefault();
            lenis.scrollTo(target as HTMLElement, { offset: -100 });
        };
        document.addEventListener('click', onClick);

        return () => {
            document.removeEventListener('click', onClick);
            cancelAnimationFrame(frame);
            lenis.destroy();
        };
    }, []);

    return null;
}
