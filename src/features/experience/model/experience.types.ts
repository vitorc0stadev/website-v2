export type Job = {
  company: string;
  img: string;
  period: string;
  occupation: string;
  functions: readonly string[];
};

export type CardPosition = 'top' | 'middle' | 'bottom';

export function isJob(value: unknown): value is Job {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.company === 'string' &&
    typeof candidate.img === 'string' &&
    typeof candidate.period === 'string' &&
    typeof candidate.occupation === 'string' &&
    Array.isArray(candidate.functions) &&
    candidate.functions.every((item) => typeof item === 'string')
  );
}

export function parseJobs(raw: unknown): Job[] {
  if (!Array.isArray(raw)) {
    throw new Error('experience.jobs must be an array');
  }

  if (raw.length === 0) {
    throw new Error('experience.jobs must not be empty');
  }

  return raw.map((item, index) => {
    if (!isJob(item)) {
      throw new Error(`experience.jobs[${String(index)}] has an invalid shape`);
    }

    return item;
  });
}

export function getCardPosition(index: number, total: number): CardPosition {
  if (index === 0) {
    return 'top';
  }

  if (index === total - 1) {
    return 'bottom';
  }

  return 'middle';
}
