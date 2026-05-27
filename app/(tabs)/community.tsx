import { ScrollView, StyleSheet } from 'react-native';
import { ThemedText } from '../../components/themed-text';
import { ThemedView } from '../../components/themed-view';
import { COLORS } from '../../constants/theme';

export default function CommunityScreen() {
  return (
    <ThemedView style={styles.container}>
      <ScrollView style={styles.content}>
        <ThemedText type="title" style={styles.title}>Community Reports</ThemedText>
        <ThemedText style={styles.subtitle}>
          Recent reports and tips from other outdoor enthusiasts
        </ThemedText>

        {/* Placeholder reports */}
        <ThemedView style={styles.reportCard}>
          <ThemedText type="subtitle" style={styles.reportLocation}>
            Yosemite National Park
          </ThemedText>
          <ThemedText style={styles.reportTime}>2 hours ago</ThemedText>
          <ThemedText style={styles.reportText}>
            Road to Glacier Point is clear but icy in spots. Chains recommended.
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.reportCard}>
          <ThemedText type="subtitle" style={styles.reportLocation}>
            Grand Canyon - South Rim
          </ThemedText>
          <ThemedText style={styles.reportTime}>5 hours ago</ThemedText>
          <ThemedText style={styles.reportText}>
            All trails open. Great weather today, moderate crowds.
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.reportCard}>
          <ThemedText type="subtitle" style={styles.reportLocation}>
            Zion National Park
          </ThemedText>
          <ThemedText style={styles.reportTime}>1 day ago</ThemedText>
          <ThemedText style={styles.reportText}>
            Angels Landing trail closed due to ice. Riverside Walk is accessible.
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
  reportCard: {
    padding: 16,
    marginBottom: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  reportLocation: {
    marginBottom: 4,
  },
  reportTime: {
    fontSize: 12,
    opacity: 0.6,
    marginBottom: 8,
  },
  reportText: {
    lineHeight: 20,
  },
});