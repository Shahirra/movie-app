import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Image } from 'react-native';
import colors from '../theme/colors';

const POSTER_URL = 'https://image.tmdb.org/t/p/w500';

export default function FavoritesScreen({ favorites, onSelectMovie, navigateBack }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={navigateBack}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Favorites</Text>
        <View style={{ width: 50 }} />
      </View>

      {favorites.length === 0 ? (
        <Text style={styles.empty}>No favorites yet</Text>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => onSelectMovie(item)}
            >
              <Image source={{ uri: POSTER_URL + item.poster_path }} style={styles.poster} />
              <View style={styles.info}>
                <Text style={styles.titleText}>{item.title}</Text>
                <Text style={styles.date}>{item.release_date}</Text>
              </View>
            </TouchableOpacity>
          )}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 10 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  back: {
    fontSize: 18,
    color: colors.accent,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  empty: {
    marginTop: 50,
    textAlign: 'center',
    color: colors.textSecondary,
    fontSize: 16,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 10,
    marginVertical: 6,
    overflow: 'hidden',
    alignItems: 'center',
  },
  poster: {
    width: 90,
    height: 130,
  },
  info: {
    flex: 1,
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  titleText: {
    fontWeight: 'bold',
    fontSize: 16,
    color: colors.textPrimary,
  },
  date: {
    color: colors.textSecondary,
    marginTop: 4,
  },
});
