import { afterEach, describe, expect, it } from 'vitest';
import { browser, open, sharedState, shareLink } from './support/page';
import { renderStackSvg, runLiveRequest, sanitizeShareState } from '../src/core/listRadarEngine.ts';

let page: Awaited<ReturnType<typeof open>> | null = null;
afterEach(async () => { await page?.close(); page = null; });

const turnOnLiveFetch = async () => {
  const check = page!.findAll('input').find((e) => e.type === 'checkbox');
  check.checked = true;
  await page!.click(check);
};
const reply = (text: string) => async () => ({ status: 200, text: async () => text });

describe('Share link', () => {
  it('carries the containers, the .gitignore rules and the path', async () => {
    page = await open(shareLink({ mode: 'compose', docker: ['immich'], rules: '*.tmp\n!한글.tmp', testPath: '한글.tmp' }));
    expect(page.find('textarea', '.gitignore rules').value).toBe('*.tmp\n!한글.tmp');
    expect(page.text()).toContain('3 containers wired');
    expect(page.text()).toContain('WINNER (RE-INCLUDED)');
    await page.type(page.find('input', 'Path to test'), 'a.tmp');
    await page.click(page.find('button', 'Share'));
    expect(sharedState()).toMatchObject({ docker: ['immich'], rules: '*.tmp\n!한글.tmp', testPath: 'a.tmp' });
  });

  it('never carries the URL or the headers, which can hold a key', async () => {
    page = await open(shareLink({ mode: 'sandbox' }));
    await page.type(page.find('textarea', 'Request headers'), 'Authorization: Bearer secret-key');
    await page.type(page.find('input', 'Request URL'), 'https://x.test/?key=secret-key');
    await page.click(page.find('button', 'Share'));
    expect(JSON.stringify(sharedState())).not.toContain('secret-key');
  });

  it('drops unknown containers, wrong types and texts that are too long', () => {
    expect(sanitizeShareState({ docker: ['postgres', 'nope', 5, 'postgres', 'open-meteo'], rules: 7, testPath: 'x'.repeat(1001) })).toEqual({ docker: ['postgres'] });
    expect(sanitizeShareState({ docker: 'postgres', rules: 'x'.repeat(8001) })).toEqual({});
    expect(sanitizeShareState({ docker: [] })).toEqual({ docker: [] });
  });
});

describe('API sandbox', () => {
  it('sends with Enter in the URL field', async () => {
    const asked: string[] = [];
    browser.fetch = async (url) => { asked.push(url); return { status: 200, text: async () => '{"id":7}' }; };
    page = await open(shareLink({ mode: 'sandbox' }));
    await turnOnLiveFetch();
    await page.type(page.find('input', 'Request URL'), 'https://x.test/a');
    await page.key('Enter', page.find('input', 'Request URL'));
    await page.wait(10);
    expect(asked).toEqual(['https://x.test/a']);
    expect(page.text()).toContain('id: z.number()');
  });

  it('shows a very deeply nested answer as text instead of breaking the page', async () => {
    const deep = `${'['.repeat(20_000)}${']'.repeat(20_000)}`;
    browser.fetch = reply(deep);
    page = await open(shareLink({ mode: 'sandbox' }));
    await turnOnLiveFetch();
    await page.click(page.find('button', 'Send'));
    await page.wait(10);
    expect(page.text()).toContain('HTTP 200 (LIVE)');
    expect(page.find('p', 'nested more than 200 levels')).toBeTruthy();
    expect(page.text()).toContain(deep);
  });

  it('gives up on a server that never answers', async () => {
    const never = (_: unknown, init?: RequestInit) => new Promise<Response>((_done, fail) => init?.signal?.addEventListener('abort', () => fail(init.signal!.reason)));
    const answer = await Promise.race([runLiveRequest('https://x.test/', '', never, 30), new Promise<null>((done) => setTimeout(() => done(null), 1000))]);
    expect(answer).toMatchObject({ status: null, error: 'No complete response within 0.03 seconds.' });
  });
});

describe('Network picture', () => {
  it('hangs every container on the bar, also when five are needed', () => {
    for (const ids of [['postgres'], ['traefik', 'grafana', 'postgres'], ['traefik', 'grafana', 'immich']]) {
      const svg = renderStackSvg(ids);
      const [, left, width] = /<rect x="(\d+)" y="20" width="(\d+)"/.exec(svg)!.map(Number);
      const lines = [...svg.matchAll(/translate\((\d+),90\)/g)].map((m) => Number(m[1]) + 85);
      for (const x of lines) expect(x).toBeLessThan(left + width);
      expect(Number(/<svg [^>]*width="(\d+)"/.exec(svg)![1])).toBeGreaterThanOrEqual(left + width);
    }
    expect([...renderStackSvg(['traefik', 'grafana', 'immich']).matchAll(/<g /g)]).toHaveLength(5);
  });

  it('marks an image name that had to be cut', () => {
    expect(renderStackSvg(['immich'])).toContain('>ghcr.io/immich-app/immich…<');
  });
});
