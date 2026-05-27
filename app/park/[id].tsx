import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';
import { ThemedText } from '../../components/themed-text';
import { ThemedView } from '../../components/themed-view';
import { BORDER_RADIUS, COLORS, SPACING } from '../../constants/theme';
import { parkService } from '../../services/parkService';
import { Park } from '../../types/park';

export default function ParkDetailScreen() {
  const { id } = useLocalSearchParams();
  const parkId = Array.isArray(id) ? id[0] : id;

  const [parkData, setParkData] = useState<Park | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!parkId) {
      setError(true);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(false);
    parkService
      .getParkById(parkId)
      .then((park) => {
        if (park) {
          setParkData(park);
        } else {
          setError(true);
        }
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [parkId]);

  if (loading) {
    return (
      <>
        <Stack.Screen options={{ title: 'Loading...' }} />
        <ThemedView style={[styles.container, styles.centered]}>
          <ActivityIndicator size="large" color={COLORS.text.secondary} />
        </ThemedView>
      </>
    );
  }

  if (error || !parkData) {
    return (
      <>
        <Stack.Screen options={{ title: 'Park not found' }} />
        <ThemedView style={[styles.container, styles.centered]}>
          <ThemedText style={styles.errorText}>Park not found.</ThemedText>
        </ThemedView>
      </>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: parkData.name,
          headerStyle: { backgroundColor: COLORS.background.dark },
          headerTintColor: COLORS.text.primary,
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
              <ThemedText style={styles.location}>📍 {parkData.location}</ThemedText>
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
          {parkData.description && (
            <View style={styles.section}>
              <ThemedText type="subtitle" style={styles.sectionTitle}>
                About
              </ThemedText>
              <ThemedText style={styles.description}>{parkData.description}</ThemedText>
            </View>
          )}

          {/* Operating Hours */}
          {parkData.operatingHours && parkData.operatingHours.length > 0 && (
            <View style={styles.section}>
              <ThemedText type="subtitle" style={styles.sectionTitle}>
                Hours
              </ThemedText>
              {parkData.operatingHours.map((oh) => (
                <View key={oh.name} style={styles.conditionCard}>
                  <ThemedText style={styles.conditionLabel}>{oh.name}</ThemedText>
                  <ThemedText style={styles.conditionValue} numberOfLines={2}>
                    {oh.description}
                  </ThemedText>
                </View>
              ))}
            </View>
          )}

          {/* Current Conditions */}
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

          {/* Amenities */}
          {parkData.amenities && parkData.amenities.length > 0 && (
            <View style={styles.section}>
              <ThemedText type="subtitle" style={styles.sectionTitle}>
                Amenities
              </ThemedText>
              <View style={styles.amenitiesList}>
                {parkData.amenities.map((amenity) => (
                  <ThemedText key={amenity} style={styles.amenityItem}>
                    • {amenity}
                  </ThemedText>
                ))}
              </View>
            </View>
          )}

          {/* Directions */}
          {parkData.directionsUrl && (
            <View style={styles.section}>
              <ThemedText type="subtitle" style={styles.sectionTitle}>
                Directions
              </ThemedText>
              <ThemedText style={styles.description}>{parkData.directionsUrl}</ThemedText>
            </View>
          )}
        </ScrollView>
      </ThemedView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.dark,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
  },
  errorText: {
    fontSize: 16,
    color: COLORS.text.light,
  },
  heroSection: {
    marginBottom: SPACING.lg,
  },
  placeholderImage: {
    height: 250,
    backgroundColor: COLORS.background.lighter,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 48,
  },
  placeholderSubtext: {
    color: COLORS.text.primary,
    marginTop: 8,
  },
  headerInfo: {
    padding: SPACING.lg,
  },
  parkName: {
    fontSize: 28,
    marginBottom: 8,
    color: COLORS.text.primary,
  },
  location: {
    fontSize: 16,
    color: COLORS.text.secondary,
  },
  statsSection: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.background.lighter,
    padding: 15,
    borderRadius: BORDER_RADIUS.medium,
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 24,
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.text.secondary,
    marginBottom: 5,
  },
  statValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text.primary,
  },
  section: {
    padding: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  sectionTitle: {
    fontSize: 20,
    marginBottom: 15,
    color: COLORS.text.primary,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.text.light,
  },
  conditionCard: {
    backgroundColor: COLORS.background.lighter,
    padding: 15,
    borderRadius: BORDER_RADIUS.small,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  conditionLabel: {
    fontSize: 15,
    color: COLORS.text.secondary,
    flexShrink: 0,
  },
  conditionValue: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    textAlign: 'right',
    flex: 1,
  },
  amenitiesList: {
    gap: 12,
  },
  amenityItem: {
    fontSize: 15,
    color: COLORS.text.light,
    lineHeight: 24,
  },
});
