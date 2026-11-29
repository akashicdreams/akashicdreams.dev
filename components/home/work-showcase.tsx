'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import type { ClientWithPortfolio } from '@/lib/portfolio';

interface WorkShowcaseProps {
    clients: ClientWithPortfolio[];
}

/**
 * Client logos arrive in wildly different shapes: some square, some portrait,
 * some with a baked-in white or black background. A fixed white tile with the
 * logo contained inside normalises all of them into one consistent object.
 */
function LogoTile({ client }: { client: ClientWithPortfolio }) {
    const initials = client.name
        .split(' ')
        .filter(Boolean)
        .map((w) => w[0])
        .slice(0, 2)
        .join('');

    return (
        <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white shrink-0 overflow-hidden flex items-center justify-center shadow-sm">
            {client.icon ? (
                <div className="relative w-full h-full p-2.5 md:p-3">
                    <Image
                        src={client.icon}
                        alt={client.name}
                        fill
                        className="object-contain"
                        sizes="80px"
                    />
                </div>
            ) : (
                <span className="font-display text-xl md:text-2xl font-bold lowercase text-[oklch(35%_0_0)]">
                    {initials}
                </span>
            )}
        </div>
    );
}

function SocialLinks({ social }: { social: NonNullable<ClientWithPortfolio['social']> }) {
    const entries = [
        ['facebook', social.facebook],
        ['instagram', social.instagram],
        ['tiktok', social.tiktok],
    ].filter(([, href]) => !!href) as [string, string][];

    if (entries.length === 0) return null;

    return (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {entries.map(([label, href]) => (
                <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="arrow-link text-sm lowercase"
                >
                    {label}
                </a>
            ))}
        </div>
    );
}

function ClientCard({ client, index }: { client: ClientWithPortfolio; index: number }) {
    return (
        <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: Math.min(index, 3) * 0.08 }}
            className="group flex flex-col gap-6 rounded-3xl border border-[var(--surface-border)] bg-[var(--surface-deep)] p-6 md:p-8 transition-colors duration-500 hover:border-[var(--accent)]"
        >
            {/* Optional showcase image, shown only once artwork exists */}
            {client.showcase && (
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[var(--surface)]">
                    <Image
                        src={client.showcase}
                        alt={`lucrări pentru ${client.name}`}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        sizes="(max-width: 768px) 100vw, 50vw"
                    />
                </div>
            )}

            <div className="flex items-center gap-5">
                <LogoTile client={client} />
                <h3 className="font-display text-2xl md:text-3xl font-bold lowercase tracking-tight leading-tight min-w-0">
                    {client.name}
                </h3>
            </div>

            <div className="flex flex-wrap gap-2">
                {client.services.map((s) => (
                    <span
                        key={s.serviceSlug}
                        className="chip !border-[var(--surface-border)] !text-xs !py-1.5 !px-3.5 lowercase pointer-events-none"
                    >
                        {s.serviceTitle}
                    </span>
                ))}
            </div>

            <div className="mt-auto pt-1">
                {client.website ? (
                    <a
                        href={client.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="arrow-link text-base lowercase"
                    >
                        vezi site-ul <span className="arrow">&rarr;</span>
                    </a>
                ) : (
                    client.social && <SocialLinks social={client.social} />
                )}
            </div>
        </motion.article>
    );
}

export function WorkShowcase({ clients }: WorkShowcaseProps) {
    if (clients.length === 0) return null;

    return (
        <section className="bg-[var(--surface)] text-[var(--fg)] rounded-t-[2rem] md:rounded-t-[3rem] relative z-10">
            <div className="container section-pad">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16 md:mb-24"
                >
                    <div className="max-w-3xl">
                        <h2 className="display-lg lowercase mb-5">clienții noștri.</h2>
                        <p className="text-lg md:text-xl text-[var(--surface-muted)] lowercase leading-relaxed">
                            afaceri pentru care facem tot: site, brand și social media.
                        </p>
                    </div>
                    <Link href="/portfolio" className="arrow-link text-lg lowercase shrink-0">
                        portofoliu <span className="arrow">&rarr;</span>
                    </Link>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
                    {clients.map((client, i) => (
                        <ClientCard key={client.slug} client={client} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
