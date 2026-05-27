import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, SafeAreaView, StyleSheet, TextInput, View } from 'react-native';
import { ThemedText } from '../../components/themed-text';
import { ThemedView } from '../../components/themed-view';
import { usePark } from '../../contexts/ParkContext';

// Mock park data - later we'll fetch this from an API
const MOCK_PARKS = [
  { id: 'yosemite', name: 'Yosemite National Park', location: 'California' },
  { id: 'yellowstone', name: 'Yellowstone National Park', location: 'Wyoming' },
  { id: 'grand-canyon', name: 'Grand Canyon National Park', location: 'Arizona' },
  { id: 'zion', name: 'Zion National Park', location: 'Utah' },
  { id: 'glacier', name: 'Glacier National Park', location: 'Montana' },
  { id: 'smoky-mountains', name: 'Great Smoky Mountains', location: 'Tennessee/North Carolina' },
];


export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const { setSelectedPark } = usePark();

  const filteredParks = searchQuery.length > 0
    ? MOCK_PARKS.filter(park =>
        park.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        park.location.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const handleParkSelect = (parkId: string) => {
    const park = MOCK_PARKS.find(p => p.id === parkId);
    if (park) {
      // Save to context so other tabs can access it
      setSelectedPark(park);
    }

    router.push({ pathname: '/park/[id]', params: { id: parkId } });
    setSearchQuery('');
    setShowResults(false);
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
            onChangeText={(text) => {
              setSearchQuery(text);
              setShowResults(text.length > 0);
            }}
          />
        </View>

        {/* Search Results */}
        {showResults && filteredParks.length > 0 && (
          <View style={styles.resultsContainer}>
            <FlatList
              data={filteredParks}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <Pressable
                  style={styles.resultItem}
                  onPress={() => handleParkSelect(item.id)}
                >
                  <ThemedText style={styles.resultName}>{item.name}</ThemedText>
                  <ThemedText style={styles.resultLocation}>📍 {item.location}</ThemedText>
                </Pressable>
              )}
            />
          </View>
        )}

        {/* No results message */}
        {showResults && filteredParks.length === 0 && (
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
    backgroundColor: '#302319ff',
  },
  safeArea: {
    flex: 1,
  },
  greetingContainer: {
    paddingTop: 350,
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  greeting: {
    fontSize: 32,
    textAlign: 'center',
    color: '#6B7C3D'
  },
  searchContainer: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  searchInput: {
    height: 56,
    borderWidth: 1,
    borderColor: '#61432dff',
    borderRadius: 28,
    paddingHorizontal: 20,
    fontSize: 16,
    backgroundColor: '#61432dff',
    color: '#ddddddff',
  },
  resultsContainer: {
    flex: 1,
    paddingHorizontal: 24,
  },
  resultItem: {
    backgroundColor: '#61432dff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  resultName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#6B7C3D',
    marginBottom: 4,
  },
  resultLocation: {
    fontSize: 14,
    color: '#9AAF5F',
  },
  noResultsContainer: {
    padding: 24,
    alignItems: 'center',
  },
  noResultsText: {
    fontSize: 16,
    color: '#9AAF5F',
  },
});