export const speedToDelay = (speed: number): number => {
  const clamped = Math.max(1, Math.min(100, speed));
  return Math.round(800 - (clamped - 1) * (790 / 99));
};

export const parseNumber = (
  input: string,
  options?: { min?: number; max?: number; label?: string }
): { ok: true; value: number } | { ok: false; error: string } => {
  const label = options?.label ?? 'Value';
  const trimmed = input.trim();
  if (!trimmed) return { ok: false, error: `${label} is required` };
  if (!/^-?\d+$/.test(trimmed)) {
    return { ok: false, error: `${label} must be an integer` };
  }
  const value = Number(trimmed);
  const min = options?.min ?? -9999;
  const max = options?.max ?? 9999;
  if (value < min || value > max) {
    return { ok: false, error: `${label} must be between ${min} and ${max}` };
  }
  return { ok: true, value };
};

export const parseIndex = (
  input: string,
  maxExclusive: number
): { ok: true; value: number } | { ok: false; error: string } => {
  const parsed = parseNumber(input, { min: 0, max: 9999, label: 'Index' });
  if (!parsed.ok) return parsed;
  if (parsed.value >= maxExclusive && maxExclusive === 0) {
    return { ok: false, error: 'Structure is empty' };
  }
  if (parsed.value < 0 || parsed.value >= maxExclusive) {
    return {
      ok: false,
      error: `Index must be between 0 and ${Math.max(maxExclusive - 1, 0)}`,
    };
  }
  return parsed;
};

export const randomValue = (min = 1, max = 99): number =>
  Math.floor(Math.random() * (max - min + 1)) + min;

export const randomValues = (count: number, min = 1, max = 99): number[] =>
  Array.from({ length: count }, () => randomValue(min, max));

export const uid = (): string =>
  `n_${Math.random().toString(36).slice(2, 9)}_${Date.now().toString(36)}`;
