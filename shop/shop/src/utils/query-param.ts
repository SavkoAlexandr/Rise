import type { ParsedQs } from 'qs';

export function getFirstQueryString(query: ParsedQs, key: string): string | undefined {
  const value = query[key];
  if (typeof value === 'string') {
    return value;
  }
  if (Array.isArray(value)) {
    const first = value[0];
    if (typeof first === 'string') {
      return first;
    }
  }
  return undefined;
}
