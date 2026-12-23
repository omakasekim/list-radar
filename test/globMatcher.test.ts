import { describe, expect, it } from 'vitest';
import { globMatches } from '../src/core/listRadarEngine';

// Reference: the regex translation used up to 1.0.x (backtracking, so only fed short inputs here).
// It treats a stray "[" and a trailing "\\" differently from git, so those are not generated here;
// gitOracle.test.ts covers them by asking git itself.
const escapeRegexChar = (c: string) => c.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');

/** Translates one gitignore glob (without `!` prefix and trailing `/`) into a RegExp source. */
export function gitignoreGlobToRegexSource(glob: string): string {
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


function refMatch(glob: string, subject: string): boolean {
  let re: RegExp;
  try {
    re = new RegExp(`^${gitignoreGlobToRegexSource(glob)}$`);
  } catch {
    return false;
  }
  return re.test(subject);
}

function rng(seed: number) {
  return () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return seed / 0x7fffffff;
  };
}

const GLOB_PARTS = ['a', 'b', '.', '/', '*', '**', '**/', '/**', '?', '[ab]', '[!a]', '[^/]', '[a-c]', '[z-a]', '\\*', '-', 'x'];
const SUBJECT_CHARS = ['a', 'b', 'c', '.', '/', '*', '[', ']', 'x', '-', '\\'];

describe('gitignore glob matcher', () => {
  it('agrees with the regex translation on 20,000 random glob/path pairs', () => {
    const r = rng(2212);
    for (let i = 0; i < 20000; i++) {
      let glob = '';
      const gl = 1 + Math.floor(r() * 6);
      for (let k = 0; k < gl; k++) glob += GLOB_PARTS[Math.floor(r() * GLOB_PARTS.length)];
      let subject = '';
      const sl = Math.floor(r() * 9);
      for (let k = 0; k < sl; k++) subject += SUBJECT_CHARS[Math.floor(r() * SUBJECT_CHARS.length)];
      expect(globMatches(glob, subject), `${JSON.stringify(glob)} vs ${JSON.stringify(subject)}`).toBe(refMatch(glob, subject));
    }
  });

  it('matches hostile patterns in linear time instead of freezing the page', () => {
    const start = performance.now();
    expect(globMatches('*a*a*a*a*a*a*a*a*b', 'a'.repeat(4000))).toBe(false);
    expect(globMatches('**/**/**/**/**/**/**/**/x', 'a/'.repeat(2000) + 'y')).toBe(false);
    expect(globMatches('**/**/**/**/**/**/**/**/x', 'a/'.repeat(2000) + 'x')).toBe(true);
    expect(performance.now() - start).toBeLessThan(500);
  });
});
