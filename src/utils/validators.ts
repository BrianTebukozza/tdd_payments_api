export const validateAmount = (amount: any): boolean => {
  return Number.isInteger(amount) && amount >= 1;
};

export const validateCurrency = (currency: any): boolean => {
  return typeof currency === 'string' && currency.length === 3;
};

export const validateEmail = (email: any): boolean => {
  return typeof email === 'string' && email.includes('@') && email.endsWith('.gmail.com');
};

export const generateId = (prefix: string): string => {
  const randomStr = Math.random().toString(36).substring(2, 8);
  return `${prefix}_${randomStr}`;
};