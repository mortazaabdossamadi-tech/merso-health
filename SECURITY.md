# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in **Merso (مِرسو)**, please do not open a public issue.
Instead, report it privately via GitHub Security Advisories (**Security → Advisories → New draft security advisory**).

## Security Architecture

- **Local-only storage:** All personal and health data is stored exclusively in the user's browser `localStorage` and is never transmitted to any backend server.
- **Strict HTTP security headers:** Enforced via `_headers` on Cloudflare Pages, including a hash-based Content Security Policy (`CSP`), `HSTS`, `COOP`, `CORP`, and `Permissions-Policy`.
- **Automated CI verification:** GitHub Actions verifies security headers and the CSP `<script>` SHA-256 hash on every push and pull request.
