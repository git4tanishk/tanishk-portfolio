import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { BrandIcon } from './BrandIcon';
import { ProjectDrawer } from './ProjectDrawer';

const EASE_STUDIO = [0.22, 1, 0.36, 1] as const;

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 scroll-mt-16"
    >
      <motion.div
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.45, ease: EASE_STUDIO }}
      >
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#1D4ED8] mb-2">
            03 // Featured Projects
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-[-0.025em]">
            Production Systems &amp; Research
          </h2>
        </div>
        <p className="font-mono text-xs text-[#334155] uppercase tracking-wider">
          4 Deployed Systems • Inspect Architecture Specs
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {PROJECTS.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: 0.45,
              delay: idx * 0.04,
              ease: EASE_STUDIO,
            }}
            className="bg-[#FEF9C3]/80 backdrop-blur-md border border-[#EAB308]/35 hover:border-[#1D4ED8]/50 rounded-2xl p-5 sm:p-7 shadow-[0_2px_12px_rgba(161,98,7,0.06)] flex flex-col justify-between transition-colors duration-200 min-w-0"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3.5">
                <span className="font-mono text-xs font-bold tracking-wider text-[#1D4ED8]">
                  PROJECT // {project.index}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 min-h-[36px] font-mono text-[11px] font-medium uppercase tracking-wider px-2.5 py-1 rounded-lg bg-white/85 text-[#0F172A] border border-[#E5DEC0] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors duration-200 cursor-pointer"
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Architecture</span>
                </button>
              </div>

              <h3 className="text-xl font-bold text-[#0F172A] tracking-[-0.02em] leading-snug mb-3 break-words">
                {project.title}
              </h3>

              {/* Cobalt Blue Metric Pill */}
              <div className="mb-4 px-3 py-1.5 rounded-lg bg-[#DBEAFE] text-[#1E40AF] border border-[#93C5FD] font-mono text-xs font-medium break-words">
                {project.metricHighlight}
              </div>

              <p className="text-sm sm:text-[15px] text-[#1E293B] leading-[1.6] mb-5 break-words">
                {project.summary}
              </p>
            </div>

            <div>
              {/* Mini Logo Stack Pills */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.stack.map((tech) => (
                  <span
                    key={tech.label}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] bg-white/85 text-[#0F172A] border border-[#E5DEC0] rounded-lg"
                  >
                    <BrandIcon id={tech.icon} className="w-3.5 h-3.5 shrink-0" />
                    <span>{tech.label}</span>
                  </span>
                ))}
              </div>

              {/* Action Row */}
              <div className="pt-4 border-t border-[#EAB308]/30 flex flex-wrap items-center gap-2.5">
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-mono uppercase tracking-wider font-semibold rounded-xl transition-colors duration-200"
                >
                  <span>Live Demo</span>
                  <span aria-hidden="true">↗</span>
                </a>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-mono uppercase tracking-wider font-semibold rounded-xl transition-colors duration-200"
                >
                  <span>GitHub</span>
                  <span aria-hidden="true">↗</span>
                </a>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="ml-auto min-h-[44px] px-2 font-mono text-xs font-semibold text-[#1D4ED8] hover:text-[#0F172A] transition-colors duration-200 cursor-pointer"
                >
                  Architecture →
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
