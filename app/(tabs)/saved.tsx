import { ScrollView, StyleSheet } from 'react-native';
import { ThemedText } from '../../components/themed-text';
import { ThemedView } from '../../components/themed-view';

export default function SavedScreen() {
  return (
    <ThemedView style={styles.container}>
      <ScrollView style={styles.content}>
        <ThemedText type="title" style={styles.title}>Saved Locations</ThemedText>
        <ThemedText style={styles.subtitle}>
          Your saved parks and locations will appear here
        </ThemedText>

        {/* Placeholder for empty state */}
        <ThemedView style={styles.emptyState}>
          <ThemedText style={styles.emptyText}>📍</ThemedText>
          <ThemedText style={styles.emptyTitle}>No saved locations yet</ThemedText>
          <ThemedText style={styles.emptySubtitle}>
            Explore parks and save your favorites
          </ThemedText>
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
    paddingTop: 50,
    marginBottom: 8,
  },
  subtitle: {
    marginBottom: 24,
    opacity: 0.7,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 60,
  },
  emptyText: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  emptySubtitle: {
    opacity: 0.6,
    textAlign: 'center',
  },
});