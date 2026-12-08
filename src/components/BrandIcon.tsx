import type { BrandIconId } from '../data/portfolio';

interface BrandIconProps {
  id: BrandIconId;
  className?: string;
}

export function BrandIcon({ id, className = 'w-7 h-7' }: BrandIconProps) {
  switch (id) {
    case 'python':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            fill="#3776AB"
            d="M15.885 2.1c-6.866 0-6.437 2.976-6.437 2.976l.008 3.084h6.555v.926H6.866S2 8.532 2 15.654c0 7.122 4.242 6.87 4.242 6.87h2.532v-3.304s-.137-4.242 4.175-4.242h6.494s4.041.065 4.041-3.906V6.006s.614-3.906-7.599-3.906zm-3.61 2.256a1.18 1.18 0 1 1 0 2.36 1.18 1.18 0 0 1 0-2.36z"
          />
          <path
            fill="#FFD43B"
            d="M16.115 29.9c6.866 0 6.437-2.976 6.437-2.976l-.008-3.084h-6.555v-.926h9.145S30 23.468 30 16.346c0-7.122-4.242-6.87-4.242-6.87h-2.532v3.304s.137 4.242-4.175 4.242h-6.494s-4.041-.065-4.041 3.906v5.066s-.614 3.906 7.599 3.906zm3.61-2.256a1.18 1.18 0 1 1 0-2.36 1.18 1.18 0 0 1 0 2.36z"
          />
        </svg>
      );

    case 'cpp':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            fill="#00599C"
            d="M28.6 9.5a2 2 0 0 0-1-1.7L17 1.7a2 2 0 0 0-2 0L4.4 7.8a2 2 0 0 0-1 1.7v13a2 2 0 0 0 1 1.7L15 30.3a2 2 0 0 0 2 0l10.6-6.1a2 2 0 0 0 1-1.7z"
          />
          <path
            fill="#004482"
            d="M16 16v14.5a2 2 0 0 0 1-.2l10.6-6.1a2 2 0 0 0 1-1.7v-13c0-.3-.1-.6-.2-.9z"
          />
          <path
            fill="#659AD2"
            d="M28.4 8.6 16 16 3.6 8.6a2 2 0 0 1 .8-.8L15 1.7a2 2 0 0 1 2 0l10.6 6.1c.3.2.6.5.8.8z"
          />
          <path
            fill="#FFFFFF"
            d="M14.2 21.1a5.4 5.4 0 1 1 0-10.2l-1.5 2.5a2.6 2.6 0 1 0 0 5.2zm5.6-6.2h1.5v-1.5h1.3v1.5h1.5v1.3h-1.5v1.5h-1.3v-1.5h-1.5zm5 0h1.5v-1.5h1.3v1.5h1.5v1.3h-1.5v1.5h-1.3v-1.5h-1.5z"
          />
        </svg>
      );

    case 'sql':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <ellipse cx="16" cy="7.5" rx="10.5" ry="4" fill="#38BDF8" />
          <path
            fill="#0284C7"
            d="M5.5 7.5v5.5c0 2.2 4.7 4 10.5 4s10.5-1.8 10.5-4V7.5c0 2.2-4.7 4-10.5 4S5.5 9.7 5.5 7.5z"
          />
          <path
            fill="#0369A1"
            d="M5.5 13v5.5c0 2.2 4.7 4 10.5 4s10.5-1.8 10.5-4V13c0 2.2-4.7 4-10.5 4S5.5 15.2 5.5 13z"
          />
          <path
            fill="#2563EB"
            d="M5.5 18.5V24c0 2.2 4.7 4 10.5 4s10.5-1.8 10.5-4v-5.5c0 2.2-4.7 4-10.5 4s-10.5-1.8-10.5-4z"
          />
          <ellipse cx="16" cy="7.5" rx="7" ry="2.2" fill="#BAE6FD" opacity="0.55" />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="4" fill="#FACC15" />
          <path
            fill="#0F172A"
            d="M17.5 22.8c.5.9 1.2 1.6 2.5 1.6 1.1 0 1.8-.5 1.8-1.3 0-.9-.7-1.2-1.9-1.7l-.7-.3c-1.9-.8-3.1-1.8-3.1-3.9 0-1.9 1.5-3.4 3.8-3.4 1.6 0 2.8.6 3.7 2.1l-2 1.3c-.4-.8-.9-1.1-1.7-1.1-.8 0-1.3.5-1.3 1.1 0 .8.5 1.1 1.6 1.6l.7.3c2.2.9 3.5 1.9 3.5 4.1 0 2.3-1.8 3.6-4.3 3.6-2.4 0-4-1.1-4.7-2.6zm-8.4.3c.4.7.8 1.3 1.7 1.3.9 0 1.4-.3 1.4-1.7v-9h2.6v9.1c0 2.7-1.6 4-3.9 4-2.1 0-3.3-1.1-3.9-2.4z"
          />
        </svg>
      );

    case 'langgraph':
    case 'langchain':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            d="M8 9.5 16 6l8 3.5M8 9.5l8 6.5m8-6.5-8 6.5m0 0v9.5M8 22l8 3.5 8-3.5"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="6" r="2.6" fill="#FACC15" />
          <circle cx="8" cy="9.5" r="2.6" fill="#38BDF8" />
          <circle cx="24" cy="9.5" r="2.6" fill="#38BDF8" />
          <circle cx="16" cy="16" r="3" fill="#FACC15" />
          <circle cx="8" cy="22" r="2.3" fill="#2563EB" />
          <circle cx="24" cy="22" r="2.3" fill="#2563EB" />
          <circle cx="16" cy="25.5" r="2.6" fill="#38BDF8" />
        </svg>
      );

    case 'gemini':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="gemini-grad" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="55%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#FACC15" />
            </linearGradient>
          </defs>
          <path
            fill="url(#gemini-grad)"
            d="M16 2.5c.8 7.1 6.4 12.7 13.5 13.5-7.1.8-12.7 6.4-13.5 13.5-.8-7.1-6.4-12.7-13.5-13.5C9.6 15.2 15.2 9.6 16 2.5z"
          />
        </svg>
      );

    case 'chromadb':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="12.5" cy="12" r="6.5" fill="#FACC15" opacity="0.92" />
          <circle cx="19.5" cy="12" r="6.5" fill="#38BDF8" opacity="0.88" />
          <circle cx="16" cy="19.5" r="6.5" fill="#2563EB" opacity="0.88" />
          <circle cx="16" cy="14.8" r="2.8" fill="#0F172A" />
        </svg>
      );

    case 'pydantic':
    case 'rag':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect
            x="4"
            y="4"
            width="24"
            height="24"
            rx="6"
            fill="#0F172A"
            stroke="#1D4ED8"
            strokeWidth="1.8"
          />
          <path
            d="M10.5 11.5h11M10.5 16h7.5M10.5 20.5h5"
            stroke="#F8FAFC"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="m19 19.5 2.2 2.2 4.3-4.7"
            fill="none"
            stroke="#FACC15"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'docker':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            fill="#2496ED"
            d="M29.4 14.3c-.6-.4-2-.5-3-.3-.2-1.1-.9-2.1-1.9-2.7l-.4-.2-.3.4c-.5.7-.7 1.7-.5 2.6.1.5.4 1 .8 1.4-.6.3-1.4.4-2.1.4H3c-.2 1.8.2 3.7 1.1 5.3 1.4 2.4 3.9 3.9 7.2 3.9 6.6 0 11.6-3.1 14-8.8.9 0 2.9 0 3.9-1.9.1-.1.2-.4.2-.6z"
          />
          <g fill="#38BDF8">
            <rect x="6" y="12.5" width="3" height="2.6" rx="0.3" />
            <rect x="9.6" y="12.5" width="3" height="2.6" rx="0.3" />
            <rect x="13.2" y="12.5" width="3" height="2.6" rx="0.3" />
            <rect x="16.8" y="12.5" width="3" height="2.6" rx="0.3" />
            <rect x="9.6" y="9.3" width="3" height="2.6" rx="0.3" />
            <rect x="13.2" y="9.3" width="3" height="2.6" rx="0.3" />
            <rect x="16.8" y="9.3" width="3" height="2.6" rx="0.3" />
            <rect x="13.2" y="6.1" width="3" height="2.6" rx="0.3" />
          </g>
        </svg>
      );

    case 'kubernetes':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            fill="#326CE5"
            d="M16 2.5 27.2 8l2.6 12-7.8 9.5H10L2.2 20 4.8 8z"
          />
          <circle cx="16" cy="16.5" r="5.2" fill="none" stroke="#FFFFFF" strokeWidth="1.9" />
          <circle cx="16" cy="16.5" r="1.8" fill="#FFFFFF" />
          <path
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            d="M16 7.5v3.8m0 10.4v3.8m-7.8-12 3.3 1.9m9 5.2 3.3 1.9m-15.6 0 3.3-1.9m9-5.2 3.3-1.9"
          />
        </svg>
      );

    case 'fastapi':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#05998B" />
          <path
            fill="#FFFFFF"
            d="M17.2 6.8 9.8 17.3h5.4l-1.4 7.9 8.4-11h-5.6z"
          />
        </svg>
      );

    case 'redis':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            fill="#DC382D"
            d="m27.8 20.6-11.8 5.2-11.8-5.2v2.9l11.8 5.2 11.8-5.2z"
          />
          <path
            fill="#B91C1C"
            d="m27.8 16-11.8 5.2L4.2 16v2.9l11.8 5.2 11.8-5.2z"
          />
          <path fill="#EF4444" d="M16 6.2 27.8 11.4 16 16.6 4.2 11.4z" />
          <circle cx="16" cy="11.4" r="1.7" fill="#FACC15" />
          <polygon points="10.2,11.4 12.6,10.3 12.6,12.5" fill="#F8FAFC" />
          <rect x="19.5" y="10.3" width="2.4" height="2.2" fill="#F8FAFC" />
        </svg>
      );

    case 'streamlit':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path fill="#FF4B4B" d="M16 6.5 29 14l-4.6 10.5H7.6L3 14z" />
          <path fill="#FF7C7C" d="M16 6.5 21.8 24.5H10.2z" />
          <path fill="#FACC15" d="M16 6.5 29 14l-13 3.2z" opacity="0.85" />
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect
            x="6.5"
            y="6.5"
            width="19"
            height="19"
            rx="3.2"
            transform="rotate(45 16 16)"
            fill="#F05032"
          />
          <path
            d="M12.5 9.8 19.2 16.5M16 13.3v8.4"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle cx="16" cy="13.3" r="2" fill="#FFFFFF" />
          <circle cx="16" cy="21.5" r="2" fill="#FFFFFF" />
          <circle cx="20" cy="17.3" r="2" fill="#FFFFFF" />
        </svg>
      );

    case 'sklearn':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="12.5" cy="17.5" r="8.5" fill="#38BDF8" opacity="0.9" />
          <ellipse cx="20.5" cy="14" rx="7.5" ry="6.2" fill="#F97316" opacity="0.92" />
          <text
            x="16"
            y="19"
            textAnchor="middle"
            fill="#0F172A"
            fontSize="8"
            fontWeight="800"
            fontFamily="monospace"
          >
            sk
          </text>
        </svg>
      );

    case 'pandas':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="7.5" y="4.5" width="3.5" height="9" rx="0.8" fill="#38BDF8" />
          <rect x="7.5" y="18.5" width="3.5" height="9" rx="0.8" fill="#38BDF8" />
          <rect x="7.5" y="14.5" width="3.5" height="3" rx="0.6" fill="#FACC15" />
          <rect x="14.2" y="8.5" width="3.5" height="19" rx="0.8" fill="#150458" />
          <rect x="21" y="4.5" width="3.5" height="9" rx="0.8" fill="#38BDF8" />
          <rect x="21" y="18.5" width="3.5" height="9" rx="0.8" fill="#38BDF8" />
          <rect x="21" y="14.5" width="3.5" height="3" rx="0.6" fill="#FACC15" />
        </svg>
      );

    case 'numpy':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path fill="#4DABCF" d="M16 3 5 9.2v13.6L16 29l11-6.2V9.2z" />
          <path fill="#4D77CF" d="M16 15.8V29l11-6.2V9.2z" />
          <path
            fill="#FFFFFF"
            d="M11 20.5v-9h2.2l4.2 5.4V11.5h2.2v9h-2.1l-4.3-5.6v5.6z"
          />
        </svg>
      );

    case 'smote':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            d="M5 25V7M5 25h22"
            stroke="#94A3B8"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <rect x="8.5" y="10" width="4" height="12" rx="1" fill="#38BDF8" />
          <rect x="14.5" y="14" width="4" height="8" rx="1" fill="#2563EB" />
          <rect x="20.5" y="11.5" width="4" height="10.5" rx="1" fill="#FACC15" />
          <circle cx="22.5" cy="8.5" r="2" fill="#FACC15" />
        </svg>
      );

    case 'biopython':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            d="M10 5c0 5.5 12 5.5 12 11s-12 5.5-12 11"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M22 5c0 5.5-12 5.5-12 11s12 5.5 12 11"
            fill="none"
            stroke="#FACC15"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M11.5 8h9M11.5 24h9M13 16h6"
            stroke="#0F172A"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
      );
  }
}
