import type { Lang } from '@/i18n'

/**
 * Small inline-SVG country flags for the language switcher. Inline SVG (not
 * emoji) because flag emoji don't render on Windows and several browsers.
 * English → Union Jack, vi → Vietnam, ko → South Korea, ja → Japan.
 * All share a 30×20 viewBox; sizing/rounding/border come from the `.flag` class.
 */
export function FlagIcon({ code }: { code: Lang }) {
  switch (code) {
    case 'vi':
      return (
        <svg className="flag" viewBox="0 0 30 20" aria-hidden="true">
          <rect width="30" height="20" fill="#DA251D" />
          <polygon
            fill="#FF0"
            points="15,4 16.41,8.06 20.71,8.15 17.28,10.74 18.53,14.85 15,12.4 11.47,14.85 12.72,10.74 9.29,8.15 13.59,8.06"
          />
        </svg>
      )
    case 'ja':
      return (
        <svg className="flag" viewBox="0 0 30 20" aria-hidden="true">
          <rect width="30" height="20" fill="#fff" />
          <circle cx="15" cy="10" r="6" fill="#BC002D" />
        </svg>
      )
    case 'ko':
      return (
        <svg className="flag" viewBox="0 0 30 20" aria-hidden="true">
          <rect width="30" height="20" fill="#fff" />
          <circle cx="15" cy="10" r="5" fill="#003478" />
          <path
            fill="#CD2E3A"
            d="M15,5 A5,5 0 0,1 15,15 A2.5,2.5 0 0,0 15,10 A2.5,2.5 0 0,1 15,5 Z"
          />
          <g fill="#000">
            {/* Geon ☰ (top-left): solid, solid, solid */}
            <g transform="translate(7,5) rotate(-45)">
              <rect x="-2.5" y="-1.8" width="5" height="0.85" rx="0.25" />
              <rect x="-2.5" y="-0.4" width="5" height="0.85" rx="0.25" />
              <rect x="-2.5" y="1" width="5" height="0.85" rx="0.25" />
            </g>
            {/* Gam ☵ (top-right): broken, solid, broken */}
            <g transform="translate(23,5) rotate(45)">
              <rect x="-2.5" y="-1.8" width="2" height="0.85" rx="0.25" />
              <rect x="0.5" y="-1.8" width="2" height="0.85" rx="0.25" />
              <rect x="-2.5" y="-0.4" width="5" height="0.85" rx="0.25" />
              <rect x="-2.5" y="1" width="2" height="0.85" rx="0.25" />
              <rect x="0.5" y="1" width="2" height="0.85" rx="0.25" />
            </g>
            {/* Ri ☲ (bottom-left): solid, broken, solid */}
            <g transform="translate(7,15) rotate(-135)">
              <rect x="-2.5" y="-1.8" width="5" height="0.85" rx="0.25" />
              <rect x="-2.5" y="-0.4" width="2" height="0.85" rx="0.25" />
              <rect x="0.5" y="-0.4" width="2" height="0.85" rx="0.25" />
              <rect x="-2.5" y="1" width="5" height="0.85" rx="0.25" />
            </g>
            {/* Gon ☷ (bottom-right): broken, broken, broken */}
            <g transform="translate(23,15) rotate(135)">
              <rect x="-2.5" y="-1.8" width="2" height="0.85" rx="0.25" />
              <rect x="0.5" y="-1.8" width="2" height="0.85" rx="0.25" />
              <rect x="-2.5" y="-0.4" width="2" height="0.85" rx="0.25" />
              <rect x="0.5" y="-0.4" width="2" height="0.85" rx="0.25" />
              <rect x="-2.5" y="1" width="2" height="0.85" rx="0.25" />
              <rect x="0.5" y="1" width="2" height="0.85" rx="0.25" />
            </g>
          </g>
        </svg>
      )
    case 'en':
    default:
      return (
        <svg className="flag" viewBox="0 0 30 20" aria-hidden="true">
          <rect width="30" height="20" fill="#012169" />
          <path d="M0,0 L30,20 M30,0 L0,20" stroke="#fff" strokeWidth="4" />
          <path d="M0,0 L30,20 M30,0 L0,20" stroke="#C8102E" strokeWidth="1.6" />
          <path d="M15,0 V20 M0,10 H30" stroke="#fff" strokeWidth="5" />
          <path d="M15,0 V20 M0,10 H30" stroke="#C8102E" strokeWidth="3" />
        </svg>
      )
  }
}
