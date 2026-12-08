import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const EASE_STUDIO = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE_STUDIO }}
        className="bg-[#FEF9C3]/80 backdrop-blur-md border border-[#EAB308]/35 rounded-2xl p-6 sm:p-10 md:p-12 shadow-[0_2px_12px_rgba(161,98,7,0.06)]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col items-start min-w-0">
            <p className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.07em] text-[#1D4ED8] mb-3.5 break-words">
              {PROFILE.eyebrow}
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0F172A] leading-[1.08] tracking-[-0.03em] mb-3">
              {PROFILE.name}
            </h1>

            <p className="text-lg sm:text-xl lg:text-2xl font-semibold text-[#1D4ED8] leading-snug mb-4 max-w-xl">
              {PROFILE.subheadline}
            </p>

            <p className="text-sm sm:text-base text-[#1E293B] leading-[1.65] max-w-xl mb-7">
              {PROFILE.bio}
            </p>

            {/* Primary Action Row */}
            <div className="flex flex-wrap items-center gap-3 w-full">
              <a
                href="#projects"
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 bg-[#0F172A] hover:bg-[#1D4ED8] text-white text-sm font-semibold rounded-xl transition-colors duration-200"
              >
                View Projects
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2.5 bg-[#FEF08A]/75 border border-[#CA8A04]/45 text-[#0F172A] hover:bg-[#FEF08A] text-sm font-medium rounded-xl transition-colors duration-200"
              >
                <span>GitHub</span>
                <span className="font-mono text-xs text-[#1D4ED8]" aria-hidden="true">
                  ↗
                </span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2.5 bg-[#FEF08A]/75 border border-[#CA8A04]/45 text-[#0F172A] hover:bg-[#FEF08A] text-sm font-medium rounded-xl transition-colors duration-200"
              >
                <span>LinkedIn</span>
                <span className="font-mono text-xs text-[#1D4ED8]" aria-hidden="true">
                  ↗
                </span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={`Copy email address ${PROFILE.email}`}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 bg-[#FEF08A]/75 border border-[#CA8A04]/45 text-[#0F172A] hover:bg-[#FEF08A] text-sm font-medium rounded-xl transition-colors duration-200 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#1D4ED8]" strokeWidth={2.2} />
                    <span className="font-mono text-xs uppercase tracking-wider text-[#1D4ED8]">
                      Copied
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#1E293B]" strokeWidth={2} />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Clean Studio Portrait Card */}
          <div className="lg:col-span-5 w-full max-w-[280px] sm:max-w-xs mx-auto lg:max-w-none">
            <figure className="bg-white/85 backdrop-blur-md p-2.5 rounded-xl border border-[#CA8A04]/40 shadow-[0_2px_12px_rgba(161,98,7,0.06)]">
              <img
                src={PROFILE.photoPath}
                alt="Portrait of Tanishk Sharma"
                className="w-full aspect-[4/5] object-cover object-top rounded-lg block"
              />
              <figcaption className="mt-2.5 px-2.5 py-2 rounded-lg bg-[#FEF9C3]/80 border border-[#EAB308]/35 flex flex-wrap items-center justify-between gap-1.5 font-mono text-[11px] sm:text-xs text-[#0F172A]">
                <span>{PROFILE.badgeCaption}</span>
                <span className="text-[#1D4ED8] font-semibold">CGPA 8.08</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
