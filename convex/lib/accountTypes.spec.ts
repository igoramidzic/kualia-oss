import { describe, expect, it } from 'vitest';

import {
  AccountTypeCategory,
  getAccountTypeCategory,
  isAssetAccountType,
  isLiabilityAccountType,
} from './accountTypes';

describe('getAccountTypeCategory', () => {
  it.each([
    ['banking_checking', AccountTypeCategory.BANKING],
    ['banking_savings', AccountTypeCategory.BANKING],
    ['credit_credit_card', AccountTypeCategory.CREDIT],
    ['investment_brokerage', AccountTypeCategory.INVESTMENT],
    ['loan_mortgage', AccountTypeCategory.LOAN],
  ])('maps %j to its category', (accountType, expected) => {
    expect(getAccountTypeCategory(accountType)).toBe(expected);
  });

  it.each(['', 'banking', 'checking', 'Banking_checking', 'other_account', ' credit_card'])(
    'returns null for unrecognized %j',
    (accountType) => {
      expect(getAccountTypeCategory(accountType)).toBeNull();
    }
  );
});

describe('isLiabilityAccountType / isAssetAccountType', () => {
  it.each([
    ['banking_checking', false, true],
    ['investment_brokerage', false, true],
    ['credit_credit_card', true, false],
    ['loan_student', true, false],
    ['unknown_type', false, false],
  ])('classifies %j (liability=%s, asset=%s)', (accountType, liability, asset) => {
    expect(isLiabilityAccountType(accountType)).toBe(liability);
    expect(isAssetAccountType(accountType)).toBe(asset);
  });
});
