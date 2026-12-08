import { motion } from 'framer-motion';
import { ROADMAP_MILESTONES } from '../data/portfolio';

const EASE_STUDIO = [0.22, 1, 0.36, 1] as const;

export function RoadmapSection() {
  return (
    <section
      id="roadmap"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 scroll-mt-16"
    >
      <motion.div
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.45, ease: EASE_STUDIO }}
      >
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#1D4ED8] mb-2">
            02 // Journey
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-[-0.025em]">
            Engineering Roadmap
          </h2>
        </div>
        <p className="font-mono text-xs text-[#334155] uppercase tracking-wider">
          2024 – Jan 2027 • Academic &amp; Systems Progression
        </p>
      </motion.div>

      <div className="relative">
        {/* Crisp 2px solid Cobalt Blue vertical line */}
        <div
          className="absolute left-4 md:left-1/2 top-2 bottom-2 w-[2px] -translate-x-1/2 bg-[#1D4ED8]"
          aria-hidden="true"
        />

        <div className="space-y-8 md:space-y-10">
          {ROADMAP_MILESTONES.map((item, idx) => {
            const isLeftDesktop = idx % 2 === 0;
            return (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: idx * 0.04, ease: EASE_STUDIO }}
                className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center"
              >
                {/* Clean white-and-blue circular milestone marker */}
                <div
                  className="absolute left-4 md:left-1/2 top-7 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 z-10 w-4 h-4 rounded-full border-2 border-[#1D4ED8] bg-[#FEFCE8]"
                  aria-hidden="true"
                />

                <div
                  className={`pl-10 md:pl-0 min-w-0 ${
                    isLeftDesktop ? 'md:col-start-1 md:pr-6' : 'md:col-start-2 md:pl-6'
                  }`}
                >
                  <div className="bg-[#FEF9C3]/80 backdrop-blur-md border border-[#EAB308]/35 rounded-2xl p-5 sm:p-6 shadow-[0_2px_12px_rgba(161,98,7,0.06)]">
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                        {item.year}
                      </span>
                      {item.isTarget && (
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-[#DBEAFE] text-[#1E40AF] border border-[#93C5FD]">
                          Target
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg font-bold text-[#0F172A] mb-2 leading-snug break-words">
                      {item.title}
                    </h3>

                    <p className="text-sm sm:text-[15px] text-[#1E293B] leading-[1.6] break-words">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
