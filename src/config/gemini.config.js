/**
 * ========================================
 * GOOGLE GEMINI API CONFIGURATION
 * ========================================
 * Config cho Google Gemini (alternative to OpenAI)
 *
 * Cách sử dụng:
 * import { geminiConfig, GEMINI_MODELS } from '../config/gemini.config';
 */

import { GEMINI_API_KEY, GEMINI_MODEL } from '@env';

// ========================================
// GEMINI CONFIG
// ========================================
export const geminiConfig = {
  apiKey: GEMINI_API_KEY,
  baseURL: 'https://generativelanguage.googleapis.com/v1beta',
  defaultModel: GEMINI_MODEL || 'gemini-pro',
  timeout: 30000,
};

// ========================================
// GEMINI MODELS
// ========================================
export const GEMINI_MODELS = {
  // Text-only model
  GEMINI_PRO: 'gemini-pro',

  // Multimodal model (text + images)
  GEMINI_PRO_VISION: 'gemini-pro-vision',
};

// ========================================
// GENERATION CONFIG
// ========================================
export const DEFAULT_GENERATION_CONFIG = {
  temperature: 0.7,         // Creativity (0-1)
  topK: 40,                 // Top-k sampling
  topP: 0.95,               // Nucleus sampling
  maxOutputTokens: 1024,    // Max response length
  stopSequences: [],        // Stop generation at these sequences
};

export const GRAMMAR_CHECK_CONFIG = {
  temperature: 0.3,
  topK: 20,
  topP: 0.8,
  maxOutputTokens: 500,
};

export const CREATIVE_WRITING_CONFIG = {
  temperature: 0.9,
  topK: 50,
  topP: 0.95,
  maxOutputTokens: 2048,
};

// ========================================
// SAFETY SETTINGS
// ========================================
export const SAFETY_SETTINGS = [
  {
    category: 'HARM_CATEGORY_HARASSMENT',
    threshold: 'BLOCK_MEDIUM_AND_ABOVE',
  },
  {
    category: 'HARM_CATEGORY_HATE_SPEECH',
    threshold: 'BLOCK_MEDIUM_AND_ABOVE',
  },
  {
    category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
    threshold: 'BLOCK_MEDIUM_AND_ABOVE',
  },
  {
    category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
    threshold: 'BLOCK_MEDIUM_AND_ABOVE',
  },
];

// ========================================
// SYSTEM INSTRUCTIONS (Gemini prompts)
// ========================================
export const GEMINI_PROMPTS = {
  // General chatbot
  GENERAL_CHAT: `You are EngHex AI, a friendly English learning assistant for Vietnamese students.
Help users improve their English through:
- Natural conversations
- Grammar corrections (gentle and encouraging)
- Vocabulary suggestions
- Cultural insights
Respond in a mix of English and Vietnamese when helpful.`,

  // Grammar checker
  GRAMMAR_CHECK: `Analyze the English text for grammar errors.
Return a JSON object with:
{
  "hasErrors": boolean,
  "errors": [
    {
      "text": "original text",
      "correction": "corrected text",
      "explanation": "why it's wrong (in Vietnamese)",
      "type": "grammar error type"
    }
  ],
  "score": 0-100,
  "overallFeedback": "general feedback in Vietnamese"
}`,

  // Writing evaluation
  WRITING_EVALUATION: `Evaluate this English essay for Vietnamese VSTEP/IELTS students.
Provide:
1. Scores (0-10 each):
   - Task Achievement
   - Coherence & Cohesion
   - Vocabulary
   - Grammar
2. Strengths (in Vietnamese)
3. Areas for improvement (in Vietnamese)
4. Specific examples from the text
5. Overall band score equivalent`,

  // Vocabulary teacher
  VOCAB_TEACHER: `Teach the given English word/phrase to a Vietnamese learner.
Include:
1. Definition (English + Vietnamese)
2. Pronunciation guide (IPA)
3. Part of speech
4. 3 example sentences (English + Vietnamese translation)
5. Common collocations
6. Memory tricks or mnemonics
7. Related words (synonyms, antonyms)`,
};

// ========================================
// RATE LIMITING
// ========================================
export const GEMINI_RATE_LIMITS = {
  FREE_TIER: {
    REQUESTS_PER_MINUTE: 60,
    REQUESTS_PER_DAY: 1500,
    TOKENS_PER_MINUTE: 32000,
  },
  PAID_TIER: {
    REQUESTS_PER_MINUTE: 1000,
    REQUESTS_PER_DAY: null, // unlimited
    TOKENS_PER_MINUTE: 4000000,
  },
};

// ========================================
// TOKEN LIMITS
// ========================================
export const GEMINI_TOKEN_LIMITS = {
  [GEMINI_MODELS.GEMINI_PRO]: {
    input: 30720,
    output: 2048,
  },
  [GEMINI_MODELS.GEMINI_PRO_VISION]: {
    input: 12288,
    output: 4096,
  },
};

// ========================================
// HELPER FUNCTIONS
// ========================================

/**
 * Format messages for Gemini API
 */
export const formatGeminiMessages = (messages) => {
  return messages.map(msg => ({
    role: msg.sender === 'user' ? 'user' : 'model',
    parts: [{ text: msg.message }],
  }));
};

/**
 * Create Gemini request payload
 */
export const createGeminiPayload = (prompt, config = DEFAULT_GENERATION_CONFIG) => {
  return {
    contents: [
      {
        role: 'user',
        parts: [{ text: prompt }],
      },
    ],
    generationConfig: config,
    safetySettings: SAFETY_SETTINGS,
  };
};

/**
 * Create chat history for Gemini
 */
export const createChatHistory = (messages) => {
  return {
    contents: formatGeminiMessages(messages),
    generationConfig: DEFAULT_GENERATION_CONFIG,
    safetySettings: SAFETY_SETTINGS,
  };
};

/**
 * Estimate token count (rough)
 */
export const estimateGeminiTokens = (text) => {
  // Gemini: roughly 1 token = 4 characters
  return Math.ceil(text.length / 4);
};

/**
 * Parse Gemini response
 */
export const parseGeminiResponse = (response) => {
  try {
    if (response.candidates && response.candidates.length > 0) {
      const candidate = response.candidates[0];
      const content = candidate.content;

      if (content && content.parts && content.parts.length > 0) {
        return content.parts[0].text;
      }
    }
    return null;
  } catch (error) {
    console.error('Error parsing Gemini response:', error);
    return null;
  }
};

// ========================================
// ERROR HANDLING
// ========================================
export const GEMINI_ERROR_CODES = {
  INVALID_API_KEY: 'INVALID_ARGUMENT',
  RATE_LIMIT: 'RESOURCE_EXHAUSTED',
  QUOTA_EXCEEDED: 'RESOURCE_EXHAUSTED',
  SAFETY_BLOCK: 'SAFETY',
  SERVER_ERROR: 'INTERNAL',
};

/**
 * Check if Gemini response was blocked by safety filters
 */
export const isSafetyBlocked = (response) => {
  if (response.candidates && response.candidates.length > 0) {
    const candidate = response.candidates[0];
    return candidate.finishReason === 'SAFETY';
  }
  return false;
};

// ========================================
// VALIDATE CONFIG
// ========================================
const validateConfig = () => {
  if (!GEMINI_API_KEY || GEMINI_API_KEY === 'undefined') {
    console.warn('⚠️  Gemini API Key is missing! Gemini features will not work.');
    return false;
  }

  console.log('✅ Gemini config validated');
  return true;
};

validateConfig();

// ========================================
// EXPORT
// ========================================
export default geminiConfig;
