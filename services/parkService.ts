import { MOCK_PARKS } from '../data/mockParks';
import { Park } from '../types/park';
import { npsService } from './npsService';

function mockSearch(query: string): Park[] {
  if (!query) return [];
  const lower = query.toLowerCase();
  return MOCK_PARKS.filter(
    (p) => p.name.toLowerCase().includes(lower) || p.location.toLowerCase().includes(lower)
  );
}

export const parkService = {
  async getAllParks(): Promise<Park[]> {
    try {
      return await npsService.getAllParks();
    } catch (err) {
      if (__DEV__) console.warn('[parkService] NPS API unreachable, using mock data:', err);
      return MOCK_PARKS;
    }
  },

  async searchParks(query: string): Promise<Park[]> {
    try {
      return await npsService.searchParks(query);
    } catch (err) {
      if (__DEV__) console.warn('[parkService] NPS API unreachable, using mock data:', err);
      return mockSearch(query);
    }
  },

  async getParkById(id: string): Promise<Park | undefined> {
    try {
      return await npsService.getParkById(id);
    } catch (err) {
      if (__DEV__) console.warn('[parkService] NPS API unreachable, using mock data:', err);
      return MOCK_PARKS.find((p) => p.id === id);
    }
  },
};
