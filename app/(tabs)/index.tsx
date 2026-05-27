import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { ThemedText } from '../../components/themed-text';
import { ThemedView } from '../../components/themed-view';
import { usePark } from '../../contexts/ParkContext';
import { BORDER_RADIUS, COLORS, SPACING } from '../../constants/theme';
import { parkService } from '../../services/parkService';
import { Park } from '../../types/park';

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredParks, setFilteredParks] = useState<Park[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [showResults, setShowResults] = useState(false);
  const searchTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { setSelectedPark } = usePark();

  useEffect(() => {
    if (searchTimeout.current) clearTimeout(searchTimeout.current);

    if (!searchQuery) {
      setFilteredParks([]);
      setIsSearching(false);
      setSearchError(null);
      setShowResults(false);
      return;
    }

    setIsSearching(true);
    setSearchError(null);
    setShowResults(true);

    searchTimeout.current = setTimeout(() => {
      parkService
        .searchParks(searchQuery)
        .then((results) => {
          setFilteredParks(results);
          setSearchError(null);
        })
        .catch((err: unknown) => {
          const message = err instanceof Error ? err.message : 'Search failed';
          console.error('[Search]', message);
          setFilteredParks([]);
          setSearchError(message);
        })
        .finally(() => setIsSearching(false));
    }, 400);

    return () => {
      if (searchTimeout.current) clearTimeout(searchTimeout.current);
    };
  }, [searchQuery]);

  const handleParkSelect = (park: Park) => {
    setSelectedPark(park);
    router.push({ pathname: '/park/[id]', params: { id: park.id } });
    setSearchQuery('');
    setShowResults(false);
    setFilteredParks([]);
  };

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        {/* Greeting */}
        <View style={styles.greetingContainer}>
          <ThemedText type="title" style={styles.greeting}>
            Where are you headed?
          </ThemedText>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search parks, trails, campgrounds..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Loading spinner */}
        {showResults && isSearching && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator color={COLORS.text.secondary} />
          </View>
        )}

        {/* Search Results */}
        {showResults && !isSearching && filteredParks.length > 0 && (
          <View style={styles.resultsContainer}>
            <FlatList
              data={filteredParks}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <Pressable
                  style={styles.resultItem}
                  onPress={() => handleParkSelect(item)}
                >
                  <ThemedText style={styles.resultName}>{item.name}</ThemedText>
                  <ThemedText style={styles.resultLocation}>📍 {item.location}</ThemedText>
                </Pressable>
              )}
            />
          </View>
        )}

        {/* Error message */}
        {showResults && !isSearching && searchError && (
          <View style={styles.noResultsContainer}>
            <ThemedText style={styles.errorText}>Search error — check console</ThemedText>
            <ThemedText style={styles.errorDetail}>{searchError}</ThemedText>
          </View>
        )}

        {/* No results message */}
        {showResults && !isSearching && !searchError && filteredParks.length === 0 && (
          <View style={styles.noResultsContainer}>
            <ThemedText style={styles.noResultsText}>No parks found</ThemedText>
          </View>
        )}
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.dark,
  },
  safeArea: {
    flex: 1,
  },
  greetingContainer: {
    paddingTop: 350,
    paddingHorizontal: SPACING.xl,
    marginBottom: SPACING.xl,
  },
  greeting: {
    fontSize: 32,
    textAlign: 'center',
    color: COLORS.text.primary,
  },
  searchContainer: {
    paddingHorizontal: SPACING.xl,
    marginBottom: 32,
  },
  searchInput: {
    height: 56,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.large,
    paddingHorizontal: SPACING.lg,
    fontSize: 16,
    backgroundColor: COLORS.background.lighter,
    color: COLORS.text.light,
  },
  loadingContainer: {
    padding: SPACING.lg,
    alignItems: 'center',
  },
  resultsContainer: {
    flex: 1,
    paddingHorizontal: SPACING.xl,
  },
  resultItem: {
    backgroundColor: COLORS.background.lighter,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.medium,
    marginBottom: SPACING.sm,
  },
  resultName: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text.primary,
    marginBottom: 4,
  },
  resultLocation: {
    fontSize: 14,
    color: COLORS.text.secondary,
  },
  noResultsContainer: {
    padding: SPACING.xl,
    alignItems: 'center',
  },
  noResultsText: {
    fontSize: 16,
    color: COLORS.text.secondary,
  },
  errorText: {
    fontSize: 16,
    color: '#e57373',
    marginBottom: 4,
  },
  errorDetail: {
    fontSize: 12,
    color: COLORS.text.secondary,
    textAlign: 'center',
  },
});
