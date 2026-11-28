import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { countsPageViews } from '../src/telemetry/pageCounter';

describe('page counter', () => {
  it('counts only the public website, never the desktop shell, dev or tests', () => {
    expect(countsPageViews({ protocol: 'https:' }, false)).toBe(true);
    expect(countsPageViews({ protocol: 'app:' }, true)).toBe(false);
    expect(countsPageViews({ protocol: 'https:' }, true)).toBe(false);
    expect(countsPageViews({ protocol: 'http:' }, false)).toBe(false);
  });

  it('index.html only loads scripts from the app itself (the desktop CSP is script-src self)', () => {
    const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
    const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)];
    expect(scripts.length).toBeGreaterThan(0);
    for (const [, attrs, body] of scripts) {
      const src = /\bsrc="([^"]+)"/.exec(attrs ?? '')?.[1];
      expect(src, 'no inline scripts').toBeDefined();
      expect(body?.trim(), 'no inline script body').toBe('');
      expect(src, 'same-origin scripts only').not.toMatch(/^(https?:)?\/\//);
    }
  });
});
