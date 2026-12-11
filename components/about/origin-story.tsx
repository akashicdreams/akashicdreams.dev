'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const SHOTS = [
    {
        src: '/images/dream-journal/login.webp',
        alt: 'ecranul de login al jurnalului de vise akashic dreams din 2022',
        caption: 'becoming aware',
        rotate: -3,
    },
    {
        src: '/images/dream-journal/jurnal.webp',
        alt: 'lista de vise înregistrate, cu cele lucide colorate',
        caption: 'visele, colorate după cât de lucide erau',
        rotate: 2.5,
    },
    {
        src: '/images/dream-journal/lucid.webp',
        alt: 'ecranul care întreabă cât de lucid a fost visul',
        caption: 'not lucid · semi lucid · lucid',
        rotate: -1.5,
    },
];

/**
 * The origin story, told with the screenshots of the 2022 atestat project
 * rather than three paragraphs of text. The violet is not a styling choice
 * here: the first version of akashic dreams was already purple.
 */
export function OriginStory() {
    const ref = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start'],
    });
    const driftY = useTransform(scrollYProgress, [0, 1], ['6%', '-6%']);
    const glowY = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);

    return (
        <section
            ref={ref}
            className="relative overflow-hidden py-24 md:py-36"
            style={{ background: '#160F2B' }}
        >
            {/* the same violet bloom the 2022 app had behind its login card */}
            <motion.div
                aria-hidden
                style={{ y: glowY }}
                className="pointer-events-none absolute -top-40 -left-24 w-[40rem] h-[40rem] rounded-full blur-[120px]"
            >
                <div className="w-full h-full rounded-full" style={{ background: 'rgba(138,74,243,0.40)' }} />
            </motion.div>
            <motion.div
                aria-hidden
                style={{ y: driftY }}
                className="pointer-events-none absolute -bottom-52 -right-32 w-[44rem] h-[44rem] rounded-full blur-[130px]"
            >
                <div className="w-full h-full rounded-full" style={{ background: 'rgba(96,45,196,0.42)' }} />
            </motion.div>

            <div className="container relative z-10">
                <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.6 }}
                    className="text-xs tracking-[0.4em] lowercase font-semibold mb-8"
                    style={{ color: 'rgba(245,243,247,0.55)' }}
                >
                    2022 · primul proiect
                </motion.p>

                <motion.h2
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.7 }}
                    className="font-display font-bold lowercase tracking-[-0.04em] leading-[0.92] mb-12 text-[clamp(2.4rem,7vw,5.5rem)]"
                    style={{ color: '#F5F3F7' }}
                >
                    numele vine
                    <br />
                    <span style={{ color: '#AC8CFF' }}>dintr-un jurnal de vise</span>
                </motion.h2>

                <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-14 lg:gap-20 items-start">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="space-y-7 text-lg md:text-xl lowercase leading-relaxed"
                        style={{ color: 'rgba(245,243,247,0.72)' }}
                    >
                        <p>
                            prin ultimii ani de liceu citeam despre meditație, vise lucide
                            și proiecție astrală. acolo am dat peste{' '}
                            <span style={{ color: '#F5F3F7' }}>akashic records</span>, o
                            bibliotecă în care ar fi scris tot ce s-a întâmplat vreodată
                        </p>
                        <p>
                            în clasa a 12-a aveam de făcut atestatul la informatică.
                            tocmai învățasem php și sql, așa că am construit un jurnal
                            de vise: îți notai visul dimineața, îi dădeai notă la
                            claritate și la somn, iar cele lucide apăreau colorate
                        </p>
                        <p style={{ color: '#F5F3F7' }}>
                            l-am numit akashic dreams. a fost primul lucru pe care l-am
                            construit singur și motivul pentru care am ajuns în IT
                        </p>

                        <div
                            className="pt-6 flex flex-wrap gap-2"
                            style={{ color: 'rgba(245,243,247,0.55)' }}
                        >
                            {['php', 'mysql', 'bootstrap', 'jquery'].map((t) => (
                                <span
                                    key={t}
                                    className="text-xs tracking-[0.2em] lowercase px-4 py-2 rounded-full"
                                    style={{ border: '1px solid rgba(245,243,247,0.22)' }}
                                >
                                    {t}
                                </span>
                            ))}
                        </div>

                        <a
                            href="https://github.com/sorecauadrian/akashic_dreams"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block text-base lowercase pt-2 transition-opacity hover:opacity-70"
                            style={{ color: '#AC8CFF', borderBottom: '1px solid rgba(172,140,255,0.4)' }}
                        >
                            codul e încă pe github
                        </a>
                    </motion.div>

                    <div className="space-y-8">
                        {SHOTS.map((shot, i) => (
                            <motion.figure
                                key={shot.src}
                                initial={{ opacity: 0, y: 40, rotate: 0 }}
                                whileInView={{ opacity: 1, y: 0, rotate: shot.rotate }}
                                viewport={{ once: true, margin: '-60px' }}
                                transition={{ duration: 0.8, delay: 0.12 * i, ease: [0.22, 1, 0.36, 1] }}
                                whileHover={{ rotate: 0, scale: 1.02 }}
                                className="group"
                            >
                                <div
                                    className="overflow-hidden rounded-xl"
                                    style={{
                                        border: '1px solid rgba(245,243,247,0.14)',
                                        boxShadow: '0 30px 70px -20px rgba(0,0,0,0.7)',
                                    }}
                                >
                                    <Image
                                        src={shot.src}
                                        alt={shot.alt}
                                        width={1400}
                                        height={685}
                                        className="w-full h-auto block"
                                        sizes="(max-width: 1024px) 100vw, 50vw"
                                    />
                                </div>
                                <figcaption
                                    className="mt-3 text-xs lowercase tracking-[0.15em]"
                                    style={{ color: 'rgba(245,243,247,0.45)' }}
                                >
                                    {shot.caption}
                                </figcaption>
                            </motion.figure>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
