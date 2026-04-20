import React, { useEffect, useRef } from 'react';
import { View, Text, FlatList, StyleSheet, Pressable } from 'react-native';
import ActionSheet, { SheetManager } from 'react-native-actions-sheet';
import { Clinic } from '../types/Clinic';
import { ClinicCard } from './ClinicCard';
import { palette } from '../theme/colors';
import type { FilterMode } from '../utils/filters';

type ClinicActionSheetProps = {
  id: string;
  clinics: Clinic[];
  selectedClinicId?: string;
  filterMode: FilterMode;
  setFilterMode: (mode: FilterMode) => void;
  specialties: string[];
  selectedSpeciality: string | null;
  setSelectedSpeciality: (speciality: string | null) => void;
  onSelectClinic: (clinic: Clinic) => void;
};

export function ClinicActionSheet({
  id,
  clinics,
  selectedClinicId,
  filterMode,
  setFilterMode,
  specialties,
  selectedSpeciality,
  setSelectedSpeciality,
  onSelectClinic,
}: ClinicActionSheetProps) {
  const listRef = useRef<FlatList<Clinic>>(null);

  const sortedClinics = selectedClinicId
    ? [...clinics].sort((a, b) => (a.id === selectedClinicId ? -1 : b.id === selectedClinicId ? 1 : 0))
    : clinics;

  useEffect(() => {
    if (!selectedClinicId || sortedClinics.length === 0) return;

    const index = sortedClinics.findIndex((clinic) => clinic.id === selectedClinicId);
    if (index >= 0) {
      listRef.current?.scrollToIndex({ index, animated: true, viewPosition: 0.3 });
    }
  }, [selectedClinicId, sortedClinics]);

  return (
    <ActionSheet
      id={id}
      indicatorStyle={styles.indicator}
      containerStyle={styles.container}
      snapPoints={[44, 82]}
      initialSnapIndex={0}
      gestureEnabled
      enableGesturesInScrollView
      useBottomSafeAreaPadding
      overdrawSize={150}
      overdrawEnabled
    >
      <View style={styles.header}>
        <Text style={styles.title}>Nearby clinics</Text>
        <Text style={styles.subtitle}>Drag to expand and tap a clinic to view details.</Text>
        <View style={styles.chipRow}>
          {['all', 'openNow', 'speciality'].map((mode) => (
            <Pressable
              key={mode}
              style={[
                styles.chip,
                filterMode === mode && styles.chipSelected,
              ]}
              onPress={() => {
                setFilterMode(mode as FilterMode);
                if (mode !== 'speciality') {
                  setSelectedSpeciality(null);
                }
              }}
            >
              <Text style={[styles.chipText, filterMode === mode && styles.chipTextSelected]}>
                {mode === 'all' ? 'All' : mode === 'openNow' ? 'Open Now' : 'By Speciality'}
              </Text>
            </Pressable>
          ))}
        </View>
        {filterMode === 'speciality' ? (
          <View style={styles.specialityRow}>
            {specialties.map((speciality) => (
              <Pressable
                key={speciality}
                style={[
                  styles.chip,
                  selectedSpeciality === speciality && styles.chipSelected,
                ]}
                onPress={() => setSelectedSpeciality(speciality)}
              >
                <Text style={[styles.chipText, selectedSpeciality === speciality && styles.chipTextSelected]}>
                  {speciality}
                </Text>
              </Pressable>
            ))}
          </View>
        ) : null}
      </View>
      {sortedClinics.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No clinics match the current map region.</Text>
        </View>
      ) : (
        <FlatList
          ref={listRef}
          data={sortedClinics}
          keyExtractor={(clinic) => clinic.id}
          renderItem={({ item }) => (
            <ClinicCard
              clinic={item}
              selected={item.id === selectedClinicId}
              onPress={() => {
                SheetManager.hide(id);
                onSelectClinic(item);
              }}
            />
          )}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          getItemLayout={(_, index) => ({ length: 128, offset: 128 * index, index })}
        />
      )}
    </ActionSheet>
  );
}

const styles = StyleSheet.create({
  container: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: palette.surface,
  },
  indicator: {
    backgroundColor: '#c7d2fe',
    width: 48,
  },
  header: {
    paddingTop: 18,
    paddingBottom: 12,
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: palette.text,
  },
  subtitle: {
    color: palette.secondaryText,
    marginTop: 6,
    fontSize: 13,
    textAlign: 'center',
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: 12,
    marginHorizontal: -4,
  },
  specialityRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: 10,
    marginHorizontal: -4,
  },
  chip: {
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'transparent',
    margin: 4,
  },
  chipSelected: {
    backgroundColor: palette.primary,
    borderColor: palette.primaryVariant,
  },
  chipText: {
    color: palette.text,
    fontWeight: '600',
  },
  chipTextSelected: {
    color: '#fff',
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  emptyState: {
    padding: 24,
    alignItems: 'center',
  },
  emptyText: {
    color: palette.secondaryText,
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 20,
  },
});
