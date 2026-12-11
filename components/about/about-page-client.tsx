'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { MatrixRain } from '@/components/ui/matrix-rain';
import { FloatingParticles } from '@/components/ui/floating-particles';
import { AsciiArtFigure } from '@/components/ui/ascii-figure';

const team = [
    {
        name: 'șorecău adrian-vasile',
        role: 'fotograf',
        number: '01',
        image: '/images/team/photographer.png',
    },
    {
        name: 'șorecău adrian-vasile',
        role: 'developer',
        number: '02',
        image: '/images/team/software_developer.png',
    },
    {
        name: 'șorecău adrian-vasile',
        role: 'administrator',
        number: '03',
        image: '/images/team/admin.png',
    },
];

function SectionDivider() {
    return <div className="section-divider" />;
}

export function AboutPageClient() {
    return (
        <div className="min-h-screen overflow-hidden">
            {/* ─── HERO ─── */}
            <section className="relative min-h-screen flex items-center justify-center">
                <div className="absolute inset-0 overflow-hidden">
                    <MatrixRain opacity={0.06} speed={0.6} density={0.35} />
                </div>

                <FloatingParticles count={25} minSize={1} maxSize={4} />

                <motion.div
                    className="absolute top-[20%] left-[15%] w-[500px] h-[500px] rounded-full pointer-events-none"
                    style={{
                        background: 'radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%)',
                        filter: 'blur(80px)',
                    }}
                    animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                    className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] rounded-full pointer-events-none"
                    style={{
                        background: 'radial-gradient(circle, rgba(255,255,255,0.025) 0%, transparent 70%)',
                        filter: 'blur(60px)',
                    }}
                    animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.4, 0.2] }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
                />

                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.15]">
                    <AsciiArtFigure shape="circle" rows={35} cols={40} animSpeed={1500} />
                </div>

                <div className="relative z-10 px-6 pt-32 pb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
                        className="flex flex-col items-center text-center"
                    >
                        <motion.span
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-xs tracking-[0.4em] text-[var(--muted)] mb-8 lowercase font-semibold"
                        >
                            povestea noastră
                        </motion.span>

                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold lowercase tracking-tighter mb-8">
                            <motion.span
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.3 }}
                                className="block"
                            >
                                akashic
                            </motion.span>
                            <motion.span
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.5 }}
                                className="block"
                            >
                                dreams
                            </motion.span>
                        </h1>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.7 }}
                            className="text-lg md:text-xl text-[var(--muted)] lowercase max-w-lg leading-relaxed"
                        >
                            akashic dreams e de unde vine numele sub care lucrez. în spatele lui sunt eu, adi, din sângeorz-băi.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            <SectionDivider />

            {/* ─── WHAT IS AKASHIC ─── */}
            <section className="relative section-pad">
                <div className="absolute inset-0 animated-gradient-bg" />
                <div className="relative z-10 flex justify-center px-8 md:px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="text-center"
                        style={{ maxWidth: '56rem' }}
                    >
                        <span className="text-xs tracking-[0.4em] text-[var(--muted)] lowercase font-semibold block mb-10">
                            cine sunt
                        </span>
                        <h2 className="text-4xl md:text-6xl font-bold lowercase tracking-tighter mb-16">
                            un om, nu o firmă
                        </h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-lg md:text-2xl lowercase leading-relaxed text-[var(--muted)] mb-10"
                        >
                            fac site-uri, aplicații, identități vizuale, poze, video și social media. singur, de la cap la coadă, pentru afaceri din bistrița-năsăud.
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="text-lg md:text-2xl lowercase leading-relaxed text-[var(--fg)] font-light"
                        >
                            asta înseamnă că nu coordonezi un programator, o firmă de social media și un fotograf separat. vorbești cu un singur om, care le face pe toate și le ține în aceeași direcție.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            <SectionDivider />

            {/* ─── WHO WE ARE ─── */}
            <section className="relative section-pad overflow-hidden">
                <div className="absolute inset-0">
                    <MatrixRain opacity={0.03} speed={0.4} density={0.2} />
                </div>
                <FloatingParticles count={12} minSize={1} maxSize={3} />

                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.08]">
                    <AsciiArtFigure shape="diamond" rows={25} cols={30} animSpeed={2500} />
                </div>

                <div className="relative z-10 flex justify-center px-8 md:px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="text-center"
                        style={{ maxWidth: '56rem' }}
                    >
                        <span className="text-xs tracking-[0.4em] text-[var(--muted)] lowercase font-semibold block mb-10">
                            de unde vine numele
                        </span>
                        <h2 className="text-4xl md:text-6xl font-bold lowercase tracking-tighter mb-16">
                            a început cu un jurnal de vise
                        </h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-lg md:text-2xl lowercase leading-relaxed text-[var(--muted)] mb-10"
                        >
                            prin ultimii ani de liceu am început să citesc despre meditație, vise lucide și proiecție astrală. acolo am dat peste &ldquo;akashic records&rdquo;, o bibliotecă în care ar fi scris tot ce s-a întâmplat vreodată. mi-a rămas în cap.
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="text-lg md:text-2xl lowercase leading-relaxed text-[var(--fg)] font-light"
                        >
                            în clasa a 12-a, la liviu rebreanu, aveam de făcut atestatul la informatică. tocmai învățasem php și sql, așa că am construit un jurnal de vise: îți notai visele, le dădeai notă la claritate, la somn și la starea de dimineață, iar cele lucide apăreau colorate. l-am numit akashic dreams. a fost primul meu proiect și așa am intrat în IT. numele a rămas.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            <SectionDivider />

            {/* ─── THE TEAM ─── */}
            <section className="relative section-pad overflow-hidden">
                <div className="absolute inset-0 animated-gradient-bg" />
                <FloatingParticles count={10} minSize={1} maxSize={3} />

                {/* Subtle matrix behind team */}
                <div className="absolute inset-0 opacity-50">
                    <MatrixRain opacity={0.03} speed={0.3} density={0.15} />
                </div>

                <div className="relative z-10 px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col items-center text-center mb-28 md:mb-36"
                    >
                        <span className="text-xs tracking-[0.4em] text-[var(--muted)] lowercase font-semibold mb-6">
                            un om, trei roluri
                        </span>
                        <h2 className="text-4xl md:text-6xl font-bold lowercase tracking-tighter">
                            adi
                        </h2>
                    </motion.div>

                    <div className="flex justify-center">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 w-full" style={{ maxWidth: '72rem' }}>
                            {team.map((member, i) => (
                                <motion.div
                                    key={member.number}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: i * 0.15 }}
                                    className="group relative border border-[var(--border)] rounded-sm overflow-hidden hover:border-[var(--fg)] transition-all duration-500 card-glow"
                                >
                                    {/* Avatar area */}
                                    <div className="aspect-[3/4] relative overflow-hidden">
                                        {/* Radial glow behind avatar */}
                                        <div
                                            className="absolute inset-0 pointer-events-none"
                                            style={{
                                                background: 'radial-gradient(ellipse 60% 50% at 50% 60%, rgba(255,255,255,0.06) 0%, transparent 70%)',
                                            }}
                                        />

                                        {/* Ghost number */}
                                        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10rem] font-bold text-[var(--fg)] opacity-[0.03] leading-none font-mono select-none pointer-events-none">
                                            {member.number}
                                        </span>

                                        {/* Avatar image */}
                                        <motion.div
                                            className="absolute inset-0 flex items-end justify-center"
                                            whileHover={{ scale: 1.05 }}
                                            transition={{ duration: 0.5, ease: 'easeOut' }}
                                        >
                                            <Image
                                                src={member.image}
                                                alt={`${member.name} -${member.role}`}
                                                fill
                                                className="object-contain object-bottom p-4 drop-shadow-[0_0_40px_rgba(255,255,255,0.08)] group-hover:drop-shadow-[0_0_60px_rgba(255,255,255,0.15)] transition-all duration-500"
                                            />
                                        </motion.div>

                                        {/* Bottom gradient fade */}
                                        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[var(--bg)] to-transparent pointer-events-none" />
                                    </div>

                                    {/* Info */}
                                    <div className="p-8 md:p-10 text-center relative">
                                        <motion.h3
                                            className="text-2xl md:text-3xl font-bold lowercase tracking-tighter mb-2"
                                            whileInView={{ opacity: 1 }}
                                            viewport={{ once: true }}
                                        >
                                            {member.role}
                                        </motion.h3>
                                        <p className="text-sm text-[var(--muted)] lowercase tracking-wider font-semibold">
                                            {member.name}
                                        </p>
                                    </div>

                                    {/* Hover accent */}
                                    <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[var(--fg)] scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <SectionDivider />

            {/* ─── CTA ─── */}
            <section className="relative section-pad overflow-hidden">
                <div className="absolute inset-0">
                    <MatrixRain opacity={0.04} speed={0.5} density={0.25} />
                </div>

                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.1]">
                    <AsciiArtFigure shape="hexagon" rows={20} cols={24} animSpeed={2000} />
                </div>

                <div className="relative z-10 flex justify-center px-8 md:px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center flex flex-col items-center"
                    >
                        <span className="text-xs tracking-[0.4em] text-[var(--muted)] lowercase font-semibold block mb-10">
                            mai departe
                        </span>
                        <h2 className="text-4xl md:text-6xl font-bold lowercase tracking-tighter mb-10">
                            hai să visăm împreună
                        </h2>
                        <p className="text-lg text-[var(--muted)] lowercase mb-14 max-w-md">
                            spune-mi ce ai în cap și pornim de la un mock.
                        </p>
                        <Link
                            href="/contact"
                            className="group relative inline-block px-16 py-6 text-lg lowercase tracking-wider font-bold rounded-sm overflow-hidden transition-all duration-500 border-2 border-[var(--fg)]"
                        >
                            <span className="relative z-10 group-hover:text-[var(--bg)] transition-colors duration-500">
                                contact
                            </span>
                            <div className="absolute inset-0 bg-[var(--fg)] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                        </Link>
                    </motion.div>
                </div>
            </section>

            <div className="h-20" aria-hidden="true" />
        </div>
    );
}
