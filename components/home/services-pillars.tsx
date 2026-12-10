'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { services } from '@/lib/services';
import { ServiceIcon } from '@/components/services/service-icons';

/** Same fixed poster palette as the client panels, offset so the two
 *  sections do not land on the same colour next to each other. */
const PANELS = [
    { bg: '#F2F0F5', fg: '#0B0A0D', soft: 'rgba(11,10,13,0.60)', line: 'rgba(11,10,13,0.16)' },
    { bg: '#2E1F57', fg: '#F5F3F7', soft: 'rgba(245,243,247,0.64)', line: 'rgba(245,243,247,0.18)' },
    { bg: '#AC8CFF', fg: '#0B0A0D', soft: 'rgba(11,10,13,0.60)', line: 'rgba(11,10,13,0.20)' },
] as const;

const pillars: { label: string; slugs: string[] }[] = [
    { label: 'dezvoltare', slugs: ['website-development', 'mobile-application'] },
    { label: 'vizual', slugs: ['brand-identity', 'photography', 'videography'] },
    { label: 'creștere', slugs: ['social-media-management'] },
];

export function ServicesPillars() {
    return (
        <section className="bg-[var(--bg)] relative z-10">
            <div className="container section-pad">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14 md:mb-20"
                >
                    <h2 className="font-display font-bold lowercase tracking-[-0.04em] leading-[0.95] whitespace-nowrap text-[clamp(1.7rem,5.4vw,4.5rem)]">
                        ce pot face pentru tine
                    </h2>
                    <Link
                        href="/services"
                        className="font-display text-base lowercase tracking-wide px-7 py-3.5 rounded-full border border-[var(--border)] hover:border-[var(--fg)] transition-colors duration-300 shrink-0"
                    >
                        toate serviciile
                    </Link>
                </motion.div>

                <div className="flex flex-col gap-5 md:gap-7">
                    {pillars.map((pillar, i) => {
                        const panel = PANELS[i % PANELS.length];
                        const items = pillar.slugs
                            .map((slug) => services.find((s) => s.slug === slug))
                            .filter((s): s is NonNullable<typeof s> => !!s);
                        if (items.length === 0) return null;

                        return (
                            <motion.article
                                key={pillar.label}
                                initial={{ opacity: 0, y: 28 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-80px' }}
                                transition={{ duration: 0.6 }}
                                className="relative overflow-hidden rounded-[2rem] md:rounded-[2.75rem] p-7 md:p-12 lg:p-16"
                                style={{ background: panel.bg, color: panel.fg }}
                            >
                                <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-8 lg:gap-16 items-start">
                                    <h3 className="font-display font-bold lowercase tracking-[-0.045em] leading-[0.86] text-[clamp(2.75rem,10vw,5.5rem)]">
                                        {pillar.label}
                                    </h3>

                                    <ul className="flex flex-col">
                                        {items.map((service) => (
                                            <li key={service.slug}>
                                                <Link
                                                    href={`/services/${service.slug}`}
                                                    className="group/row flex items-center gap-4 md:gap-5 py-5"
                                                    style={{ borderTop: `1px solid ${panel.line}` }}
                                                >
                                                    <span className="shrink-0" style={{ color: panel.fg }}>
                                                        <ServiceIcon slug={service.slug} className="w-6 h-6" />
                                                    </span>
                                                    <span className="flex-1 min-w-0">
                                                        <span className="block font-display text-lg md:text-2xl font-bold lowercase tracking-tight group-hover/row:translate-x-1 transition-transform duration-300">
                                                            {service.title}
                                                        </span>
                                                        <span
                                                            className="block text-sm lowercase mt-0.5"
                                                            style={{ color: panel.soft }}
                                                        >
                                                            {service.description}
                                                        </span>
                                                    </span>
                                                    <span
                                                        className="hidden sm:block text-sm lowercase whitespace-nowrap shrink-0 tabular-nums"
                                                        style={{ color: panel.soft }}
                                                    >
                                                        de la {service.startingPrice} {service.currency.toLowerCase()}
                                                    </span>
                                                </Link>
                                            </li>
                                        ))}
                                        <li style={{ borderTop: `1px solid ${panel.line}` }} />
                                    </ul>
                                </div>
                            </motion.article>
                        );
                    })}
                </div>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-sm text-[var(--muted)] lowercase mt-10 tracking-wide"
                >
                    prețurile sunt estimative, depinde mult de ce ai nevoie
                </motion.p>
            </div>
        </section>
    );
}
