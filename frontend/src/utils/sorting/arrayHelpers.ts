import type { SortStep } from './types';
import { MIN_VALUE, MAX_VALUE } from './info';

export const createStep = (
  array: number[],
  partial: Partial<Omit<SortStep, 'array'>> & {
    explanation: string;
    comparisons: number;
    swaps: number;
  }
): SortStep => ({
  array: [...array],
  comparing: partial.comparing ?? [],
  swapping: partial.swapping ?? [],
  sorted: partial.sorted ?? [],
  pivot: partial.pivot ?? [],
  explanation: partial.explanation,
  comparisons: partial.comparisons,
  swaps: partial.swaps,
});

export const generateRandomArray = (size: number): number[] => {
  return Array.from({ length: size }, () =>
    Math.floor(Math.random() * (MAX_VALUE - MIN_VALUE + 1)) + MIN_VALUE
  );
};

export const parseCustomArray = (
  input: string
): { ok: true; values: number[] } | { ok: false; error: string } => {
  const trimmed = input.trim();
  if (!trimmed) {
    return { ok: false, error: 'Please enter at least one number' };
  }

  const parts = trimmed.split(/[\s,]+/).filter(Boolean);
  if (parts.length === 0) {
    return { ok: false, error: 'Please enter at least one number' };
  }

  if (parts.length > 80) {
    return { ok: false, error: 'Maximum 80 numbers allowed' };
  }

  const values: number[] = [];
  for (const part of parts) {
    if (!/^-?\d+(\.\d+)?$/.test(part)) {
      return { ok: false, error: `Invalid value: "${part}"` };
    }
    const n = Number(part);
    if (!Number.isFinite(n)) {
      return { ok: false, error: `Invalid number: "${part}"` };
    }
    if (n < 1 || n > 200) {
      return { ok: false, error: 'Values must be between 1 and 200' };
    }
    values.push(Math.round(n));
  }

  return { ok: true, values };
};

export const speedToDelay = (speed: number): number => {
  // speed 1 = 800ms, speed 100 = 10ms
  const clamped = Math.max(1, Math.min(100, speed));
  return Math.round(800 - (clamped - 1) * (790 / 99));
};
