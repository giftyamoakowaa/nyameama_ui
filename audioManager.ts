import { Asset } from 'expo-asset';
import { Audio, AVPlaybackStatus } from 'expo-av';

export type AudioStatusCallback = (
  status: AVPlaybackStatus | import('expo-av').AVPlaybackStatusError
) => void;

type SharedEntry = {
  sound: Audio.Sound;
  sourceKey: string;
  status?: AVPlaybackStatus;
};

const shared: { entry: SharedEntry | null } = {
  entry: null,
};

export async function stopAndUnloadCurrentSound() {
  if (!shared.entry) {
    return;
  }

  try {
    await shared.entry.sound.stopAsync();
  } catch {
    // ignore
  }

  try {
    await shared.entry.sound.unloadAsync();
  } catch {
    // ignore
  }

  shared.entry = null;
}

async function resolveAudioSource(source: any) {
  if (typeof source === 'number') {
    const asset = Asset.fromModule(source);
    if (!asset.localUri) {
      await asset.downloadAsync();
    }
    return { uri: asset.localUri ?? asset.uri };
  }
  return source;
}

export async function loadAndPlayAudio(
  source: any,
  sourceKey: string,
  onStatusUpdate: AudioStatusCallback
) {
  if (shared.entry?.sourceKey !== sourceKey) {
    await stopAndUnloadCurrentSound();
  }

  const resolvedSource = await resolveAudioSource(source);

  if (!shared.entry) {
    const { sound } = await Audio.Sound.createAsync(resolvedSource, {
      shouldPlay: false,
    });

    shared.entry = {
      sound,
      sourceKey,
      status: undefined,
    };

    sound.setOnPlaybackStatusUpdate(
      (status: AVPlaybackStatus | import('expo-av').AVPlaybackStatusError) => {
        if (!shared.entry || shared.entry.sourceKey !== sourceKey) {
          return;
        }

        shared.entry.status = status as AVPlaybackStatus;
        onStatusUpdate(status);

        if ('didJustFinish' in status && status.didJustFinish) {
          void stopAndUnloadCurrentSound();
        }
      }
    );
  }

  await shared.entry.sound.playAsync();
  const status = await shared.entry.sound.getStatusAsync();
  shared.entry.status = status;
  onStatusUpdate(status);
  return status;
}

export async function pauseCurrentAudio() {
  if (!shared.entry) {
    return null;
  }

  try {
    await shared.entry.sound.pauseAsync();
  } catch {
    // ignore
  }

  const status = await shared.entry.sound.getStatusAsync();
  shared.entry.status = status;
  return status;
}

export async function playCurrentAudio() {
  if (!shared.entry) {
    return null;
  }

  try {
    await shared.entry.sound.playAsync();
  } catch {
    // ignore
  }

  const status = await shared.entry.sound.getStatusAsync();
  shared.entry.status = status;
  return status;
}

export function isCurrentAudio(sourceKey: string) {
  return shared.entry?.sourceKey === sourceKey;
}

export function getCurrentAudioStatus() {
  return shared.entry?.status;
}
