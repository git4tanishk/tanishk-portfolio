import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { BrandIcon } from './BrandIcon';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const EASE_STUDIO = [0.22, 1, 0.36, 1] as const;

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-[#0F172A]/25 backdrop-blur-xs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />

          {/* Light Yellow-Glass Architecture Drawer */}
          <motion.aside
            className="relative z-10 w-full sm:max-w-lg bg-[#FEFCE8] border-l border-[#EAB308]/35 h-full overflow-y-auto flex flex-col justify-between shadow-[0_8px_32px_rgba(15,23,42,0.14)]"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.25, ease: EASE_STUDIO }}
          >
            <div>
              {/* Sticky Top Drawer Header with 44x44px close target */}
              <div className="sticky top-0 z-10 bg-[#FEFCE8]/95 backdrop-blur-md border-b border-[#E5DEC0] px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-[#DBEAFE] text-[#1E40AF] border border-[#93C5FD] shrink-0">
                    SPEC // {project.index}
                  </span>
                  <span className="text-xs font-mono uppercase tracking-wider text-[#334155] truncate">
                    System Architecture
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close architecture preview"
                  className="inline-flex items-center justify-center w-11 h-11 text-[#0F172A] bg-white/85 border border-[#E5DEC0] hover:border-[#1D4ED8] rounded-xl transition-colors duration-200 shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 sm:p-7 space-y-6">
                {/* Title & Metric */}
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1D4ED8] mb-1.5">
                    {project.subtitle}
                  </p>
                  <h3
                    id="drawer-project-title"
                    className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-[-0.025em] mb-4 break-words"
                  >
                    {project.title}
                  </h3>
                  <div className="px-3.5 py-2 rounded-xl bg-[#DBEAFE] text-[#1E40AF] border border-[#93C5FD] font-mono text-xs font-medium break-words">
                    {project.metricHighlight}
                  </div>
                </div>

                {/* Problem / Architecture / Verification Cards */}
                <div className="space-y-4">
                  <div className="bg-white/85 backdrop-blur-sm border border-[#E5DEC0] rounded-xl p-4">
                    <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8] mb-1.5">
                      Problem
                    </div>
                    <p className="text-sm text-[#0F172A] leading-relaxed break-words">
                      {project.architecture.problem}
                    </p>
                  </div>

                  <div className="bg-[#FEF9C3]/80 backdrop-blur-md border border-[#EAB308]/35 rounded-xl p-4">
                    <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8] mb-1.5">
                      Architecture
                    </div>
                    <p className="text-sm text-[#0F172A] font-medium leading-relaxed break-words">
                      {project.architecture.pipeline}
                    </p>
                  </div>

                  <div className="bg-white/85 backdrop-blur-sm border border-[#E5DEC0] rounded-xl p-4">
                    <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8] mb-1.5">
                      Verification
                    </div>
                    <p className="text-sm text-[#0F172A] leading-relaxed break-words">
                      {project.architecture.verification}
                    </p>
                  </div>
                </div>

                {/* Stack */}
                <div>
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#334155] mb-3">
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech.label}
                        className="inline-flex items-center gap-2 px-3 py-1.5 font-mono text-xs bg-white/85 text-[#0F172A] border border-[#E5DEC0] rounded-xl"
                      >
                        <BrandIcon id={tech.icon} className="w-4 h-4 shrink-0" />
                        <span>{tech.label}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Bottom Actions */}
            <div className="sticky bottom-0 bg-[#FEFCE8]/95 backdrop-blur-md border-t border-[#E5DEC0] px-4 sm:px-6 py-3.5 flex items-center gap-3">
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-mono uppercase tracking-wider font-semibold rounded-xl transition-colors duration-200"
              >
                <span>Live Demo</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-mono uppercase tracking-wider font-semibold rounded-xl transition-colors duration-200"
              >
                <span>GitHub</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
