import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { books } from '@/data/books';
import { Link, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

export default function BookPreviewScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const book = books?.find((b) => b.id === id);

  if (!book) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Book not found</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">{book.title}</ThemedText>

      <ThemedText style={styles.description}>
        {book.description}
      </ThemedText>

      <Link href={`/story/${book.id}`} asChild>
        <Pressable style={styles.button}>
          <ThemedText style={styles.buttonText}>📖 Read</ThemedText>
        </Pressable>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  description: {
    marginVertical: 16,
    fontSize: 16,
    lineHeight: 22,
  },
  button: {
    backgroundColor: '#4CAF50',
    padding: 14,
    borderRadius: 10,
    marginTop: 12,
  },
  listen: {
    backgroundColor: '#2196F3',
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
  },
});