const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const ffmpegPath = require('ffmpeg-static');

const DATA_FILE = path.join(__dirname, '..', 'data', 'books.ts');
const AUDIO_DIR = path.join(__dirname, '..', 'assets', 'audio');
const TEMP_DIR = path.join(__dirname, '..', 'tmp');

if (!fs.existsSync(AUDIO_DIR)) {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });
}
if (!fs.existsSync(TEMP_DIR)) {
  fs.mkdirSync(TEMP_DIR, { recursive: true });
}

const text = fs.readFileSync(DATA_FILE, 'utf8');
const chapterRegex = /text:\s*`([\s\S]*?)`,\s*\n\s*audio:\s*require\('\.\.\/assets\/audio\/chapter(\d+)\.mp3'\),/g;
const matches = Array.from(text.matchAll(chapterRegex));

function sanitizeText(input) {
  return input
    .replace(/^\s+/gm, '')
    .replace(/\r\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function escapeForPowerShell(value) {
  return value.replace(/'/g, "''");
}

function buildChapterAudio(chapterNumber, chapterText) {
  const cleaned = sanitizeText(chapterText);
  const outputFile = path.join(AUDIO_DIR, `chapter${chapterNumber}.mp3`);
  const tempFile = path.join(TEMP_DIR, `chapter${chapterNumber}.txt`);
  const tempWav = path.join(TEMP_DIR, `chapter${chapterNumber}.wav`);
  const ps1File = path.join(TEMP_DIR, `chapter${chapterNumber}.ps1`);

  fs.writeFileSync(tempFile, cleaned, 'utf8');

  const psScript = [
    '$null = Add-Type -AssemblyName System.Speech',
    '$synth = New-Object System.Speech.Synthesis.SpeechSynthesizer',
    '$synth.SelectVoice("Microsoft David Desktop")',
    `$synth.SetOutputToWaveFile('${escapeForPowerShell(tempWav)}')`,
    `$text = Get-Content -Raw '${escapeForPowerShell(tempFile)}'`,
    '$synth.Speak($text)',
    '$synth.Dispose()'
  ].join('\n');

  fs.writeFileSync(ps1File, psScript, 'utf8');
  execFileSync('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', ps1File], { stdio: 'inherit' });

  if (!fs.existsSync(tempWav)) {
    throw new Error(`Failed to create speech WAV for chapter ${chapterNumber}`);
  }

  execFileSync(ffmpegPath, ['-y', '-i', tempWav, '-vn', '-ar', '24000', '-ac', '1', '-b:a', '64k', outputFile], { stdio: 'inherit' });

  if (fs.existsSync(tempFile)) fs.unlinkSync(tempFile);
  if (fs.existsSync(tempWav)) fs.unlinkSync(tempWav);
  if (fs.existsSync(ps1File)) fs.unlinkSync(ps1File);
  console.log(`Saved chapter ${chapterNumber} audio to ${outputFile}`);
}

matches.forEach(([_, chapterText, chapterNumber]) => {
  try {
    buildChapterAudio(chapterNumber, chapterText);
  } catch (error) {
    console.error(`Failed to generate chapter ${chapterNumber}:`, error.message);
  }
});

console.log('Audio generation complete.');
