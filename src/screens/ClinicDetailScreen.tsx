import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking, Platform } from 'react-native';
import { Clinic } from '../types/Clinic';
import { palette } from '../theme/colors';
import { spacing } from '../theme/spacing';

type ClinicDetailScreenProps = {
  clinic: Clinic;
  onBack: () => void;
};

export function ClinicDetailScreen({ clinic, onBack }: ClinicDetailScreenProps) {
  const openNativeMaps = () => {
    const scheme = Platform.OS === 'ios' ? 'maps:' : 'geo:';
    const url = `${scheme}${clinic.coordinates.latitude},${clinic.coordinates.longitude}?q=${encodeURIComponent(
      clinic.address,
    )}`;
    Linking.openURL(url).catch(() => {
      Linking.openURL(`https://maps.google.com/?q=${encodeURIComponent(clinic.address)}`);
    });
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>
      <View style={styles.content}>
        <Text style={styles.title}>{clinic.name}</Text>
        <Text style={styles.subtitle}>{clinic.speciality}</Text>
        <View style={styles.rows}>
          <Text style={styles.label}>Address</Text>
          <Text style={styles.text}>{clinic.address}</Text>
          <TouchableOpacity style={styles.mapLink} onPress={openNativeMaps}>
            <Text style={styles.mapLinkText}>Open in maps</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.rows}>
          <Text style={styles.label}>Hours</Text>
          <Text style={styles.text}>{clinic.hours}</Text>
        </View>
        <View style={styles.rows}>
          <Text style={styles.label}>Rating</Text>
          <Text style={styles.text}>{clinic.rating.toFixed(1)} / 5</Text>
        </View>
        <View style={styles.rows}>
          <Text style={styles.label}>Distance</Text>
          <Text style={styles.text}>{clinic.distanceKm} km</Text>
        </View>
        <TouchableOpacity style={styles.bookButton} onPress={() => {}}>
          <Text style={styles.bookText}>Book Appointment</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.background,
    paddingTop: spacing.xl,
  },
  backButton: {
    marginLeft: spacing.lg,
    marginBottom: spacing.sm,
  },
  backText: {
    color: palette.primary,
    fontWeight: '700',
  },
  content: {
    flex: 1,
    backgroundColor: palette.surface,
    marginHorizontal: spacing.lg,
    borderRadius: 28,
    padding: spacing.xl,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 12 },
    shadowRadius: 24,
    elevation: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: palette.text,
    marginBottom: spacing.xs,
  },
  subtitle: {
    color: palette.secondaryText,
    fontSize: 16,
    marginBottom: spacing.lg,
  },
  rows: {
    marginBottom: spacing.md,
  },
  label: {
    color: palette.secondaryText,
    fontWeight: '700',
    marginBottom: 6,
  },
  text: {
    color: palette.text,
    fontSize: 16,
    lineHeight: 24,
  },
  mapLink: {
    marginTop: 8,
  },
  mapLinkText: {
    color: palette.primary,
    fontWeight: '700',
  },
  bookButton: {
    marginTop: spacing.xl,
    backgroundColor: palette.primary,
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: 'center',
  },
  bookText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
