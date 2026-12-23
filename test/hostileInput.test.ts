import { execFileSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';
import * as engine from '../src/core/listRadarEngine.ts';

const { AWESOME_CATALOG, buildCurlSnippet, generateDockerComposeYaml, generateZodFromJson } = engine;

describe('curl snippet', () => {
  /** What curl itself would receive, according to a real shell. */
  const argv = (url: string) => execFileSync('sh', ['-c', buildCurlSnippet(url, '').replace(/^curl /, "printf '%s\\n' ").replace(/ \| jq$/, '')], { encoding: 'utf8' }).trimEnd().split('\n');

  it('keeps a URL that looks like an option from being one', () => {
    const args = argv('-o/tmp/x');
    expect(args[args.indexOf('-o/tmp/x') - 1]).toBe('--url');
  });

  it('turns curl globbing off for URLs with brackets or braces', () => {
    expect(argv('https://x.test/?ids[]=1')).toContain('-g');
    expect(argv('https://x.test/?a=1')).not.toContain('-g');
  });
});

describe('Zod schema generation', () => {
  it('covers every array element, not only the first', () => {
    expect(generateZodFromJson([1, 'a', null])).toContain('z.array(z.union([z.number(), z.string(), z.null()]))');
    const s = generateZodFromJson({ rows: [{ id: 1, tag: 'x' }, { id: 2, note: null }] });
    expect(s).toMatch(/id: z\.number\(\),\n\s+tag: z\.string\(\)\.optional\(\),\n\s+note: z\.null\(\)\.optional\(\),/);
  });

  it('writes a "__proto__" key as a property', () => {
    expect(generateZodFromJson(JSON.parse('{"__proto__":1}'))).toContain('["__proto__"]: z.number()');
  });
});

describe('docker-compose output', () => {
  const all = AWESOME_CATALOG.filter((i) => i.docker).map((i) => i.id);

  it('never starts a database or dashboard with a missing or built-in password', () => {
    const yaml = generateDockerComposeYaml(['postgres', 'grafana']);
    expect(yaml).toMatch(/POSTGRES_PASSWORD=\$\{POSTGRES_PASSWORD:\?/);
    expect(yaml).toMatch(/GF_SECURITY_ADMIN_PASSWORD=\$\{GRAFANA_ADMIN_PASSWORD:\?/);
    expect(yaml).toContain('"127.0.0.1:5432:5432"');
  });

  it('adds the services another one cannot run without', () => {
    const yaml = generateDockerComposeYaml(['immich']);
    for (const part of ['  postgres:', '  redis:', 'depends_on:', 'DB_PASSWORD=']) expect(yaml).toContain(part);
    expect(generateDockerComposeYaml(['grafana'])).not.toContain('redis:');
    expect(generateDockerComposeYaml(all).match(/^ {2}postgres:$/gm)).toHaveLength(1);
  });
});

describe('live request', () => {
  const reply = (body: string, status = 200) => async () => new Response(body, { status });

  it('reports the real status when the answer is not JSON', async () => {
    const r = await engine.runLiveRequest('https://x.test/', '', reply('<h1>nope</h1>', 503));
    expect(r).toMatchObject({ status: 503, body: '<h1>nope</h1>', error: 'The response is not JSON.' });
  });

  it('measures headers and body separately and sends every header', async () => {
    let sent: unknown;
    const r = await engine.runLiveRequest('https://x.test/', 'X-A: 1\nX-B: 2', async (_url, init) => {
      sent = init?.headers;
      return new Response('{"a":1}');
    });
    expect(sent).toEqual([['X-A', '1'], ['X-B', '2']]);
    expect(r).toMatchObject({ status: 200, body: { a: 1 }, error: null });
    expect(r.headersMs! + r.bodyMs!).toBeGreaterThanOrEqual(0);
  });

  it('refuses anything but https, and never invents a status for a failed request', async () => {
    let called = false;
    const r = await engine.runLiveRequest('http://x.test/', '', async () => {
      called = true;
      return new Response('');
    });
    expect(called).toBe(false);
    expect(r).toMatchObject({ status: null, headersMs: null });
    expect((await engine.runLiveRequest('https://x.test/', '', async () => { throw new TypeError('Failed to fetch'); })).status).toBeNull();
  });
});
