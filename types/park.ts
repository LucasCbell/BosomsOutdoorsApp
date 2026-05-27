export interface Park {
  id: string;
  name: string;
  location: string;
  description?: string;
  coordinates?: {
    lat: number;
    lon: number;
  };
  imageUrl?: string;
  amenities?: string[];
  directionsUrl?: string;
  operatingHours?: {
    name: string;
    description: string;
  }[];
}