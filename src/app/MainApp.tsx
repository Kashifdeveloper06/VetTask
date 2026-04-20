import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { SheetProvider } from 'react-native-actions-sheet';
import { fetchNearbyClinics } from '../services/clinicService';
import { Clinic } from '../types/Clinic';
import { HomeScreen } from '../screens/HomeScreen';
import { ClinicDetailScreen } from '../screens/ClinicDetailScreen';
import { palette } from '../theme/colors';
import { getDistanceKm } from '../utils/distance';
import { useLocationCenter } from '../hooks/useLocationCenter';

export function MainApp() {
  const { userCoords, locationResolved, defaultRegion } = useLocationCenter();
  const [rawClinics, setRawClinics] = useState<Clinic[]>([]);
  const [clinics, setClinics] = useState<Clinic[]>([]);
  const [selectedClinic, setSelectedClinic] = useState<Clinic | null>(null);
  const [selectedClinicId, setSelectedClinicId] = useState<string | undefined>(undefined);
  const [route, setRoute] = useState<'home' | 'detail'>('home');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNearbyClinics()
      .then(setRawClinics)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    setClinics(
      rawClinics.map((clinic) => ({
        ...clinic,
        distanceKm: getDistanceKm(userCoords, clinic.coordinates),
      })),
    );
  }, [rawClinics, userCoords]);

  const handleClinicHighlight = (clinicId: string) => {
    setSelectedClinicId(clinicId);
  };

  const handleClinicSelect = (clinic: Clinic) => {
    setSelectedClinic(clinic);
    setSelectedClinicId(clinic.id);
    setRoute('detail');
  };

  const handleBack = () => {
    setRoute('home');
  };

  return (
    <SafeAreaProvider>
      <SheetProvider>
        <View style={styles.appContainer}>
          <StatusBar barStyle="dark-content" backgroundColor={palette.background} />
          {loading || !locationResolved ? (
            <View style={styles.loaderContainer}>
              <ActivityIndicator size="large" color={palette.primary} />
            </View>
          ) : route === 'home' ? (
            <HomeScreen
              clinics={clinics}
              selectedClinicId={selectedClinicId}
              onClinicHighlight={handleClinicHighlight}
              onClinicSelect={handleClinicSelect}
              initialRegion={defaultRegion}
            />
          ) : selectedClinic ? (
            <ClinicDetailScreen clinic={selectedClinic} onBack={handleBack} />
          ) : (
            <HomeScreen
              clinics={clinics}
              selectedClinicId={selectedClinicId}
              initialRegion={defaultRegion}
              onClinicHighlight={handleClinicHighlight}
              onClinicSelect={handleClinicSelect}
            />
          )}
        </View>
      </SheetProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: palette.background,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
