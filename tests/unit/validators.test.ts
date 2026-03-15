import { validateAmount, validateCurrency, validateEmail, generateId } from '../../src/utils/validators';

describe('Task 1: Validation Helpers', () => {
  
  describe('validateAmount', () => {
    test('1. returns true for 100', () => expect(validateAmount(100)).toBe(true));
    test('2. returns true for 1 (minimum boundary)', () => expect(validateAmount(1)).toBe(true));
    test('3. returns false for 0', () => expect(validateAmount(0)).toBe(false));
    test('4. returns false for -1', () => expect(validateAmount(-1)).toBe(false));
    test('5. returns false for 9.99 (decimal not allowed)', () => expect(validateAmount(9.99)).toBe(false));
    test('6. returns false for null', () => expect(validateAmount(null)).toBe(false));
    test('7. returns false for a string like "100"', () => expect(validateAmount('100')).toBe(false));
  });

  describe('validateCurrency', () => {
    test('8. returns true for "usd"', () => expect(validateCurrency('usd')).toBe(true));
    test('9. returns false for "us" (too short)', () => expect(validateCurrency('us')).toBe(false));
    test('10. returns false for "usdd" (too long)', () => expect(validateCurrency('usdd')).toBe(false));
    test('11. returns false for an empty string', () => expect(validateCurrency('')).toBe(false));
  });

  describe('validateEmail', () => {
    test('12. returns true for "brinte@gmail.com"', () => expect(validateEmail('brinte@gmail.com')).toBe(true));
    test('13. returns false for a string with no "@"', () => expect(validateEmail('brinte.gmail.com')).toBe(false));
    test('14. returns false for an empty string', () => expect(validateEmail('')).toBe(false));
  });

  describe('generateId', () => {
    test('15. returns a string starting with the given prefix', () => {
      const id = generateId('pay');
      expect(id.startsWith('pay_')).toBe(true);
    });
    test('16. returns a different value on each call', () => {
      const id1 = generateId('cus');
      const id2 = generateId('cus');
      expect(id1).not.toBe(id2);
    });
  });
});