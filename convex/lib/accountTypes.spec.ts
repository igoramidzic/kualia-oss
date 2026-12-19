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
  ])('maps %s to %s', (accountType, expected) => {
    expect(getAccountTypeCategory(accountType)).toBe(expected);
  });

  it.each(['', 'checking', 'banking', 'Banking_checking', 'other_account', 'xbanking_checking'])(
    'returns null for unrecognized type %j',
    (accountType) => {
      expect(getAccountTypeCategory(accountType)).toBeNull();
    }
  );
});

describe('isLiabilityAccountType / isAssetAccountType', () => {
  it.each([
    ['banking_checking', false, true],
    ['investment_retirement', false, true],
    ['credit_credit_card', true, false],
    ['loan_student', true, false],
    ['unknown_type', false, false],
  ])('classifies %s (liability=%s, asset=%s)', (accountType, liability, asset) => {
    expect(isLiabilityAccountType(accountType)).toBe(liability);
    expect(isAssetAccountType(accountType)).toBe(asset);
  });
});
