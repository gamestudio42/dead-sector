/**
 * GoatCounter page views for the public website: no cookies, no personal data. Only pages served
 * over https load it, so the desktop shell (app://, whose Content-Security-Policy forbids outside
 * scripts), local development and the test suites never do.
 */
export const COUNTER_ENDPOINT = 'https://gamestudio42.goatcounter.com/count';
const COUNTER_SCRIPT = 'https://gc.zgo.at/count.js';

export function countsPageViews(location: { protocol: string }, desktop: boolean): boolean {
  return location.protocol === 'https:' && !desktop;
}

export function mountPageCounter(desktop: boolean): void {
  if (!countsPageViews(window.location, desktop)) return;
  const script = document.createElement('script');
  script.async = true;
  script.src = COUNTER_SCRIPT;
  script.dataset['goatcounter'] = COUNTER_ENDPOINT;
  document.body.append(script);
}
