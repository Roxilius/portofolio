/**
 * Absolute base URL of the site, used for canonical URLs, Open Graph,
 * the sitemap and robots.txt.
 *
 * Order of precedence:
 * 1. NEXT_PUBLIC_SITE_URL (set this in Vercel → Settings → Environment Variables)
 * 2. VERCEL_PROJECT_PRODUCTION_URL (set automatically by Vercel)
 * 3. http://localhost:3000 for local development
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel.replace(/\/+$/, "")}`;

  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();
