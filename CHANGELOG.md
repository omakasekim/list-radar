# Changelog

## 1.1.1 - 2026-12-24

### Fixed
- `.gitignore` tester: answers differed from git for named classes (`[[:alpha:]]`), `]` as the first class member, escapes inside classes, unterminated classes, trailing backslashes and tabs, repeated slashes, and `?` on non-ASCII characters (109 of 3,000 random cases; now 0). A line of 100,000 spaces froze the page for 10 s.
- API sandbox: status, latency and the DNS/TTFB/body split were invented for samples, and the split also for live requests. Samples are now marked as such, and live requests show measured times. A non-JSON answer keeps its real HTTP status, and an `http://` URL gives an error instead of a sample.
- Compose: Postgres had no password and would not start, Grafana kept its default password, the Grafana image tag did not exist, Immich came without its database settings and Redis, and Postgres was published on all interfaces.
- Zod schemas were inferred from the first array element only and could reject the sample itself.
- `curl` snippet: URLs with `[]` or `{}` failed, and a URL starting with `-` was taken as an option.
- Extension: the badge counted links instead of repositories (topics and sponsors too), appeared on every GitHub page, and did not follow GitHub's in-page navigation.
- Ctrl+R and Cmd+1 triggered the app's own shortcuts; Share and PNG export reported success even when they failed.

### Changed
- The list view and its Markdown report say that the figures are sample data.
- The extension asks only for the `storage` permission; `activeTab` and the extra host permission were not needed.

## 1.1.0 - 2026-12-22

### Fixed
- The `.gitignore` studio compiled each pattern to a backtracking RegExp. A 19-character pattern such as `*a*a*a*a*a*a*a*a*b` against a 40-character name froze the page for 19.5 s, and `**/**/**/**/**/**/**/**/x` against a 61-character path for 4.6 s. Patterns now run on a linear-time NFA matcher: both cases take under 5 ms, and a 4,000-character name stays well under 500 ms. A 20,000-case randomized test checks it against the old translation, and the existing `git check-ignore` cases still pass.
- API sandbox: the live `fetch` ignored the request headers you typed, the `fetch` snippet hard-coded `Accept`, and the `curl` snippet used only the first header line and wrapped the URL in double quotes, so a URL containing `"` turned the copied command into a second shell command. Live requests now send every header, the `curl` snippet single-quotes every header and the URL for the shell, and the `fetch` snippet writes them as JSON string literals.

### Changed
- Toolchain: Vite 5 -> 8, Vitest 2 -> 5, @vitejs/plugin-react 4 -> 6. `npm audit`: 6 findings (3 critical) -> 0. JS bundle 191.0 -> 184.4 kB, CSS 19.0 -> 17.4 kB. Node.js 22.12+ is now required (CI uses Node 24).

## 1.0.0

- Awesome-list overlay, API sandbox, docker-compose composer, `.gitignore` precedence studio (git-accurate matching and validated `#state=` links since 2026-12-20), Chrome MV3 plugin.
