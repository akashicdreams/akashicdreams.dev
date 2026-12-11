import Link from 'next/link';
import Image from 'next/image';
import { InstagramIcon, FacebookIcon, LinkedInIcon, TikTokIcon } from '@/components/ui/social-icons';

const navLinks = [
    { label: 'servicii', href: '/services' },
    { label: 'portofoliu', href: '/portfolio' },
    { label: 'clienți', href: '/clients' },
    { label: 'despre', href: '/about' },
    { label: 'contact', href: '/contact' },
    { label: 'unrested', href: '/unrested' },
];

const socialLinks = [
    { label: 'linkedin', href: 'https://www.linkedin.com/company/akashic-dreams/', icon: LinkedInIcon },
    { label: 'instagram', href: 'https://www.instagram.com/akashicdreams.dev/', icon: InstagramIcon },
    { label: 'facebook', href: 'https://www.facebook.com/profile.php?id=61586506872768', icon: FacebookIcon },
    { label: 'tiktok', href: 'https://www.tiktok.com/@akashic.dreams', icon: TikTokIcon },
];

export function Footer() {
    return (
        <footer className="border-t border-[var(--border)] relative overflow-hidden">
            <div
                className="absolute top-0 left-0 right-0 h-[1px] pointer-events-none"
                style={{ background: 'linear-gradient(to right, transparent, var(--border), transparent)' }}
            />

            <div className="container px-6 pt-16 pb-10 md:pt-20 md:pb-12">
                {/* Brand */}
                <div className="flex flex-col items-center text-center gap-5">
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="w-9 h-9 relative flex-shrink-0">
                            <Image
                                src="/brand/logo-mark-dark.svg"
                                alt="akashic dreams"
                                fill
                                className="object-contain footer-logo-dark"
                            />
                            <Image
                                src="/brand/logo-mark-light.svg"
                                alt="akashic dreams"
                                fill
                                className="object-contain footer-logo-light"
                            />
                        </div>
                        <span className="font-display text-sm font-bold lowercase tracking-widest group-hover:opacity-70 transition-opacity">
                            akashic dreams
                        </span>
                    </Link>

                    <p className="text-xs text-[var(--muted)] lowercase tracking-wider leading-relaxed">
                        te ajutăm să <span className="font-dream">visezi</span>
                        <br />
                        sângeorz-băi, românia
                    </p>
                </div>

                {/* Nav */}
                <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 mt-12">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="font-display text-xs text-[var(--muted)] hover:text-[var(--fg)] transition-colors lowercase tracking-[0.2em] font-semibold"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* Social */}
                <div className="flex items-center justify-center gap-3 mt-10">
                    {socialLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={link.label}
                            className="w-10 h-10 flex items-center justify-center border border-[var(--border)] rounded-full hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-300"
                        >
                            <link.icon className="w-4 h-4" />
                        </a>
                    ))}
                </div>

                {/* Bottom row */}
                <div className="border-t border-[var(--border)] mt-12 pt-7 flex flex-col items-center gap-3 text-center">
                    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                        <a
                            href="mailto:admin@akashicdreams.dev"
                            className="text-[11px] text-[var(--muted)] hover:text-[var(--fg)] transition-colors lowercase tracking-wider"
                        >
                            admin@akashicdreams.dev
                        </a>
                        <a
                            href="tel:+40741963166"
                            className="text-[11px] text-[var(--muted)] hover:text-[var(--fg)] transition-colors lowercase tracking-wider"
                        >
                            +40 741 963 166
                        </a>
                        <Link
                            href="/unrested/privacy"
                            className="text-[11px] text-[var(--muted)] hover:text-[var(--fg)] transition-colors lowercase tracking-wider"
                        >
                            politica de confidențialitate
                        </Link>
                    </div>
                    <p className="text-[11px] text-[var(--muted)] tracking-wider lowercase">
                        &copy; {new Date().getFullYear()} akashic dreams. toate drepturile rezervate.
                    </p>
                </div>
            </div>
        </footer>
    );
}
