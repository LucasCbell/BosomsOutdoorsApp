import { Park } from '../types/park';

export const MOCK_PARKS: Park[] = [
  {
    id: 'yosemite',
    name: 'Yosemite National Park',
    location: 'California',
    coordinates: { lat: 37.8651, lon: -119.5383 },
    description: "Yosemite National Park is in California's Sierra Nevada mountains. It's famed for its giant, ancient sequoia trees, and for Tunnel View, the iconic vista of towering Bridalveil Fall and the granite cliffs of El Capitan and Half Dome.",
    amenities: ['Camping Available', 'Hiking Trails', 'Visitor Center', 'Limited Cell Service'],
  },
  {
    id: 'yellowstone',
    name: 'Yellowstone National Park',
    location: 'Wyoming',
    coordinates: { lat: 44.4280, lon: -110.5885 },
    description: 'Yellowstone is the first national park in the world. Known for its geothermal features including the famous Old Faithful geyser.',
    amenities: ['Camping Available', 'Hiking Trails', 'Visitor Center', 'Hot Springs'],
  },
  {
    id: 'grand-canyon',
    name: 'Grand Canyon National Park',
    location: 'Arizona',
    coordinates: { lat: 36.1069, lon: -112.1129 },
    description: 'The Grand Canyon is a steep-sided canyon carved by the Colorado River in Arizona.',
    amenities: ['Camping Available', 'Hiking Trails', 'Visitor Center', 'Scenic Overlooks'],
  },
  {
    id: 'zion',
    name: 'Zion National Park',
    location: 'Utah',
    coordinates: { lat: 37.2982, lon: -112.9789 },
    description: 'Zion National Park is a nature preserve in southwestern Utah.',
    amenities: ['Camping Available', 'Hiking Trails', 'Visitor Center', 'Slot Canyons'],
  },
  {
    id: 'glacier',
    name: 'Glacier National Park',
    location: 'Montana',
    coordinates: { lat: 48.7519, lon: -114.0081 },
    description: 'Glacier National Park is a mountain wilderness park that straddles the Continental Divide.',
    amenities: ['Camping Available', 'Hiking Trails', 'Visitor Center', 'Mountain Lakes'],
  },
  {
    id: 'smoky-mountains',
    name: 'Great Smoky Mountains',
    location: 'Tennessee/North Carolina',
    coordinates: { lat: 35.6832, lon: -83.5007 },
    description: 'The Great Smoky Mountains are a mountain range straddling the border between Tennessee and North Carolina.',
    amenities: ['Camping Available', 'Hiking Trails', 'Visitor Center', 'Waterfalls'],
  },
];