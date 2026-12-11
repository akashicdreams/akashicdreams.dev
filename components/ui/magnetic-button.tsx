'use client';

import Link from 'next/link';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef, type ReactNode } from 'react';

type Props = {
    href: string;
    children: ReactNode;
    /** filled violet (primary) or outlined (secondary) */
    variant?: 'solid' | 'ghost';
    className?: string;
    strength?: number;
};

/**
 * Button that leans toward the cursor and sweeps a highlight across itself.
 * The pull is small on purpose: enough to feel alive, not enough to make the
 * target hard to hit. Disabled for coarse pointers and reduced motion, where
 * it degrades to an ordinary button.
 */
export function MagneticButton({
    href,
    children,
    variant = 'solid',
    className = '',
    strength = 0.32,
}: Props) {
    const ref = useRef<HTMLAnchorElement>(null);
    const mx = useMotionValue(0);
    const my = useMotionValue(0);

    const sx = useSpring(mx, { stiffness: 260, damping: 18, mass: 0.5 });
    const sy = useSpring(my, { stiffness: 260, damping: 18, mass: 0.5 });
    // the label trails the button slightly, which is what sells the pull
    const lx = useTransform(sx, (v) => v * 0.35);
    const ly = useTransform(sy, (v) => v * 0.35);

    const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
        if (typeof window !== 'undefined') {
            if (!window.matchMedia('(pointer: fine)').matches) return;
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        }
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        mx.set((e.clientX - (r.left + r.width / 2)) * strength);
        my.set((e.clientY - (r.top + r.height / 2)) * strength);
    };

    const reset = () => {
        mx.set(0);
        my.set(0);
    };

    const solid = variant === 'solid';

    return (
        <motion.a
            ref={ref}
            href={href}
            onMouseMove={onMove}
            onMouseLeave={reset}
            style={{ x: sx, y: sy }}
            whileTap={{ scale: 0.96 }}
            className={`group relative inline-flex items-center justify-center overflow-hidden rounded-full px-9 py-4 text-base lowercase font-semibold tracking-tight transition-colors duration-300 ${
                solid
                    ? 'text-[#120C22]'
                    : 'text-[var(--fg)] border border-[var(--border)] hover:border-[var(--accent)]'
            } ${className}`}
        >
            {solid && (
                <span
                    aria-hidden
                    className="absolute inset-0 rounded-full"
                    style={{
                        background: 'linear-gradient(110deg, #C9AEFF 0%, #AC8CFF 45%, #8A4AF3 100%)',
                    }}
                />
            )}

            {/* violet halo that blooms on hover */}
            <span
                aria-hidden
                className="absolute -inset-6 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-70"
                style={{ background: 'radial-gradient(circle, rgba(172,140,255,0.75), transparent 70%)' }}
            />

            {/* light sweeping across the face */}
            <span
                aria-hidden
                className="absolute inset-0 -translate-x-full transition-transform duration-[900ms] ease-out group-hover:translate-x-full"
                style={{
                    background:
                        'linear-gradient(100deg, transparent 20%, rgba(255,255,255,0.55) 50%, transparent 80%)',
                }}
            />

            <motion.span style={{ x: lx, y: ly }} className="relative z-10 whitespace-nowrap">
                {children}
            </motion.span>
        </motion.a>
    );
}

/** Same treatment, for internal routes that should prefetch. */
export function MagneticLink(props: Props) {
    return (
        <Link href={props.href} legacyBehavior passHref>
            <MagneticButton {...props} />
        </Link>
    );
}
