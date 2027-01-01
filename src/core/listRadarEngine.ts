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
  docker?: DockerService;
}

export interface DockerService {
  service: string;
  image: string;
  /** Published port; none for services only their neighbours use. */
  port?: string;
  volume: string;
  env: string[];
  /** Services this one cannot run without; they are added to the stack. */
  needs?: string[];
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
    docker: { service: 'traefik', image: 'traefik:v3.2', port: '80:80', volume: '/var/run/docker.sock:/var/run/docker.sock:ro', env: ['TRAEFIK_ENTRYPOINTS_WEB_ADDRESS=:80', 'TRAEFIK_PROVIDERS_DOCKER=true', 'TRAEFIK_PROVIDERS_DOCKER_EXPOSEDBYDEFAULT=false'] },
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
    docker: { service: 'grafana', image: 'grafana/grafana:11.4.0', port: '3000:3000', volume: 'grafana_data:/var/lib/grafana', env: ['GF_SECURITY_ADMIN_USER=admin', 'GF_SECURITY_ADMIN_PASSWORD=${GRAFANA_ADMIN_PASSWORD:?set it in .env}'] },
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
    docker: { service: 'immich', image: 'ghcr.io/immich-app/immich-server:release', port: '2283:2283', volume: 'immich_uploads:/data', env: ['DB_HOSTNAME=postgres', 'DB_USERNAME=app', 'DB_PASSWORD=${POSTGRES_PASSWORD:?set it in .env}', 'DB_DATABASE_NAME=stack', 'REDIS_HOSTNAME=redis'], needs: ['postgres', 'redis'] },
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
    docker: { service: 'postgres', image: 'pgvector/pgvector:pg17', port: '127.0.0.1:5432:5432', volume: 'pg_data:/var/lib/postgresql/data', env: ['POSTGRES_USER=app', 'POSTGRES_PASSWORD=${POSTGRES_PASSWORD:?set it in .env}', 'POSTGRES_DB=stack'] },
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
  /** Ids of the selected self-hosted containers. */
  docker: string[];
  /** .gitignore text and the path tested against it. */
  rules: string;
  testPath: string;
}

/** Longest texts that a share link carries; longer ones are left out of the link. */
const MAX_SHARED = { rules: 8000, testPath: 1000 } as const;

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
  return { ...out, ...shareableCompose(r) };
}

/** The part of a share link that belongs to the compose and .gitignore view, without anything unusable. */
export function shareableCompose(r: Record<string, unknown>): Partial<Pick<ShareState, 'docker' | 'rules' | 'testPath'>> {
  const out: Partial<ShareState> = {};
  const wanted = r.docker;
  if (Array.isArray(wanted)) out.docker = AWESOME_CATALOG.filter((i) => i.docker && wanted.includes(i.id)).map((i) => i.id);
  for (const key of ['rules', 'testPath'] as const) {
    const text = r[key];
    if (typeof text === 'string' && text.length <= MAX_SHARED[key]) out[key] = text;
  }
  return out;
}

/** Services that are not in the catalog but that a catalog item needs. */
const COMPANIONS: DockerService[] = [{ service: 'redis', image: 'redis:7-alpine', volume: 'redis_data:/data', env: [] }];

/** The selected services plus everything they need, in catalog order. */
export function resolveStack(selectedIds: string[]): DockerService[] {
  const known = [...AWESOME_CATALOG.flatMap((i) => (i.docker ? [i.docker] : [])), ...COMPANIONS];
  const wanted = new Set(AWESOME_CATALOG.flatMap((i) => (i.docker && selectedIds.includes(i.id) ? [i.docker.service] : [])));
  for (const name of wanted) for (const need of known.find((d) => d.service === name)?.needs ?? []) wanted.add(need);
  return known.filter((d) => wanted.has(d.service));
}

export function generateDockerComposeYaml(selectedIds: string[]): string {
  const chosen = resolveStack(selectedIds);
  if (chosen.length === 0) return '# Select at least one self-hosted container to generate docker-compose.yml\n';
  const volumes = chosen.map((d) => d.volume.split(':')[0]).filter((v) => !v.startsWith('/'));
  const list = (key: string, items: string[]) => (items.length ? [`    ${key}:`, ...items.map((i) => `      - ${i}`)] : []);
  return [
    '# Generated by list-radar Stack Composer: a starting point, not a hardened setup.',
    '# Passwords come from a .env file next to this one; compose refuses to start without them.',
    'services:',
    ...chosen.flatMap((d) => [
      `  ${d.service}:`,
      `    image: ${d.image}`,
      '    restart: unless-stopped',
      ...list('depends_on', d.needs ?? []),
      ...list('ports', d.port ? [JSON.stringify(d.port)] : []),
      ...list('volumes', [d.volume]),
      ...list('environment', d.env.map((e) => JSON.stringify(e))),
      ...list('networks', ['aether_stack']),
    ]),
    '',
    'networks:',
    '  aether_stack:',
    '    driver: bridge',
    ...(volumes.length ? ['', 'volumes:', ...volumes.map((v) => `  ${v}:`)] : []),
  ].join('\n') + '\n';
}

/** The network picture: every container of the stack hangs on the bar of the shared network. */
export function renderStackSvg(selectedIds: string[]): string {
  const BOX = { width: 170, step: 210, left: 60 } as const;
  const IMAGE_CHARS = 26; // what fits into a box
  const chosen = resolveStack(selectedIds);
  const bar = Math.max(600, (chosen.length - 1) * BOX.step + BOX.width);
  const boxes = chosen
    .map((item, i) => {
      const image = item.image.length > IMAGE_CHARS ? `${item.image.slice(0, IMAGE_CHARS - 1)}…` : item.image;
      return `<g transform="translate(${BOX.left + i * BOX.step},90)"><line x1="85" y1="-42" x2="85" y2="0" stroke="#22d3ee" stroke-width="2" /><rect width="${BOX.width}" height="86" rx="10" fill="#0F172A" stroke="#22d3ee" stroke-width="1.8" /><text x="12" y="26" fill="#f8fafc" font-family="monospace" font-size="12" font-weight="700">${item.service}</text><text x="12" y="48" fill="#94a3b8" font-family="monospace" font-size="10">${item.port ?? 'internal only'}</text><text x="12" y="68" fill="#34d399" font-family="monospace" font-size="9">${image}</text></g>`;
    })
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${bar + 2 * BOX.left}" height="230"><rect width="100%" height="100%" fill="#070B14" /><rect x="${BOX.left}" y="20" width="${bar}" height="28" rx="8" fill="#0F172A" stroke="#38bdf8" /><text x="${BOX.left + bar / 2}" y="39" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="12" font-weight="700">bridge network: aether_stack</text>${boxes}</svg>`;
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
  /** null: the pattern can never match (e.g. an unterminated "["). */
  tokens: GlobToken[] | null;
}

type GlobToken =
  | { t: 'lit'; c: string }
  | { t: 'any' } // "?"
  | { t: 'class'; has: (byte: string) => boolean } // "[...]", tested against one byte
  | { t: 'star' } // "*": any run without "/"
  | { t: 'dirs' } // "**/": zero or more whole directories
  | { t: 'rest' }; // trailing "/**" or a lone "**": everything

const POSIX_CLASSES: Record<string, RegExp> = {
  alnum: /[0-9A-Za-z]/, alpha: /[A-Za-z]/, blank: /[ \t]/, cntrl: /[\x00-\x1f\x7f]/, digit: /[0-9]/, graph: /[!-~]/, lower: /[a-z]/,
  print: /[ -~]/, punct: /[!-/:-@[-`{-~]/, space: /[\t-\r ]/, upper: /[A-Z]/, xdigit: /[0-9A-Fa-f]/,
};

/** Parses "[...]" starting at `glob[at]` the way git's wildmatch does; null when it is unterminated or invalid. */
function parseClass(glob: string, at: number): { has: (byte: string) => boolean; end: number } | null {
  let i = at + 1;
  const negated = glob[i] === '!' || glob[i] === '^';
  if (negated) i++;
  const tests: Array<(b: string) => boolean> = [];
  let prev = ''; // start of a possible range; empty right after a range or a named class
  // A "]" right at the start is an ordinary member, so the end is only looked for after one member.
  for (let first = true; first || glob[i] !== ']'; first = false, i++) {
    let c = glob[i];
    if (c === undefined) return null;
    if (c === '\\') {
      c = glob[++i];
      if (c === undefined) return null;
    } else if (c === '-' && prev && glob[i + 1] !== undefined && glob[i + 1] !== ']') {
      let hi = glob[++i];
      if (hi === '\\') hi = glob[++i];
      if (hi === undefined) return null;
      const lo = prev;
      tests.push((b) => b >= lo && b <= hi);
      prev = '';
      continue;
    } else if (c === '[' && glob[i + 1] === ':') {
      const close = glob.indexOf(']', i + 2);
      if (close < 0) return null;
      if (close > i + 2 && glob[close - 1] === ':') {
        const name = glob.slice(i + 2, close - 1);
        if (!Object.hasOwn(POSIX_CLASSES, name)) return null;
        const re = POSIX_CLASSES[name];
        tests.push((b) => re.test(b));
        prev = '';
        i = close;
        continue;
      }
    }
    const member = c;
    tests.push((b) => b === member);
    prev = c;
  }
  return { has: (b) => b !== '/' && tests.some((t) => t(b)) !== negated, end: i };
}

/** Parses one gitignore glob (without `!` prefix and trailing `/`); null if it can never match. */
function parseGlob(glob: string): GlobToken[] | null {
  const out: GlobToken[] = [];
  for (let i = 0; i < glob.length; i++) {
    const c = glob[i];
    if (c === '\\') {
      if (i + 1 === glob.length) return null; // git: a trailing backslash never matches
      out.push({ t: 'lit', c: glob[++i] });
    } else if (c === '*') {
      let j = i;
      while (glob[j] === '*') j++;
      const segmentStart = i === 0 || glob[i - 1] === '/';
      const segmentEnd = j === glob.length || glob[j] === '/';
      if (j - i >= 2 && segmentStart && segmentEnd) {
        if (j === glob.length) {
          out.push({ t: 'rest' });
          i = j - 1;
        } else {
          out.push({ t: 'dirs' });
          i = j; // also consumes the following "/"
        }
      } else {
        out.push({ t: 'star' }); // other runs of asterisks behave like a single "*"
        i = j - 1;
      }
    } else if (c === '?') {
      out.push({ t: 'any' });
    } else if (c === '[') {
      const cls = parseClass(glob, i);
      if (!cls) return null; // git: an unterminated or invalid class makes the whole pattern match nothing
      out.push({ t: 'class', has: cls.has });
      i = cls.end;
    } else {
      out.push({ t: 'lit', c });
    }
  }
  return out;
}

/**
 * Runs a parsed glob over `subject` as an NFA (the set of live token positions per character),
 * so the cost is O(pattern x subject) for any pattern. The backtracking RegExp translation it
 * replaces took seconds on patterns such as "*a*a*a*a*a*a*a*a*b".
 */
function matchTokens(tokens: GlobToken[], subject: string): boolean {
  const n = tokens.length;
  // State k < n: about to match tokens[k]; state n: matched; state n + 1 + k: inside the "**/" at k.
  let cur = new Uint8Array(2 * n + 1);
  let next = new Uint8Array(2 * n + 1);
  const closeOver = (set: Uint8Array) => {
    for (let k = 0; k < n; k++) {
      const tk = tokens[k].t;
      if (set[k] && (tk === 'star' || tk === 'dirs' || tk === 'rest')) set[k + 1] = 1;
    }
  };
  cur[0] = 1;
  closeOver(cur);
  for (let i = 0; i < subject.length; i++) {
    const ch = subject[i];
    next.fill(0);
    let alive = false;
    for (let k = 0; k < n; k++) {
      const tok = tokens[k];
      if (cur[k]) {
        if (tok.t === 'lit') {
          if (ch === tok.c) next[k + 1] = 1;
        } else if (tok.t === 'any') {
          if (ch !== '/') next[k + 1] = 1;
        } else if (tok.t === 'class') {
          if (tok.has(ch)) next[k + 1] = 1;
        } else if (tok.t === 'star') {
          if (ch !== '/') next[k] = 1;
        } else if (tok.t === 'rest') {
          next[k] = 1;
        } else {
          next[n + 1 + k] = 1;
          if (ch === '/') next[k + 1] = 1;
        }
      }
      if (tok.t === 'dirs' && cur[n + 1 + k]) {
        next[n + 1 + k] = 1;
        if (ch === '/') next[k + 1] = 1;
      }
    }
    for (let k = 0; k < next.length && !alive; k++) alive = next[k] === 1;
    if (!alive) return false;
    closeOver(next);
    [cur, next] = [next, cur];
  }
  return cur[n] === 1;
}

/** UTF-8 bytes as a string with one character per byte: git matches bytes, so "?" does not match "é". */
const utf8Bytes = (s: string) => Array.from(new TextEncoder().encode(s), (b) => String.fromCharCode(b)).join('');

/** Whether a gitignore glob (without `!` prefix and trailing `/`) matches the whole subject. */
export function globMatches(glob: string, subject: string): boolean {
  const tokens = parseGlob(utf8Bytes(glob));
  return tokens !== null && matchTokens(tokens, utf8Bytes(subject));
}

/** Drops trailing spaces (not tabs) unless a backslash escapes them, as git does. */
function trimTrailingSpaces(line: string): string {
  let end = 0;
  for (let i = 0; i < line.length; i++) {
    if (line[i] === '\\') {
      if (++i === line.length) return line;
      end = i + 1;
    } else if (line[i] !== ' ') end = i + 1;
  }
  return line.slice(0, end);
}

function compileGitignoreRules(rulesText: string): CompiledGitignoreRule[] {
  const rules: CompiledGitignoreRule[] = [];
  rulesText
    .replace(/^\uFEFF/, '')
    .split('\n')
    .forEach((raw, idx) => {
      if (raw.startsWith('#')) return;
      const line = trimTrailingSpaces(raw.replace(/\r$/, ''));
      const negated = line.startsWith('!');
      let pattern = negated ? line.slice(1) : line;
      const dirOnly = pattern.endsWith('/');
      if (dirOnly) pattern = pattern.slice(0, -1);
      // A separator at the start or in the middle anchors the pattern to the .gitignore directory.
      const anchored = pattern.includes('/');
      if (pattern.startsWith('/')) pattern = pattern.slice(1);
      if (!pattern) return;
      const tokens = parseGlob(utf8Bytes(pattern));
      rules.push({
        ev: { lineNumber: idx + 1, rule: line, negated, matched: false },
        dirOnly,
        anchored,
        tokens,
      });
    });
  return rules;
}

function ruleMatches(rule: CompiledGitignoreRule, path: string, isDir: boolean): boolean {
  if (rule.dirOnly && !isDir) return false;
  const subject = rule.anchored ? path : path.slice(path.lastIndexOf('/') + 1);
  return rule.tokens !== null && matchTokens(rule.tokens, subject);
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
  const trimmedTarget = utf8Bytes(targetPath.replace(/^(?:\.\/)+/, '').replace(/^\/+/, ''));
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

/** Parses "Name: value" lines from the sandbox header box; blank and malformed lines are skipped. */
export function parseHeaderLines(text: string): Array<[string, string]> {
  const out: Array<[string, string]> = [];
  for (const line of text.split(/\r?\n/)) {
    const idx = line.indexOf(':');
    if (idx <= 0) continue;
    const name = line.slice(0, idx).trim();
    if (!/^[!#$%&'*+.^_`|~0-9A-Za-z-]+$/.test(name)) continue;
    out.push([name, line.slice(idx + 1).trim()]);
  }
  return out;
}

const shellQuote = (s: string) => `'${s.replace(/'/g, `'\\''`)}'`;

/** A copy-pasteable curl command; every header and the URL are single-quoted for the shell. */
export function buildCurlSnippet(url: string, headerText: string): string {
  const headers = parseHeaderLines(headerText).map(([k, v]) => `-H ${shellQuote(`${k}: ${v}`)} `);
  // curl expands [] and {} in URLs unless told not to, and takes a leading "-" for an option.
  const flags = `${/[[\]{}]/.test(url) ? '-g ' : ''}${headers.join('')}${url.startsWith('-') ? '--url ' : ''}`;
  return `curl -sS ${flags}${shellQuote(url)} | jq`;
}

/** A fetch() snippet with the URL and headers as JSON string literals. */
export function buildFetchSnippet(url: string, headerText: string): string {
  const headers = parseHeaderLines(headerText);
  const headerBody = headers.length
    ? `{\n${headers.map(([k, v]) => `    ${JSON.stringify(k)}: ${JSON.stringify(v)},`).join('\n')}\n  }`
    : '{}';
  return `const res = await fetch(${JSON.stringify(url)}, {\n  headers: ${headerBody}\n});\nconst data = await res.json();`;
}

export interface LiveResponse {
  /** HTTP status; null when no response arrived. */
  status: number | null;
  /** Time until the headers arrived, and from there until the body was complete. */
  headersMs: number | null;
  bodyMs: number | null;
  body: unknown;
  error: string | null;
}

/** Deepest JSON that the page draws and turns into a schema; both walk it recursively. */
const MAX_DEPTH = 200;

function nestsDeeperThan(value: unknown, limit: number): boolean {
  let level = [value];
  for (let depth = 0; level.length > 0; depth++) {
    if (depth > limit) return true;
    const next: unknown[] = [];
    for (const v of level) if (typeof v === 'object' && v !== null) for (const inner of Object.values(v)) next.push(inner);
    level = next;
  }
  return false;
}

/** Sends one GET request with the typed headers and reports what really came back. */
export async function runLiveRequest(url: string, headerText: string, fetchFn: typeof fetch = fetch, timeoutMs = 30_000): Promise<LiveResponse> {
  const failed = (error: string): LiveResponse => ({ status: null, headersMs: null, bodyMs: null, body: null, error });
  if (!/^https:\/\//i.test(url)) return failed('Only https:// URLs can be requested.');
  try {
    const start = performance.now();
    const res = await fetchFn(url, { headers: parseHeaderLines(headerText), signal: AbortSignal.timeout(timeoutMs) });
    const atHeaders = performance.now();
    const text = await res.text();
    const timing = { status: res.status, headersMs: Math.round(atHeaders - start), bodyMs: Math.round(performance.now() - atHeaders) };
    let body: unknown;
    try {
      body = JSON.parse(text);
    } catch {
      return { ...timing, body: text, error: 'The response is not JSON.' };
    }
    if (nestsDeeperThan(body, MAX_DEPTH)) return { ...timing, body: text, error: `The JSON is nested more than ${MAX_DEPTH} levels deep, so it is shown as plain text.` };
    return { ...timing, body, error: null };
  } catch (err) {
    if ((err as Error).name === 'TimeoutError') return failed(`No complete response within ${timeoutMs / 1000} seconds.`);
    return failed(`No response: ${(err as Error).message}. The server may be down, or it does not allow requests from this page (CORS).`);
  }
}

/** Infers a Zod schema that accepts the given sample, from every array element and not only the first. */
export function generateZodFromJson(value: unknown, rootName = 'ApiResponse'): string {
  const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
  const keyText = (k: string) => (k === '__proto__' ? '["__proto__"]' : /^[A-Za-z_]\w*$/.test(k) ? k : JSON.stringify(k));
  /** One schema for all samples seen at the same place. */
  const infer = (samples: unknown[], indent: number): string => {
    const objects = samples.filter(isRecord);
    const arrays = samples.filter(Array.isArray);
    const options = new Set<string>();
    const firsts = [...new Set<unknown>([arrays[0], objects[0]])];
    for (const v of samples) {
      if ((Array.isArray(v) || isRecord(v)) && !firsts.includes(v)) continue;
      if (v === null) options.add('z.null()');
      else if (Array.isArray(v)) {
        const items = arrays.flat(1);
        options.add(`z.array(${items.length ? infer(items, indent) : 'z.unknown()'})`);
      } else if (isRecord(v)) {
        const byKey = new Map<string, unknown[]>();
        for (const o of objects) {
          for (const [k, val] of Object.entries(o)) {
            const seen = byKey.get(k);
            if (seen) seen.push(val);
            else byKey.set(k, [val]);
          }
        }
        const pad = ' '.repeat(indent);
        const entries = [...byKey].map(([k, vals]) => `${pad}${keyText(k)}: ${infer(vals, indent + 2)}${vals.length < objects.length ? '.optional()' : ''},\n`);
        options.add(`z.object({\n${entries.join('')}${' '.repeat(indent - 2)}})`);
      } else options.add(typeof v === 'string' ? 'z.string()' : typeof v === 'number' ? 'z.number()' : typeof v === 'boolean' ? 'z.boolean()' : 'z.unknown()');
    }
    return options.size === 1 ? [...options][0] : `z.union([${[...options].join(', ')}])`;
  };
  return `import { z } from "zod";\n\nexport const ${rootName}Schema = ${infer([value], 2)};\nexport type ${rootName} = z.infer<typeof ${rootName}Schema>;`;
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
