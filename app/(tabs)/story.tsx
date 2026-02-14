import { StyleSheet } from 'react-native';
import { Link } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function StoryScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">🦁 The Brave Little Lion</ThemedText>

      <ThemedText style={styles.story}>
        Once upon a time, in a vast golden savannah, there lived a little lion
        who was afraid of his own roar. While the other animals admired his
        courage, he believed he was too small to be brave…
      </ThemedText>

      {/* NEXT PAGE BUTTON */}
      <Link href="/story-2" style={styles.nextButton}>
        <ThemedText style={styles.nextText}>Next Page →</ThemedText>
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

  nextButton: {
    marginTop: 24,
    alignSelf: 'flex-end',
    backgroundColor: '#4CAF50',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },

  nextText: {
    color: '#ffffff',
    fontSize: 16,
  },
});
