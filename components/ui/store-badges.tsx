/**
 * App store badges using the official marks.
 * The unrested page keeps its own magnetic variant; this is the plain,
 * reusable pair for portfolio and service pages.
 */

export function GooglePlayBadge({ href }: { href: string }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="descarcă din google play"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl border border-[var(--border)] bg-black hover:border-[var(--accent)] transition-colors duration-300"
        >
            <svg viewBox="0 0 24 24" className="w-6 h-6 flex-shrink-0" aria-hidden="true" fill="none">
                <path d="M3.18 23.5c.3.17.64.26 1 .24l10.6-11.85L11.4 8.6 3.18 23.5z" fill="#34A853" />
                <path d="M3 1.06a1.5 1.5 0 0 0-.5 1.16v19.56c0 .46.18.87.5 1.16l.09.08L14.07 12v-.18L3.09.98 3 1.06z" fill="#4285F4" />
                <path d="M17.84 15.74l-3.77-3.77.18-.18 3.59-3.59 4.27 2.43c1.22.69 1.22 1.82 0 2.51l-4.27 2.6z" fill="#EA4335" />
                <path d="M17.84 15.74L14.07 12 3 23.07c.4.43 1.06.48 1.59.15l13.25-7.48z" fill="#FBBC05" />
                <path d="M17.84 8.26L4.59.78C4.06.45 3.4.5 3 .93L14.07 12l3.77-3.74z" fill="#FBBC05" />
            </svg>
            <span className="flex flex-col text-left leading-tight">
                <span className="text-[8px] tracking-[0.22em] text-white/50 uppercase font-semibold">
                    descarcă din
                </span>
                <span className="text-base font-bold tracking-tight text-white">Google Play</span>
            </span>
        </a>
    );
}

export function AppStoreBadge({ href }: { href: string }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="descarcă din app store"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl border border-[var(--border)] bg-black hover:border-[var(--accent)] transition-colors duration-300"
        >
            <svg viewBox="0 0 24 24" className="w-6 h-6 flex-shrink-0" aria-hidden="true" fill="#ffffff">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            <span className="flex flex-col text-left leading-tight">
                <span className="text-[8px] tracking-[0.22em] text-white/50 uppercase font-semibold">
                    descarcă din
                </span>
                <span className="text-base font-bold tracking-tight text-white">App Store</span>
            </span>
        </a>
    );
}
