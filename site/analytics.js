/*
 * Vercel Web Analytics: cookieless page views, for Vercel's own dashboard.
 *
 * Vercel serves /_vercel/insights/ only on its own deployments, so the script
 * is left out on localhost, where it would 404.
 * A file rather than an inline script, because the CSP is script-src 'self'.
 */
;(function () {
  if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) return
  var s = document.createElement('script')
  s.defer = true
  s.src = '/_vercel/insights/script.js'
  document.head.appendChild(s)
})()

// Counts for mattblack.space (page views, engaged visits, the "used it" events) go through
// peepless.js, copied from the npm package by tools/site.mjs and loaded by each page.
