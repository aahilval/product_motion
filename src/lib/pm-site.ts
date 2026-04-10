/** Public Product Motion marketing site — used for team headshots and assets. */
export const PRODUCT_MOTION_SITE = 'https://www.product-motion.com';

export function pmAsset(path: string): string {
  return `${PRODUCT_MOTION_SITE}/${path.replace(/^\//, '')}`;
}

/** LinkedIn URLs from crawled HTML are sometimes missing scheme — fix for href. */
export function normalizeLinkedInUrl(raw: string): string {
  if (!raw || raw === '#') return '#';
  const t = raw.trim();
  if (t.startsWith('http://') || t.startsWith('https://')) return t;
  if (t.startsWith('www.')) return `https://${t}`;
  return `https://${t}`;
}
