export type Coordinates = { latitude: number; longitude: number };

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

export function getDistanceKm(
  userCoords: Coordinates,
  clinicCoords: Coordinates,
): number {
  const earthRadiusKm = 6371;
  const dLat = toRadians(clinicCoords.latitude - userCoords.latitude);
  const dLon = toRadians(clinicCoords.longitude - userCoords.longitude);

  const lat1 = toRadians(userCoords.latitude);
  const lat2 = toRadians(clinicCoords.latitude);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.sin(dLon / 2) ** 2 * Math.cos(lat1) * Math.cos(lat2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return Number((earthRadiusKm * c).toFixed(1));
}
