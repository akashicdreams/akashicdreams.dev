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
                    <h1 className="font-display font-bold lowercase tracking-[-0.04em] leading-[0.95] whitespace-nowrap text-[clamp(1.7rem,5.4vw,4.5rem)]">
                        portofoliu
                    </h1>
                </motion.header>

                {clients.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-xl text-[var(--muted)] lowercase mb-4">
                            portofoliul vine în curând.
                        </p>
                        <Link href="/services" className="arrow-link text-base lowercase">
                            vezi serviciile noastre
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
                            contact{' '}
                        </span>
                        <span className="absolute inset-0 bg-[var(--fg)] scale-y-0 group-hover:scale-y-100 transition-transform duration-400 origin-bottom" />
                    </Link>
                </motion.div>
            </div>
        </div>
    );
}
