import OpenAI from "openai";
import { createReadStream, writeFileSync } from "fs";

const openai = new OpenAI();

async function generateTranscription() {
  // Converts speech to text in original language
  const response = await openai.audio.transcriptions.create({
    model: "whisper-1", // Will be depreciated in feb 2027
    file: createReadStream("french-quote.mp3"),
    language: "en",
  });

  console.log("response", response);
}

// generateTranscription();

async function generateTranslation() {
  // Convert speech to text in english only
  const response = await openai.audio.translations.create({
    model: "whisper-1", // Will be depreciated in feb 2027
    file: createReadStream("french-quote.mp3"),
  });

  console.log("response", response);
}

// generateTranslation();


async function generateTextToSpeech() {

    const sampleText = "Patience and steady, small efforts lead to big achievements over time."

    // Convert text to speech
    const response = await openai.audio.speech.create({
      model: "tts-1", // Will be depreciated in jan 2027
      input: sampleText,
      voice: "alloy",
      response_format: 'mp3'
    });

    const buffer = Buffer.from(await response.arrayBuffer())
    writeFileSync('TTS.mp3', buffer)
}

generateTextToSpeech();
