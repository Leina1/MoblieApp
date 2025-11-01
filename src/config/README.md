# 📝 Configuration Files Guide

## 📂 Tổng Quan

Thư mục này chứa các file config cho tất cả services và APIs được sử dụng trong app.

```
config/
├── firebase.config.js    # Firebase Auth, Database, Storage
├── azure.config.js       # Azure Speech Services (TTS/STT)
├── openai.config.js      # ChatGPT API
├── gemini.config.js      # Google Gemini API
└── msalConfig.js         # Microsoft Authentication
```

---

## 🔑 Setup API Keys

### Bước 1: Copy `.env.example` thành `.env`

```bash
cp .env.example .env
```

### Bước 2: Điền API keys vào file `.env`

#### **Firebase** (Đã có sẵn từ Android app)

```env
FIREBASE_API_KEY=AIzaSyDD89APosGWgOSCeVXcbRiK-ugUpVtVbi0
FIREBASE_PROJECT_ID=englishlearningapp-7bdec
FIREBASE_DATABASE_URL=https://englishlearningapp-7bdec-default-rtdb.asia-southeast1.firebasedatabase.app
```

✅ **Lấy từ file:** `LangHex-Main/app/google-services.json`

#### **Azure Speech Services**

```env
AZURE_TTS_API_KEY=your_actual_key_here
AZURE_STT_API_KEY=your_actual_key_here
AZURE_TTS_REGION=southeastasia
```

📝 **Cách lấy:**
1. Lấy từ file `local.properties` trong Android project cũ
2. Hoặc tạo mới tại: https://portal.azure.com
   - Tìm "Speech Services"
   - Create resource
   - Copy key từ "Keys and Endpoint"

#### **OpenAI API**

```env
OPENAI_API_KEY=sk-your_actual_key_here
OPENAI_MODEL=gpt-3.5-turbo
```

📝 **Cách lấy:**
- Từ file `local.properties` Android project
- Hoặc: https://platform.openai.com/api-keys

#### **Google Gemini API**

```env
GEMINI_API_KEY=your_actual_key_here
```

📝 **Cách lấy:**
- Từ file `local.properties`
- Hoặc: https://makersuite.google.com/app/apikey

#### **Microsoft OAuth (MSAL)**

```env
MSAL_CLIENT_ID=your_client_id
MSAL_REDIRECT_URI=msauth://vn.enghexteam.enghex/your_hash
```

📝 **Cách setup:**
1. Vào https://portal.azure.com
2. Azure Active Directory → App registrations → New registration
3. Platform: Mobile and desktop applications
4. Copy Client ID

---

## 📚 Cách Sử Dụng Config Files

### 1️⃣ **Firebase Config**

```javascript
// Import config
import { firebaseConfig, DB_PATHS, STORAGE_PATHS } from '../config/firebase.config';

// Sử dụng với @react-native-firebase
import database from '@react-native-firebase/database';
import auth from '@react-native-firebase/auth';

// Lấy listening questions
const questionsRef = database().ref(DB_PATHS.listeningQuestions('topic_123'));
const snapshot = await questionsRef.once('value');

// Upload audio file
import storage from '@react-native-firebase/storage';
const audioPath = STORAGE_PATHS.listeningAudio('lesson1.mp3');
await storage().ref(audioPath).putFile(localFilePath);
```

**Database Paths có sẵn:**
- `DB_PATHS.users` → `'users'`
- `DB_PATHS.listeningTopic(id)` → `'listening/topic_123'`
- `DB_PATHS.chatHistory(userId)` → `'chatHistory/user_456'`

### 2️⃣ **Azure Speech Config**

```javascript
import { azureTTSConfig, AZURE_VOICES, createSSML } from '../config/azure.config';

// Text-to-Speech
const ssml = createSSML(
  'Hello, welcome to EngHex',
  AZURE_VOICES.ENGLISH_US_FEMALE_JENNY.name,
  1.0,  // speech rate
  0     // pitch
);

// Sử dụng trong service
import { SpeechService } from '../services/SpeechService';
await SpeechService.textToSpeech('Hello world', 'en-US');
```

**Available Voices:**
- Vietnamese: `VIETNAMESE_FEMALE_HOAIMY`, `VIETNAMESE_MALE_NAMMINH`
- English (US): `ENGLISH_US_FEMALE_JENNY`, `ENGLISH_US_MALE_GUY`
- English (UK): `ENGLISH_UK_FEMALE_SONIA`, `ENGLISH_UK_MALE_RYAN`

### 3️⃣ **OpenAI Config**

```javascript
import { openaiConfig, SYSTEM_PROMPTS, formatChatMessages } from '../config/openai.config';
import axios from 'axios';

// Tạo chat request
const messages = [
  { role: 'system', content: SYSTEM_PROMPTS.GENERAL_CHAT },
  { role: 'user', content: 'How can I improve my English?' }
];

const response = await axios.post(
  `${openaiConfig.baseURL}/chat/completions`,
  {
    model: 'gpt-3.5-turbo',
    messages: messages,
  },
  {
    headers: {
      'Authorization': `Bearer ${openaiConfig.apiKey}`,
      'Content-Type': 'application/json',
    }
  }
);

const reply = response.data.choices[0].message.content;
```

**System Prompts có sẵn:**
- `SYSTEM_PROMPTS.GENERAL_CHAT` - Chatbot conversation
- `SYSTEM_PROMPTS.GRAMMAR_CHECK` - Grammar correction
- `SYSTEM_PROMPTS.WRITING_EVALUATION` - Essay evaluation
- `SYSTEM_PROMPTS.SPEAKING_FEEDBACK` - Speaking practice feedback

### 4️⃣ **Gemini Config** (Alternative to OpenAI)

```javascript
import { geminiConfig, GEMINI_PROMPTS, createGeminiPayload } from '../config/gemini.config';

// Tạo request
const payload = createGeminiPayload(
  'Explain the difference between "affect" and "effect"',
  { temperature: 0.7, maxOutputTokens: 500 }
);

// Send request
const response = await fetch(
  `${geminiConfig.baseURL}/models/${geminiConfig.defaultModel}:generateContent?key=${geminiConfig.apiKey}`,
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }
);
```

### 5️⃣ **MSAL Config** (Microsoft Login)

```javascript
import { msalConfig, loginRequest, getMicrosoftUserProfile } from '../config/msalConfig';
import { PublicClientApplication } from '@azure/msal-react-native';

// Initialize MSAL
const pca = new PublicClientApplication(msalConfig);
await pca.init();

// Login
const result = await pca.acquireToken({
  scopes: loginRequest.scopes,
});

// Get user profile
const profile = await getMicrosoftUserProfile(result.accessToken);
console.log('User:', profile.displayName, profile.mail);
```

---

## ✅ Validation

Tất cả config files đều có **built-in validation**:

```javascript
// Khi import, sẽ tự động validate
import firebaseConfig from './config/firebase.config';
// Console output:
// ✅ Firebase config validated successfully

import openaiConfig from './config/openai.config';
// ⚠️  OpenAI API Key is missing! (nếu thiếu)
```

---

## 🛡️ Security Best Practices

### ✅ DO:
- ✅ Luôn dùng `.env` cho API keys
- ✅ Add `.env` vào `.gitignore`
- ✅ Dùng `.env.example` làm template
- ✅ Validate config trước khi sử dụng
- ✅ Tách config cho dev/staging/production

### ❌ DON'T:
- ❌ Hardcode API keys trong code
- ❌ Commit `.env` lên Git
- ❌ Share API keys qua chat/email
- ❌ Dùng production keys cho development

---

## 📊 Config Summary Table

| File | Service | Required? | Tác Dụng |
|------|---------|-----------|----------|
| `firebase.config.js` | Firebase | ✅ Bắt buộc | Auth, Database, Storage |
| `azure.config.js` | Azure | ✅ Bắt buộc | Text-to-Speech, Speech-to-Text |
| `openai.config.js` | OpenAI | Tùy chọn | ChatGPT chatbot, Grammar check |
| `gemini.config.js` | Google | Tùy chọn | Alternative chatbot (free tier tốt hơn) |
| `msalConfig.js` | Microsoft | Tùy chọn | Microsoft account login |

**Recommendation:**
- Dùng **Gemini** thay OpenAI cho dev (free tier rộng hơn)
- Dùng **OpenAI** cho production (chất lượng tốt hơn)

---

## 🔧 Troubleshooting

### ❓ "Firebase config error: Missing required fields"

**Nguyên nhân:** File `.env` chưa có hoặc sai format

**Giải pháp:**
```bash
# Check .env file exists
ls -la .env

# Verify format (không có dấu cách thừa, không có quotes)
FIREBASE_API_KEY=AIzaSy...  ✅ Đúng
FIREBASE_API_KEY = "AIzaSy..."  ❌ Sai
```

### ❓ "OpenAI API Key is missing or invalid"

**Kiểm tra:**
```javascript
import { OPENAI_API_KEY } from '@env';
console.log('Key:', OPENAI_API_KEY); // Should start with 'sk-'
```

**Giải pháp:**
- Restart Metro bundler: `npx react-native start --reset-cache`
- Rebuild app

### ❓ "Azure Speech API returns 401 Unauthorized"

**Nguyên nhân:** API key sai hoặc region sai

**Giải pháp:**
1. Kiểm tra key: https://portal.azure.com → Speech Services → Keys
2. Kiểm tra region (phải match: `southeastasia`, `eastus`, etc.)

---

## 📞 Support

Nếu gặp vấn đề với config:
1. Đọc error message trong console
2. Check validation warnings (⚠️)
3. Verify `.env` file format
4. Restart Metro bundler

---

**Last Updated:** 2025-11-01
