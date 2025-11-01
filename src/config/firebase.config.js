/**
 * ========================================
 * FIREBASE CONFIGURATION
 * ========================================
 * Config cho Firebase Authentication, Realtime Database, Storage
 *
 * Cách sử dụng:
 * import { firebaseApp, auth, database, storage } from '../config/firebase.config';
 */

import {
  FIREBASE_API_KEY,
  FIREBASE_AUTH_DOMAIN,
  FIREBASE_DATABASE_URL,
  FIREBASE_PROJECT_ID,
  FIREBASE_STORAGE_BUCKET,
  FIREBASE_MESSAGING_SENDER_ID,
  FIREBASE_APP_ID,
} from '@env';

// ========================================
// FIREBASE CONFIG OBJECT
// ========================================
export const firebaseConfig = {
  apiKey: FIREBASE_API_KEY,
  authDomain: FIREBASE_AUTH_DOMAIN,
  databaseURL: FIREBASE_DATABASE_URL,
  projectId: FIREBASE_PROJECT_ID,
  storageBucket: FIREBASE_STORAGE_BUCKET,
  messagingSenderId: FIREBASE_MESSAGING_SENDER_ID,
  appId: FIREBASE_APP_ID,
};

// ========================================
// VALIDATE CONFIG
// ========================================
const validateConfig = () => {
  const requiredFields = [
    'apiKey',
    'authDomain',
    'databaseURL',
    'projectId',
    'storageBucket',
  ];

  const missingFields = requiredFields.filter(
    field => !firebaseConfig[field] || firebaseConfig[field] === 'undefined'
  );

  if (missingFields.length > 0) {
    console.error(
      '❌ Firebase Config Error: Missing required fields:',
      missingFields
    );
    console.error('⚠️  Please check your .env file!');
    throw new Error(`Missing Firebase config fields: ${missingFields.join(', ')}`);
  }

  console.log('✅ Firebase config validated successfully');
};

// Validate khi import
validateConfig();

// ========================================
// FIREBASE REALTIME DATABASE PATHS
// ========================================
export const DB_PATHS = {
  // Users
  users: 'users',
  userProfile: userId => `users/${userId}`,
  userProgress: userId => `users/${userId}/progress`,
  userStats: userId => `users/${userId}/stats`,

  // Learning Content
  listening: 'listening',
  listeningTopic: topicId => `listening/${topicId}`,
  listeningQuestions: topicId => `listening/${topicId}/questions`,

  reading: 'reading',
  readingTopic: topicId => `reading/${topicId}`,
  readingQuestions: topicId => `reading/${topicId}/questions`,

  writing: 'writing',
  writingTopic: topicId => `writing/${topicId}`,
  writingExercises: topicId => `writing/${topicId}/exercises`,

  speaking: 'speaking',
  speakingGrammar: 'speaking/grammar',
  speakingPronunciation: 'speaking/pronunciation',

  // Community
  posts: 'posts',
  postDetail: postId => `posts/${postId}`,
  postComments: postId => `posts/${postId}/comments`,

  // Leaderboard
  leaderboard: 'leaderboard',
  leaderboardGlobal: 'leaderboard/global',
  leaderboardWeekly: 'leaderboard/weekly',

  // Chat History
  chatHistory: userId => `chatHistory/${userId}`,

  // Topics
  topics: 'topics',
  topicDetail: topicId => `topics/${topicId}`,

  // Levels
  levels: 'levels',

  // VSTEP
  vstep: 'vstep',
  vstepExams: 'vstep/exams',
};

// ========================================
// FIREBASE STORAGE PATHS
// ========================================
export const STORAGE_PATHS = {
  // Audio files
  listeningAudio: fileName => `audio/listening/${fileName}`,
  speakingRecordings: (userId, fileName) => `audio/speaking/${userId}/${fileName}`,
  pronunciationSamples: fileName => `audio/pronunciation/${fileName}`,

  // Images
  userAvatars: userId => `images/avatars/${userId}.jpg`,
  postImages: postId => `images/posts/${postId}`,
  exerciseImages: fileName => `images/exercises/${fileName}`,

  // Documents
  writingSubmissions: (userId, exerciseId) => `documents/writing/${userId}/${exerciseId}.pdf`,
};

// ========================================
// FIREBASE AUTHENTICATION PROVIDERS
// ========================================
export const AUTH_PROVIDERS = {
  EMAIL_PASSWORD: 'password',
  GOOGLE: 'google.com',
  MICROSOFT: 'microsoft.com',
  ANONYMOUS: 'anonymous',
};

// ========================================
// EXPORT DEFAULT
// ========================================
export default firebaseConfig;
