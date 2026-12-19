const TIME_ZONE = 'America/Sao_Paulo';
const BIRTH_DATE = { year: 2000, month: 7, day: 31 } as const;
const CAREER_START = { year: 2019, month: 8, day: 13 } as const;
const COPYRIGHT_START_YEAR = 2022;

type CivilDate = {
  year: number;
  month: number;
  day: number;
};

function getZonedParts(date: Date): CivilDate {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  const parts = formatter.formatToParts(date);
  const year = Number(parts.find((part) => part.type === 'year')?.value);
  const month = Number(parts.find((part) => part.type === 'month')?.value);
  const day = Number(parts.find((part) => part.type === 'day')?.value);

  if (!Number.isFinite(year) || !Number.isFinite(month) || !Number.isFinite(day)) {
    throw new Error('Failed to resolve America/Sao_Paulo calendar date');
  }

  return { year, month, day };
}

function completedYears(from: CivilDate, to: CivilDate): number {
  let years = to.year - from.year;
  const beforeAnniversary = to.month < from.month || (to.month === from.month && to.day < from.day);

  if (beforeAnniversary) {
    years -= 1;
  }

  return years;
}

export type DynamicFacts = {
  age: number;
  yearsOfExperience: number;
  yearsRange: string;
};

const LEGACY_VISUAL_FACTS: DynamicFacts = {
  age: 21,
  yearsOfExperience: 3,
  yearsRange: '2022',
};

function isVisualParityMode(): boolean {
  return process.env.VISUAL_PARITY === '1' && process.env.VERCEL_ENV !== 'production';
}

export function getDynamicFacts(now: Date = new Date()): DynamicFacts {
  if (isVisualParityMode()) {
    return LEGACY_VISUAL_FACTS;
  }

  const today = getZonedParts(now);
  const age = completedYears(BIRTH_DATE, today);
  const yearsOfExperience = completedYears(CAREER_START, today);
  const yearsRange =
    today.year === COPYRIGHT_START_YEAR
      ? String(COPYRIGHT_START_YEAR)
      : `${String(COPYRIGHT_START_YEAR)} - ${String(today.year)}`;

  return { age, yearsOfExperience, yearsRange };
}
