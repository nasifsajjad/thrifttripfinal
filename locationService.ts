
import { LocationData } from '../types';

/**
 * Detects user location using IP-based geolocation services.
 * Does not require browser permission.
 * Uses a waterfall of multiple services to ensure reliability.
 */
export const detectLocation = async (): Promise<LocationData> => {
  const DEFAULT_LOCATION: LocationData = {
    city: 'London',
    country: 'United Kingdom',
    currency: 'GBP'
  };

  // Waterfall of providers. db-ip.com is a strong primary for simple browser fetch.
  const providers = [
    async () => {
      // db-ip.com free API (self)
      const res = await fetch('https://api.db-ip.com/v2/free/self');
      if (!res.ok) throw new Error('db-ip failed');
      const data = await res.json();
      // db-ip returns {ipAddress, continentCode, continentName, countryCode, countryName, stateProv, city}
      return {
        city: data.city,
        country: data.countryName,
        currency: '' // Currency not provided by db-ip, will attempt to resolve in SearchForm or fallback
      };
    },
    async () => {
      // freeipapi.com
      const res = await fetch('https://freeipapi.com/api/json');
      if (!res.ok) throw new Error('freeipapi failed');
      const data = await res.json();
      return {
        city: data.cityName,
        country: data.countryName,
        currency: data.currencyCode
      };
    },
    async () => {
      // ipwho.is
      const res = await fetch('https://ipwho.is/');
      const data = await res.json();
      if (!data.success) throw new Error('ipwhois failed');
      return {
        city: data.city,
        country: data.country,
        currency: data.currency_code
      };
    },
    async () => {
      // ipapi.co
      const res = await fetch('https://ipapi.co/json/');
      if (!res.ok) throw new Error('ipapi failed');
      const data = await res.json();
      return {
        city: data.city,
        country: data.country_name,
        currency: data.currency
      };
    }
  ];

  for (const getLoc of providers) {
    try {
      const loc = await getLoc();
      if (loc.city && loc.country) {
        console.log(`[LocationService] Successfully detected: ${loc.city}, ${loc.country}`);
        return loc as LocationData;
      }
    } catch (e) {
      console.warn(`[LocationService] A provider failed:`, e);
    }
  }

  console.error("[LocationService] All geolocation providers failed. Falling back to default.");
  return DEFAULT_LOCATION;
};
