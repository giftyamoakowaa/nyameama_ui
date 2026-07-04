import { useFocusEffect } from '@react-navigation/native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as Speech from 'expo-speech';
import { useCallback, useEffect, useState } from 'react';
import { Alert, AppState, Pressable, ScrollView, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import {
    isCurrentAudio,
    loadAndPlayAudio,
    pauseCurrentAudio,
    playCurrentAudio,
    stopAndUnloadCurrentSound,
} from '../../../audioManager';
import books from '../../../data/books';

export default function StoryScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const id =
    typeof params.id === 'string'
      ? params.id
      : Array.isArray(params.id)
      ? params.id[0]
      : undefined;

  const book = books.find((b) => b.id === id);

  const [pageIndex, setPageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeMode, setActiveMode] = useState<'audio' | 'speech' | null>(null);
  const [activeSourceKey, setActiveSourceKey] = useState<string | null>(null);
  const sourceKey = `${book?.id ?? 'unknown'}-page-${pageIndex}`;

  const stopPlayback = useCallback(async () => {
    await stopAndUnloadCurrentSound();
    Speech.stop();
    setIsPlaying(false);
    setActiveMode(null);
    setActiveSourceKey(null);
  }, []);

  useEffect(() => {
    return () => {
      void stopPlayback();
    };
  }, [stopPlayback]);

  useFocusEffect(
    useCallback(() => {
      return () => {
        void stopPlayback();
      };
    }, [stopPlayback])
  );

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (nextAppState === 'inactive' || nextAppState === 'background') {
        void stopPlayback();
      }
    });

    return () => {
      subscription.remove();
    };
  }, [stopPlayback]);

  if (!book || !book.pages || book.pages.length === 0) {
    return <ThemedText>Book not found 😢</ThemedText>;
  }

  const page = book.pages[pageIndex];

  const speakPageText = () => {
    Speech.stop();
    setActiveMode('speech');
    setActiveSourceKey(sourceKey);
    setIsPlaying(true);

    Speech.speak(page.text, {
      onDone: () => {
        setIsPlaying(false);
        setActiveMode(null);
        setActiveSourceKey(null);
      },
      onStopped: () => {
        setIsPlaying(false);
        setActiveMode(null);
        setActiveSourceKey(null);
      },
      onError: () => {
        setIsPlaying(false);
        setActiveMode(null);
        setActiveSourceKey(null);
      },
    });
  };

  const handleListen = async () => {
    const audioSource = page?.audio;

    if (!audioSource) {
      if (activeMode === 'speech' && activeSourceKey === sourceKey && isPlaying) {
        Speech.stop();
        setIsPlaying(false);
        setActiveMode(null);
        setActiveSourceKey(null);
        return;
      }

      if (activeMode === 'audio') {
        await stopAndUnloadCurrentSound();
      }

      speakPageText();
      return;
    }

    if (activeMode === 'speech') {
      Speech.stop();
      setIsPlaying(false);
      setActiveMode(null);
      setActiveSourceKey(null);
    }

    if (isCurrentAudio(sourceKey) && activeMode === 'audio' && isPlaying) {
      const status = await pauseCurrentAudio();
      setIsPlaying(status?.isLoaded ? status.isPlaying : false);
      return;
    }

    if (isCurrentAudio(sourceKey) && activeMode === 'audio' && !isPlaying) {
      const status = await playCurrentAudio();
      setIsPlaying(status?.isLoaded ? status.isPlaying : false);
      return;
    }

    try {
      await loadAndPlayAudio(audioSource, sourceKey, (status) => {
        if (!status.isLoaded) {
          setIsPlaying(false);
          return;
        }
        setActiveMode('audio');
        setActiveSourceKey(sourceKey);
        setIsPlaying(status.isPlaying);
      });
    } catch (error) {
      console.error('Audio playback failed:', error);
      Alert.alert('Audio error', 'Unable to play this audio right now.');
      setIsPlaying(false);
    }
  };

  const stopAudio = async () => {
    await stopPlayback();
  };

  return (
    <ThemedView style={styles.container}>

      {/* BACK BUTTON */}
      <ThemedText style={styles.back} onPress={() => router.back()}>
        ← Back
      </ThemedText>

      <ThemedText type="title">{book.title}</ThemedText>

      {/* 🎧 LISTEN BUTTON */}
      <ThemedView style={styles.controlRow}>
        <Pressable style={styles.listenBtn} onPress={handleListen}>
          <ThemedText style={styles.buttonText}>
            {isPlaying ? '⏸ Pause' : '🎧 Listen'}
          </ThemedText>
        </Pressable>

        {(isPlaying || activeMode) && (
          <Pressable style={styles.stopBtn} onPress={stopAudio}>
            <ThemedText style={styles.buttonText}>■ Stop</ThemedText>
          </Pressable>
        )}
      </ThemedView>

      <ThemedText style={styles.pageCount}>
        Chapter {pageIndex + 1} of {book.pages.length}
      </ThemedText>

      {/* 📖 TEXT */}
      <ScrollView style={styles.storyContainer}>
        <ThemedText style={styles.story}>
          {page.text}
        </ThemedText>
      </ScrollView>

      {/* NAVIGATION */}
      <ThemedView style={styles.buttonRow}>

        {pageIndex > 0 && (
          <Pressable
            style={styles.button}
            onPress={async () => {
              await stopAudio();
              setPageIndex((p) => p - 1);
            }}
          >
            <ThemedText style={styles.buttonText}>← Back</ThemedText>
          </Pressable>
        )}

        {pageIndex < book.pages.length - 1 && (
          <Pressable
            style={styles.button}
            onPress={async () => {
              await stopAudio();
              setPageIndex((p) => p + 1);
            }}
          >
            <ThemedText style={styles.buttonText}>Next →</ThemedText>
          </Pressable>
        )}

      </ThemedView>

    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  back: {
    color: '#4CAF50',
    marginBottom: 12,
  },
  controlRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 12,
    marginBottom: 10,
  },
  listenBtn: {
    backgroundColor: '#2196F3',
    padding: 12,
    borderRadius: 10,
    flex: 1,
  },
  stopBtn: {
    backgroundColor: '#d9534f',
    padding: 12,
    borderRadius: 10,
  },
  pageCount: {
    marginTop: 8,
    color: '#666',
  },
  storyContainer: {
    marginTop: 20,
    flex: 1,
  },
  story: {
    fontSize: 16,
    lineHeight: 24,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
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
    textAlign: 'center',
  },
});