import * as React from 'react';
import type { SocialChannel } from '@/lib/social';

/**
 * Inline SVG icons for each social platform. Kept lightweight (no extra deps).
 * Replace the path of a platform here if you want a custom glyph.
 */
export function SocialIcon({
  platform,
  className = '',
}: {
  platform: SocialChannel['platform'];
  className?: string;
}) {
  const common = {
    className,
    viewBox: '0 0 24 24',
    fill: 'currentColor',
    xmlns: 'http://www.w3.org/2000/svg',
    'aria-hidden': true as const,
  };

  switch (platform) {
    case 'xhs':
      return (
        <svg {...common}>
          <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm-3.2 6.4a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4zm6.4 0a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4zM12 12.6c2.3 0 4.2 1.4 4.5 3.2.1.5-.3 1-.8 1h-7.4c-.5 0-.9-.5-.8-1 .3-1.8 2.2-3.2 4.5-3.2z" />
        </svg>
      );
    case 'douyin':
      return (
        <svg {...common}>
          <path d="M16 3c.3 2 1.6 3.6 3.5 3.9v3.1c-1.3 0-2.5-.4-3.5-1v5.8a5.7 5.7 0 11-5.7-5.7c.3 0 .6 0 .9.1v3.2a2.6 2.6 0 102 2.5V3H16z" />
        </svg>
      );
    case 'wechat-oa':
    case 'wechat-channels':
      return (
        <svg {...common}>
          <path d="M8.7 4C4.9 4 2 6.6 2 9.8c0 1.8 1 3.4 2.6 4.5L4 17l3-1.6c.5.1 1 .2 1.6.2h.5a5 5 0 01-.2-1.4c0-3.2 3-5.7 6.7-5.7h.6C15.5 5.7 12.4 4 8.7 4zm-2.4 3.2a.9.9 0 110 1.8.9.9 0 010-1.8zm4.8 0a.9.9 0 110 1.8.9.9 0 010-1.8zm4.4 3.3c-3 0-5.5 2-5.5 4.6 0 2.5 2.5 4.6 5.5 4.6.5 0 1-.1 1.4-.2l2.3 1.2-.5-2c1.2-.9 2-2.2 2-3.6 0-2.6-2.5-4.6-5.5-4.6zm-1.8 2.4a.7.7 0 110 1.4.7.7 0 010-1.4zm3.6 0a.7.7 0 110 1.4.7.7 0 010-1.4z" />
        </svg>
      );
    case 'bilibili':
      return (
        <svg {...common}>
          <path d="M17 3l-2.5 2.5h-5L7 3 5.5 4.5 7 6H5a3 3 0 00-3 3v8a3 3 0 003 3h14a3 3 0 003-3V9a3 3 0 00-3-3h-2l1.5-1.5L17 3zM8 11a1.2 1.2 0 110 2.4A1.2 1.2 0 018 11zm8 0a1.2 1.2 0 110 2.4A1.2 1.2 0 0116 11z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg {...common}>
          <path d="M12 2c2.7 0 3 0 4.1.1 1 0 1.7.2 2.3.5.6.2 1.1.5 1.6 1s.8 1 1 1.6c.3.6.5 1.3.5 2.3.1 1.1.1 1.4.1 4.1s0 3-.1 4.1c0 1-.2 1.7-.5 2.3-.2.6-.5 1.1-1 1.6s-1 .8-1.6 1c-.6.3-1.3.5-2.3.5-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-1 0-1.7-.2-2.3-.5-.6-.2-1.1-.5-1.6-1s-.8-1-1-1.6c-.3-.6-.5-1.3-.5-2.3C2 15 2 14.7 2 12s0-3 .1-4.1c0-1 .2-1.7.5-2.3.2-.6.5-1.1 1-1.6s1-.8 1.6-1c.6-.3 1.3-.5 2.3-.5C9 2 9.3 2 12 2zm0 5a5 5 0 100 10 5 5 0 000-10zm0 8.2a3.2 3.2 0 110-6.4 3.2 3.2 0 010 6.4zm5.2-8.4a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg {...common}>
          <path d="M22 12a10 10 0 10-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0022 12z" />
        </svg>
      );
    case 'reading-club':
      return (
        <svg {...common}>
          <path d="M4 4h7a3 3 0 013 3v13a2 2 0 00-2-2H4V4zm9 1h6a1 1 0 011 1v12h-6a2 2 0 00-1 .3V7a1 1 0 011-1z" />
        </svg>
      );
    case 'think-tank':
      return (
        <svg {...common}>
          <path d="M12 2a7 7 0 00-4 12.7V17a2 2 0 002 2h4a2 2 0 002-2v-2.3A7 7 0 0012 2zm-2 19a1 1 0 001 1h2a1 1 0 001-1v-1h-4v1z" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
        </svg>
      );
  }
}
