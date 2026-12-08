import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'Skills', href: '#skills' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FEFCE8]/95 backdrop-blur-md border-b border-[#E5DEC0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#"
          className="text-[#0F172A] font-display text-lg font-bold tracking-tight hover:text-[#1D4ED8] transition-colors duration-200"
        >
          {PROFILE.name}
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
          <div className="flex items-center gap-6">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#1E293B] hover:text-[#1D4ED8] transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </div>

          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-mono uppercase tracking-wider font-semibold text-white bg-[#0F172A] hover:bg-[#1D4ED8] rounded-md transition-colors duration-200"
          >
            <span>Resume</span>
            <span aria-hidden="true">↗</span>
          </a>
        </nav>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#FEF9C3]/80 border border-[#EAB308]/40 text-[#0F172A] hover:border-[#1D4ED8] transition-colors duration-200 cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden bg-[#FEFCE8]/95 backdrop-blur-md border-b border-[#E5DEC0] px-4 py-3 space-y-1"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center min-h-[44px] px-3 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-[#FEF9C3]/80 hover:text-[#1D4ED8] transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-2 flex items-center justify-center gap-1.5 min-h-[44px] px-4 text-xs font-mono uppercase tracking-wider font-semibold text-white bg-[#0F172A] hover:bg-[#1D4ED8] rounded-lg transition-colors duration-200"
          >
            <span>Resume</span>
            <span aria-hidden="true">↗</span>
          </a>
        </nav>
      )}
    </header>
  );
}
