'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { services } from '@/lib/services';
import { Logo3DGate } from '@/components/ui/logo-3d-gate';

const fadeUp = {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
};

export function EditorialHero() {
    const { theme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const isLight = mounted && theme === 'light';
    const logoSrc = isLight
        ? '/brand/logo-mark-light.svg'
        : '/brand/logo-mark-dark.svg';

    return (
        <section className="relative overflow-hidden flex flex-col justify-center min-h-[calc(100vh-88px)] py-20 md:py-24">
            {/* The mark sits in the section, not beside it: oversized, bleeding
                off the right edge and behind the words, so the two read as one
                composition rather than two columns. */}
            {mounted && (
                /* Outer element owns the responsive opacity. The inner one owns
                   the entrance animation, because framer writes opacity inline
                   and would otherwise overwrite the class. Nested opacities
                   multiply, which is what we want. */
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute z-0
                               -top-24 -right-32 w-[22rem] h-[22rem] opacity-[0.10]
                               md:-top-16 md:-right-28 md:w-[34rem] md:h-[34rem] md:opacity-[0.16]
                               lg:top-1/2 lg:-translate-y-1/2 lg:-right-24 lg:w-[46rem] lg:h-[46rem] lg:opacity-100"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.1, delay: 0.25 }}
                        className="absolute inset-0"
                    >
                        <Logo3DGate
                            src={logoSrc}
                            fallbackSrc={logoSrc}
                            color={isLight ? '#121016' : '#f5f3f7'}
                            accent={isLight ? '#6B2FD6' : '#AC8CFF'}
                            zoom={3.3}
                            offsetY={-1.8}
                            fallbackTransform="scale(3.3) translateY(27%)"
                            className="absolute inset-0"
                        />
                    </motion.div>
                </div>
            )}

            <div className="container relative z-10">
                <div className="flex flex-col">
                    <div className="min-w-0 max-w-3xl">
                        <motion.p
                            {...fadeUp}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] px-4 py-2 text-xs md:text-sm lowercase tracking-wide text-[var(--muted)] mb-8"
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                            sângeorz-băi · bistrița-năsăud
                        </motion.p>

                        {/* Short, heavy, poster-like */}
                        <h1 className="font-display font-bold lowercase tracking-[-0.045em] leading-[0.88] text-[clamp(3.25rem,13vw,8rem)]">
                            <motion.span {...fadeUp} transition={{ duration: 0.7, delay: 0.2 }} className="block">
                                hai să
                            </motion.span>
                            <motion.span {...fadeUp} transition={{ duration: 0.7, delay: 0.32 }} className="block">
                                <span className="text-[var(--accent)]">visăm</span>
                            </motion.span>
                            <motion.span {...fadeUp} transition={{ duration: 0.7, delay: 0.44 }} className="block">
                                împreună
                            </motion.span>
                        </h1>

                        <motion.p
                            {...fadeUp}
                            transition={{ duration: 0.7, delay: 0.6 }}
                            className="text-lg md:text-2xl text-[var(--muted)] lowercase max-w-xl mt-10 leading-snug"
                        >
                            nu vorbești cu o agenție, vorbești cu akashic dreams
                        </motion.p>

                        <motion.div
                            {...fadeUp}
                            transition={{ duration: 0.7, delay: 0.72 }}
                            className="flex flex-wrap items-center gap-4 mt-10"
                        >
                            <Link
                                href="/contact"
                                className="group relative font-display px-8 py-4 rounded-full text-lg lowercase tracking-wide overflow-hidden bg-[var(--fg)] text-[var(--bg)] transition-transform duration-300 hover:scale-[1.03]"
                            >
                                <span className="relative z-10">contact</span>
                            </Link>
                            <Link
                                href="/portfolio"
                                className="font-display px-8 py-4 rounded-full text-lg lowercase tracking-wide border border-[var(--border)] hover:border-[var(--fg)] transition-colors duration-300"
                            >
                                vezi ce am făcut
                            </Link>
                        </motion.div>
                    </div>

                </div>

                {/* Service chips */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.95 }}
                    className="mt-20 md:mt-28"
                >
                    <div className="flex flex-wrap gap-3">
                        {services.map((service) => (
                            <Link
                                key={service.slug}
                                href={`/services/${service.slug}`}
                                className="chip lowercase"
                            >
                                {service.title}
                            </Link>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
