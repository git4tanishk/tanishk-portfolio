import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolio';
import { BrandIcon } from './BrandIcon';

const EASE_STUDIO = [0.22, 1, 0.36, 1] as const;

export function SkillsSection() {
  return (
    <section
      id="skills"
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
            01 // Technical Stack
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-[-0.025em]">
            Core Engineering &amp; AI Capabilities
          </h2>
        </div>
        <p className="font-mono text-xs text-[#334155] uppercase tracking-wider">
          20 Technologies • Production &amp; Research
        </p>
      </motion.div>

      <div className="space-y-6">
        {SKILL_CATEGORIES.map((category, catIdx) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, delay: catIdx * 0.04, ease: EASE_STUDIO }}
            className="bg-[#FEF9C3]/80 backdrop-blur-md border border-[#EAB308]/35 rounded-2xl p-5 sm:p-6 shadow-[0_2px_12px_rgba(161,98,7,0.06)]"
          >
            <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#EAB308]/25">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-bold text-[#1D4ED8]">
                  {category.code}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-[#0F172A]">
                  {category.title}
                </h3>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#334155]">
                {category.items.length} Tools
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {category.items.map((skill) => (
                <div
                  key={skill.name}
                  className="flex items-center gap-2.5 sm:gap-3 bg-white/85 backdrop-blur-sm border border-[#E5DEC0] hover:border-[#1D4ED8] rounded-xl p-3 sm:p-3.5 transition-colors duration-200 min-w-0"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#FEFCE8] border border-[#E5DEC0] flex items-center justify-center shrink-0">
                    <BrandIcon id={skill.icon} className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-semibold text-[#0F172A] break-words leading-tight">
                      {skill.name}
                    </div>
                    <div className="font-mono text-[10px] sm:text-[11px] text-[#334155] break-words leading-snug mt-0.5">
                      {skill.subtitle}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
