import { describe, expect, it } from 'vitest';
import { findFullId } from './id-utils';

describe('findFullId', () => {
  const items = [{ id: 'aaaaaaaa11111111' }, { id: 'bbbbbbbb22222222' }, { id: '22222222' }];

  it('returns the id when given an exact full id match', () => {
    expect(findFullId('aaaaaaaa11111111', items)).toBe('aaaaaaaa11111111');
  });

  it('resolves an 8-character short id to the full id', () => {
    expect(findFullId('11111111', items)).toBe('aaaaaaaa11111111');
  });

  it('prefers an exact match over a short id suffix match', () => {
    expect(findFullId('22222222', items)).toBe('22222222');
  });

  it('does not suffix-match ids that are not exactly 8 characters', () => {
    expect(findFullId('1111111', items)).toBeNull();
    expect(findFullId('a11111111', items)).toBeNull();
  });

  it('returns null when nothing matches', () => {
    expect(findFullId('zzzzzzzz', items)).toBeNull();
    expect(findFullId('11111111', [])).toBeNull();
  });
});
