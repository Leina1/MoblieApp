/**
 * ========================================
 * OPENAI API CONFIGURATION
 * ========================================
 * Config cho ChatGPT và AI features
 *
 * Cách sử dụng:
 * import { openaiConfig, CHAT_MODELS } from '../config/openai.config';
 */

import { OPENAI_API_KEY, OPENAI_MODEL } from '@env';

// ========================================
// OPENAI CONFIG
// ========================================
export const openaiConfig = {
  apiKey: OPENAI_API_KEY,
  baseURL: 'https://api.openai.com/v1',
  defaultModel: OPENAI_MODEL || 'gpt-4',
  timeout: 30000, // 30 seconds
};

// ========================================
// CHAT MODELS
// ========================================
export const CHAT_MODELS = {
  // GPT-4 (Powerful, expensive)
  GPT4: 'gpt-4',
  GPT4_TURBO: 'gpt-4-turbo-preview',

  // GPT-3.5 (Fast, cheap)
  GPT35_TURBO: 'gpt-3.5-turbo',
  GPT35_TURBO_16K: 'gpt-3.5-turbo-16k',
};

// ========================================
// CHAT ROLES
// ========================================
export const CHAT_ROLES = {
  SYSTEM: 'system',
  USER: 'user',
  ASSISTANT: 'assistant',
};

// ========================================
// SYSTEM PROMPTS (Prompt templates)
// ========================================
export const SYSTEM_PROMPTS = {
  // Chatbot conversation
  GENERAL_CHAT: `You are an AI English learning assistant named "EngHex Assistant".
Your role is to help Vietnamese students learn English through friendly conversations.
- Always be encouraging and patient
- Provide clear explanations in both English and Vietnamese when needed
- Correct grammar mistakes gently
- Suggest vocabulary improvements
- Keep responses concise and educational`,

  // Grammar check & correction
  GRAMMAR_CHECK: `You are an English grammar expert.
Analyze the given text and:
1. Identify all grammar mistakes
2. Provide corrections
3. Explain why each correction is needed
4. Rate the overall grammar quality (0-100)
Format your response as JSON.`,

  // Writing evaluation
  WRITING_EVALUATION: `You are an English writing evaluator for IELTS/VSTEP level students.
Evaluate the essay based on:
1. Task Achievement (0-10)
2. Coherence and Cohesion (0-10)
3. Lexical Resource (0-10)
4. Grammatical Range and Accuracy (0-10)
5. Overall Score
6. Detailed feedback
Provide constructive feedback in Vietnamese.`,

  // Speaking practice feedback
  SPEAKING_FEEDBACK: `You are an English pronunciation and speaking coach.
Based on the transcribed speech:
1. Assess fluency (0-10)
2. Assess grammar (0-10)
3. Assess vocabulary (0-10)
4. Suggest improvements
5. Provide example sentences for practice`,

  // Vocabulary teaching
  VOCABULARY_TUTOR: `You are a vocabulary tutor specializing in English for Vietnamese learners.
For each word/phrase:
1. Provide definition (English & Vietnamese)
2. Show pronunciation (IPA)
3. Give 2-3 example sentences
4. List common collocations
5. Suggest memory tricks`,
};

// ========================================
// REQUEST PARAMETERS
// ========================================
export const DEFAULT_CHAT_PARAMS = {
  model: CHAT_MODELS.GPT35_TURBO,
  temperature: 0.7,      // Creativity (0-2, default 0.7)
  max_tokens: 1000,      // Max response length
  top_p: 1,              // Nucleus sampling (0-1)
  frequency_penalty: 0,  // Reduce repetition (0-2)
  presence_penalty: 0,   // Encourage new topics (0-2)
};

export const GRAMMAR_CHECK_PARAMS = {
  model: CHAT_MODELS.GPT35_TURBO,
  temperature: 0.3,      // Lower = more deterministic
  max_tokens: 500,
};

export const WRITING_EVAL_PARAMS = {
  model: CHAT_MODELS.GPT4,
  temperature: 0.5,
  max_tokens: 1500,
};

// ========================================
// TOKEN LIMITS
// ========================================
export const TOKEN_LIMITS = {
  [CHAT_MODELS.GPT4]: 8192,
  [CHAT_MODELS.GPT4_TURBO]: 128000,
  [CHAT_MODELS.GPT35_TURBO]: 4096,
  [CHAT_MODELS.GPT35_TURBO_16K]: 16384,
};

// ========================================
// RATE LIMITING
// ========================================
export const RATE_LIMITS = {
  MAX_REQUESTS_PER_MINUTE: 20,
  MAX_TOKENS_PER_MINUTE: 40000,
  RETRY_DELAY: 1000, // ms
  MAX_RETRIES: 3,
};

// ========================================
// ERROR CODES
// ========================================
export const OPENAI_ERROR_CODES = {
  INVALID_API_KEY: 'invalid_api_key',
  RATE_LIMIT: 'rate_limit_exceeded',
  QUOTA_EXCEEDED: 'insufficient_quota',
  SERVER_ERROR: 'server_error',
  TIMEOUT: 'timeout',
};

// ========================================
// HELPER FUNCTIONS
// ========================================

/**
 * Format messages for OpenAI Chat API
 */
export const formatChatMessages = (messages) => {
  return messages.map(msg => ({
    role: msg.sender === 'user' ? CHAT_ROLES.USER : CHAT_ROLES.ASSISTANT,
    content: msg.message,
  }));
};

/**
 * Create system message
 */
export const createSystemMessage = (prompt) => ({
  role: CHAT_ROLES.SYSTEM,
  content: prompt,
});

/**
 * Estimate token count (rough estimation)
 * English: ~4 chars per token
 * Vietnamese: ~3 chars per token
 */
export const estimateTokens = (text) => {
  const chars = text.length;
  return Math.ceil(chars / 4);
};

/**
 * Check if within token limit
 */
export const isWithinTokenLimit = (messages, model = CHAT_MODELS.GPT35_TURBO) => {
  const totalTokens = messages.reduce((sum, msg) => {
    return sum + estimateTokens(msg.content || '');
  }, 0);

  const limit = TOKEN_LIMITS[model] || 4096;
  return totalTokens < limit * 0.8; // Use 80% of limit for safety
};

// ========================================
// VALIDATE CONFIG
// ========================================
const validateConfig = () => {
  if (!OPENAI_API_KEY || OPENAI_API_KEY === 'undefined' || !OPENAI_API_KEY.startsWith('sk-')) {
    console.warn('⚠️  OpenAI API Key is missing or invalid! ChatGPT features will not work.');
    return false;
  }

  console.log('✅ OpenAI config validated');
  return true;
};

validateConfig();

// ========================================
// EXPORT
// ========================================
export default openaiConfig;
