// The help centre's Content-Security-Policy, set by worker/index.mjs on every response.
//
// Every page is prerendered, so the only scripts are /_astro/ bundles ('self') and the
// few `is:inline` scripts the build emits, each allowed by its SHA-256 (hashes come from
// src/lib/csp-script-hashes.json, kept current by scripts/check-csp-hashes.mjs, which
// fails the build when one is missing). No 'unsafe-inline': an injected inline script or
// on* handler does not run.
//
// - style-src keeps 'unsafe-inline': Astro inlines small component stylesheets as
//   <style> blocks whose content changes with every style edit, and injected CSS cannot
//   run script. The Observatory does not mark a site down for it.
// - connect-src https://api.dosya.dev: article votes and questions (src/scripts/article.ts).
//   The search index and everything else are same-origin.
// - static.cloudflareinsights.com (script-src) and cloudflareinsights.com (connect-src):
//   Cloudflare Web Analytics injects its beacon into every help page from the zone
//   settings, not from our templates. Without these it is blocked and help traffic
//   stops being counted, silently. The marketing site allows the same two hosts.
// - img-src data: covers SVG data URIs browsers may use for form controls and favicons.
// - frame-ancestors 'none' keeps the old clickjacking protection (with X-Frame-Options).
export function cspHeader(scriptHashes) {
  return [
    "default-src 'self'",
    `script-src 'self'${scriptHashes.length ? ' ' + scriptHashes.join(' ') : ''} https://static.cloudflareinsights.com`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self' https://api.dosya.dev https://cloudflareinsights.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join('; ');
}
