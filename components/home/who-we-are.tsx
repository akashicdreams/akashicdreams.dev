'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

/**
 * The homepage version of the story: short, and pointed at the about page
 * rather than repeating it. The 2022 screenshot does the work three
 * paragraphs used to do badly.
 */
export function WhoWeAre() {
    return (
        <section className="on-inverse bg-[var(--inverse-bg)] text-[var(--inverse-fg)] relative z-10 overflow-hidden">
            {/* the violet the first version of akashic dreams was built in */}
            <div
                aria-hidden
                className="pointer-events-none absolute -top-32 -right-24 w-[34rem] h-[34rem] rounded-full blur-[120px] opacity-30"
                style={{ background: 'radial-gradient(circle, #8A4AF3, transparent 70%)' }}
            />

            <div className="container section-pad relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.7 }}
                        className="lg:col-span-6 space-y-8"
                    >
                        <p className="text-xs tracking-[0.4em] lowercase font-semibold text-[var(--inverse-muted)]">
                            2022 · primul proiect
                        </p>

                        <h2 className="font-display font-bold lowercase tracking-[-0.04em] leading-[0.95] text-[clamp(2.2rem,6vw,4.5rem)]">
                            numele vine dintr-un
                            <br />
                            <span className="font-dream" style={{ color: '#AC8CFF' }}>jurnal de vise</span>
                        </h2>

                        <p className="text-lg md:text-2xl leading-relaxed lowercase text-[var(--inverse-muted)]">
                            în clasa a 12-a am construit un site unde îți scriai visele, ca
                            să înveți să visezi lucid. l-am numit akashic dreams. a fost
                            primul lucru pe care l-am construit singur
                        </p>

                        <p className="text-lg md:text-2xl leading-relaxed lowercase">
                            de atunci construiesc pentru alții: site-uri, aplicații,
                            identități vizuale, foto, video și social media
                        </p>

                        <div className="pt-4">
                            <Link href="/about" className="arrow-link text-lg lowercase">
                                toată povestea
                            </Link>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 40, rotate: 0 }}
                        whileInView={{ opacity: 1, y: 0, rotate: -2.5 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                        whileHover={{ rotate: 0, scale: 1.02 }}
                        className="lg:col-span-6"
                    >
                        <div
                            className="overflow-hidden rounded-xl"
                            style={{
                                border: '1px solid rgba(245,243,247,0.14)',
                                boxShadow: '0 40px 80px -24px rgba(0,0,0,0.75)',
                            }}
                        >
                            <Image
                                src="/images/dream-journal/jurnal.webp"
                                alt="visele înregistrate în akashic dreams, cele lucide colorate"
                                width={1400}
                                height={682}
                                className="w-full h-auto block"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                            />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
