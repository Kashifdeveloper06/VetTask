import React, { useRef } from 'react';
import { View, Text, StyleSheet, Platform, ViewStyle, StyleProp } from 'react-native';
import MapView, { Marker, Region, MapStyleElement } from 'react-native-maps';
import { Clinic } from '../types/Clinic';
import { palette } from '../theme/colors';

type ClinicMapProps = {
  clinics: Clinic[];
  selectedClinicId?: string;
  region: Region;
  onMarkerPress: (clinic: Clinic) => void;
  onRegionChangeComplete: (region: Region) => void;
  style?: StyleProp<ViewStyle>;
};

const customMapStyle: MapStyleElement[] = [
  {
    featureType: 'water',
    elementType: 'geometry',
    stylers: [{ color: '#dbeafe' }],
  },
  {
    featureType: 'landscape',
    elementType: 'geometry',
    stylers: [{ color: '#f8fafc' }],
  },
  {
    featureType: 'road',
    elementType: 'geometry',
    stylers: [{ color: '#e0e7ff' }],
  },
  {
    featureType: 'poi.business',
    elementType: 'geometry',
    stylers: [{ color: '#eef2ff' }],
  },
  {
    featureType: 'poi.park',
    elementType: 'geometry',
    stylers: [{ color: '#dbeafe' }],
  },
  {
    featureType: 'transit',
    elementType: 'geometry',
    stylers: [{ color: '#f3f4f6' }],
  },
  {
    featureType: 'road.highway',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#c7d2fe' }],
  },
  {
    featureType: 'road.local',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#4b5563' }],
  },
  {
    featureType: 'poi',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#374151' }],
  },
];

const defaultRegion: Region = {
  latitude: 37.7749,
  longitude: -122.4194,
  latitudeDelta: 0.16,
  longitudeDelta: 0.12,
};

export function ClinicMap({
  clinics,
  selectedClinicId,
  region,
  onMarkerPress,
  onRegionChangeComplete,
  style,
}: ClinicMapProps) {
  const mapRef = useRef<MapView>(null);

  const handleMarkerPress = (clinic: Clinic) => {
    mapRef.current?.animateToRegion(
      {
        ...clinic.coordinates,
        latitudeDelta: 0.06,
        longitudeDelta: 0.05,
      },
      400,
    );
    onMarkerPress(clinic);
  };

  return (
    <View style={[styles.container, style]}>
      <MapView
        ref={mapRef}
        style={styles.map}
        customMapStyle={customMapStyle}
        region={region}
        onRegionChangeComplete={onRegionChangeComplete}
      >
        {clinics.map((clinic) => {
          const selected = clinic.id === selectedClinicId;
          return (
            <Marker
              key={clinic.id}
              coordinate={clinic.coordinates}
              onPress={() => handleMarkerPress(clinic)}
            >
              <View style={[styles.marker, selected && styles.selectedMarker]}>
                <View style={styles.markerIcon}>
                  <Text style={styles.markerIconText}>{clinic.rating.toFixed(1)}</Text>
                </View>
                <Text style={styles.markerText} numberOfLines={1}>
                  {clinic.speciality}
                </Text>
              </View>
            </Marker>
          );
        })}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
    backgroundColor: '#eef2ff',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  marker: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: palette.primary,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 5,
  },
  selectedMarker: {
    backgroundColor: palette.accent,
  },
  markerIcon: {
    width: 28,
    height: 28,
    borderRadius: 16,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  markerIconText: {
    color: palette.primary,
    fontWeight: '800',
    fontSize: 12,
  },
  markerText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: Platform.select({ ios: 12, android: 11 }),
    maxWidth: 90,
  },
  badge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(255,255,255,0.92)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  badgeText: {
    color: palette.text,
    fontWeight: '600',
    fontSize: 12,
  },
});
