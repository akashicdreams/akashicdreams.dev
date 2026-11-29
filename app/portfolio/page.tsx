import { Metadata } from 'next';
import { getAllClientsWithPortfolio } from '@/lib/portfolio';
import { PortfolioGrid } from '@/components/portfolio/portfolio-grid';

export const metadata: Metadata = {
    title: 'portofoliu',
    description: 'proiectele noastre: site-uri, aplicații mobile, identitate vizuală și social media pentru afaceri din bistrița-năsăud și cluj.',
};

export default function PortfolioPage() {
    const clients = getAllClientsWithPortfolio();

    return <PortfolioGrid clients={clients} />;
}
