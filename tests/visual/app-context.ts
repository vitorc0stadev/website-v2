import type { AppKind } from './urls';

export function visualApp(): AppKind {
  const raw = process.env.VISUAL_APP;
  if (raw === 'legacy' || raw === 'next') {
    return raw;
  }

  // Baseline update runs against the legacy source of truth.
  if (process.env.VISUAL_UPDATE_SNAPSHOTS === '1' || process.argv.includes('--update-snapshots')) {
    return 'legacy';
  }

  return 'next';
}

export function baseUrlForApp(app: AppKind): string {
  if (app === 'legacy') {
    return process.env.BASELINE_URL ?? 'http://localhost:8000';
  }

  return process.env.TARGET_URL ?? 'http://localhost:3000';
}
