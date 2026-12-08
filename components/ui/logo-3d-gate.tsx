'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useEffect, useState } from 'react';

/** three.js is only fetched once this resolves true, so phones never pay for it. */
const Logo3D = dynamic(() => import('@/components/ui/logo-3d'), {
    ssr: false,
    loading: () => null,
});

interface Logo3DGateProps {
    /** the svg to extrude */
    src: string;
    /** flat fallback shown on phones, on reduced motion, and while loading */
    fallbackSrc: string;
    color?: string;
    accent?: string;
    className?: string;
}

export function Logo3DGate({
    src,
    fallbackSrc,
    color,
    accent,
    className,
}: Logo3DGateProps) {
    const [enabled, setEnabled] = useState(false);

    useEffect(() => {
        const finePointer = window.matchMedia('(pointer: fine)');
        const wideEnough = window.matchMedia('(min-width: 1024px)');
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

        const evaluate = () =>
            setEnabled(finePointer.matches && wideEnough.matches && !reducedMotion.matches);

        evaluate();
        const targets = [finePointer, wideEnough, reducedMotion];
        targets.forEach((m) => m.addEventListener('change', evaluate));
        return () => targets.forEach((m) => m.removeEventListener('change', evaluate));
    }, []);

    if (!enabled) {
        return (
            <div className={className}>
                <Image src={fallbackSrc} alt="" fill className="object-contain" priority />
            </div>
        );
    }

    return <Logo3D src={src} color={color} accent={accent} className={className} />;
}
