import { Clinic } from '../types/Clinic';
import { clinics } from '../data/clinics';

export async function fetchNearbyClinics(): Promise<Clinic[]> {
  await new Promise<void>((resolve) => setTimeout(() => resolve(), 250));
  return clinics;
}
