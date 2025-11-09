import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  Modal,
  ScrollView,
} from 'react-native';
import axios from 'axios';
import colors from '../theme/colors';
import MovieCard from '../components/MovieCard';
import DrawerMenu from '../components/DrawerMenu';

const API_KEY = '82f823b60a578d4233a3902227a3f1e2';

export default function HomeScreen({ favorites, onToggleFavorite, onSelectMovie, navigateDrawer }) {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const fetchGenres = async () => {
    try {
      const res = await axios.get(`https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}`);
      setGenres(res.data.genres);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchMovies = async (reset = false) => {
    setLoading(true);
    const url = searchQuery
      ? `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${searchQuery}&page=${reset ? 1 : page}`
      : `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&page=${reset ? 1 : page}${selectedGenre ? `&with_genres=${selectedGenre}` : ''}`;

    try {
      const res = await axios.get(url);
      setMovies((prev) => {
        const combined = reset ? res.data.results : [...prev, ...res.data.results];
        const unique = combined.filter((v, i, a) => a.findIndex(t => t.id === v.id) === i);
        return unique;
      });
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchGenres();
  }, []);

  useEffect(() => {
    fetchMovies(true);
    setPage(1);
  }, [searchQuery, selectedGenre]);

  const loadMore = () => {
    if (!loading) setPage(prev => prev + 1);
  };

  useEffect(() => {
    if (page > 1) fetchMovies();
  }, [page]);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setDrawerOpen(!drawerOpen)}>
          <Text style={styles.menu}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Movies</Text>
        <View style={{ width: 30 }} />
      </View>

      {/* Drawer */}
      {drawerOpen && (
        <DrawerMenu
          onNavigate={(screen) => {
            navigateDrawer(screen);
            setDrawerOpen(false);
          }}
        />
      )}

      {/* Search + Genre */}
      <View style={styles.searchRow}>
        <TextInput
          placeholder="Search movies..."
          placeholderTextColor={colors.textSecondary}
          style={styles.searchInput}
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSubmitEditing={() => fetchMovies(true)}
        />

        <TouchableOpacity style={styles.dropdownButton} onPress={() => setDropdownOpen(true)}>
          <Text style={styles.dropdownText}>
            {selectedGenre ? genres.find(g => g.id === selectedGenre)?.name : 'Genre'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Genre Modal */}
      <Modal visible={dropdownOpen} transparent animationType="fade">
        <TouchableOpacity
          style={styles.modalBackground}
          activeOpacity={1}
          onPress={() => setDropdownOpen(false)}
        >
          <View style={styles.modalContainer}>
            <ScrollView>
              <TouchableOpacity
                style={styles.genreItem}
                onPress={() => {
                  setSelectedGenre(null);
                  setDropdownOpen(false);
                }}
              >
                <Text style={[styles.genreText, !selectedGenre && styles.genreSelected]}>All</Text>
              </TouchableOpacity>

              {genres.map((genre) => (
                <TouchableOpacity
                  key={genre.id}
                  style={styles.genreItem}
                  onPress={() => {
                    setSelectedGenre(genre.id);
                    setDropdownOpen(false);
                  }}
                >
                  <Text style={[styles.genreText, selectedGenre === genre.id && styles.genreSelected]}>
                    {genre.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Movie list */}
      {loading && page === 1 ? (
        <ActivityIndicator size="large" color={colors.accent} style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={movies}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <MovieCard
              movie={item}
              isFavorite={favorites.some(f => f.id === item.id)}
              onToggleFavorite={onToggleFavorite}
              onPress={() => onSelectMovie(item)}
            />
          )}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={loading && page > 1 ? <ActivityIndicator color={colors.accent} style={{ margin: 10 }} /> : null}
          contentContainerStyle={{ paddingBottom: 40 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, paddingHorizontal: 10 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    justifyContent: 'space-between',
  },
  menu: {
    fontSize: 28,
    color: colors.textPrimary,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  searchInput: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: colors.textPrimary,
    marginRight: 10,
  },
  dropdownButton: {
    backgroundColor: colors.surface,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.textSecondary,
  },
  dropdownText: {
    color: colors.textPrimary,
    fontWeight: '600',
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: colors.surface,
    borderRadius: 10,
    width: '80%',
    maxHeight: '60%',
    paddingVertical: 10,
  },
  genreItem: {
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  genreText: {
    fontSize: 16,
    color: colors.textPrimary,
  },
  genreSelected: {
    fontWeight: '700',
    color: colors.accent,
  },
});
