'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import type { ClientWithPortfolio } from '@/lib/portfolio';

interface WorkShowcaseProps {
    clients: ClientWithPortfolio[];
}

/**
 * Each client gets its own full-bleed colour panel. The palette is fixed
 * rather than theme-driven: these read as printed posters, so a violet
 * panel stays violet whichever theme the visitor is in.
 */
const PANELS = [
    { bg: '#AC8CFF', fg: '#0B0A0D', soft: 'rgba(11,10,13,0.58)', line: 'rgba(11,10,13,0.22)' },
    { bg: '#14121A', fg: '#F5F3F7', soft: 'rgba(245,243,247,0.62)', line: 'rgba(245,243,247,0.20)' },
    { bg: '#F2F0F5', fg: '#0B0A0D', soft: 'rgba(11,10,13,0.58)', line: 'rgba(11,10,13,0.18)' },
    { bg: '#2E1F57', fg: '#F5F3F7', soft: 'rgba(245,243,247,0.62)', line: 'rgba(245,243,247,0.20)' },
] as const;

function ClientPanel({
    client,
    index,
    total,
}: {
    client: ClientWithPortfolio;
    index: number;
    total: number;
}) {
    const panel = PANELS[index % PANELS.length];
    const flip = index % 2 === 1;
    const num = String(index + 1).padStart(2, '0');

    return (
        <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-[2rem] md:rounded-[2.75rem]"
            style={{ background: panel.bg, color: panel.fg }}
        >
            {/* oversized index, used as a graphic rather than a label */}
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -right-4 md:-top-16 md:right-2 font-display font-bold leading-none select-none"
                style={{
                    fontSize: 'clamp(9rem, 22vw, 20rem)',
                    color: panel.fg,
                    opacity: 0.07,
                }}
            >
                {num}
            </span>

            <div
                className={`relative grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center p-7 md:p-12 lg:p-16 ${
                    flip ? 'lg:[&>*:first-child]:order-2' : ''
                }`}
            >
                {/* the work */}
                <div className="relative aspect-[4/3] rounded-[1.25rem] md:rounded-[1.75rem] overflow-hidden">
                    {client.showcase ? (
                        <Image
                            src={client.showcase}
                            alt={`lucrări pentru ${client.name}`}
                            fill
                            className="object-cover"
                            sizes="(max-width: 1024px) 100vw, 45vw"
                        />
                    ) : (
                        client.icon && (
                            <div
                                className="absolute inset-0 flex items-center justify-center p-12"
                                style={{ background: '#ffffff' }}
                            >
                                <div className="relative w-full h-full">
                                    <Image src={client.icon} alt={client.name} fill className="object-contain" sizes="40vw" />
                                </div>
                            </div>
                        )
                    )}
                </div>

                {/* the claim */}
                <div className="min-w-0">
                    <span
                        className="font-mono text-xs tracking-[0.3em] uppercase"
                        style={{ color: panel.soft }}
                    >
                        {num} / {String(total).padStart(2, '0')}
                    </span>

                    <h3 className="font-display font-bold lowercase tracking-[-0.04em] leading-[0.9] text-[clamp(2.25rem,7vw,4.25rem)] mt-3 mb-7">
                        {client.name}
                    </h3>

                    <div className="flex flex-wrap gap-2 mb-9">
                        {client.services.map((s) => (
                            <span
                                key={s.serviceSlug}
                                className="px-3.5 py-1.5 rounded-full text-xs lowercase tracking-wide"
                                style={{ border: `1px solid ${panel.line}`, color: panel.soft }}
                            >
                                {s.serviceTitle}
                            </span>
                        ))}
                    </div>

                    {client.website ? (
                        <a
                            href={client.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center font-display text-base lowercase tracking-wide px-7 py-3.5 rounded-full transition-transform duration-300 hover:scale-[1.04]"
                            style={{ background: panel.fg, color: panel.bg }}
                        >
                            vezi site-ul
                        </a>
                    ) : (
                        client.social && (
                            <div className="flex flex-wrap items-center gap-3">
                                {(
                                    [
                                        ['facebook', client.social.facebook],
                                        ['instagram', client.social.instagram],
                                        ['tiktok', client.social.tiktok],
                                        ['linkedin', client.social.linkedin],
                                    ].filter(([, href]) => !!href) as [string, string][]
                                ).map(([label, href]) => (
                                    <a
                                        key={label}
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-display text-sm lowercase tracking-wide px-5 py-2.5 rounded-full transition-transform duration-300 hover:scale-[1.05]"
                                        style={{ border: `1px solid ${panel.line}`, color: panel.fg }}
                                    >
                                        {label}
                                    </a>
                                ))}
                            </div>
                        )
                    )}
                </div>
            </div>
        </motion.article>
    );
}

export function WorkShowcase({ clients }: WorkShowcaseProps) {
    if (clients.length === 0) return null;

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
                    <h2 className="font-display font-bold lowercase tracking-[-0.04em] leading-[0.9] text-[clamp(2.75rem,9vw,6rem)] max-w-3xl">
                        cu cine lucrăm.
                    </h2>
                    <Link
                        href="/portfolio"
                        className="font-display text-base lowercase tracking-wide px-7 py-3.5 rounded-full border border-[var(--border)] hover:border-[var(--fg)] transition-colors duration-300 shrink-0"
                    >
                        tot portofoliul
                    </Link>
                </motion.div>

                <div className="flex flex-col gap-5 md:gap-7">
                    {clients.map((client, i) => (
                        <ClientPanel key={client.slug} client={client} index={i} total={clients.length} />
                    ))}
                </div>
            </div>
        </section>
    );
}
