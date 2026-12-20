export interface AwesomeItem {
  id: string;
  name: string;
  repo: string;
  listSource: string;
  category: 'Public API' | 'Self-Hosted' | 'Python / Go' | 'Learning / Prompts';
  description: string;
  stars: number;
  velocitySpark: number[];
  lastCommitDays: number;
  license: string;
  alive: boolean;
  apiEndpoint?: string;
  mockResponse?: Record<string, unknown>;
  docker?: {
    service: string;
    image: string;
    port: string;
    volume: string;
    env: string[];
  };
}

export const AWESOME_CATALOG: AwesomeItem[] = [
  {
    id: 'gh-api',
    name: 'GitHub REST API',
    repo: 'public-apis/public-apis',
    listSource: 'public-apis',
    category: 'Public API',
    description: 'Repository metadata, commit graphs, and release feeds with zero-auth public endpoints.',
    stars: 318000,
    velocitySpark: [42, 48, 55, 61, 59, 68, 74],
    lastCommitDays: 2,
    license: 'MIT',
    alive: true,
    apiEndpoint: 'https://api.github.com/repos/omakasekim/diffcanvas',
    mockResponse: { name: 'diffcanvas', visibility: 'public', stargazers_count: 142, default_branch: 'main', topics: ['git', 'diff', 'react'] },
  },
  {
    id: 'open-meteo',
    name: 'Open-Meteo Weather API',
    repo: 'open-meteo/open-meteo',
    listSource: 'public-apis',
    category: 'Public API',
    description: 'High-resolution weather forecast JSON API with zero API key required and CORS enabled.',
    stars: 3420,
    velocitySpark: [18, 22, 24, 29, 34, 38, 45],
    lastCommitDays: 1,
    license: 'AGPL-3.0',
    alive: true,
    apiEndpoint: 'https://api.open-meteo.com/v1/forecast?latitude=37.56&longitude=126.97&current_weather=true',
    mockResponse: { latitude: 37.56, longitude: 126.97, current_weather: { temperature: 11.4, windspeed: 9.2, weathercode: 1 } },
  },
  {
    id: 'legacy-crypto-api',
    name: 'CoinLore Legacy Feed (Stale)',
    repo: 'legacy/coinlore-v1',
    listSource: 'public-apis',
    category: 'Public API',
    description: 'Deprecated ticker endpoint returning HTTP 410 / TLS timeout in awesome-list audits.',
    stars: 210,
    velocitySpark: [12, 9, 6, 4, 2, 1, 0],
    lastCommitDays: 940,
    license: 'Unknown',
    alive: false,
    apiEndpoint: 'https://api.example.invalid/v1/tickers',
    mockResponse: { error: '410 Gone — endpoint sunset' },
  },
  {
    id: 'traefik',
    name: 'Traefik Proxy',
    repo: 'traefik/traefik',
    listSource: 'awesome-selfhosted',
    category: 'Self-Hosted',
    description: 'Cloud-native edge router with automatic Let’s Encrypt TLS and Docker label discovery.',
    stars: 53400,
    velocitySpark: [51, 54, 58, 60, 62, 66, 71],
    lastCommitDays: 1,
    license: 'MIT',
    alive: true,
    docker: { service: 'traefik', image: 'traefik:v3.2', port: '80:80', volume: '/var/run/docker.sock:/var/run/docker.sock:ro', env: ['TRAEFIK_API_DASHBOARD=true'] },
  },
  {
    id: 'grafana',
    name: 'Grafana OSS',
    repo: 'grafana/grafana',
    listSource: 'awesome-selfhosted',
    category: 'Self-Hosted',
    description: 'Observability dashboards, Prometheus/Loki telemetry queries, and alert routing.',
    stars: 66800,
    velocitySpark: [60, 62, 65, 68, 72, 75, 81],
    lastCommitDays: 0,
    license: 'AGPL-3.0',
    alive: true,
    docker: { service: 'grafana', image: 'grafana/grafana:11.4', port: '3000:3000', volume: 'grafana_data:/var/lib/grafana', env: ['GF_SECURITY_ADMIN_USER=admin'] },
  },
  {
    id: 'immich',
    name: 'Immich Photo Server',
    repo: 'immich-app/immich',
    listSource: 'awesome-selfhosted',
    category: 'Self-Hosted',
    description: 'Self-hosted photo and video backup with hardware-accelerated CLIP search.',
    stars: 61200,
    velocitySpark: [35, 44, 58, 72, 85, 92, 99],
    lastCommitDays: 0,
    license: 'AGPL-3.0',
    alive: true,
    docker: { service: 'immich', image: 'ghcr.io/immich-app/immich-server:release', port: '2283:2283', volume: 'immich_uploads:/usr/src/app/upload', env: ['DB_HOSTNAME=postgres'] },
  },
  {
    id: 'postgres',
    name: 'PostgreSQL 17 + pgvector',
    repo: 'pgvector/pgvector',
    listSource: 'awesome-selfhosted',
    category: 'Self-Hosted',
    description: 'Relational + HNSW vector database backing self-hosted stacks.',
    stars: 14800,
    velocitySpark: [24, 31, 39, 46, 54, 61, 69],
    lastCommitDays: 3,
    license: 'PostgreSQL',
    alive: true,
    docker: { service: 'postgres', image: 'pgvector/pgvector:pg17', port: '5432:5432', volume: 'pg_data:/var/lib/postgresql/data', env: ['POSTGRES_USER=app', 'POSTGRES_DB=stack'] },
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    repo: 'fastapi/fastapi',
    listSource: 'awesome-python',
    category: 'Python / Go',
    description: 'Type-annotated async Python web framework with automatic OpenAPI 3.1 schema generation.',
    stars: 81400,
    velocitySpark: [68, 71, 74, 79, 82, 85, 90],
    lastCommitDays: 2,
    license: 'MIT',
    alive: true,
  },
  {
    id: 'caddy',
    name: 'Caddy Web Server',
    repo: 'caddyserver/caddy',
    listSource: 'awesome-go',
    category: 'Python / Go',
    description: 'Fast, multi-platform Go HTTP/3 server with automatic HTTPS by default.',
    stars: 62100,
    velocitySpark: [45, 48, 52, 55, 58, 61, 64],
    lastCommitDays: 4,
    license: 'Apache-2.0',
    alive: true,
  },
  {
    id: 'prompts-chat',
    name: 'Awesome ChatGPT Prompts',
    repo: 'f/awesome-chatgpt-prompts',
    listSource: 'prompts.chat',
    category: 'Learning / Prompts',
    description: 'Curated prompt engineering templates and system role libraries.',
    stars: 121000,
    velocitySpark: [40, 44, 49, 52, 58, 62, 66],
    lastCommitDays: 5,
    license: 'CC0-1.0',
    alive: true,
  },
];

export type WorkbenchMode = 'overlay' | 'sandbox' | 'compose';

export interface ShareState {
  mode: WorkbenchMode;
  overlay: boolean;
  apiId: string;
}

const WORKBENCH_MODES: readonly WorkbenchMode[] = ['overlay', 'sandbox', 'compose'];

/**
 * Validates state decoded from a `#state=` share link. The hash is untrusted input:
 * unknown modes, ids of catalog items without an API endpoint, and wrongly typed
 * values are dropped so the app falls back to its defaults instead of rendering
 * an empty workspace.
 */
export function sanitizeShareState(raw: unknown): Partial<ShareState> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const r = raw as Record<string, unknown>;
  const out: Partial<ShareState> = {};
  if (typeof r.mode === 'string' && (WORKBENCH_MODES as readonly string[]).includes(r.mode)) {
    out.mode = r.mode as WorkbenchMode;
  }
  if (typeof r.overlay === 'boolean') out.overlay = r.overlay;
  if (typeof r.apiId === 'string' && AWESOME_CATALOG.some((i) => i.id === r.apiId && i.apiEndpoint)) {
    out.apiId = r.apiId;
  }
  return out;
}

export function generateDockerComposeYaml(selectedIds: string[]): string {
  const chosen = AWESOME_CATALOG.filter((i) => i.docker && selectedIds.includes(i.id));
  if (chosen.length === 0) return '# Select at least one self-hosted container to generate docker-compose.yml\n';
  const volumes = new Set<string>();
  const serviceBlocks = chosen.map((item) => {
    const d = item.docker!;
    const volName = d.volume.split(':')[0];
    if (!volName.startsWith('/')) volumes.add(volName);
    return [
      `  ${d.service}:`,
      `    image: ${d.image}`,
      `    restart: unless-stopped`,
      `    ports:`,
      `      - "${d.port}"`,
      `    volumes:`,
      `      - ${d.volume}`,
      `    environment:`,
      ...d.env.map((e) => `      - ${e}`),
      `    networks:`,
      `      - aether_stack`,
    ].join('\n');
  });
  const volBlock = volumes.size
    ? ['volumes:', ...Array.from(volumes).map((v) => `  ${v}:`)].join('\n')
    : '';
  return [
    '# Generated by list-radar Stack Composer',
    'services:',
    ...serviceBlocks,
    '',
    'networks:',
    '  aether_stack:',
    '    driver: bridge',
    volBlock ? `\n${volBlock}` : '',
  ].join('\n') + '\n';
}

export interface GitignoreRuleEval {
  lineNumber: number;
  rule: string;
  negated: boolean;
  matched: boolean;
}

interface CompiledGitignoreRule {
  ev: GitignoreRuleEval;
  dirOnly: boolean;
  anchored: boolean;
  regex: RegExp;
}

const escapeRegexChar = (c: string) => c.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');

/** Translates one gitignore glob (without `!` prefix and trailing `/`) into a RegExp source. */
function gitignoreGlobToRegexSource(glob: string): string {
  let out = '';
  for (let i = 0; i < glob.length; i++) {
    const c = glob[i];
    if (c === '\\' && i + 1 < glob.length) {
      out += escapeRegexChar(glob[++i]);
    } else if (c === '*') {
      let j = i;
      while (glob[j] === '*') j++;
      const segmentStart = i === 0 || glob[i - 1] === '/';
      const segmentEnd = j === glob.length || glob[j] === '/';
      if (j - i >= 2 && segmentStart && segmentEnd) {
        if (j === glob.length) {
          out += '.*'; // trailing "/**" (or a lone "**"): everything inside
          i = j - 1;
        } else {
          out += '(?:.*/)?'; // "**/": zero or more directories
          i = j; // also consumes the following "/"
        }
      } else {
        out += '[^/]*'; // "*" (other runs of asterisks behave like a single "*")
        i = j - 1;
      }
    } else if (c === '?') {
      out += '[^/]';
    } else if (c === '[') {
      const close = glob.indexOf(']', i + 2);
      if (close === -1) {
        out += '\\[';
        continue;
      }
      let body = glob.slice(i + 1, close);
      const negate = body[0] === '!' || body[0] === '^';
      if (negate) body = body.slice(1);
      body = body.replace(/[\\\]]/g, '\\$&');
      out += negate ? `[^/${body}]` : `[${body}]`;
      i = close;
    } else {
      out += escapeRegexChar(c);
    }
  }
  return out;
}

function compileGitignoreRules(rulesText: string): CompiledGitignoreRule[] {
  const rules: CompiledGitignoreRule[] = [];
  rulesText
    .replace(/\r\n/g, '\n')
    .split('\n')
    .forEach((raw, idx) => {
      // Trailing spaces are ignored unless escaped with a backslash.
      const line = raw.replace(/(?<!\\)[ \t]+$/, '');
      if (!line.trim() || line.startsWith('#')) return;
      const negated = line.startsWith('!');
      let pattern = negated ? line.slice(1) : line;
      const dirOnly = pattern.endsWith('/') && !pattern.endsWith('\\/');
      if (dirOnly) pattern = pattern.replace(/\/+$/, '');
      // A separator at the start or in the middle anchors the pattern to the .gitignore directory.
      const anchored = pattern.includes('/');
      pattern = pattern.replace(/^\/+/, '');
      if (!pattern) return;
      let regex: RegExp;
      try {
        regex = new RegExp(`^${gitignoreGlobToRegexSource(pattern)}$`);
      } catch {
        // e.g. an out-of-order range such as "[z-a]" while typing: it can never match.
        regex = /(?!)/;
      }
      rules.push({
        ev: { lineNumber: idx + 1, rule: line, negated, matched: false },
        dirOnly,
        anchored,
        regex,
      });
    });
  return rules;
}

function ruleMatches(rule: CompiledGitignoreRule, path: string, isDir: boolean): boolean {
  if (rule.dirOnly && !isDir) return false;
  const subject = rule.anchored ? path : path.slice(path.lastIndexOf('/') + 1);
  return rule.regex.test(subject);
}

/**
 * Evaluates `targetPath` (relative to the .gitignore; a trailing "/" marks a directory)
 * with git's rules: the last matching pattern wins, `!` re-includes, and a file can never
 * be re-included when one of its parent directories is excluded.
 */
export function evaluateGitignorePath(rulesText: string, targetPath: string): {
  ignored: boolean;
  winningRule: GitignoreRuleEval | null;
  evaluations: GitignoreRuleEval[];
} {
  const rules = compileGitignoreRules(rulesText);
  const evaluations = rules.map((r) => r.ev);
  const trimmedTarget = targetPath.trim().replace(/^(?:\.\/)+/, '').replace(/^\/+/, '');
  const targetIsDir = trimmedTarget.endsWith('/');
  const parts = trimmedTarget.split('/').filter(Boolean);
  if (parts.length === 0) return { ignored: false, winningRule: null, evaluations };

  const candidates = parts.map((_, i) => ({
    path: parts.slice(0, i + 1).join('/'),
    isDir: i < parts.length - 1 || targetIsDir,
  }));
  for (const rule of rules) {
    rule.ev.matched = candidates.some((c) => ruleMatches(rule, c.path, c.isDir));
  }

  const lastMatch = (path: string, isDir: boolean) => {
    for (let i = rules.length - 1; i >= 0; i--) {
      if (ruleMatches(rules[i], path, isDir)) return rules[i];
    }
    return null;
  };

  for (const parent of candidates.slice(0, -1)) {
    const decisive = lastMatch(parent.path, true);
    if (decisive && !decisive.ev.negated) {
      return { ignored: true, winningRule: decisive.ev, evaluations };
    }
  }
  const target = candidates[candidates.length - 1];
  const decisive = lastMatch(target.path, target.isDir);
  return {
    ignored: decisive ? !decisive.ev.negated : false,
    winningRule: decisive ? decisive.ev : null,
    evaluations,
  };
}

export function generateZodFromJson(value: unknown, rootName = 'ApiResponse'): string {
  const infer = (v: unknown, indent = 2): string => {
    if (v === null) return 'z.null()';
    if (Array.isArray(v)) return `z.array(${v.length ? infer(v[0], indent) : 'z.unknown()'})`;
    if (typeof v === 'string') return 'z.string()';
    if (typeof v === 'number') return 'z.number()';
    if (typeof v === 'boolean') return 'z.boolean()';
    if (typeof v === 'object') {
      const pad = ' '.repeat(indent);
      const entries = Object.entries(v as Record<string, unknown>).map(
        ([k, val]) => `${pad}${/^[A-Za-z_]\w*$/.test(k) ? k : JSON.stringify(k)}: ${infer(val, indent + 2)},`,
      );
      return `z.object({\n${entries.join('\n')}\n${' '.repeat(indent - 2)}})`;
    }
    return 'z.unknown()';
  };
  return `import { z } from "zod";\n\nexport const ${rootName}Schema = ${infer(value)};\nexport type ${rootName} = z.infer<typeof ${rootName}Schema>;`;
}

export const DEFAULT_GITIGNORE_RULES = `# Dependencies & build artifacts
node_modules/
dist/
*.log

# Environment secrets (ignore all except example)
.env
.env.*
!.env.example

# macOS & IDE
.DS_Store
.vscode/*
!.vscode/extensions.json`;
