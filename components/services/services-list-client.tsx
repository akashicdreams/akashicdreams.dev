'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import type { Service } from '@/lib/services';
import { ServiceIcon } from '@/components/services/service-icons';

interface ServicesListClientProps {
    services: Service[];
}

interface Pillar {
    key: string;
    label: string;
    tagline: string;
    blurb: string;
    slugs: string[];
}

/** Our three practice areas, and which services sit under each. */
const pillars: Pillar[] = [
    {
        key: 'development',
        label: 'development',
        tagline: 'site-uri și aplicații rapide, funcționale, optimizate.',
        blurb: 'punem accent pe viteză, claritate și adaptabilitate, ca produsul tău să arate bine și să performeze la fel de bine.',
        slugs: ['website-development', 'mobile-application'],
    },
    {
        key: 'design',
        label: 'design',
        tagline: 'identități vizuale și imagini care spun o poveste.',
        blurb: 'de la logo până la manualul de brand, construim un limbaj vizual coerent, care te face ușor de recunoscut.',
        slugs: ['brand-identity', 'photography', 'videography'],
    },
    {
        key: 'growth',
        label: 'growth',
        tagline: 'prezență constantă, adaptată nevoilor tale.',
        blurb: 'conținut gândit lunar, publicat constant, cu rapoarte clare despre ce funcționează și ce nu.',
        slugs: ['social-media-management'],
    },
];

function PillarCard({
    pillar,
    services,
    index,
}: {
    pillar: Pillar;
    services: Service[];
    index: number;
}) {
    const items = pillar.slugs
        .map((slug) => services.find((s) => s.slug === slug))
        .filter((s): s is Service => !!s);

    if (items.length === 0) return null;

    return (
        <motion.section
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: Math.min(index, 2) * 0.1 }}
            className="on-inverse rounded-[2rem] md:rounded-[2.5rem] bg-[var(--inverse-bg)] text-[var(--inverse-fg)] p-8 md:p-14"
        >
            <h2 className="font-display font-bold lowercase tracking-tighter leading-[0.95] text-[clamp(2.75rem,9vw,5.5rem)] mb-6">
                {pillar.label}
            </h2>

            <p className="text-xl md:text-2xl font-semibold lowercase mb-4 max-w-2xl">
                {pillar.tagline}
            </p>
            <p className="text-base md:text-lg text-[var(--inverse-muted)] lowercase leading-relaxed max-w-2xl mb-10 md:mb-12">
                {pillar.blurb}
            </p>

            <ul className="flex flex-col">
                {items.map((service) => (
                    <li key={service.slug}>
                        <Link
                            href={`/services/${service.slug}`}
                            className="group/row flex items-center gap-4 md:gap-5 py-5 border-t border-[var(--inverse-border)]"
                        >
                            <span className="text-[var(--inverse-accent)] shrink-0">
                                <ServiceIcon slug={service.slug} className="w-6 h-6" />
                            </span>
                            <span className="flex-1 min-w-0">
                                <span className="block font-display text-lg md:text-xl font-bold lowercase tracking-tight group-hover/row:translate-x-1 transition-transform duration-300">
                                    {service.title}
                                </span>
                                <span className="block text-sm text-[var(--inverse-muted)] lowercase mt-0.5">
                                    {service.description}
                                </span>
                            </span>
                            <span className="hidden sm:block text-sm text-[var(--inverse-muted)] lowercase whitespace-nowrap shrink-0 tabular-nums">
                                de la {service.startingPrice} {service.currency.toLowerCase()}
                            </span>
                            <span className="text-[var(--inverse-muted)] group-hover/row:text-[var(--inverse-accent)] group-hover/row:translate-x-1 transition-all duration-300 shrink-0">
                                &rarr;
                            </span>
                        </Link>
                    </li>
                ))}
                <li className="border-t border-[var(--inverse-border)]" />
            </ul>
        </motion.section>
    );
}

export function ServicesListClient({ services }: ServicesListClientProps) {
    return (
        <div className="bg-[var(--surface-deep)] min-h-screen">
            <div className="container pt-16 md:pt-24 pb-24 md:pb-36">
                <motion.header
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="max-w-3xl mb-14 md:mb-20"
                >
                    <p className="text-xs tracking-[0.35em] text-[var(--muted)] lowercase font-semibold mb-6">
                        ce putem crea împreună
                    </p>
                    <h1 className="display-lg lowercase mb-6">
                        soluții care dau formă ideilor tale.
                    </h1>
                    <p className="text-lg md:text-xl text-[var(--muted)] lowercase leading-relaxed">
                        nu doar estetică: claritate, funcționalitate și rezultate. o singură echipă
                        pentru tot ce arată afacerea ta lumii.
                    </p>
                </motion.header>

                <div className="flex flex-col gap-5 md:gap-8">
                    {pillars.map((pillar, i) => (
                        <PillarCard key={pillar.key} pillar={pillar} services={services} index={i} />
                    ))}
                </div>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-sm text-[var(--muted)] lowercase mt-10 tracking-wide"
                >
                    prețurile sunt estimative. costul final depinde de complexitatea proiectului.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col items-center text-center gap-6 mt-24 md:mt-36 pt-16 border-t border-[var(--border)]"
                >
                    <h2 className="display-lg lowercase max-w-2xl">
                        nu știi de unde să începi?
                    </h2>
                    <p className="text-lg text-[var(--muted)] lowercase max-w-md">
                        spune-ne ce ai nevoie și îți propunem noi varianta potrivită.
                    </p>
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
