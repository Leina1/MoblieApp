/**
 * ========================================
 * AZURE COGNITIVE SERVICES CONFIGURATION
 * ========================================
 * Config cho Azure Speech Services (TTS & STT)
 *
 * Cách sử dụng:
 * import { azureTTSConfig, azureSTTConfig } from '../config/azure.config';
 */

import {
  AZURE_TTS_API_KEY,
  AZURE_TTS_REGION,
  AZURE_STT_API_KEY,
  AZURE_STT_REGION,
  AZURE_SPEECH_ENDPOINT,
} from '@env';

// ========================================
// AZURE TEXT-TO-SPEECH CONFIG
// ========================================
export const azureTTSConfig = {
  apiKey: AZURE_TTS_API_KEY,
  region: AZURE_TTS_REGION || 'southeastasia',
  endpoint: AZURE_SPEECH_ENDPOINT || `https://${AZURE_TTS_REGION}.tts.speech.microsoft.com`,
};

// ========================================
// AZURE SPEECH-TO-TEXT CONFIG
// ========================================
export const azureSTTConfig = {
  apiKey: AZURE_STT_API_KEY,
  region: AZURE_STT_REGION || 'southeastasia',
  endpoint: AZURE_SPEECH_ENDPOINT || `https://${AZURE_STT_REGION}.stt.speech.microsoft.com`,
};

// ========================================
// SUPPORTED VOICES (TTS)
// ========================================
export const AZURE_VOICES = {
  // Vietnamese
  VIETNAMESE_FEMALE_HOAIMY: {
    name: 'vi-VN-HoaiMyNeural',
    language: 'vi-VN',
    gender: 'Female',
    description: 'Vietnamese female voice - Natural and clear',
  },
  VIETNAMESE_MALE_NAMMINH: {
    name: 'vi-VN-NamMinhNeural',
    language: 'vi-VN',
    gender: 'Male',
    description: 'Vietnamese male voice - Natural and clear',
  },

  // English (US)
  ENGLISH_US_FEMALE_JENNY: {
    name: 'en-US-JennyNeural',
    language: 'en-US',
    gender: 'Female',
    description: 'American English female - Friendly and conversational',
  },
  ENGLISH_US_MALE_GUY: {
    name: 'en-US-GuyNeural',
    language: 'en-US',
    gender: 'Male',
    description: 'American English male - Professional and clear',
  },

  // English (UK)
  ENGLISH_UK_FEMALE_SONIA: {
    name: 'en-GB-SoniaNeural',
    language: 'en-GB',
    gender: 'Female',
    description: 'British English female - Clear and natural',
  },
  ENGLISH_UK_MALE_RYAN: {
    name: 'en-GB-RyanNeural',
    language: 'en-GB',
    gender: 'Male',
    description: 'British English male - Professional',
  },
};

// ========================================
// SPEECH RECOGNITION LANGUAGES
// ========================================
export const STT_LANGUAGES = {
  VIETNAMESE: 'vi-VN',
  ENGLISH_US: 'en-US',
  ENGLISH_UK: 'en-GB',
  ENGLISH_AU: 'en-AU',
};

// ========================================
// AUDIO OUTPUT FORMATS
// ========================================
export const AUDIO_FORMATS = {
  MP3_128K: 'audio-16khz-128kbitrate-mono-mp3',
  MP3_64K: 'audio-16khz-64kbitrate-mono-mp3',
  WAV: 'riff-16khz-16bit-mono-pcm',
  OPUS: 'audio-16khz-16bit-32kbps-mono-opus',
};

// ========================================
// SPEECH SYNTHESIS MARKUP LANGUAGE (SSML)
// ========================================
export const createSSML = (text, voiceName = 'vi-VN-HoaiMyNeural', rate = 1.0, pitch = 0) => {
  return `
    <speak version='1.0' xml:lang='vi-VN'>
      <voice name='${voiceName}'>
        <prosody rate='${rate}' pitch='${pitch > 0 ? '+' : ''}${pitch}%'>
          ${text}
        </prosody>
      </voice>
    </speak>
  `;
};

// ========================================
// PRONUNCIATION ASSESSMENT CONFIG
// ========================================
export const PRONUNCIATION_ASSESSMENT_CONFIG = {
  // Grading system
  gradingSystem: 'HundredMark', // 0-100 scale

  // Granularity (chi tiết đánh giá)
  granularity: 'Phoneme', // 'Phoneme' | 'Word' | 'FullText'

  // Dimension (các tiêu chí đánh giá)
  dimension: 'Comprehensive', // 'Comprehensive' | 'Pronunciation' | 'Fluency' | 'Completeness'

  // Enable miscue (phát hiện lỗi đọc sai từ)
  enableMiscue: true,

  // Enable prosody assessment (đánh giá ngữ điệu)
  enableProsodyAssessment: true,
};

// ========================================
// VALIDATE CONFIG
// ========================================
const validateConfig = () => {
  if (!AZURE_TTS_API_KEY || AZURE_TTS_API_KEY === 'undefined') {
    console.warn('⚠️  Azure TTS API Key is missing! Text-to-Speech will not work.');
  }

  if (!AZURE_STT_API_KEY || AZURE_STT_API_KEY === 'undefined') {
    console.warn('⚠️  Azure STT API Key is missing! Speech-to-Text will not work.');
  }

  if (AZURE_TTS_API_KEY && AZURE_TTS_API_KEY !== 'undefined') {
    console.log('✅ Azure TTS config validated');
  }

  if (AZURE_STT_API_KEY && AZURE_STT_API_KEY !== 'undefined') {
    console.log('✅ Azure STT config validated');
  }
};

validateConfig();

// ========================================
// HELPER FUNCTIONS
// ========================================

/**
 * Get voice by language
 */
export const getVoiceByLanguage = (language, gender = 'Female') => {
  const voices = Object.values(AZURE_VOICES).filter(
    voice => voice.language === language && voice.gender === gender
  );
  return voices[0] || AZURE_VOICES.ENGLISH_US_FEMALE_JENNY;
};

/**
 * Get default voice for speaking practice
 */
export const getDefaultSpeakingVoice = () => {
  return AZURE_VOICES.ENGLISH_US_FEMALE_JENNY;
};

// ========================================
// EXPORT
// ========================================
export default {
  tts: azureTTSConfig,
  stt: azureSTTConfig,
  voices: AZURE_VOICES,
  languages: STT_LANGUAGES,
  formats: AUDIO_FORMATS,
  createSSML,
  getVoiceByLanguage,
  getDefaultSpeakingVoice,
};
