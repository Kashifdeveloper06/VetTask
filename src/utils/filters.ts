import { Clinic } from '../types/Clinic';
import type { Region } from 'react-native-maps';

export type FilterMode = 'all' | 'openNow' | 'speciality';

export function filterClinicsBySearch(clinics: Clinic[], query: string): Clinic[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return clinics;

  return clinics.filter((clinic) => {
    return [clinic.name, clinic.speciality, clinic.address]
      .join(' ')
      .toLowerCase()
      .includes(normalized);
  });
}

function parseTime(value: string) {
  const [hourMinute, meridiem] = value.trim().split(' ');
  const [hour, minute] = hourMinute.split(':').map(Number);

  if (meridiem === 'PM' && hour !== 12) {
    return (hour + 12) * 60 + minute;
  }
  if (meridiem === 'AM' && hour === 12) {
    return minute;
  }

  return hour * 60 + minute;
}

export function isClinicOpenNow(clinic: Clinic): boolean {
  if (clinic.hours.toLowerCase().includes('24/7')) {
    return true;
  }

  const parts = clinic.hours.split('-').map((part) => part.trim());
  if (parts.length !== 2) return false;

  const openMinutes = parseTime(parts[0]);
  const closeMinutes = parseTime(parts[1]);
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  return currentMinutes >= openMinutes && currentMinutes <= closeMinutes;
}

export function filterClinicsByStatus(
  clinics: Clinic[],
  mode: FilterMode,
  speciality: string | null,
): Clinic[] {
  if (mode === 'openNow') {
    return clinics.filter(isClinicOpenNow);
  }

  if (mode === 'speciality' && speciality) {
    return clinics.filter((clinic) => clinic.speciality === speciality);
  }

  return clinics;
}

export function getSpecialities(clinics: Clinic[]): string[] {
  return Array.from(new Set(clinics.map((clinic) => clinic.speciality)));
}

export function getClinicsInRegion(clinics: Clinic[], region: Region): Clinic[] {
  const latMin = region.latitude - region.latitudeDelta / 2;
  const latMax = region.latitude + region.latitudeDelta / 2;
  const lngMin = region.longitude - region.longitudeDelta / 2;
  const lngMax = region.longitude + region.longitudeDelta / 2;

  return clinics.filter((clinic) => {
    const { latitude, longitude } = clinic.coordinates;
    return latitude >= latMin && latitude <= latMax && longitude >= lngMin && longitude <= lngMax;
  });
}
