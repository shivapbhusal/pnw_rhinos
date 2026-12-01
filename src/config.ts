// src/config.ts — single entry point for site settings. Every site-specific value lives here; never hardcode them in components.
import defaultOgImage from './assets/og-default.png';

export const site = {
  name: 'PNW Rhinos',
  description: 'A minimal, typography-first Astro theme.',
  url: 'https://www.inkledge.com',
  locale: 'en', // 'en' | 'ko' | 'hu' — UI strings come from src/i18n/<locale>.ts
  author: 'PNW Rhinos',
  defaultOgImage, // 1200×630. A post's heroImage takes precedence
} as const;

export const nav = {
  header: [
    { label: 'About', href: '/about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Players', href: '/players' },
    { label: 'Contact', href: '/contact' },
  ],
  social: [
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/p/Everest-Warriors-61557209922474/',
      icon: 'lucide:facebook',
    },
    {
      label: 'YouTube',
      href: 'https://www.youtube.com/@EverestWarriors',
      icon: 'lucide:youtube',
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/everest_warriors2024/',
      icon: 'lucide:instagram',
    },
    // Icons are Lucide names (https://lucide.dev/icons), e.g. { label: 'Mastodon', href: '…', icon: 'lucide:at-sign' }
  ],
} as const;

export const seo = {
  titleTemplate: '%s · PNW Rhinos',
  twitterHandle: '',
  jsonLd: { type: 'Organization' as 'Person' | 'Organization', name: site.author },
};

export const blog = {
  postsPerPage: 10,
  dropCap: true,
};

// Forms post to static-friendly services. With an empty value the form still renders but won't submit.
export const forms = {
  web3formsKey: 'fe5fa97f-ef81-4c85-9a1d-9c4b8a1d88a7', // /contact — access key from https://web3forms.com
  newsletter: {
    action: '', // subscribe URL that accepts a single `email` field
  },
};

export const analytics = {
  provider: null as null | 'plausible' | 'ga4' | 'umami',
  id: '',
  // Self-hosted Plausible or Umami: the origin serving the script, no trailing slash.
  // Empty means the hosted service. GA4 ignores it.
  host: '',
};
