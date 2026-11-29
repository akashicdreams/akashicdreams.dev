'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import type { MobileAppProject } from '@/lib/portfolio';

interface MobileAppShowcaseProps {
  items: MobileAppProject[];
}

export function MobileAppShowcase({ items }: MobileAppShowcaseProps) {
  if (items.length === 0) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14">
      {items.map((project, index) => (
        <motion.div
          key={project.slug}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ delay: index * 0.1, duration: 0.6 }}
          className="group card-glow border border-[var(--border)] rounded-sm overflow-hidden hover:border-[var(--fg)] transition-all duration-500 cursor-pointer relative"
          onClick={(e) => {
            const target = e.target as HTMLElement;
            if (target.closest('a')) return;
            const url = project.website || project.github;
            if (url) window.open(url, '_blank', 'noopener,noreferrer');
          }}
        >
          {project.thumbnail && (
            <div className="aspect-video bg-[var(--border)] relative overflow-hidden">
              <Image
                src={project.thumbnail}
                alt={project.title}
                fill
                className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-transparent to-transparent opacity-60" />
            </div>
          )}

          <div className="p-8 md:p-10">
            {project.clientName && (
              <span className="text-xs tracking-[0.3em] text-[var(--muted)] font-mono font-semibold block mb-3">
                {project.clientName.toLowerCase()}
              </span>
            )}
            <h3 className="text-2xl font-bold mb-3 lowercase tracking-tight group-hover:tracking-normal transition-all duration-300">
              {project.title.toLowerCase()}
            </h3>
            <p className="text-sm text-[var(--muted)] mb-6 leading-relaxed lowercase">
              {project.description.toLowerCase()}
            </p>

            {project.stack && project.stack.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-8">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-4 py-2 border border-[var(--border)] rounded-sm lowercase font-medium text-[var(--muted)] group-hover:border-[var(--fg)] group-hover:text-[var(--fg)] transition-all duration-300"
                  >
                    {tech.toLowerCase()}
                  </span>
                ))}
              </div>
            )}

            {(project.playStore || project.appStore) && (
              <div className="flex flex-wrap gap-3 pt-6">
                {project.playStore && (
                  <a
                    href={project.playStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-300 text-sm lowercase font-semibold"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.808 1.626L15.1 12l2.598-2.491zM5.864 2.658L16.802 8.99l-2.303 2.303-8.635-8.635z" />
                    </svg>
                    google play
                  </a>
                )}
                {project.appStore && (
                  <a
                    href={project.appStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-300 text-sm lowercase font-semibold"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                    </svg>
                    app store
                  </a>
                )}
              </div>
            )}

            <div className="flex gap-6 pt-6 border-t border-[var(--border)]">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs tracking-wider hover:text-[var(--fg)] text-[var(--muted)] transition-colors lowercase font-semibold"
                  onClick={(e) => e.stopPropagation()}
                >
                  github →
                </a>
              )}
              {project.website && (
                <a
                  href={project.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs tracking-wider hover:text-[var(--fg)] text-[var(--muted)] transition-colors lowercase font-semibold"
                  onClick={(e) => e.stopPropagation()}
                >
                  website →
                </a>
              )}
            </div>
          </div>

          <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[var(--fg)] scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
        </motion.div>
      ))}
    </div>
  );
}
