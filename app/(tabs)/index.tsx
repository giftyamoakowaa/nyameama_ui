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

      {books.map((book: Book) => (   // 👈 TYPE ADDED
        <Link
          key={book.id}
          href={{
            pathname: '/story/preview',
            params: { id: book.id },
          }}
          asChild
        >
          <Pressable style={styles.card}>
            <Image source={book.cover} style={styles.cover} />
            <ThemedText type="subtitle">{book.title}</ThemedText>
          </Pressable>
        </Link>
      ))}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  card: {
    marginBottom: 24,
    alignItems: 'center',
  },
  cover: {
    width: 180,
    height: 260,
    borderRadius: 12,
    marginBottom: 12,
  },
});