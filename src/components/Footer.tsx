import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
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
    <footer
      id="contact"
      className="bg-[#FEF9C3]/80 backdrop-blur-md border-t border-[#EAB308]/35 scroll-mt-16 mt-8"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#EAB308]/30 items-start">
          <div className="md:col-span-6 min-w-0">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#1D4ED8] mb-2">
              05 // Direct Contact
            </p>
            <h2 className="text-2xl font-bold text-[#0F172A] tracking-[-0.025em] mb-2">
              {PROFILE.name}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#1E293B] max-w-md mb-5">
              AI &amp; Backend Engineering internships starting Jan 2027 • {PROFILE.location}.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center min-h-[44px] px-4 py-2 bg-[#0F172A] hover:bg-[#1D4ED8] text-white text-xs font-mono font-semibold rounded-xl transition-colors duration-200 break-all"
              >
                {PROFILE.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 bg-white/85 hover:bg-white text-[#0F172A] text-xs font-mono font-medium border border-[#CA8A04]/40 rounded-xl transition-colors duration-200 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#1D4ED8]" />
                    <span className="text-[#1D4ED8]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#1E293B]" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="md:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 font-mono text-xs">
            <div className="space-y-2.5 min-w-0">
              <div className="uppercase tracking-wider text-[#334155]">Direct</div>
              <div className="flex flex-col gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-[#1D4ED8] hover:text-[#0F172A] font-medium transition-colors duration-200 break-all"
                >
                  {PROFILE.email}
                </a>
                <a
                  href="tel:+918307888812"
                  className="text-[#0F172A] hover:text-[#1D4ED8] font-medium transition-colors duration-200"
                >
                  {PROFILE.phone}
                </a>
              </div>
            </div>

            <div className="space-y-2.5 min-w-0">
              <div className="uppercase tracking-wider text-[#334155]">Links</div>
              <div className="flex flex-col gap-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1D4ED8] hover:text-[#0F172A] font-medium transition-colors duration-200"
                >
                  GitHub ↗
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1D4ED8] hover:text-[#0F172A] font-medium transition-colors duration-200"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0F172A] hover:text-[#1D4ED8] font-semibold transition-colors duration-200"
                >
                  Resume ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-mono text-xs text-[#1E293B]">
          <span>© 2026 {PROFILE.name}</span>
          <span>Faridabad, India • B.Tech CSE &apos;28 (MRIIRS)</span>
        </div>
      </div>
    </footer>
  );
}
