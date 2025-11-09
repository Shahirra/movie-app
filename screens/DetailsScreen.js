import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';

const POSTER_URL = 'https://image.tmdb.org/t/p/w500';

export default function DetailsScreen({ movie, favorites, onToggleFavorite, navigateBack }) {
  if (!movie) return null;

  const isFavorite = favorites.some(f => f.id === movie.id);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={navigateBack}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{movie.title}</Text>
        <View style={{ width: 50 }} />
      </View>
      <ScrollView contentContainerStyle={{ padding: 15 }}>
        <Image source={{ uri: POSTER_URL + movie.poster_path }} style={styles.poster} />
        <TouchableOpacity
          style={styles.favoriteBtn}
          onPress={() => onToggleFavorite(movie)}
        >
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={28}
            color={isFavorite ? colors.accent : colors.textSecondary}
          />
        </TouchableOpacity>
        <Text style={styles.sectionTitle}>Overview</Text>
        <Text style={styles.overview}>{movie.overview || 'No overview available.'}</Text>
        <Text style={styles.sectionTitle}>Release Date</Text>
        <Text style={styles.info}>{movie.release_date}</Text>
        <Text style={styles.sectionTitle}>Rating</Text>
        <Text style={styles.info}>{movie.vote_average}</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
  },
  back: {
    fontSize: 18,
    color: colors.accent,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 18,
    flex: 1,
    textAlign: 'center',
    color: colors.textPrimary,
  },
  poster: {
    width: '100%',
    height: 400,
    borderRadius: 10,
    marginBottom: 15,
  },
  favoriteBtn: {
    position: 'absolute',
    top: 15,
    right: 20,
    padding: 10,
  },
  sectionTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    marginTop: 15,
    marginBottom: 6,
    color: colors.textPrimary,
  },
  overview: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  info: {
    fontSize: 14,
    color: colors.textSecondary,
  },
});
