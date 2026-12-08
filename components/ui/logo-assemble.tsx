'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Draws the brand mark by flying scattered dots into position along the
 * real SVG outlines, trailing faint connector lines as they settle.
 *
 * Points are sampled from the logo's own paths with getPointAtLength, so
 * there is no traced copy to keep in sync and no animation library.
 */

interface Particle {
    tx: number;
    ty: number;
    sx: number;
    sy: number;
    x: number;
    y: number;
    delay: number;
    size: number;
}

const POINT_SPACING = 11; // svg units between sampled points
const MAX_POINTS = 1400;
const DURATION = 1500; // ms for a particle's flight
const STAGGER = 900; // ms spread across the whole set

function easeOutCubic(t: number) {
    return 1 - Math.pow(1 - t, 3);
}

async function samplePaths(src: string, maxPoints: number): Promise<{ pts: Particle[]; box: DOMRect | null }> {
    const markup = await fetch(src).then((r) => r.text());
    const holder = document.createElement('div');
    holder.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;opacity:0;pointer-events:none';
    holder.innerHTML = markup;
    document.body.appendChild(holder);

    const svg = holder.querySelector('svg');
    const paths = Array.from(holder.querySelectorAll('path'));
    const raw: { x: number; y: number }[] = [];

    for (const path of paths) {
        const length = path.getTotalLength();
        if (!length) continue;
        const steps = Math.max(2, Math.floor(length / POINT_SPACING));
        for (let i = 0; i < steps; i++) {
            const p = path.getPointAtLength((i / steps) * length);
            raw.push({ x: p.x, y: p.y });
        }
    }

    // viewBox gives us the logo's own coordinate space to normalise against
    let box: DOMRect | null = null;
    const vb = svg?.getAttribute('viewBox');
    if (vb) {
        const [x, y, w, h] = vb.split(/[\s,]+/).map(Number);
        box = new DOMRect(x, y, w, h);
    }
    holder.remove();

    // Thin evenly if we oversampled, so detail stays distributed
    const stride = raw.length > maxPoints ? Math.ceil(raw.length / maxPoints) : 1;
    const kept = raw.filter((_, i) => i % stride === 0);

    const pts: Particle[] = kept.map((p) => ({
        tx: p.x,
        ty: p.y,
        sx: 0,
        sy: 0,
        x: 0,
        y: 0,
        delay: Math.random() * STAGGER,
        size: 0.8 + Math.random() * 0.9,
    }));

    return { pts, box };
}

export function LogoAssemble({
    src,
    color = '#f5f3f7',
    accent = '#AC8CFF',
    className,
}: {
    src: string;
    color?: string;
    accent?: string;
    className?: string;
}) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const wrapRef = useRef<HTMLDivElement>(null);
    const [start, setStart] = useState(false);

    // Only run once the block is actually on screen
    useEffect(() => {
        const el = wrapRef.current;
        if (!el) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setStart(true);
            return;
        }
        const io = new IntersectionObserver(
            ([entry]) => entry.isIntersecting && setStart(true),
            { threshold: 0.35 }
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    useEffect(() => {
        if (!start) return;
        const canvas = canvasRef.current;
        const wrap = wrapRef.current;
        if (!canvas || !wrap) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let raf = 0;
        let cancelled = false;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        (async () => {
            const { pts, box } = await samplePaths(src, MAX_POINTS);
            if (cancelled || pts.length === 0 || !box) return;

            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const resize = () => {
                const r = wrap.getBoundingClientRect();
                canvas.width = Math.round(r.width * dpr);
                canvas.height = Math.round(r.height * dpr);
                canvas.style.width = r.width + 'px';
                canvas.style.height = r.height + 'px';
            };
            resize();

            // Fit the logo box into the canvas with a little padding
            const pad = 0.9;
            const fit = () => {
                const scale = (Math.min(canvas.width, canvas.height) / Math.max(box.width, box.height)) * pad;
                const ox = (canvas.width - box.width * scale) / 2 - box.x * scale;
                const oy = (canvas.height - box.height * scale) / 2 - box.y * scale;
                return { scale, ox, oy };
            };
            let { scale, ox, oy } = fit();

            // Scatter each particle outward from the centre
            const cx = canvas.width / 2;
            const cy = canvas.height / 2;
            for (const p of pts) {
                const angle = Math.random() * Math.PI * 2;
                const radius = (0.55 + Math.random() * 0.9) * Math.max(canvas.width, canvas.height);
                p.sx = cx + Math.cos(angle) * radius;
                p.sy = cy + Math.sin(angle) * radius;
                p.x = p.sx;
                p.y = p.sy;
            }

            const begin = performance.now();
            const total = DURATION + STAGGER;

            const draw = (now: number) => {
                if (cancelled) return;
                const elapsed = reduced ? total : now - begin;
                ctx.clearRect(0, 0, canvas.width, canvas.height);

                let settled = 0;
                for (const p of pts) {
                    const t = Math.min(1, Math.max(0, (elapsed - p.delay) / DURATION));
                    const e = easeOutCubic(t);
                    const gx = p.tx * scale + ox;
                    const gy = p.ty * scale + oy;
                    p.x = p.sx + (gx - p.sx) * e;
                    p.y = p.sy + (gy - p.sy) * e;
                    if (t >= 1) settled++;

                    // Flying particles carry the accent and a motion trail
                    if (t < 1) {
                        ctx.globalAlpha = 0.25 + e * 0.6;
                        ctx.strokeStyle = accent;
                        ctx.lineWidth = dpr * 0.7;
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p.x + (p.sx - gx) * (1 - e) * 0.05, p.y + (p.sy - gy) * (1 - e) * 0.05);
                        ctx.stroke();
                    }

                    ctx.globalAlpha = t < 1 ? 0.4 + e * 0.6 : 1;
                    ctx.fillStyle = t < 1 ? accent : color;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.size * dpr, 0, Math.PI * 2);
                    ctx.fill();
                }

                ctx.globalAlpha = 1;
                if (settled < pts.length) {
                    raf = requestAnimationFrame(draw);
                }
            };

            raf = requestAnimationFrame(draw);

            const onResize = () => {
                resize();
                ({ scale, ox, oy } = fit());
            };
            window.addEventListener('resize', onResize);
            return () => window.removeEventListener('resize', onResize);
        })();

        return () => {
            cancelled = true;
            cancelAnimationFrame(raf);
        };
    }, [start, src, color, accent]);

    return (
        <div ref={wrapRef} className={className} aria-hidden="true">
            <canvas ref={canvasRef} className="w-full h-full block" />
        </div>
    );
}
