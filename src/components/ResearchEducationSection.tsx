import { motion } from 'framer-motion';
import { CERTIFICATIONS, EDUCATION, PUBLICATION } from '../data/portfolio';

const EASE_STUDIO = [0.22, 1, 0.36, 1] as const;

export function ResearchEducationSection() {
  return (
    <section
      id="research"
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
            04 // Credentials
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-[-0.025em]">
            Education, Research &amp; Certifications
          </h2>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Education & Publication */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45, ease: EASE_STUDIO }}
          className="lg:col-span-7 space-y-4 min-w-0"
        >
          <div className="bg-white/85 backdrop-blur-md border border-[#E5E0C8] rounded-2xl p-5 sm:p-6 shadow-[0_2px_12px_rgba(161,98,7,0.04)]">
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#1D4ED8] mb-2">
              Education
            </div>
            <p className="text-sm sm:text-base font-semibold text-[#0F172A] leading-relaxed break-words">
              {EDUCATION}
            </p>
          </div>

          <div className="bg-[#FEF9C3]/80 backdrop-blur-md border border-[#EAB308]/35 rounded-2xl p-5 sm:p-6 shadow-[0_2px_12px_rgba(161,98,7,0.06)]">
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#1D4ED8] mb-2">
              Publication
            </div>
            <p className="text-sm sm:text-base font-semibold text-[#0F172A] leading-relaxed break-words">
              {PUBLICATION}
            </p>
          </div>
        </motion.div>

        {/* Right: Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45, delay: 0.04, ease: EASE_STUDIO }}
          className="lg:col-span-5 bg-white/85 backdrop-blur-md border border-[#E5E0C8] rounded-2xl p-5 sm:p-6 shadow-[0_2px_12px_rgba(161,98,7,0.04)] flex flex-col justify-between min-w-0"
        >
          <div>
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#1D4ED8] mb-4">
              Certifications
            </div>
            <ul className="space-y-4">
              {CERTIFICATIONS.map((cert, idx) => (
                <li
                  key={cert}
                  className="pb-4 border-b border-[#E5DEC0] last:border-b-0 last:pb-0 flex items-start gap-3"
                >
                  <span className="font-mono text-xs font-bold text-[#1D4ED8] mt-0.5 shrink-0">
                    0{idx + 1}
                  </span>
                  <span className="text-sm sm:text-[15px] font-medium text-[#0F172A] leading-relaxed break-words">
                    {cert}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
