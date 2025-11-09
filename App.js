import React, { useState } from 'react';
import { SafeAreaView } from 'react-native';
import HomeScreen from './screens/HomeScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import DetailsScreen from './screens/DetailsScreen';
import colors from './theme/colors';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('Home'); // Home, Favorites, Details
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [favorites, setFavorites] = useState([]);

  const handleToggleFavorite = (movie) => {
    setFavorites((prev) => {
      const exists = prev.find((f) => f.id === movie.id);
      if (exists) return prev.filter((f) => f.id !== movie.id);
      return [...prev, movie];
    });
  };

  const navigate = (screen, movie = null) => {
    setSelectedMovie(movie);
    setCurrentScreen(screen);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'Home':
        return (
          <HomeScreen
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onSelectMovie={(movie) => navigate('Details', movie)}
            navigateDrawer={(screen) => navigate(screen)}
          />
        );
      case 'Favorites':
        return (
          <FavoritesScreen
            favorites={favorites}
            onSelectMovie={(movie) => navigate('Details', movie)}
            navigateBack={() => navigate('Home')}
          />
        );
      case 'Details':
        return (
          <DetailsScreen
            movie={selectedMovie}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            navigateBack={() => navigate('Home')}
          />
        );
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      {renderScreen()}
    </SafeAreaView>
  );
}
