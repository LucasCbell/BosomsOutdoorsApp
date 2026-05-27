import { ScrollView, StyleSheet } from 'react-native';
import { ThemedText } from '../../components/themed-text';
import { ThemedView } from '../../components/themed-view';
import { usePark } from '../../contexts/ParkContext';
import { COLORS } from '../../constants/theme';

export default function ConditionsScreen() {
  const { selectedPark } = usePark();

  return (
    <ThemedView style={styles.container}>
      <ScrollView style={styles.content}>
        {selectedPark ? (
          <>
            <ThemedText type="title" style={styles.title}>
              {selectedPark.name}
            </ThemedText>
            <ThemedText style={styles.subtitle}>
              Current conditions for this location
            </ThemedText>
          </>
        ) : (
          <>
            <ThemedText type="title" style={styles.title}>
              Current Conditions
            </ThemedText>
            <ThemedText style={styles.subtitle}>
              Search for a park to see conditions
            </ThemedText>
          </>
        )}
        
        {/* Placeholder sections */}
        <ThemedView style={styles.section}>
          <ThemedText type="subtitle">🌡️ Weather</ThemedText>
          <ThemedText>
            {selectedPark ? 'Loading weather data...' : 'No location selected'}
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.section}>
          <ThemedText type="subtitle">🚗 Road Conditions</ThemedText>
          <ThemedText>Current road status and closures</ThemedText>
        </ThemedView>

        <ThemedView style={styles.section}>
          <ThemedText type="subtitle">🔥 Fire Warnings</ThemedText>
          <ThemedText>Active fire warnings and restrictions</ThemedText>
        </ThemedView>

        <ThemedView style={styles.section}>
          <ThemedText type="subtitle">⚠️ Active Alerts</ThemedText>
          <ThemedText>Current alerts and advisories</ThemedText>
        </ThemedView>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    marginBottom: 8,
  },
  subtitle: {
    marginBottom: 24,
    opacity: 0.7,
  },
  section: {
    padding: 16,
    marginBottom: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
});