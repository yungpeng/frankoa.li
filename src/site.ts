export const SITE_NAME = 'Franko Ali';
export const SUBSTACK = 'https://roundabout.substack.com';

export const NAV = [
  { label: 'About', path: 'about/' },
  { label: 'Now', path: 'now/' },
  { label: 'Writing', path: 'writing/' },
];

export const SOCIALS = [
  { label: 'X', url: 'https://x.com/continuityerror' },
  { label: 'LinkedIn', url: 'https://linkedin.com/in/frankoali' },
  { label: 'Goodreads', url: 'https://www.goodreads.com/user/show/25113778-franko' },
  { label: 'Spotify', url: 'https://open.spotify.com/user/continuityerror' },
  { label: 'Substack', url: SUBSTACK },
];

/** Internal link that works on github.io and on the custom domain. */
export const link = (path = '') =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
