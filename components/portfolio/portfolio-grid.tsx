'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ClientCard } from '@/components/ui/client-card';
import type { ClientWithPortfolio } from '@/lib/portfolio';

export function PortfolioGrid({ clients }: { clients: ClientWithPortfolio[] }) {
    return (
        <div className="bg-[var(--bg)] min-h-screen">
            <div className="container pt-16 md:pt-24 pb-24 md:pb-36">
                {/* Header */}
                <motion.header
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="max-w-3xl mb-16 md:mb-24"
                >
                    <p className="text-xs tracking-[0.35em] text-[var(--muted)] lowercase font-semibold mb-6">
                        portofoliu
                    </p>
                    <h1 className="display-lg lowercase mb-6">
                        proiectele noastre.
                    </h1>
                    <p className="text-lg md:text-xl text-[var(--muted)] lowercase leading-relaxed">
                        pentru fiecare client, tot ce am construit împreună.
                    </p>
                </motion.header>

                {clients.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-xl text-[var(--muted)] lowercase mb-4">
                            portofoliul vine în curând.
                        </p>
                        <Link href="/services" className="arrow-link text-base lowercase">
                            vezi serviciile noastre <span className="arrow">&rarr;</span>
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16 md:gap-y-24">
                        {clients.map((client, i) => (
                            <ClientCard key={client.slug} client={client} index={i} />
                        ))}
                    </div>
                )}

                {/* Closing CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col items-center text-center gap-6 mt-28 md:mt-40 pt-16 border-t border-[var(--border)]"
                >
                    <h2 className="display-lg lowercase max-w-2xl">
                        urmezi tu?
                    </h2>
                    <Link
                        href="/contact"
                        className="group relative font-display px-9 py-4 border border-[var(--fg)] rounded-full text-lg lowercase tracking-wide overflow-hidden transition-colors duration-400"
                    >
                        <span className="relative z-10 group-hover:text-[var(--bg)] transition-colors duration-400">
                            hai să vorbim{' '}
                            <span className="inline-block group-hover:translate-x-1 transition-transform duration-300">
                                &rarr;
                            </span>
                        </span>
                        <span className="absolute inset-0 bg-[var(--fg)] scale-y-0 group-hover:scale-y-100 transition-transform duration-400 origin-bottom" />
                    </Link>
                </motion.div>
            </div>
        </div>
    );
}
