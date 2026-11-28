// Site-wide settings. Edit this file to rename the site or add your community links.

export const SITE = {
  name: 'The Pharloom Archive',
  short: 'Pharloom Archive',
  tagline: 'An unofficial Hollow Knight: Silksong fan hub',
};

// Social links are placeholders until you set a URL. Links without a URL render
// as disabled ("not set yet") instead of pointing somewhere fake.
export const SOCIAL = [
  { id: 'discord', label: 'Discord', url: '' },
  { id: 'youtube', label: 'YouTube', url: '' },
  { id: 'twitter', label: 'X / Twitter', url: '' },
  { id: 'github', label: 'GitHub', url: '' },
];

export const NAV = [
  { to: '/world', label: 'World' },
  { to: '/characters', label: 'Characters' },
  { to: '/bosses', label: 'Bosses' },
  { to: '/arsenal', label: 'Arsenal' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/news', label: 'News' },
  { to: '/about', label: 'About' },
];

export const ROLE_LABELS = {
  protagonist: 'Protagonist',
  rival: 'Rival',
  wanderer: 'Wanderer',
  merchant: 'Merchant',
  artisan: 'Artisan',
  sovereign: 'Sovereign',
};

export const TIERS = [
  { id: 'apprentice', label: 'Apprentice', pips: 1 },
  { id: 'seasoned', label: 'Seasoned', pips: 2 },
  { id: 'fearsome', label: 'Fearsome', pips: 3 },
  { id: 'legendary', label: 'Legendary', pips: 4 },
];

export const ARSENAL_CATEGORIES = [
  { id: 'needle', label: 'Needle' },
  { id: 'silk-skill', label: 'Silk skills' },
  { id: 'tool', label: 'Tools' },
  { id: 'crest', label: 'Crests' },
  { id: 'ability', label: 'Abilities' },
  { id: 'technique', label: 'Techniques' },
];

export const NEWS_CATEGORIES = [
  { id: 'announcement', label: 'Announcements' },
  { id: 'release', label: 'Release' },
  { id: 'event', label: 'Events' },
  { id: 'sample', label: 'Sample' },
];

export const EASE_OUT = [0.16, 1, 0.3, 1];
