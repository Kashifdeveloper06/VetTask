import { useMemo, useState } from 'react';
import type { Region } from 'react-native-maps';
import { Clinic } from '../types/Clinic';
import {
  filterClinicsBySearch,
  getClinicsInRegion,
  filterClinicsByStatus,
  getSpecialities,
  FilterMode,
} from '../utils/filters';

type UseClinicMapState = {
  query: string;
  setQuery: (value: string) => void;
  region: Region;
  setRegion: (region: Region) => void;
  visibleClinics: Clinic[];
  filterMode: FilterMode;
  setFilterMode: (mode: FilterMode) => void;
  specialties: string[];
  selectedSpeciality: string | null;
  setSelectedSpeciality: (speciality: string | null) => void;
};

export function useClinicMap(clinics: Clinic[], initialRegion: Region): UseClinicMapState {
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState(initialRegion);
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [selectedSpeciality, setSelectedSpeciality] = useState<string | null>(null);

  const filteredClinics = useMemo(
    () => filterClinicsBySearch(clinics, query),
    [clinics, query],
  );

  const statusFiltered = useMemo(
    () => filterClinicsByStatus(filteredClinics, filterMode, selectedSpeciality),
    [filteredClinics, filterMode, selectedSpeciality],
  );

  const visibleClinics = useMemo(
    () => getClinicsInRegion(statusFiltered, region),
    [statusFiltered, region],
  );

  const specialties = useMemo(() => getSpecialities(clinics), [clinics]);

  return {
    query,
    setQuery,
    region,
    setRegion,
    visibleClinics,
    filterMode,
    setFilterMode,
    specialties,
    selectedSpeciality,
    setSelectedSpeciality,
  };
}
