import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import books from '../../../data/books';

export default function StoryScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  // ✅ FORCE id to be a string (web-safe)
  const id =
    typeof params.id === 'string'
      ? params.id
      : Array.isArray(params.id)
      ? params.id[0]
      : undefined;

  const book = books.find((b) => b.id === id);

  const [pageIndex, setPageIndex] = useState(0);

  // ✅ SAFETY CHECK
  if (!book || !book.pages || book.pages.length === 0) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText type="title">Book not found 😢</ThemedText>
        <ThemedText onPress={() => router.back()} style={styles.back}>
          ← Back
        </ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      {/* Back to preview */}
      <ThemedText style={styles.back} onPress={() => router.back()}>
        ← Back to Preview
      </ThemedText>

      {/* Title */}
      <ThemedText type="title">{book.title}</ThemedText>

      {/* Page indicator */}
      <ThemedText style={styles.pageCount}>
        Page {pageIndex + 1} of {book.pages.length}
      </ThemedText>

      {/* Story text */}
      <ThemedText style={styles.story}>
        {book.pages[pageIndex]}
      </ThemedText>

      {/* Navigation buttons */}
      <ThemedView style={styles.buttonRow}>
        {pageIndex > 0 && (
          <Pressable style={styles.button} onPress={() => setPageIndex(p => p - 1)}>
            <ThemedText style={styles.buttonText}>← Back</ThemedText>
          </Pressable>
        )}

        {pageIndex < book.pages.length - 1 && (
          <Pressable style={styles.button} onPress={() => setPageIndex(p => p + 1)}>
            <ThemedText style={styles.buttonText}>Next →</ThemedText>
          </Pressable>
        )}
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  back: {
    color: '#4CAF50',
    marginBottom: 12,
  },
  pageCount: {
    marginTop: 8,
    color: '#666',
  },
  story: {
    marginTop: 20,
    fontSize: 16,
    lineHeight: 24,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30,
  },
  button: {
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});
