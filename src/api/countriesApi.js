import axiosClient from './axiosClient';

const fields = 'fields=name,capital,region,population,flags,cca3,subregion';

export const countriesApi = {
  // Get all countries (optimized with specific fields)
  getAll: () => axiosClient.get(`/all?${fields}`),

  // Search by name
  searchByName: (name) => axiosClient.get(`/name/${name}?${fields}`),

  // Filter by region
  filterByRegion: (region) => axiosClient.get(`/region/${region}?${fields}`),

  // Get full details by country code
  getByCode: (code) => axiosClient.get(`/alpha/${code}?fields=name,capital,region,subregion,population,flags,cca3,borders,tld,currencies,languages,coatOfArms,maps`),

  // Get specific fields for border countries
  getBorderCountries: (codes) => {
    if (!codes || codes.length === 0) return Promise.resolve([]);
    return axiosClient.get(`/alpha?codes=${codes.join(',')}&fields=name,cca3`);
  }
};
