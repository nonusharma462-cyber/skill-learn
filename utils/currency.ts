
import { Currency, ExchangeRates } from '../types';

const currencySymbols: Record<Currency, string> = {
  USD: '$',
  INR: '₹',
  EUR: '€',
};

const currencyLocales: Record<Currency, string> = {
  USD: 'en-US',
  INR: 'en-IN',
  EUR: 'de-DE',
};

export const formatCurrency = (
  baseAmountUSD: number,
  targetCurrency: Currency,
  rates: ExchangeRates
): string => {
  const convertedAmount = baseAmountUSD * rates[targetCurrency];
  const formatter = new Intl.NumberFormat(currencyLocales[targetCurrency], {
    style: 'currency',
    currency: targetCurrency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  // For INR, Intl.NumberFormat might add the ISO code "INR" instead of just the symbol.
  // A simple replace can fix this for a cleaner display.
  if (targetCurrency === 'INR') {
    return formatter.format(convertedAmount).replace('INR', '₹').trim();
  }

  return formatter.format(convertedAmount);
};
