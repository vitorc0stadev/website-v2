import type { SectionName } from './sections';
import { SECTION_NAMES } from './sections';

export type VisualTier = 'mobile' | 'tablet' | 'desktop';

const TIER_VALUES: VisualTier[] = ['mobile', 'tablet', 'desktop'];

function readArg(name: string): string | undefined {
  const prefix = `--${name}=`;
  const hit = process.argv.find((arg) => arg.startsWith(prefix));
  if (hit) {
    return hit.slice(prefix.length);
  }

  const index = process.argv.indexOf(`--${name}`);
  if (index >= 0 && process.argv[index + 1] && !process.argv[index + 1]!.startsWith('--')) {
    return process.argv[index + 1];
  }

  return undefined;
}

export function parseVisualCli(): {
  section?: SectionName;
  tier?: VisualTier;
} {
  const sectionRaw = readArg('section') ?? process.env.VISUAL_SECTION;
  const tierRaw = readArg('tier') ?? process.env.VISUAL_TIER;

  let section: SectionName | undefined;
  if (sectionRaw) {
    if (!SECTION_NAMES.includes(sectionRaw as SectionName)) {
      throw new Error(
        `Unknown --section=${sectionRaw}. Expected one of: ${SECTION_NAMES.join(', ')}`,
      );
    }
    section = sectionRaw as SectionName;
  }

  let tier: VisualTier | undefined;
  if (tierRaw) {
    if (!TIER_VALUES.includes(tierRaw as VisualTier)) {
      throw new Error(`Unknown --tier=${tierRaw}. Expected one of: ${TIER_VALUES.join(', ')}`);
    }
    tier = tierRaw as VisualTier;
  }

  return { section, tier };
}

export function projectMatchesTier(projectName: string, tier?: VisualTier): boolean {
  if (!tier) {
    return true;
  }

  if (projectName.startsWith('mobile-touch')) {
    return tier === 'mobile';
  }

  return projectName.startsWith(`${tier}-`);
}
