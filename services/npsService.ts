import { Park } from '../types/park';

const NPS_BASE_URL = 'https://api.nps.gov/api/v1';
const API_KEY = process.env.EXPO_PUBLIC_NPS_API_KEY ?? '';

if (__DEV__ && !API_KEY) {
  console.warn('[npsService] EXPO_PUBLIC_NPS_API_KEY is not set. Restart the dev server after adding it to .env.local');
}

// ── NPS API response types ────────────────────────────────────────────────────

interface NpsImage {
  url: string;
  title: string;
  caption: string;
  credit: string;
  altText: string;
}

interface NpsOperatingHours {
  name: string;
  description: string;
  standardHours: Record<string, string>;
  exceptions: unknown[];
}

interface NpsAmenity {
  id: string;
  name: string;
}

interface NpsPark {
  id: string;
  parkCode: string;
  fullName: string;
  states: string;
  description: string;
  latLong: string;
  directionsUrl: string;
  operatingHours: NpsOperatingHours[];
  images: NpsImage[];
  amenities: (NpsAmenity | string)[];
}

interface NpsResponse {
  total: string;
  data: NpsPark[];
  limit: string;
  start: string;
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function parseLatLong(latLong: string): Park['coordinates'] {
  if (!latLong) return undefined;
  const latMatch = latLong.match(/lat:([-\d.]+)/);
  const lonMatch = latLong.match(/long:([-\d.]+)/);
  if (!latMatch || !lonMatch) return undefined;
  return { lat: parseFloat(latMatch[1]), lon: parseFloat(lonMatch[1]) };
}

function mapNpsPark(raw: NpsPark): Park {
  return {
    id: raw.parkCode,
    name: raw.fullName,
    location: raw.states,
    description: raw.description || undefined,
    coordinates: parseLatLong(raw.latLong),
    imageUrl: raw.images?.[0]?.url,
    amenities: raw.amenities?.map((a) => (typeof a === 'string' ? a : a.name)),
    directionsUrl: raw.directionsUrl || undefined,
    operatingHours: raw.operatingHours?.map((oh) => ({
      name: oh.name,
      description: oh.description,
    })),
  };
}

async function fetchParks(params: Record<string, string> = {}): Promise<Park[]> {
  const allParams: Record<string, string> = { api_key: API_KEY, limit: '50', ...params };
  const query = Object.entries(allParams)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&');
  const url = `${NPS_BASE_URL}/parks?${query}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`NPS API error: ${response.status} ${response.statusText}`);
  }

  const json: NpsResponse = await response.json();
  return json.data.map(mapNpsPark);
}

// ── Public service ────────────────────────────────────────────────────────────

export const npsService = {
  getAllParks(): Promise<Park[]> {
    return fetchParks();
  },

  searchParks(query: string): Promise<Park[]> {
    if (!query) return Promise.resolve([]);
    return fetchParks({ q: query });
  },

  async getParkById(parkCode: string): Promise<Park | undefined> {
    if (!parkCode) return undefined;
    const parks = await fetchParks({ parkCode });
    return parks[0];
  },
};
