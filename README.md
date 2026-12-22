# list-radar

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-22d3ee?style=flat-square)](https://omakasekim.github.io/list-radar/)
[![Plugin: Chrome MV3](https://img.shields.io/badge/Plugin-Chrome%20MV3-10b981?style=flat-square)](plugin/manifest.json)
[![License: MIT](https://img.shields.io/badge/License-MIT-38bdf8?style=flat-square)](LICENSE)

> **GitHub List Intelligence Overlay, Inline API Sandbox, `docker-compose` Stack Composer & `.gitignore` Rule-Precedence Studio.**

## Covered Top-50 GitHub Ecosystems
| Ecosystem | Capability in `list-radar` |
| :--- | :--- |
| `awesome`, `awesome-python`, `awesome-go`, `HelloGitHub` | Chrome MV3 overlay badge counting the GitHub repo links in a README; the workbench shows star-velocity sparklines, freshness, licenses and alive/dead status for its built-in sample catalog |
| `public-apis`, `free-programming-books`, `prompts.chat` | Inline API Sandbox with request latency, JSON response tree, `fetch`/`curl` snippets & Zod schema generation (sample responses by default, optional live `fetch` for HTTPS endpoints that sends the headers you enter; the `curl` snippet shell-quotes every header and the URL) |
| `awesome-selfhosted`, `project-based-learning`, `secret-knowledge` | Multi-select container network diagrammer & production `docker-compose.yml` generator |
| `github/gitignore` | Interactive line-by-line `.gitignore` precedence & negation (`!pattern`) evaluator using git's matching rules: `*`, `?`, `[...]`, `**`, anchored and directory-only patterns, and no re-inclusion of files under an excluded directory. A trailing `/` on the test path marks a directory. Patterns run on a linear-time matcher, so hostile globs such as `*a*a*a*a*a*a*a*a*b` cannot freeze the page |

## 1-Step Plugin Install (Chrome Manifest V3)
1. Open `chrome://extensions` and enable **Developer mode**.
2. Click **Load unpacked** and select the `./plugin` directory.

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
npm test           # vitest: engine tests, incl. .gitignore cases checked against `git check-ignore`
```

## Changelog
See [CHANGELOG.md](CHANGELOG.md).
