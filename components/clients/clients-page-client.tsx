'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import type { ClientWithPortfolio } from '@/lib/portfolio';

interface ClientsPageClientProps {
  clients: ClientWithPortfolio[];
  serviceMap: Record<string, { title: string; number: string }>;
}

/** Same palette as the homepage panels, so the two pages read as one site. */
const PANELS = [
  { bg: '#AC8CFF', fg: '#0B0A0D', line: 'rgba(11,10,13,0.22)' },
  { bg: '#14121A', fg: '#F5F3F7', line: 'rgba(245,243,247,0.20)' },
  { bg: '#F2F0F5', fg: '#0B0A0D', line: 'rgba(11,10,13,0.18)' },
  { bg: '#2E1F57', fg: '#F5F3F7', line: 'rgba(245,243,247,0.20)' },
] as const;

const ONE_ROW =
  'font-display font-bold lowercase tracking-[-0.04em] leading-[0.95] whitespace-nowrap text-[clamp(1.7rem,5.4vw,4.5rem)]';

export function ClientsPageClient({ clients }: ClientsPageClientProps) {
  return (
    <div className="min-h-screen relative">
      <section className="container pt-40 pb-20 md:pt-48 md:pb-28">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className={ONE_ROW}
        >
          clienți
        </motion.h1>
      </section>

      {clients.length === 0 ? (
        <div className="container pb-40 text-center">
          <p className="text-xl text-[var(--muted)] lowercase mb-4">
            momentan nu avem clienți aici
          </p>
          <Link href="/services" className="text-base lowercase accent-underline">
            vezi serviciile
          </Link>
        </div>
      ) : (
        <div className="pb-28">
          {clients.map((client, index) => {
            const panel = PANELS[index % PANELS.length];
            const num = String(index + 1).padStart(2, '0');

            return (
              <motion.section
                key={client.slug}
                id={client.slug}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden scroll-mt-28"
                style={{ background: panel.bg, color: panel.fg }}
              >
                {/* the index, used as a graphic rather than a label */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-8 right-4 font-display font-bold leading-none select-none"
                  style={{
                    fontSize: 'clamp(9rem, 22vw, 20rem)',
                    color: panel.fg,
                    opacity: 0.08,
                  }}
                >
                  {num}
                </span>

                <div className="container relative z-10 py-16 md:py-24">
                  <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-12 lg:gap-20 items-center">
                    <div className="min-w-0">
                      <h2 className="font-display font-bold lowercase tracking-[-0.04em] leading-[0.9] text-[clamp(2.25rem,7vw,4.25rem)] mb-10">
                        {client.name.toLowerCase()}
                      </h2>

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
                              ] as const
                            )
                              .filter(([, href]) => Boolean(href))
                              .map(([label, href]) => (
                                <a
                                  key={label}
                                  href={href as string}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-display text-sm lowercase tracking-wide px-5 py-2.5 rounded-full transition-transform duration-300 hover:scale-[1.04]"
                                  style={{ border: `1px solid ${panel.line}`, color: panel.fg }}
                                >
                                  {label}
                                </a>
                              ))}
                          </div>
                        )
                      )}
                    </div>

                    <div className="min-w-0">
                      {client.showcase ? (
                        <motion.div
                          whileHover={{ scale: 1.015 }}
                          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden rounded-xl"
                          style={{
                            border: `1px solid ${panel.line}`,
                            boxShadow: '0 30px 70px -24px rgba(0,0,0,0.45)',
                          }}
                        >
                          <Image
                            src={client.showcase}
                            alt={`lucrări pentru ${client.name}`}
                            width={1024}
                            height={768}
                            className="w-full h-auto block"
                            sizes="(max-width: 1024px) 100vw, 50vw"
                          />
                        </motion.div>
                      ) : (
                        client.icon && (
                          <div
                            className="flex items-center justify-center rounded-xl p-12 aspect-[4/3]"
                            style={{ border: `1px solid ${panel.line}` }}
                          >
                            <div className="relative w-full h-full">
                              <Image
                                src={client.icon}
                                alt={client.name}
                                fill
                                className="object-contain"
                                sizes="40vw"
                              />
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </motion.section>
            );
          })}
        </div>
      )}
    </div>
  );
}
