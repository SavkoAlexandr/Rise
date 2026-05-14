export function toFiniteNumber(
  value: number | string | undefined | null,
  fallback: number,
): number {
  if (value == null) {
    return fallback;
  }
  if (typeof value === 'number' && !Number.isNaN(value)) {
    return value;
  }
  const n = Number(value);
  return Number.isNaN(n) ? fallback : n;
}
