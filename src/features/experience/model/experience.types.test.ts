import { describe, expect, it } from 'vitest';

import {
  getCardPosition,
  isJob,
  parseJobs,
  type Job,
} from '@/features/experience/model/experience.types';

const validJob: Job = {
  company: 'TotalPass Brasil',
  img: 'tp.png',
  period: 'Jan. 2022 - Present',
  occupation: 'Front-End Engineer',
  functions: ['• Website layout creation and maintenance;'],
};

describe('experience.types', () => {
  it('accepts a valid job shape', () => {
    expect(isJob(validJob)).toBe(true);
  });

  it('rejects incomplete job shapes', () => {
    expect(isJob({ company: 'x' })).toBe(false);
    expect(isJob(null)).toBe(false);
  });

  it('parses a jobs array and fails clearly on bad input', () => {
    expect(parseJobs([validJob])).toEqual([validJob]);
    expect(() => parseJobs('nope')).toThrow(/must be an array/i);
    expect(() => parseJobs([])).toThrow(/must not be empty/i);
    expect(() => parseJobs([{ company: 'x' }])).toThrow(/invalid shape/i);
  });

  it('maps card positions by index', () => {
    expect(getCardPosition(0, 3)).toBe('top');
    expect(getCardPosition(1, 3)).toBe('middle');
    expect(getCardPosition(2, 3)).toBe('bottom');
  });
});
