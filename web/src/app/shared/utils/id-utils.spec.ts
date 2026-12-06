import { describe, expect, it } from 'vitest';
import { getShortId } from './id-utils';

describe('getShortId', () => {
  it('returns the last 8 characters of a longer ID', () => {
    expect(getShortId('k57abcdefghijklmn12345678')).toBe('12345678');
  });

  it('returns an 8-character ID unchanged', () => {
    expect(getShortId('abcd1234')).toBe('abcd1234');
  });

  it('returns IDs shorter than 8 characters unchanged', () => {
    expect(getShortId('abc')).toBe('abc');
    expect(getShortId('')).toBe('');
  });
});
