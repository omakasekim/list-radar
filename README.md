# list-radar

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-22d3ee?style=flat-square)](https://omakasekim.github.io/list-radar/)
[![Plugin: Chrome MV3](https://img.shields.io/badge/Plugin-Chrome%20MV3-10b981?style=flat-square)](plugin/manifest.json)
[![License: MIT](https://img.shields.io/badge/License-MIT-38bdf8?style=flat-square)](LICENSE)

> **GitHub List Intelligence Overlay, Inline API Sandbox, `docker-compose` Stack Composer & `.gitignore` Rule-Precedence Studio.**

## Covered Top-50 GitHub Ecosystems
| Ecosystem | Capability in `list-radar` |
| :--- | :--- |
| `awesome`, `awesome-python`, `awesome-go`, `HelloGitHub` | Chrome MV3 overlay badge counting the distinct GitHub repositories a README links to; the workbench shows how an annotated list could look (star sparklines, freshness, licenses, alive/dead) with built-in sample data, not live figures |
| `public-apis`, `free-programming-books`, `prompts.chat` | Inline API Sandbox with JSON response tree, `fetch`/`curl` snippets & Zod schema generation (built-in samples by default, and nothing is sent; with live fetch turned on, an HTTPS request with the headers you enter goes to the URL you typed, and the page shows the measured time to headers and for the body; it gives up after 30 seconds. The schema is inferred from all array elements. The `curl` snippet shell-quotes every header and the URL and turns curl's URL globbing off where needed) |
| `awesome-selfhosted`, `project-based-learning`, `secret-knowledge` | Multi-select container network diagrammer & `docker-compose.yml` generator: a starting point that adds the services a container needs (Immich: Postgres and Redis) and takes passwords from `.env` |
| `github/gitignore` | Interactive line-by-line `.gitignore` precedence & negation (`!pattern`) evaluator using git's matching rules: `*`, `?`, `[...]` with ranges and `[:alpha:]` classes, `**`, anchored and directory-only patterns, and no re-inclusion of files under an excluded directory. A trailing `/` on the test path marks a directory. Patterns run on a linear-time matcher, so hostile globs such as `*a*a*a*a*a*a*a*a*b` cannot freeze the page |

## 1-Step Plugin Install (Chrome Manifest V3)
1. Open `chrome://extensions` and enable **Developer mode**.
2. Click **Load unpacked** and select the `./plugin` directory.

The switch in the popup applies to every open GitHub tab.

## Share links
A share link carries the view, the selected containers, the `.gitignore` rules (up to 8,000 characters) and the tested path. It never carries the URL or the headers of the API sandbox, because they can hold a key.

## Architecture
```mermaid
flowchart LR
  GH[GitHub Awesome README] -->|MV3 Content Script| OV[Repo-Link Count HUD]
  CAT[Built-in Sample Catalog] --> RADAR[Star Velocity, Freshness & Alive/Dead Cards]
  RADAR -->|Test Live| API[Inline API Sandbox + Zod Gen]
  RADAR -->|+ Compose| DC[docker-compose Network Studio]
  GI[.gitignore Rules] --> EVAL[Precedence & Negation Tree]
```

## Quickstart
Requires Node.js 22.12 or newer.
```bash
npm install && npm run dev
npm test           # vitest: engine tests, incl. 3,000 random .gitignore cases checked against the installed git
```

## Changelog
See [CHANGELOG.md](CHANGELOG.md).
