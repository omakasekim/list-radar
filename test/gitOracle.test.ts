import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import { evaluateGitignorePath } from '../src/core/listRadarEngine.ts';

const repo = mkdtempSync(join(tmpdir(), 'list-radar-git-'));
afterAll(() => rmSync(repo, { recursive: true, force: true }));

/** Asks git itself. Every case gets its own folder with its own .gitignore, so one git call answers all. */
function askGit(cases: Array<[rules: string, path: string]>): boolean[] {
  const env = { PATH: process.env.PATH, HOME: repo, GIT_CONFIG_NOSYSTEM: '1' };
  execFileSync('git', ['init', '-q', repo], { env });
  const paths = cases.map(([rules, path], i) => {
    const full = join(repo, `c${i}`, path);
    if (path.endsWith('/')) mkdirSync(full, { recursive: true });
    else {
      mkdirSync(dirname(full), { recursive: true });
      writeFileSync(full, '');
    }
    writeFileSync(join(repo, `c${i}`, '.gitignore'), rules);
    return `c${i}/${path.replace(/\/$/, '')}`;
  });
  let out = '';
  try {
    out = execFileSync('git', ['-c', 'core.ignorecase=false', '-c', 'core.excludesFile=', '-C', repo, 'check-ignore', '--no-index', '--stdin', '-z'], { env, input: paths.join('\0'), encoding: 'utf8', maxBuffer: 1e8 });
  } catch (err) {
    if ((err as { status?: number }).status !== 1) throw err; // 1: none of the paths is ignored
  }
  const ignored = new Set(out.split('\0'));
  return paths.map((p) => ignored.has(p));
}

const PARTS = ['a', 'b', '.', '/', '*', '**', '**/', '/**', '?', '[ab]', '[!a]', '[^b]', '[a-c]', '[c-a]', '\\*', '\\a', '\\', '[', ']', '-', '!', '#', ' ', '\t', '[]a]', '[!]a]', '[[:alpha:]]', '[[:digit:]a]', '[a\\]]', '[\\\\a]', '[/a]', '[a', '[[:nope:]]', '[a-]', '\\ '];
const NAMES = ['a', 'b', 'c', 'ab', 'a.b', '*', '[', ']', '-', '1', 'a-b', '!a', '#a', 'a b', '\\', 'aa', 'a ', '[a', 'é'];

describe('.gitignore evaluation', () => {
  it('gives the same answer as git on 3,000 random rule files and paths', () => {
    let seed = 20261224;
    const r = (n: number) => (seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff) % n;
    const cases = Array.from({ length: 3000 }, (): [string, string] => {
      const rules = Array.from({ length: 1 + r(3) }, () => (r(4) === 0 ? '!' : '') + Array.from({ length: 1 + r(5) }, () => PARTS[r(PARTS.length)]).join('')).join('\n');
      const path = Array.from({ length: 1 + r(3) }, () => NAMES[r(NAMES.length)]).join('/') + (r(4) === 0 ? '/' : '');
      return [rules, path];
    });
    const git = askGit(cases);
    const wrong = cases.map((c, i) => ({ rules: c[0], path: c[1], git: git[i], ours: evaluateGitignorePath(c[0], c[1]).ignored })).filter((c) => c.git !== c.ours);
    expect(git.filter(Boolean).length).toBeGreaterThan(300);
    expect(wrong.slice(0, 12), `${wrong.length} of ${cases.length} differ`).toEqual([]);
  }, 60_000); // writes 3,000 folders, slow on a busy machine

  it('stays fast on a line of many spaces', () => {
    const t = performance.now();
    evaluateGitignorePath(`${' '.repeat(100_000)}x`, 'x');
    expect(performance.now() - t).toBeLessThan(500);
  });
});
