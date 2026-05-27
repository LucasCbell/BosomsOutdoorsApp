import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { ThemedText } from '../../components/themed-text';
import { ThemedView } from '../../components/themed-view';

export default function ParkDetailScreen() {
  const { id } = useLocalSearchParams();

  // TODO: Later we'll fetch real park data using the id
  // For now, using placeholder data
  const parkData = {
    name: "Yosemite National Park",
    location: "California",
    description: "Yosemite National Park is in California's Sierra Nevada mountains. It's famed for its giant, ancient sequoia trees, and for Tunnel View, the iconic vista of towering Bridalveil Fall and the granite cliffs of El Capitan and Half Dome.",
    coordinates: { lat: 37.8651, lon: -119.5383 },
  };

  return (
    <>
      <Stack.Screen 
        options={{ 
          title: parkData.name,
          headerStyle: { backgroundColor: '#302319ff' },
          headerTintColor: '#6B7C3D',
        }} 
      />
      <ThemedView style={styles.container}>
        <ScrollView style={styles.scrollView}>
          {/* Hero Section */}
          <View style={styles.heroSection}>
            <View style={styles.placeholderImage}>
              <ThemedText style={styles.placeholderText}>📷</ThemedText>
              <ThemedText style={styles.placeholderSubtext}>Park Image</ThemedText>
            </View>
            <View style={styles.headerInfo}>
              <ThemedText type="title" style={styles.parkName}>
                {parkData.name}
              </ThemedText>
              <ThemedText style={styles.location}>
                📍 {parkData.location}
              </ThemedText>
            </View>
          </View>

          {/* Quick Stats */}
          <View style={styles.statsSection}>
            <View style={styles.statCard}>
              <ThemedText style={styles.statIcon}>🌡️</ThemedText>
              <ThemedText style={styles.statLabel}>Weather</ThemedText>
              <ThemedText style={styles.statValue}>Loading...</ThemedText>
            </View>
            <View style={styles.statCard}>
              <ThemedText style={styles.statIcon}>🚗</ThemedText>
              <ThemedText style={styles.statLabel}>Roads</ThemedText>
              <ThemedText style={styles.statValue}>Open</ThemedText>
            </View>
            <View style={styles.statCard}>
              <ThemedText style={styles.statIcon}>⚠️</ThemedText>
              <ThemedText style={styles.statLabel}>Alerts</ThemedText>
              <ThemedText style={styles.statValue}>None</ThemedText>
            </View>
          </View>

          {/* Description */}
          <View style={styles.section}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              About
            </ThemedText>
            <ThemedText style={styles.description}>
              {parkData.description}
            </ThemedText>
          </View>

          {/* Current Conditions Section */}
          <View style={styles.section}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Current Conditions
            </ThemedText>
            <View style={styles.conditionCard}>
              <ThemedText style={styles.conditionLabel}>Temperature</ThemedText>
              <ThemedText style={styles.conditionValue}>-- °F</ThemedText>
            </View>
            <View style={styles.conditionCard}>
              <ThemedText style={styles.conditionLabel}>Conditions</ThemedText>
              <ThemedText style={styles.conditionValue}>Loading...</ThemedText>
            </View>
            <View style={styles.conditionCard}>
              <ThemedText style={styles.conditionLabel}>Sunrise / Sunset</ThemedText>
              <ThemedText style={styles.conditionValue}>-- / --</ThemedText>
            </View>
          </View>

          {/* Amenities Section */}
          <View style={styles.section}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Amenities
            </ThemedText>
            <View style={styles.amenitiesList}>
              <ThemedText style={styles.amenityItem}>🏕️ Camping Available</ThemedText>
              <ThemedText style={styles.amenityItem}>🥾 Hiking Trails</ThemedText>
              <ThemedText style={styles.amenityItem}>🚻 Visitor Center</ThemedText>
              <ThemedText style={styles.amenityItem}>📶 Limited Cell Service</ThemedText>
            </View>
          </View>

        </ScrollView>
      </ThemedView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#302319ff',
  },
  scrollView: {
    flex: 1,
  },
  heroSection: {
    marginBottom: 20,
  },
  placeholderImage: {
    height: 250,
    backgroundColor: '#61432dff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 48,
  },
  placeholderSubtext: {
    color: '#6B7C3D',
    marginTop: 8,
  },
  headerInfo: {
    padding: 20,
  },
  parkName: {
    fontSize: 28,
    marginBottom: 8,
    color: '#6B7C3D',
  },
  location: {
    fontSize: 16,
    color: '#9AAF5F',
  },
  statsSection: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#61432dff',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 24,
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#9AAF5F',
    marginBottom: 5,
  },
  statValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#6B7C3D',
  },
  section: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#61432dff',
  },
  sectionTitle: {
    fontSize: 20,
    marginBottom: 15,
    color: '#6B7C3D',
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: '#ddddddff',
  },
  conditionCard: {
    backgroundColor: '#61432dff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  conditionLabel: {
    fontSize: 15,
    color: '#9AAF5F',
  },
  conditionValue: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#6B7C3D',
  },
  amenitiesList: {
    gap: 12,
  },
  amenityItem: {
    fontSize: 15,
    color: '#ddddddff',
    lineHeight: 24,
  },
});