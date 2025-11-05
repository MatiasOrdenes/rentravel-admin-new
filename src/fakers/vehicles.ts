export interface FakeVehicle {
  id: number;
  name: string;
  image: string;
  city: string;
  passengers: number;
  pricePerDay: number;
  type: 'rv' | 'roof-tent' | 'trailer';
  rating: number;
  isAvailable: boolean;
}

const fakeVehicles = (): FakeVehicle[] => [
  {
    id: 1,
    name: "Winnebago Travato",
    image: "https://picsum.photos/400/300?random=1",
    city: "Santiago",
    passengers: 4,
    pricePerDay: 25000,
    type: 'rv',
    rating: 4.8,
    isAvailable: true,
  },
  {
    id: 2,
    name: "Ford Transit Camper",
    image: "https://picsum.photos/400/300?random=2",
    city: "Valparaíso", 
    passengers: 2,
    pricePerDay: 18000,
    type: 'rv',
    rating: 4.6,
    isAvailable: true,
  },
  {
    id: 3,
    name: "Roof Tent Adventure",
    image: "https://picsum.photos/400/300?random=3",
    city: "La Serena",
    passengers: 2,
    pricePerDay: 12000,
    type: 'roof-tent',
    rating: 4.4,
    isAvailable: true,
  },
  {
    id: 4,
    name: "Travel Trailer Deluxe",
    image: "https://picsum.photos/400/300?random=4",
    city: "Puerto Varas",
    passengers: 6,
    pricePerDay: 22000,
    type: 'trailer',
    rating: 4.7,
    isAvailable: true,
  },
  {
    id: 5,
    name: "Compact RV Explorer",
    image: "https://picsum.photos/400/300?random=5",
    city: "Antofagasta",
    passengers: 3,
    pricePerDay: 20000,
    type: 'rv',
    rating: 4.5,
    isAvailable: false,
  }
];

export default {
  fakeVehicles,
};