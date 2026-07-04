import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';
import { Image, Pressable, StyleSheet } from 'react-native';
import { Book, books } from '../../data/books';

export default function LibraryScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.header}>
        📚 Library
      </ThemedText>

      <ThemedView style={styles.grid}>
        {books.map((book: Book) => (
          <Link key={book.id} href={`/story/${book.id}`} asChild>
            <Pressable style={styles.card}>
              <Image source={book.cover} style={styles.cover} />
            </Pressable>
          </Link>
        ))}
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    marginBottom: 20,
    alignItems: 'center',
  },
  cover: {
    width: '100%',
    aspectRatio: 0.7,
    borderRadius: 16,
  },
});