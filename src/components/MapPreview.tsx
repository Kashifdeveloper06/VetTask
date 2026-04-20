import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { palette } from '../theme/colors';

export function MapPreview() {
  return (
    <View style={styles.mapContainer}>
      <View style={styles.mapHeader}>
        <Text style={styles.mapLabel}>Map preview</Text>
      </View>
      <View style={styles.mapBody}>
        <Text style={styles.mapText}>Map placeholder for clinic discovery</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mapContainer: {
    height: 260,
    borderRadius: 24,
    backgroundColor: '#eef2ff',
    overflow: 'hidden',
    marginBottom: 20,
  },
  mapHeader: {
    backgroundColor: '#4338ca',
    padding: 12,
  },
  mapLabel: {
    color: '#fff',
    fontWeight: '700',
  },
  mapBody: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapText: {
    color: '#6d28d9',
    textAlign: 'center',
    paddingHorizontal: 24,
  },
});
