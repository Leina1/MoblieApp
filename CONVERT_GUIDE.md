# Hướng Dẫn Convert Android App sang React Native

## 📊 BẢNG SO SÁNH CẤU TRÚC ANDROID ↔️ REACT NATIVE

| Android (Java/MVC) | React Native | Giải Thích |
|-------------------|--------------|------------|
| **Model Classes** | **models/** + **context/** | Dữ liệu + State Management |
| `ChatMessage.java` | `models/ChatMessage.js` + `context/ChatContext.js` | Model thuần túy + Context quản lý state |
| `Exercise.java` | `models/Exercise.js` | |
| `Levels.java` | `models/Level.js` + `context/UserProgressContext.js` | |
| `Topics.java` | `models/Topic.js` | |
| `ListeningQuestion.java` | `models/ListeningQuestion.js` | |
| `ReadingQuestion.java` | `models/ReadingQuestion.js` | |
| `WritingExercise.java` | `models/WritingExercise.js` | |
| `Post.java` | `models/Post.js` | |
| `Comment.java` | `models/Comment.js` | |
| `UsernamePasswordUser.java` | `models/User.js` + `context/AuthContext.js` | |
| `MicrosoftUser.java` | Merge vào `models/User.js` | Chỉ cần 1 model User |
| **Session Managers** | **context/** | |
| `UsernamePasswordSessionManager.java` | `context/AuthContext.js` + `hooks/useAuth.js` | Session → Context + Hook pattern |
| `ChatHistoryManager.java` | `context/ChatContext.js` + `hooks/useChat.js` | |
| **View (Activities/Fragments)** | **screens/** | UI Components |
| `MainActivity.java` | `navigation/TabNavigator.js` | Bottom tabs navigation |
| `StartActivity.java` | `App.js` + `navigation/AppNavigator.js` | Entry point + Navigation |
| `LoginActivity.java` | `screens/auth/LoginScreen.js` | |
| `HomeFragment.java` | `screens/main/HomeScreen.js` | Fragment → Screen |
| `ChatFragment.java` | `screens/chatbot/ChatbotScreen.js` | |
| `GameFragment.java` | `screens/main/GameScreen.js` | BỔ SUNG vào screens/main/ |
| `ProfileFragment.java` | `screens/main/ProfileScreen.js` | |
| `ChooseTopicListeningActivity.java` | `screens/practice/ChooseTopicScreen.js` | Có thể gộp chung cho tất cả skills |
| `ListeningPracticeActivity.java` | `screens/practice/ListeningPracticeScreen.js` | |
| `Listening_Topic_Exercise_Activity.java` | `screens/practice/ListeningExerciseScreen.js` | |
| `InternalListeningTopic.java` | Merge vào `screens/practice/ListeningDetailScreen.js` | |
| `ChooseTopicReadingActivity.java` | `screens/practice/ChooseTopicScreen.js` (reuse) | |
| `Reading_Topic_Exercise_Activity.java` | `screens/practice/ReadingPracticeScreen.js` | |
| `InternalReadingTopic.java` | `screens/practice/ReadingDetailScreen.js` | |
| `ChooseTopicWritingActivity.java` | `screens/practice/ChooseTopicScreen.js` (reuse) | |
| `Writing_Topic_Exercise_Activity.java` | `screens/practice/WritingPracticeScreen.js` | |
| `InternalWritingTopic.java` | `screens/practice/WritingDetailScreen.js` | |
| `SpeakingPracticeActivity.java` | `screens/practice/SpeakingPracticeScreen.js` | |
| `ChooseSpeakingGrammarTopicActivity.java` | `screens/practice/SpeakingGrammarScreen.js` | |
| `ChooseSpeakingPronunciationTopicActivity.java` | `screens/practice/SpeakingPronunciationScreen.js` | |
| `InternalSpeakingGrammarTopic.java` | `screens/practice/SpeakingGrammarDetailScreen.js` | |
| `InternalSpeakingPronunciationTopic.java` | `screens/practice/SpeakingPronunciationDetailScreen.js` | |
| `ChooseSpeakingLearningMethod.java` | `screens/practice/SpeakingMethodScreen.js` | |
| `ForumActivity.java` | `screens/community/ForumScreen.js` | BỔ SUNG folder community |
| `ForumPostActivity.java` | `screens/community/PostDetailScreen.js` | |
| `CreatePostActivity.java` | `screens/community/CreatePostScreen.js` | |
| `LeaderboardActivity.java` | `screens/main/LeaderboardScreen.js` | |
| `ReviewActivity.java` | `screens/practice/ReviewScreen.js` | |
| `VstepActivity.java` | `screens/practice/VstepScreen.js` | |
| **Controller Classes** | **services/** + **hooks/** | Business Logic |
| `AuthController.java` | `services/AuthService.js` + `hooks/useAuth.js` | Controller → Service + Hook |
| `ListeningController.java` | `services/ListeningService.js` + `hooks/useListening.js` | |
| `ReadingController.java` | `services/ReadingService.js` + `hooks/useReading.js` | |
| `WritingController.java` | `services/WritingService.js` + `hooks/useWriting.js` | |
| `SpeakingGrammarController.java` | `services/SpeakingService.js` + `hooks/useSpeaking.js` | Gộp 2 speaking controllers |
| `SpeakingPronunciationController.java` | ↑ Merge vào trên | |
| **RecyclerView Adapters** | **components/** | Reusable Components |
| `ChatAdapter.java` | `components/chat/ChatBubble.js` + `FlatList` | Adapter → Component + FlatList |
| `CommentAdapter.java` | `components/community/CommentItem.js` + `FlatList` | |
| `NotificationAdapter.java` | `components/common/NotificationItem.js` + `FlatList` | |
| `PostAdapter.java` | `components/community/PostCard.js` + `FlatList` | |
| `TopicAdapter.java` | `components/lesson/TopicCard.js` + `FlatList` | |
| `LevelsAdapter.java` | `components/common/LevelItem.js` + `FlatList` | |
| `ListeningExerciseAdapter.java` | `components/lesson/ExerciseCard.js` + `FlatList` | Có thể reuse cho tất cả skills |
| `ListeningQuestionListAdapter.java` | `components/lesson/QuestionItem.js` + `FlatList` | |
| `ReadingExerciseAdapter.java` | ↑ Reuse ExerciseCard.js | |
| `ReadingQuestionListAdapter.java` | ↑ Reuse QuestionItem.js | |
| `WritingExerciseAdapter.java` | ↑ Reuse ExerciseCard.js | |
| **Util Classes** | **utils/** + **services/** | |
| `AzureTTSHelper.java` | `services/SpeechService.js` (TTS + STT) | |
| `TokenLimiter.java` | `utils/rateLimiter.js` | |
| `CustomToast.java` | `utils/toast.js` hoặc dùng `react-native-toast-message` | |
| **API Integrations** | **api/** + **config/** | |
| Firebase Auth/Database | `api/firebase/auth.js` + `config/firebase.config.js` | Tách config ra riêng |
| OpenAI API | `api/openai/chatgpt.js` + `config/openai.config.js` | |
| Gemini API | `api/gemini/gemini.js` + `config/gemini.config.js` | BỔ SUNG folder gemini |
| Azure TTS/STT | `api/azure/speechToText.js`, `textToSpeech.js` + `config/azure.config.js` | |
| Microsoft Auth | `api/azure/msalAuth.js` + `config/msalConfig.js` | |
| **Resources** | **assets/** + **utils/** | |
| `res/layout/*.xml` | `screens/**/*.js` + `components/**/*.js` | XML → JSX (React components) |
| `res/drawable/` | `assets/images/` + `assets/icons/` | |
| `res/values/strings.xml` | `utils/i18n.js` + `locales/vi.json`, `locales/en.json` | Dùng i18next |
| `res/values/colors.xml` | `utils/colors.js` hoặc `theme/colors.js` | |
| `res/values/styles.xml` | `theme/styles.js` | |
| `res/anim/` | `assets/animations/` (Lottie) | Dùng react-native-lottie |
| `res/raw/` | `assets/audio/`, `assets/videos/` | |
| **Build Config** | **package.json** + **.env** | |
| `build.gradle` (dependencies) | `package.json` (dependencies) | |
| `local.properties` (API keys) | `.env` (API keys) | |
| `AndroidManifest.xml` (permissions) | `android/app/src/main/AndroidManifest.xml` + `ios/Info.plist` | |

---

## 🔄 QUY TRÌNH CONVERT CHI TIẾT

### 📝 **BƯỚC 1: Setup Project React Native**

```bash
# Tạo project mới
npx react-native init EngHexRN --template react-native-template-typescript

# Cài đặt dependencies cần thiết
npm install @react-navigation/native @react-navigation/bottom-tabs @react-navigation/stack
npm install react-native-screens react-native-safe-area-context
npm install @react-native-firebase/app @react-native-firebase/auth @react-native-firebase/database
npm install @azure/msal-react-native @azure/cognitiveservices-speech-sdk
npm install axios react-native-dotenv
npm install react-native-voice                    # Speech recognition
npm install react-native-sound                    # Audio playback
npm install react-native-permissions              # Permissions
npm install react-native-toast-message            # Toast notifications
npm install react-native-vector-icons             # Icons
npm install @react-native-async-storage/async-storage  # Local storage
npm install i18next react-i18next                 # Internationalization
```

### 📦 **BƯỚC 2: Convert Models (Model → models/ + context/)**

**Android:**
```java
// ChatMessage.java
public class ChatMessage {
    private String id;
    private String message;
    private String sender;
    private long timestamp;

    // Getters & Setters
}
```

**React Native:**
```javascript
// models/ChatMessage.js
export class ChatMessage {
  constructor(id, message, sender, timestamp) {
    this.id = id;
    this.message = message;
    this.sender = sender;
    this.timestamp = timestamp;
  }
}

// HOẶC dùng TypeScript interface (recommended)
// models/ChatMessage.ts
export interface ChatMessage {
  id: string;
  message: string;
  sender: 'user' | 'bot';
  timestamp: number;
}
```

**Session Manager → Context:**
```javascript
// context/ChatContext.js
import React, { createContext, useState, useContext } from 'react';

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const addMessage = (message) => {
    setMessages(prev => [...prev, message]);
  };

  const clearMessages = () => {
    setMessages([]);
  };

  return (
    <ChatContext.Provider value={{ messages, addMessage, clearMessages, isLoading }}>
      {children}
    </ChatContext.Provider>
  );
};

// Custom hook
export const useChat = () => useContext(ChatContext);
```

---

### 🎨 **BƯỚC 3: Convert Views (Activity/Fragment → screens/)**

**Android:**
```java
// ListeningPracticeActivity.java
public class ListeningPracticeActivity extends AppCompatActivity {
    private RecyclerView recyclerView;
    private Button btnSubmit;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_listening_practice);

        recyclerView = findViewById(R.id.recyclerView);
        btnSubmit = findViewById(R.id.btnSubmit);

        btnSubmit.setOnClickListener(v -> submitAnswers());
    }

    private void submitAnswers() {
        // Logic
    }
}
```

**React Native:**
```javascript
// screens/practice/ListeningPracticeScreen.js
import React, { useState } from 'react';
import { View, FlatList, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useListening } from '../../hooks/useListening';
import QuestionItem from '../../components/lesson/QuestionItem';

const ListeningPracticeScreen = ({ route, navigation }) => {
  const { topicId } = route.params;
  const { questions, submitAnswers, isLoading } = useListening(topicId);
  const [answers, setAnswers] = useState({});

  const handleSubmit = async () => {
    const result = await submitAnswers(answers);
    navigation.navigate('ReviewScreen', { result });
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={questions}
        renderItem={({ item }) => (
          <QuestionItem
            question={item}
            onAnswerChange={(answer) => setAnswers(prev => ({ ...prev, [item.id]: answer }))}
          />
        )}
        keyExtractor={item => item.id}
      />

      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.submitText}>Submit</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  submitButton: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ListeningPracticeScreen;
```

---

### 🧩 **BƯỚC 4: Convert Adapters (RecyclerView → FlatList + Component)**

**Android:**
```java
// ChatAdapter.java
public class ChatAdapter extends RecyclerView.Adapter<ChatAdapter.ViewHolder> {
    private List<ChatMessage> messages;

    @Override
    public ViewHolder onCreateViewHolder(ViewGroup parent, int viewType) {
        View view = LayoutInflater.from(parent.getContext())
            .inflate(R.layout.item_chat_message, parent, false);
        return new ViewHolder(view);
    }

    @Override
    public void onBindViewHolder(ViewHolder holder, int position) {
        ChatMessage message = messages.get(position);
        holder.textMessage.setText(message.getMessage());
    }

    static class ViewHolder extends RecyclerView.ViewHolder {
        TextView textMessage;

        ViewHolder(View itemView) {
            super(itemView);
            textMessage = itemView.findViewById(R.id.textMessage);
        }
    }
}
```

**React Native:**
```javascript
// components/chat/ChatBubble.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ChatBubble = ({ message, isUser }) => {
  return (
    <View style={[styles.bubble, isUser ? styles.userBubble : styles.botBubble]}>
      <Text style={[styles.text, isUser ? styles.userText : styles.botText]}>
        {message.message}
      </Text>
      <Text style={styles.timestamp}>
        {new Date(message.timestamp).toLocaleTimeString()}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  bubble: {
    maxWidth: '70%',
    padding: 12,
    borderRadius: 16,
    marginVertical: 4,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: '#007AFF',
  },
  botBubble: {
    alignSelf: 'flex-start',
    backgroundColor: '#E5E5EA',
  },
  text: {
    fontSize: 16,
  },
  userText: {
    color: '#fff',
  },
  botText: {
    color: '#000',
  },
  timestamp: {
    fontSize: 10,
    color: '#999',
    marginTop: 4,
  },
});

export default ChatBubble;
```

**Sử dụng trong Screen:**
```javascript
// screens/chatbot/ChatbotScreen.js
import { FlatList } from 'react-native';
import ChatBubble from '../../components/chat/ChatBubble';

const ChatbotScreen = () => {
  const { messages } = useChat();

  return (
    <FlatList
      data={messages}
      renderItem={({ item }) => (
        <ChatBubble message={item} isUser={item.sender === 'user'} />
      )}
      keyExtractor={item => item.id}
    />
  );
};
```

---

### ⚙️ **BƯỚC 5: Convert Controllers (Controller → services/ + hooks/)**

**Android:**
```java
// ListeningController.java
public class ListeningController {
    private FirebaseDatabase database;

    public void fetchQuestions(String topicId, Callback callback) {
        database.getReference("listening")
            .child(topicId)
            .addListenerForSingleValueEvent(new ValueEventListener() {
                @Override
                public void onDataChange(DataSnapshot snapshot) {
                    List<ListeningQuestion> questions = new ArrayList<>();
                    for (DataSnapshot child : snapshot.getChildren()) {
                        questions.add(child.getValue(ListeningQuestion.class));
                    }
                    callback.onSuccess(questions);
                }

                @Override
                public void onCancelled(DatabaseError error) {
                    callback.onError(error);
                }
            });
    }
}
```

**React Native:**
```javascript
// services/ListeningService.js
import database from '@react-native-firebase/database';

export class ListeningService {
  static async fetchQuestions(topicId) {
    try {
      const snapshot = await database()
        .ref(`listening/${topicId}`)
        .once('value');

      const questions = [];
      snapshot.forEach(child => {
        questions.push(child.val());
      });

      return questions;
    } catch (error) {
      throw error;
    }
  }

  static async submitAnswers(topicId, answers) {
    // Logic kiểm tra đáp án
    const questions = await this.fetchQuestions(topicId);
    let correctCount = 0;

    questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });

    return {
      total: questions.length,
      correct: correctCount,
      score: (correctCount / questions.length) * 100,
    };
  }
}
```

**Hook wrapper:**
```javascript
// hooks/useListening.js
import { useState, useEffect } from 'react';
import { ListeningService } from '../services/ListeningService';

export const useListening = (topicId) => {
  const [questions, setQuestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadQuestions();
  }, [topicId]);

  const loadQuestions = async () => {
    setIsLoading(true);
    try {
      const data = await ListeningService.fetchQuestions(topicId);
      setQuestions(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const submitAnswers = async (answers) => {
    setIsLoading(true);
    try {
      const result = await ListeningService.submitAnswers(topicId, answers);
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    questions,
    isLoading,
    error,
    submitAnswers,
    refresh: loadQuestions,
  };
};
```

---

### 🔌 **BƯỚC 6: Convert API Integrations**

**Android:**
```java
// AzureTTSHelper.java
public class AzureTTSHelper {
    private SpeechSynthesizer synthesizer;

    public void speakText(String text, Callback callback) {
        SpeechConfig config = SpeechConfig.fromSubscription(API_KEY, REGION);
        synthesizer = new SpeechSynthesizer(config);

        synthesizer.SpeakTextAsync(text).get();
    }
}
```

**React Native:**
```javascript
// services/SpeechService.js
import Voice from '@react-native-voice/voice';
import Sound from 'react-native-sound';
import { AZURE_TTS_API_KEY, AZURE_REGION } from '../config/azure.config';

export class SpeechService {
  // Text-to-Speech
  static async textToSpeech(text, language = 'vi-VN') {
    try {
      const url = `https://${AZURE_REGION}.tts.speech.microsoft.com/cognitiveservices/v1`;

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Ocp-Apim-Subscription-Key': AZURE_TTS_API_KEY,
          'Content-Type': 'application/ssml+xml',
          'X-Microsoft-OutputFormat': 'audio-16khz-128kbitrate-mono-mp3',
        },
        body: `
          <speak version='1.0' xml:lang='${language}'>
            <voice xml:lang='${language}' name='vi-VN-HoaiMyNeural'>
              ${text}
            </voice>
          </speak>
        `,
      });

      const audioBlob = await response.blob();
      // Play audio
      const sound = new Sound(audioBlob, Sound.MAIN_BUNDLE, (error) => {
        if (!error) {
          sound.play();
        }
      });
    } catch (error) {
      console.error('TTS Error:', error);
      throw error;
    }
  }

  // Speech-to-Text
  static async startRecording() {
    try {
      await Voice.start('vi-VN');
    } catch (error) {
      console.error('STT Error:', error);
    }
  }

  static async stopRecording() {
    try {
      await Voice.stop();
      const results = await Voice.getSpeechRecognitionServices();
      return results;
    } catch (error) {
      console.error('STT Error:', error);
    }
  }
}
```

```javascript
// api/openai/chatgpt.js
import axios from 'axios';
import { OPENAI_API_KEY } from '../../config/openai.config';

const openaiClient = axios.create({
  baseURL: 'https://api.openai.com/v1',
  headers: {
    'Authorization': `Bearer ${OPENAI_API_KEY}`,
    'Content-Type': 'application/json',
  },
});

export const chatWithGPT = async (messages) => {
  try {
    const response = await openaiClient.post('/chat/completions', {
      model: 'gpt-4',
      messages: messages,
      temperature: 0.7,
    });

    return response.data.choices[0].message.content;
  } catch (error) {
    throw error;
  }
};
```

---

### 🎯 **BƯỚC 7: Navigation (Activity transitions → React Navigation)**

**Android:**
```java
// MainActivity.java
Intent intent = new Intent(this, ListeningPracticeActivity.class);
intent.putExtra("topicId", topicId);
startActivity(intent);
```

**React Native:**
```javascript
// navigation/AppNavigator.js
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const MainTabs = () => (
  <Tab.Navigator>
    <Tab.Screen name="Home" component={HomeScreen} />
    <Tab.Screen name="Chat" component={ChatbotScreen} />
    <Tab.Screen name="Game" component={GameScreen} />
    <Tab.Screen name="Profile" component={ProfileScreen} />
  </Tab.Navigator>
);

const AppNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator>
      <Stack.Screen name="Main" component={MainTabs} />
      <Stack.Screen name="ListeningPractice" component={ListeningPracticeScreen} />
      <Stack.Screen name="Review" component={ReviewScreen} />
    </Stack.Navigator>
  </NavigationContainer>
);

export default AppNavigator;
```

**Navigate với params:**
```javascript
// HomeScreen.js
navigation.navigate('ListeningPractice', { topicId: '123' });

// ListeningPracticeScreen.js
const { topicId } = route.params;
```

---

### 🎨 **BƯỚC 8: Resources (XML → JS/JSON)**

**Android:**
```xml
<!-- res/values/strings.xml -->
<resources>
    <string name="app_name">EngHex</string>
    <string name="login_button">Đăng nhập</string>
</resources>
```

```xml
<!-- res/values/colors.xml -->
<resources>
    <color name="primary">#007AFF</color>
    <color name="background">#FFFFFF</color>
</resources>
```

**React Native:**
```javascript
// utils/i18n.js
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import vi from '../locales/vi.json';
import en from '../locales/en.json';

i18n.use(initReactI18next).init({
  resources: {
    vi: { translation: vi },
    en: { translation: en },
  },
  lng: 'vi',
  fallbackLng: 'en',
});

export default i18n;
```

```json
// locales/vi.json
{
  "app_name": "EngHex",
  "login_button": "Đăng nhập",
  "welcome": "Chào mừng"
}
```

```javascript
// theme/colors.js
export const colors = {
  primary: '#007AFF',
  secondary: '#5AC8FA',
  background: '#FFFFFF',
  text: '#000000',
  error: '#FF3B30',
  success: '#34C759',
};
```

**Sử dụng:**
```javascript
import { useTranslation } from 'react-i18next';
import { colors } from '../theme/colors';

const LoginScreen = () => {
  const { t } = useTranslation();

  return (
    <View style={{ backgroundColor: colors.background }}>
      <Text>{t('welcome')}</Text>
      <Button title={t('login_button')} />
    </View>
  );
};
```

---

## 📋 CHECKLIST CONVERT

### ✅ Phase 1: Setup & Infrastructure (Week 1)
- [ ] Khởi tạo React Native project
- [ ] Cài đặt dependencies
- [ ] Setup Firebase (google-services.json, Firebase config)
- [ ] Setup Azure Speech SDK
- [ ] Setup OpenAI/Gemini API
- [ ] Tạo `.env` với API keys
- [ ] Setup navigation structure
- [ ] Setup theme & colors

### ✅ Phase 2: Models & State Management (Week 1-2)
- [ ] Convert 14 Model classes sang JS/TS
- [ ] Tạo Context providers (AuthContext, ChatContext, etc.)
- [ ] Tạo custom hooks (useAuth, useChat, useListening, etc.)

### ✅ Phase 3: API Layer (Week 2)
- [ ] `api/firebase/auth.js`
- [ ] `api/firebase/firestore.js`
- [ ] `api/azure/speechToText.js`
- [ ] `api/azure/textToSpeech.js`
- [ ] `api/openai/chatgpt.js`
- [ ] `api/gemini/gemini.js` (nếu dùng)
- [ ] `api/httpClient.js` (Axios interceptors)

### ✅ Phase 4: Services & Business Logic (Week 2-3)
- [ ] `services/AuthService.js`
- [ ] `services/ListeningService.js`
- [ ] `services/ReadingService.js`
- [ ] `services/WritingService.js`
- [ ] `services/SpeakingService.js`
- [ ] `services/ChatService.js`
- [ ] `services/AudioService.js`
- [ ] `services/NotificationService.js`

### ✅ Phase 5: Reusable Components (Week 3-4)
- [ ] `components/common/` (Button, Input, Card, Loading)
- [ ] `components/lesson/` (TopicCard, QuestionItem, ExerciseCard)
- [ ] `components/chat/` (ChatBubble, ChatInput)
- [ ] `components/community/` (PostCard, CommentItem)

### ✅ Phase 6: Screens - Authentication (Week 4)
- [ ] `screens/auth/LoginScreen.js`
- [ ] `screens/auth/RegisterScreen.js`
- [ ] `screens/auth/ForgotPasswordScreen.js`

### ✅ Phase 7: Screens - Main (Week 4-5)
- [ ] `screens/main/HomeScreen.js`
- [ ] `screens/main/ProfileScreen.js`
- [ ] `screens/main/GameScreen.js`
- [ ] `screens/main/LeaderboardScreen.js`

### ✅ Phase 8: Screens - Practice (Week 5-7)
- [ ] `screens/practice/ChooseTopicScreen.js` (reusable)
- [ ] `screens/practice/ListeningPracticeScreen.js`
- [ ] `screens/practice/ListeningExerciseScreen.js`
- [ ] `screens/practice/ReadingPracticeScreen.js`
- [ ] `screens/practice/ReadingExerciseScreen.js`
- [ ] `screens/practice/WritingPracticeScreen.js`
- [ ] `screens/practice/WritingExerciseScreen.js`
- [ ] `screens/practice/SpeakingPracticeScreen.js`
- [ ] `screens/practice/SpeakingGrammarScreen.js`
- [ ] `screens/practice/SpeakingPronunciationScreen.js`
- [ ] `screens/practice/VstepScreen.js`
- [ ] `screens/practice/ReviewScreen.js`

### ✅ Phase 9: Screens - Community (Week 7)
- [ ] `screens/community/ForumScreen.js`
- [ ] `screens/community/PostDetailScreen.js`
- [ ] `screens/community/CreatePostScreen.js`

### ✅ Phase 10: Screens - Chatbot (Week 7-8)
- [ ] `screens/chatbot/ChatbotScreen.js`

### ✅ Phase 11: Utils & Internationalization (Week 8)
- [ ] `utils/colors.js`
- [ ] `utils/constants.js`
- [ ] `utils/validation.js`
- [ ] `utils/storage.js` (AsyncStorage wrapper)
- [ ] `utils/permissions.js`
- [ ] Setup i18next
- [ ] Translate strings (vi.json, en.json)

### ✅ Phase 12: Testing & Polish (Week 8-9)
- [ ] Test tất cả screens
- [ ] Test API integrations
- [ ] Test navigation flow
- [ ] Optimize performance
- [ ] Handle errors gracefully
- [ ] Add loading states
- [ ] Test on iOS & Android devices

### ✅ Phase 13: Build & Deploy (Week 9-10)
- [ ] Generate Android APK/AAB
- [ ] Generate iOS IPA
- [ ] Test release builds
- [ ] Submit to stores (optional)

---

## 🚨 LƯU Ý QUAN TRỌNG

### 1. **RecyclerView → FlatList**
- Android: `RecyclerView` + `Adapter`
- RN: `FlatList` + Component
- FlatList tự optimize performance (VirtualizedList)

### 2. **Session/SharedPreferences → AsyncStorage + Context**
- Android: SharedPreferences, SessionManager
- RN: AsyncStorage + Context API
- Dùng Context để share state globally

### 3. **Intent → Navigation params**
- Android: `Intent.putExtra()`
- RN: `navigation.navigate('Screen', { param })`

### 4. **Permissions**
- Android: Khai báo trong AndroidManifest.xml
- RN: Dùng `react-native-permissions` + khai báo trong manifest

### 5. **API Keys**
- Android: `local.properties` + BuildConfig
- RN: `.env` file + `react-native-dotenv`

### 6. **Không cần Adapter pattern trong RN**
- RecyclerView Adapter → Chỉ cần Component + FlatList
- ViewHolder → Không cần (React tự optimize)

### 7. **Styling**
- Android: XML styles + themes
- RN: StyleSheet.create() hoặc styled-components

---

## 📚 RESOURCES HỮU ÍCH

- [React Navigation Docs](https://reactnavigation.org/)
- [React Native Firebase](https://rnfirebase.io/)
- [Azure Speech SDK for React Native](https://github.com/microsoft/cognitive-services-speech-sdk-js)
- [React Native Voice](https://github.com/react-native-voice/voice)
- [i18next for React Native](https://react.i18next.com/)

---

## 🎯 KẾT LUẬN

**Các thay đổi chính:**
1. **MVC → Component-based architecture**
2. **Activities/Fragments → Screens (Functional Components)**
3. **RecyclerView + Adapter → FlatList + Component**
4. **Controller → Services + Hooks**
5. **Session Manager → Context + Hooks**
6. **XML layouts → JSX (React components)**
7. **SharedPreferences → AsyncStorage + Context**

**Ước tính thời gian:** 8-10 tuần (full-time)

**Độ khó:** Trung bình đến Cao (cần hiểu rõ React/React Native)
