/**
 * Formats a number with commas (e.g., 1000000 -> 1,000,000)
 */
export const formatPopulation = (population) => {
  if (population === undefined || population === null) return 'N/A';
  return new Intl.NumberFormat('en-US').format(population);
};

/**
 * Extracts and formats multiple languages from the API response
 */
export const formatLanguages = (languages) => {
  if (!languages) return 'N/A';
  return Object.values(languages).join(', ');
};

/**
 * Extracts and formats multiple currencies from the API response
 */
export const formatCurrencies = (currencies) => {
  if (!currencies) return 'N/A';
  return Object.values(currencies)
    .map((currency) => `${currency.name} (${currency.symbol || ''})`)
    .join(', ');
};
