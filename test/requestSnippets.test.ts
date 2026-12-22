import { describe, expect, it } from 'vitest';
import { buildCurlSnippet, buildFetchSnippet, parseHeaderLines } from '../src/core/listRadarEngine';

describe('API sandbox request snippets', () => {
  it('parses every "Name: value" header line and skips blanks and junk', () => {
    expect(parseHeaderLines('Accept: application/json\n\nX-Api-Key:  abc:def \nnot a header\n: novalue')).toEqual([
      ['Accept', 'application/json'],
      ['X-Api-Key', 'abc:def'],
    ]);
  });

  it('puts every header in the curl command and shell-quotes values', () => {
    const cmd = buildCurlSnippet('https://api.example.com/x?a=1&b="2"', 'Accept: application/json\nAuthorization: Bearer it\'s');
    expect(cmd).toBe(
      `curl -sS -H 'Accept: application/json' -H 'Authorization: Bearer it'\\''s' 'https://api.example.com/x?a=1&b="2"' | jq`,
    );
  });

  it('cannot be turned into a second shell command by the URL', () => {
    const cmd = buildCurlSnippet('https://x.test/"; touch /tmp/pwned; echo "', '');
    expect(cmd).toBe(`curl -sS 'https://x.test/"; touch /tmp/pwned; echo "' | jq`);
  });

  it('emits valid JavaScript string literals in the fetch snippet', () => {
    const js = buildFetchSnippet('https://x.test/"); alert(1); ("', 'X-Test: a"b');
    expect(js).toContain('fetch("https://x.test/\\"); alert(1); (\\"", {');
    expect(js).toContain('"X-Test": "a\\"b"');
    expect(() => new Function(`return async () => { ${js} }`)).not.toThrow();
  });
});
