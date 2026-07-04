const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const gtts = require('google-tts-api');
const ffmpegPath = require('ffmpeg-static');

const DATA_FILE = path.join(__dirname, '..', 'data', 'books.ts');
const AUDIO_DIR = path.join(__dirname, '..', 'assets', 'audio');
const TEMP_DIR = path.join(__dirname, '..', 'tmp', 'tts-segments');

if (!fs.existsSync(TEMP_DIR)) {
  fs.mkdirSync(TEMP_DIR, { recursive: true });
}

const text = fs.readFileSync(DATA_FILE, 'utf8');
const chapterRegex = /text:\s*`([\s\S]*?)`,\s*\n\s*audio:\s*require\('\.\.\/assets\/audio\/chapter(\d+)\.mp3'\),/g;
const matches = Array.from(text.matchAll(chapterRegex));
if (!matches.length) {
  throw new Error('No chapter text/audio entries found in data/books.ts');
}

const requestedChapters = process.argv
  .slice(2)
  .map((value) => Number.parseInt(value, 10))
  .filter((value) => Number.isInteger(value));
const selectedMatches = requestedChapters.length
  ? matches.filter(([, , chapterNumber]) => requestedChapters.includes(Number(chapterNumber)))
  : matches;

if (!selectedMatches.length) {
  throw new Error(`No matching chapters found for input: ${process.argv.slice(2).join(', ')}`);
}

function sanitizeText(input) {
  return input
    .replace(/^\s+/gm, '')
    .replace(/\r\n/g, '\n')
    .trim();
}

function downloadSegment(url, targetPath) {
  let attempt = 0;
  while (attempt < 3) {
    try {
      execFileSync(
        process.platform === 'win32' ? 'curl.exe' : 'curl',
        ['-L', url, '-o', targetPath],
        { stdio: 'inherit' }
      );
      return;
    } catch (error) {
      attempt += 1;
      if (attempt >= 3) {
        throw error;
      }
      console.log(`Retrying segment download for ${targetPath} (${attempt}/3)`);
    }
  }
}

function buildChapterAudio(chapterNumber, chapterText) {
  const cleaned = sanitizeText(chapterText);
  const outputFile = path.join(AUDIO_DIR, `chapter${chapterNumber}.mp3`);
  const urls = gtts.getAllAudioUrls(cleaned, {
    lang: 'en',
    slow: false,
    host: 'https://translate.google.com',
  });

  console.log(`Generating chapter ${chapterNumber} audio (${urls.length} segment${urls.length === 1 ? '' : 's'})`);

  const segmentFiles = [];
  for (let index = 0; index < urls.length; index += 1) {
    const entry = urls[index];
    const segmentPath = path.join(TEMP_DIR, `chapter${chapterNumber}-${index + 1}.mp3`);
    if (fs.existsSync(segmentPath)) {
      fs.unlinkSync(segmentPath);
    }
    downloadSegment(entry.url, segmentPath);
    segmentFiles.push(segmentPath);
  }

  if (segmentFiles.length === 1) {
    fs.copyFileSync(segmentFiles[0], outputFile);
  } else {
    const concatFile = path.join(TEMP_DIR, `chapter${chapterNumber}-concat.txt`);
    const concatList = segmentFiles.map((file) => `file '${file.replace(/'/g, "'\\''")}'`).join('\n');
    fs.writeFileSync(concatFile, concatList, 'utf8');

    execFileSync(ffmpegPath, ['-y', '-f', 'concat', '-safe', '0', '-i', concatFile, '-c', 'copy', outputFile], {
      stdio: 'inherit',
    });
  }

  segmentFiles.forEach((file) => fs.unlinkSync(file));
  const concatFile = path.join(TEMP_DIR, `chapter${chapterNumber}-concat.txt`);
  if (fs.existsSync(concatFile)) fs.unlinkSync(concatFile);
  console.log(`Saved chapter ${chapterNumber} audio to ${outputFile}`);
}

selectedMatches.forEach(([_, chapterText, chapterNumber]) => {
  try {
    buildChapterAudio(chapterNumber, chapterText);
  } catch (error) {
    console.error(`Failed to generate chapter ${chapterNumber}:`, error.message);
  }
});

console.log('Audio generation complete.');
