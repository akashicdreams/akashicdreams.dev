'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import type { ClientWithPortfolio } from '@/lib/portfolio';
import { LogoAssembleVideo } from '@/components/ui/logo-assemble-video';

/**
 * One card per client: the work we did for them, the services it covers,
 * and where to see it. Uniform on purpose, so a grid of them reads as a set.
 */
export function ClientCard({
    client,
    index = 0,
}: {
    client: ClientWithPortfolio;
    index?: number;
}) {
    const initials = client.name
        .split(' ')
        .filter(Boolean)
        .map((w) => w[0])
        .slice(0, 2)
        .join('');

    const socials = client.social
        ? ([
              ['facebook', client.social.facebook],
              ['instagram', client.social.instagram],
              ['tiktok', client.social.tiktok],
              ['linkedin', client.social.linkedin],
          ].filter(([, href]) => !!href) as [string, string][])
        : [];

    return (
        <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: Math.min(index, 3) * 0.08 }}
            className="group flex flex-col gap-5"
        >
            {/* Visual */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-[var(--surface-deep)] border border-[var(--surface-border)]">
                {client.showcase ? (
                    <Image
                        src={client.showcase}
                        alt={`lucrări pentru ${client.name}`}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        sizes="(max-width: 768px) 100vw, 50vw"
                    />
                ) : client.icon ? (
                    <div className="absolute inset-0 flex items-center justify-center p-16">
                        <div className="relative w-full h-full">
                            <Image
                                src={client.icon}
                                alt={client.name}
                                fill
                                className="object-contain opacity-80"
                                sizes="(max-width: 768px) 60vw, 30vw"
                            />
                        </div>
                    </div>
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="font-display text-5xl font-bold lowercase text-[var(--surface-muted)]">
                            {initials}
                        </span>
                    </div>
                )}
            </div>

            {/* Service tags */}
            <div className="flex flex-wrap gap-2">
                {client.services.map((s) => (
                    <span
                        key={s.serviceSlug}
                        className="px-3.5 py-1.5 rounded-full border border-[var(--surface-border)] text-xs lowercase tracking-wide text-[var(--surface-muted)]"
                    >
                        {s.serviceTitle}
                    </span>
                ))}
            </div>

            {/* Name + links */}
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                <div className="flex items-center gap-4 min-w-0">
                    {client.icon && (
                        <LogoAssembleVideo
                            videoSrc={`/clients/${client.slug}/assemble.mp4`}
                            logoSrc={client.icon}
                            alt={client.name}
                            className="w-20 h-20 md:w-24 md:h-24 shrink-0 rounded-2xl bg-white"
                        />
                    )}
                    <h3 className="font-display text-2xl md:text-3xl font-bold lowercase tracking-tight min-w-0">
                        {client.name}
                    </h3>
                </div>
                {client.website ? (
                    <a
                        href={client.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="arrow-link text-sm lowercase shrink-0"
                    >
                        vezi site-ul <span className="arrow">&rarr;</span>
                    </a>
                ) : (
                    socials.length > 0 && (
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 shrink-0">
                            {socials.map(([label, href]) => (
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
                    )
                )}
            </div>
        </motion.article>
    );
}
