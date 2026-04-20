export type Coordinates = {
  latitude: number;
  longitude: number;
};

export type Clinic = {
  id: string;
  name: string;
  speciality: string;
  rating: number;
  address: string;
  hours: string;
  coordinates: Coordinates;
  distanceKm: number;
};
