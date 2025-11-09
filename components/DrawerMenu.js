import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function DrawerMenu({ onNavigate }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => onNavigate('Home')} style={styles.item}>
        <Text style={styles.text}>Home</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => onNavigate('Favorites')} style={styles.item}>
        <Text style={styles.text}>Favorites</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    paddingVertical: 20,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  item: {
    paddingVertical: 10,
  },
  text: {
    color: colors.textPrimary,
    fontSize: 18,
  },
});
