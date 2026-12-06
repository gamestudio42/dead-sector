import { expect, test, type Page } from '@playwright/test';

test.use({
  viewport: { width: 360, height: 740 },
  hasTouch: true,
  isMobile: true,
});

function trackErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  return errors;
}

async function covered(page: Page, testId: string): Promise<boolean> {
  return page.evaluate((id) => {
    const el = document.querySelector(`[data-testid="${id}"]`);
    if (!el) return true;
    const r = el.getBoundingClientRect();
    const top = document.elementFromPoint(
      r.left + r.width / 2,
      Math.min(r.bottom - 2, window.innerHeight - 2),
    );
    return !top || !el.contains(top);
  }, testId);
}

test('phone portrait: mission list, briefing and rotate hint', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/?lang=pt-BR');
  await expect(page.getByTestId('rotate-hint')).toBeVisible();
  await page.getByTestId('btn-new-mission').click();
  const last = page.getByTestId('pick-feira-fantasma');
  await last.scrollIntoViewIfNeeded();
  await expect(last).toBeInViewport();
  expect(await covered(page, 'pick-feira-fantasma')).toBe(false);

  await page.getByTestId('pick-a-ultima-farmacia').click();
  await expect(page.getByTestId('briefing')).toBeVisible();
  await expect(page.getByTestId('briefing')).toContainText('toque longo');
  await expect(page.getByTestId('briefing')).not.toContainText('Ctrl + clique direito ou B');
  const deploy = page.getByTestId('btn-deploy');
  await deploy.scrollIntoViewIfNeeded();
  await expect(deploy).toBeInViewport();
  expect(await covered(page, 'btn-deploy')).toBe(false);
  expect(errors.filter((e) => !e.includes('net::ERR_'))).toEqual([]);
});

test('phone landscape: the last mission can be scrolled into view', async ({ page }) => {
  await page.setViewportSize({ width: 915, height: 412 });
  await page.goto('/?lang=pt-BR');
  await expect(page.getByTestId('rotate-hint')).toBeHidden();
  await page.getByTestId('btn-new-mission').click();
  const last = page.getByTestId('pick-feira-fantasma');
  await last.scrollIntoViewIfNeeded();
  await expect(last).toBeInViewport();
  expect(await covered(page, 'pick-feira-fantasma')).toBe(false);
});

test('phone landscape: objectives never sit under the minimap', async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto('/?lang=pt-BR');
  await page.getByTestId('btn-new-mission').click();
  await page.getByTestId('pick-a-ultima-farmacia').click();
  await page.getByTestId('btn-deploy').click();
  await expect(page.getByTestId('objectives')).toBeVisible();

  // The minimap is pinned to the bottom-left corner, where the left HUD column also grows.
  // Any intersection hides objective text behind an opaque panel.
  for (const size of [
    { width: 844, height: 390 },
    { width: 844, height: 430 },
    { width: 844, height: 470 },
    { width: 915, height: 412 },
  ]) {
    await page.setViewportSize(size);
    const overlap = await page.evaluate(() => {
      const panel = document.querySelector('[data-panel=objectives]')!.getBoundingClientRect();
      const slot = document.querySelector('.minimap-slot')!.getBoundingClientRect();
      const x = Math.min(panel.right, slot.right) - Math.max(panel.left, slot.left);
      const y = Math.min(panel.bottom, slot.bottom) - Math.max(panel.top, slot.top);
      return x > 1 && y > 1 ? Math.round(x) * Math.round(y) : 0;
    });
    expect(overlap, `objectives/minimap overlap at ${size.width}x${size.height}`).toBe(0);
  }

  // Every objective stays reachable: after scrolling the list to the end, the last entry
  // must be the topmost element at its own centre point.
  await page.setViewportSize({ width: 844, height: 390 });
  const lastObjectiveVisible = await page.evaluate(() => {
    const list = document.querySelector('[data-testid=objectives]')!.parentElement!;
    list.scrollTop = list.scrollHeight;
    const items = document.querySelectorAll('[data-testid=objectives] li');
    const li = items[items.length - 1] as HTMLElement;
    const r = li.getBoundingClientRect();
    const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return !!top && (top === li || li.contains(top) || top.contains(li));
  });
  expect(lastObjectiveVisible).toBe(true);
});

test('phone portrait: the unit strip shows it can scroll and snaps card by card', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/?lang=pt-BR');
  await page.getByTestId('btn-new-mission').click();
  await page.getByTestId('pick-a-ultima-farmacia').click();
  await page.getByTestId('btn-deploy').click();
  await page.getByTestId('tip-ok').click().catch(() => {});
  const strip = page.getByTestId('units');
  await expect(strip).toBeVisible();

  const before = await strip.evaluate((el) => {
    const box = el.getBoundingClientRect();
    const last = el.lastElementChild!.getBoundingClientRect();
    return {
      scrollable: el.scrollWidth > el.clientWidth + 2,
      snap: getComputedStyle(el).scrollSnapType,
      edgeHint: (el.parentElement as HTMLElement).classList.contains('units-overflow'),
      lastFullyInside: last.right <= box.right + 1,
    };
  });
  // Four cards do not fit in a 390px portrait viewport, so the strip must advertise it
  // and snap per card instead of resting half-way through one.
  expect(before.scrollable).toBe(true);
  expect(before.snap).toContain('x');
  expect(before.edgeHint).toBe(true);
  expect(before.lastFullyInside).toBe(false);

  await strip.evaluate((el) => {
    el.scrollLeft = el.scrollWidth;
  });

  await expect
    .poll(() =>
      strip.evaluate((el) => {
        const box = el.getBoundingClientRect();
        const last = el.lastElementChild!.getBoundingClientRect();
        return {
          edgeHint: (el.parentElement as HTMLElement).classList.contains('units-overflow'),
          lastFullyInside: last.right <= box.right + 1,
        };
      }),
    )
    .toEqual({ edgeHint: false, lastFullyInside: true });
});

test('tablet: sector label stays inside the map and actions are 44px', async ({ page }) => {
  await page.setViewportSize({ width: 820, height: 1180 });
  await page.goto('/?lang=pt-BR');
  await page.getByTestId('btn-credits').scrollIntoViewIfNeeded();
  expect(await covered(page, 'btn-credits')).toBe(false);
  await page.getByTestId('btn-campaign').click();
  await page.getByTestId('diff-normal').click();
  await expect(page.getByTestId('strategic')).toBeVisible();
  const menu = page.getByTestId('btn-strategic-menu');
  const endDay = page.getByTestId('btn-end-day');
  expect(await menu.evaluate((el) => el.getBoundingClientRect().height)).toBeGreaterThanOrEqual(44);
  expect(await endDay.evaluate((el) => el.getBoundingClientRect().height)).toBeGreaterThanOrEqual(
    44,
  );
  const inside = await page.evaluate(() => {
    const map = document.querySelector('[data-testid=sector-map]')!.getBoundingClientRect();
    const label = document.querySelector('[data-testid=sector-abrigo] b')!.getBoundingClientRect();
    return label.left >= map.left - 1 && label.right <= map.right + 1 && label.width > 20;
  });
  expect(inside).toBe(true);
});
