import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { palette } from '../theme/colors';

type SearchBarProps = {
  query: string;
  onChange: (value: string) => void;
};

export function SearchBar({ query, onChange }: SearchBarProps) {
  return (
    <View style={styles.container}>
      <TextInput
        value={query}
        onChangeText={onChange}
        placeholder="Search clinics, speciality, or address"
        placeholderTextColor="#9ca3af"
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginBottom: 18,
  },
  input: {
    color: palette.text,
    fontSize: 16,
  },
});
