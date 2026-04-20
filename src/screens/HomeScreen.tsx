import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SheetManager } from 'react-native-actions-sheet';
import { Clinic } from '../types/Clinic';
import { SearchBar } from '../components/SearchBar';
import { ClinicMap } from '../components/ClinicMap';
import { ClinicActionSheet } from '../components/ClinicActionSheet';
import { useClinicMap } from '../hooks/useClinicMap';
import { palette } from '../theme/colors';
import { spacing } from '../theme/spacing';

type HomeScreenProps = {
  clinics: Clinic[];
  selectedClinicId?: string;
  initialRegion: {
    latitude: number;
    longitude: number;
    latitudeDelta: number;
    longitudeDelta: number;
  };
  onClinicHighlight: (clinicId: string) => void;
  onClinicSelect: (clinic: Clinic) => void;
};

export function HomeScreen({
  clinics,
  selectedClinicId,
  initialRegion,
  onClinicHighlight,
  onClinicSelect,
}: HomeScreenProps) {
  const {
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
  } = useClinicMap(clinics, initialRegion);

  useEffect(() => {
    SheetManager.show('clinic-sheet');
  }, []);

  const openClinicSheet = async () => {
    await SheetManager.show('clinic-sheet');
  };

  const handleMarkerPress = (clinic: Clinic) => {
    onClinicHighlight(clinic.id);
    SheetManager.show('clinic-sheet');
  };

  return (
    <View style={styles.container}>
      <ClinicMap
        clinics={visibleClinics}
        selectedClinicId={selectedClinicId}
        region={region}
        onMarkerPress={handleMarkerPress}
        onRegionChangeComplete={setRegion}
        style={styles.map}
      />

      <View style={styles.topOverlay} pointerEvents="box-none">
        <SearchBar query={query} onChange={setQuery} />
        <View style={styles.headerRow}>
          <Text style={styles.regionHint}>{visibleClinics.length} clinics in view</Text>
        </View>
      </View>

      <View style={styles.bottomOverlay} pointerEvents="box-none">
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.button} onPress={openClinicSheet}>
            <Text style={styles.buttonText}>Browse clinics</Text>
          </TouchableOpacity>
        </View>

        
      </View>

      <ClinicActionSheet
        id="clinic-sheet"
        clinics={visibleClinics}
        selectedClinicId={selectedClinicId}
        filterMode={filterMode}
        setFilterMode={setFilterMode}
        specialties={specialties}
        selectedSpeciality={selectedSpeciality}
        setSelectedSpeciality={setSelectedSpeciality}
        onSelectClinic={onClinicSelect}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.background,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: palette.text,
    marginBottom: spacing.sm,
    maxWidth: '75%',
  },
  regionHint: {
    color: '#fff',
    fontSize: 13,
    marginTop: 6,
  },
  subtitle: {
    color: '#f8fafc',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: spacing.lg,
    maxWidth: '95%',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  selectedCard: {
    marginTop: spacing.lg,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 20,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(148,163,184,0.22)',
  },
  selectedLabel: {
    color: palette.secondaryText,
    marginBottom: spacing.xs,
    fontWeight: '600',
  },
  selectedName: {
    color: palette.text,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  selectedMeta: {
    color: palette.secondaryText,
    fontSize: 14,
  },
  topOverlay: {
    position: 'absolute',
    top: 32,
    left: 20,
    right: 20,
  },
  bottomOverlay: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 120,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  button: {
    backgroundColor: palette.primary,
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
});
