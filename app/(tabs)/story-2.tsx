import { StyleSheet } from 'react-native';
import { Link } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function StoryPageTwo() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">🦁 The Brave Little Lion</ThemedText>

      <ThemedText style={styles.story}>
        That day, the little lion decided to face his fear. He took a deep
        breath, stood tall, and let out the loudest roar the savannah had ever
        heard. In that moment, he discovered that bravery was always inside him.
      </ThemedText>

      {/* BACK BUTTON */}
      <Link href="/story" style={styles.backButton}>
        <ThemedText style={styles.backText}>← Back</ThemedText>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  story: {
    marginTop: 16,
    fontSize: 16,
    lineHeight: 24,
  },
  backButton: {
    marginTop: 24,
    alignSelf: 'flex-start',
    backgroundColor: '#2196F3',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  backText: {
    color: '#ffffff',
    fontSize: 16,
  },
});
