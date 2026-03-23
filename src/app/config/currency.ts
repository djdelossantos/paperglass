// Currency configuration for the platform
export const CURRENCY = {
  symbol: '₱',
  code: 'PHP',
  name: 'Philippine Peso',
};

// Format currency value
export const formatCurrency = (amount: number): string => {
  return `${CURRENCY.symbol}${amount.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};
