/** Simple 2px line icons, one per service. Monochrome so the accent can tint them. */
export function ServiceIcon({ slug, className = 'w-5 h-5' }: { slug: string; className?: string }) {
    const common = {
        className,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.75,
        strokeLinecap: 'round' as const,
        strokeLinejoin: 'round' as const,
        'aria-hidden': true,
    };

    switch (slug) {
        case 'website-development':
            return (
                <svg {...common}>
                    <rect x="2.5" y="4" width="19" height="14" rx="2" />
                    <path d="M2.5 8.5h19M6 6.2h.01M8.5 6.2h.01M8 21h8" />
                </svg>
            );
        case 'mobile-application':
            return (
                <svg {...common}>
                    <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
                    <path d="M10.5 18.5h3" />
                </svg>
            );
        case 'social-media-management':
            return (
                <svg {...common}>
                    <circle cx="17.5" cy="6" r="2.5" />
                    <circle cx="6.5" cy="12" r="2.5" />
                    <circle cx="17.5" cy="18" r="2.5" />
                    <path d="M8.8 10.8l6.4-3.6M8.8 13.2l6.4 3.6" />
                </svg>
            );
        case 'brand-identity':
            return (
                <svg {...common}>
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="12" cy="12" r="3.2" />
                    <path d="M12 3v5.8M12 15.2V21" />
                </svg>
            );
        case 'photography':
            return (
                <svg {...common}>
                    <path d="M3 8.5a2 2 0 012-2h2.2l1.3-2h6l1.3 2H21a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                    <circle cx="13" cy="12.5" r="3.5" />
                </svg>
            );
        case 'videography':
            return (
                <svg {...common}>
                    <rect x="2.5" y="6" width="13" height="12" rx="2" />
                    <path d="M15.5 10.5l6-3v9l-6-3z" />
                </svg>
            );
        default:
            return (
                <svg {...common}>
                    <circle cx="12" cy="12" r="9" />
                </svg>
            );
    }
}
