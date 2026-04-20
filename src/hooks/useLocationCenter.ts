import { useEffect, useState } from 'react';
import { Platform, PermissionsAndroid } from 'react-native';
import type { Coordinates } from '../types/Clinic';

export const DEFAULT_CITY_CENTER: Coordinates = {
  latitude: 37.7749,
  longitude: -122.4194,
};

export function useLocationCenter() {
  const [userCoords] = useState<Coordinates>(DEFAULT_CITY_CENTER);
  const [permissionGranted, setPermissionGranted] = useState(false);
  const [locationResolved, setLocationResolved] = useState(false);

  useEffect(() => {
    async function requestPermission() {
      if (Platform.OS === 'android') {
        try {
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          );
          setPermissionGranted(granted === PermissionsAndroid.RESULTS.GRANTED);
        } catch {
          setPermissionGranted(false);
        }
      } else {
        setPermissionGranted(false);
      }
      setLocationResolved(true);
    }

    requestPermission();
  }, []);

  return {
    userCoords,
    permissionGranted,
    locationResolved,
    defaultRegion: {
      ...userCoords,
      latitudeDelta: 0.16,
      longitudeDelta: 0.12,
    },
  };
}
