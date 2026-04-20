import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Clinic } from '../types/Clinic';
import { palette } from '../theme/colors';

type ClinicCardProps = {
  clinic: Clinic;
  onPress?: () => void;
  selected?: boolean;
};

export function ClinicCard({ clinic, onPress, selected }: ClinicCardProps) {
  return (
    <Pressable onPress={onPress} style={[styles.card, selected && styles.selectedCard]}>
      <View style={styles.header}>
        <Text style={styles.name}>{clinic.name}</Text>
        <Text style={styles.rating}>{clinic.rating.toFixed(1)} ★</Text>
      </View>
      <Text style={styles.speciality}>{clinic.speciality}</Text>
      <Text style={styles.address}>{clinic.address}</Text>
      <View style={styles.metaRow}>
        <Text style={styles.metaText}>{clinic.hours}</Text>
        <Text style={styles.metaText}>{clinic.distanceKm} km</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#eee',
  },
  selectedCard: {
    borderColor: '#4338ca',
    shadowColor: '#4338ca',
    shadowOpacity: 0.12,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 10 },
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  name: {
    color: palette.text,
    fontSize: 16,
    fontWeight: '700',
    flex: 1,
    marginRight: 10,
  },
  rating: {
    color: palette.primary,
    fontWeight: '700',
  },
  speciality: {
    color: palette.secondaryText,
    marginBottom: 6,
  },
  address: {
    color: palette.secondaryText,
    marginBottom: 10,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metaText: {
    color: palette.secondaryText,
    fontSize: 12,
  },
});
