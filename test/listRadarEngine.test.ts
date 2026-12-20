import { describe, expect, it } from 'vitest';
import {
  DEFAULT_GITIGNORE_RULES,
  evaluateGitignorePath,
  generateDockerComposeYaml,
  generateZodFromJson,
  sanitizeShareState,
} from '../src/core/listRadarEngine.ts';

describe('list-radar engine', () => {
  it('generates valid multi-service docker-compose YAML with shared network and volumes', () => {
    const yaml = generateDockerComposeYaml(['traefik', 'grafana', 'postgres']);
    expect(yaml).toContain('traefik:v3.2');
    expect(yaml).toContain('grafana_data:/var/lib/grafana');
    expect(yaml).toContain('aether_stack:');
  });

  it('evaluates .gitignore rule precedence including negation overrides', () => {
    expect(evaluateGitignorePath(DEFAULT_GITIGNORE_RULES, '.env.local').ignored).toBe(true);
    const ex = evaluateGitignorePath(DEFAULT_GITIGNORE_RULES, '.env.example');
    expect(ex.ignored).toBe(false);
    expect(ex.winningRule?.negated).toBe(true);
  });

  it('infers Zod schemas from JSON API responses', () => {
    const zod = generateZodFromJson({ ok: true, count: 42, tags: ['a'] }, 'TestResp');
    expect(zod).toContain('export const TestRespSchema = z.object');
    expect(zod).toContain('count: z.number()');
  });
});

// Expected values were produced with `git check-ignore --no-index` (git 2.x) on real
// files/directories; a trailing "/" on the path marks a directory.
const GIT_CHECK_IGNORE_CASES: Array<[rules: string, path: string, ignored: boolean]> = [
  ['file?.txt', 'file1.txt', true],
  ['file?.txt', 'file.txt', false],
  ['*.[oa]', 'lib.a', true],
  ['*.[oa]', 'lib.c', false],
  ['**/logs', 'logs/x.log', true],
  ['**/logs', 'src/logs/x.log', true],
  ['a/**/b', 'a/b', true],
  ['a/**/b', 'a/x/y/b', true],
  ['build/out/', 'src/build/out/x.js', false],
  ['build/out/', 'build/out/x.js', true],
  ['node_modules/\n!node_modules/keep.js', 'node_modules/keep.js', true],
  ['.vscode/*\n!.vscode/extensions.json', '.vscode/extensions.json', false],
  ['dist/', 'dist', false],
  ['dist/', 'dist/app.js', true],
  ['dist/', 'dist/', true],
  ['/foo', 'a/foo', false],
  ['/foo', 'foo', true],
  ['foo/**', 'foo/bar/baz', true],
  ['foo/**', 'foo', false],
  ['doc/*.txt', 'doc/a.txt', true],
  ['doc/*.txt', 'doc/server/arch.txt', false],
  ['\\#hash', '#hash', true],
  ['\\!bang', '!bang', true],
  ['*.log\n!keep.log', 'logs/keep.log', false],
  ['logs\n!logs/keep.log', 'logs/keep.log', true],
  ['*\n!*/\n!*.md', 'docs/readme.md', false],
  ['*\n!*/\n!*.md', 'docs/a.txt', true],
];

describe('.gitignore matching agrees with git check-ignore', () => {
  it.each(GIT_CHECK_IGNORE_CASES)('rules %j, path %j -> ignored=%s', (rules, path, ignored) => {
    expect(evaluateGitignorePath(rules, path).ignored).toBe(ignored);
  });

  it('does not throw on an invalid character range typed into the editor', () => {
    expect(() => evaluateGitignorePath('[z-a].txt\n*.log', 'a.log')).not.toThrow();
    expect(evaluateGitignorePath('[z-a].txt\n*.log', 'a.log').ignored).toBe(true);
  });

  it('reports the parent-directory rule as the winner when a negation cannot re-include', () => {
    const r = evaluateGitignorePath('node_modules/\n!node_modules/keep.js', 'node_modules/keep.js');
    expect(r.winningRule?.rule).toBe('node_modules/');
    expect(r.evaluations.map((e) => e.matched)).toEqual([true, true]);
  });
});

describe('share-link state validation', () => {
  it('keeps valid modes, overlay flags and API ids', () => {
    expect(sanitizeShareState({ mode: 'sandbox', overlay: false, apiId: 'open-meteo' })).toEqual({
      mode: 'sandbox',
      overlay: false,
      apiId: 'open-meteo',
    });
  });

  it('drops unknown modes, non-API ids and wrong types so the app falls back to defaults', () => {
    expect(sanitizeShareState({ mode: 'bogus', overlay: 'yes', apiId: 'nope' })).toEqual({});
    expect(sanitizeShareState({ apiId: 'traefik' })).toEqual({});
    expect(sanitizeShareState(null)).toEqual({});
    expect(sanitizeShareState('overlay')).toEqual({});
  });
});
