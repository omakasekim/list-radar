# Changelog

## 1.1.0 - 2026-12-22

### Fixed
- The `.gitignore` studio compiled each pattern to a backtracking RegExp. A 19-character pattern such as `*a*a*a*a*a*a*a*a*b` against a 40-character name froze the page for 19.5 s, and `**/**/**/**/**/**/**/**/x` against a 61-character path for 4.6 s. Patterns now run on a linear-time NFA matcher: both cases take under 5 ms, and a 4,000-character name stays well under 500 ms. A 20,000-case randomized test checks it against the old translation, and the existing `git check-ignore` cases still pass.
- API sandbox: the live `fetch` ignored the request headers you typed, the `fetch` snippet hard-coded `Accept`, and the `curl` snippet used only the first header line and wrapped the URL in double quotes, so a URL containing `"` turned the copied command into a second shell command. Live requests now send every header, the `curl` snippet single-quotes every header and the URL for the shell, and the `fetch` snippet writes them as JSON string literals.

### Changed
- Toolchain: Vite 5 -> 8, Vitest 2 -> 5, @vitejs/plugin-react 4 -> 6. `npm audit`: 6 findings (3 critical) -> 0. JS bundle 191.0 -> 184.4 kB, CSS 19.0 -> 17.4 kB. Node.js 22.12+ is now required (CI uses Node 24).

## 1.0.0

- Awesome-list overlay, API sandbox, docker-compose composer, `.gitignore` precedence studio (git-accurate matching and validated `#state=` links since 2026-12-20), Chrome MV3 plugin.
