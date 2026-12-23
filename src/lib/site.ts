/** Public address of the site. Set NEXT_PUBLIC_BASE_URL only to override it. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_BASE_URL || "https://ayush-devx.vercel.app"
).replace(/\/$/, "");
