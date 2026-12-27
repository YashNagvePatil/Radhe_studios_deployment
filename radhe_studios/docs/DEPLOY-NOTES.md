# Deploy notes — approval required
- Do NOT deploy/push without Akshayy approval; show update in chat first.
- public/.htaccess is copied to out/.htaccess by scripts/postbuild.js.
- Add out/_next/static/.htaccess at deploy time with: Cache-Control public, max-age=31536000, immutable (hashed Next assets). It cannot live in public/_next because Next generates _next.
- Set NEXT_PUBLIC_EMAIL_* and NEXT_PUBLIC_IMGBB_API_KEY in hosting env; rotate the previously hardcoded ImgBB key.
- CSP/Trusted Types: test report-only first (see PageSpeed notes); HSTS preload only after subdomain audit.
