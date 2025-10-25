# Integration Guide - Connecting Real APIs

This guide shows you how to replace the mock implementations with actual API calls to the sponsor tools.

## 🔐 Stack Auth - Full Integration

Stack Auth is already fully integrated! Just add your keys to `.env.local`:

```bash
NEXT_PUBLIC_STACK_PROJECT_ID=your_project_id
NEXT_PUBLIC_STACK_PUBLISHABLE_CLIENT_KEY=your_key
STACK_SECRET_SERVER_KEY=your_secret
```

**Setup Steps:**
1. Go to https://login.new
2. Create a project
3. Copy the credentials
4. Add to `.env.local`
5. Configure redirect URLs: `http://localhost:3000/api/auth/callback`

The app is already using `@stack-auth/stack` SDK. No code changes needed!

## 🤖 Random Labs - Replace Mock with Real API

### Current Mock Location
`lib/randomLabs.ts` - Line 20-50

### Real Integration

```typescript
// In lib/randomLabs.ts
export async function generateAIResponse(
  messages: ConversationMessage[],
  options?: {
    temperature?: number;
    maxTokens?: number;
    language?: string;
  }
): Promise<string> {
  try {
    // Format messages for Random Labs API
    const formattedMessages = [
      {
        role: 'system',
        content: 'You are a helpful French tutor. Respond in French and help the student learn. Be encouraging and correct mistakes gently.'
      },
      ...messages
    ];

    const response = await fetch(`${randomLabsConfig.apiUrl}/v1/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${randomLabsConfig.apiKey}`,
      },
      body: JSON.stringify({
        model: 'random-labs-turbo', // Check their docs for model name
        messages: formattedMessages,
        temperature: options?.temperature || 0.7,
        max_tokens: options?.maxTokens || 150,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('Random Labs error:', error);
      throw new Error('Random Labs API request failed');
    }

    const data = await response.json();
    return data.choices[0].message.content;
    
  } catch (error) {
    console.error('Random Labs API error:', error);
    throw error;
  }
}
```

### Testing Random Labs
1. Get API key from https://randomlabs.ai/ with code: WERESOBACK
2. Update `.env.local`:
   ```bash
   RANDOM_LABS_API_KEY=your_actual_key
   RANDOM_LABS_API_URL=https://api.randomlabs.ai
   ```
3. Test with: `curl -X POST https://api.randomlabs.ai/v1/chat/completions ...`

## 🌍 Lingo.dev - Replace Mock with Real API

### Current Mock Location
`lib/lingoDev.ts` - Line 25-60

### Real Integration

```typescript
// In lib/lingoDev.ts
export async function translateText(
  text: string,
  sourceLang: string = 'fr',
  targetLang: string = 'en'
): Promise<string> {
  try {
    const response = await fetch(`${lingoDevConfig.apiUrl}/v1/translate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${lingoDevConfig.apiKey}`,
        'X-Api-Version': '2024-01', // Check their docs
      },
      body: JSON.stringify({
        text: text,
        source_language: sourceLang,
        target_language: targetLang,
        preserve_formatting: true,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('Lingo.dev error:', error);
      throw new Error('Lingo.dev API request failed');
    }

    const data = await response.json();
    return data.translated_text || data.translation;
    
  } catch (error) {
    console.error('Lingo.dev API error:', error);
    // Fallback to mock or throw
    return `[Translation needed: ${text}]`;
  }
}
```

### Testing Lingo.dev
1. Join Discord: https://discord.com/invite/rJ8zGYJQj5
2. Request API access in #api-access channel
3. Get your API key
4. Update `.env.local`:
   ```bash
   LINGO_API_KEY=your_lingo_key
   ```
5. Check their documentation for exact endpoint URLs

## 💾 S2.dev - Replace Mock with Real API

### Current Mock Location
`lib/s2Dev.ts` - Line 16-80

### Real Integration

```typescript
// In lib/s2Dev.ts
export async function saveUserProgress(
  userId: string, 
  data: Partial<UserData>
): Promise<void> {
  try {
    const response = await fetch(`${s2DevConfig.apiUrl}/v1/data/users/${userId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${s2DevConfig.apiKey}`,
      },
      body: JSON.stringify({
        ...data,
        updatedAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      throw new Error('S2.dev save failed');
    }
  } catch (error) {
    console.error('S2.dev error:', error);
    throw error;
  }
}

export async function getUserProgress(userId: string): Promise<UserData | null> {
  try {
    const response = await fetch(`${s2DevConfig.apiUrl}/v1/data/users/${userId}`, {
      headers: {
        'Authorization': `Bearer ${s2DevConfig.apiKey}`,
      },
    });

    if (!response.ok) {
      if (response.status === 404) {
        // User not found, return default data
        return {
          userId,
          points: 0,
          streak: 0,
          level: 'Beginner',
          wordsLearned: 0,
          conversationsCount: 0,
        };
      }
      throw new Error('S2.dev fetch failed');
    }

    return await response.json();
  } catch (error) {
    console.error('S2.dev error:', error);
    return null;
  }
}
```

### Testing S2.dev
1. Visit https://s2.dev/docs/quickstart
2. Create account and get API key
3. Update `.env.local`:
   ```bash
   S2_API_KEY=your_s2_key
   S2_API_URL=https://api.s2.dev
   ```
4. Test with their CLI or API playground

## 🎨 Adding Cactus Compute (Optional - for +5% bonus)

Cactus Compute provides GPU computing. You could use it for:
- Voice recognition (speech-to-text)
- Advanced pronunciation analysis
- Real-time translation of audio

### Integration Example

```typescript
// lib/cactusCompute.ts
export async function transcribeAudio(audioBlob: Blob): Promise<string> {
  const formData = new FormData();
  formData.append('audio', audioBlob);
  formData.append('language', 'fr');

  const response = await fetch('https://api.cactuscompute.com/v1/transcribe', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.CACTUS_API_KEY}`,
    },
    body: formData,
  });

  const data = await response.json();
  return data.transcription;
}
```

Then update the chat page to include a record button!

## 🧪 Testing Checklist

Before demo:
- [ ] Stack Auth sign up/in works
- [ ] Random Labs returns French responses
- [ ] Lingo.dev translates correctly
- [ ] S2.dev saves and retrieves progress
- [ ] Error handling works (try with bad API keys)
- [ ] UI shows loading states
- [ ] Points update correctly
- [ ] All sponsor logos/mentions are visible

## 🚨 Fallback Strategy

If any API isn't working during the hackathon:
1. Keep the mock implementations (they work!)
2. Mention in your demo: "In production, this calls [Tool Name] API"
3. Show the code where integration happens
4. Explain what the real API would do

The judges will understand if APIs are tricky during a hackathon!

## 📚 API Documentation Links

- **Stack Auth**: https://docs.stack-auth.com/docs/overview
- **Random Labs**: https://randomlabs.ai/ (ask in hackathon Discord)
- **Lingo.dev**: https://discord.com/invite/rJ8zGYJQj5 (join Discord)
- **S2.dev**: https://s2.dev/docs/quickstart
- **Cactus Compute**: https://cactuscompute.com/docs

## 💡 Pro Tips

1. **Start with Stack Auth** - It's the easiest to set up
2. **Test APIs separately** - Use Postman or curl first
3. **Keep mocks as fallback** - Don't delete them!
4. **Log everything** - Use console.log for debugging
5. **Check rate limits** - Don't spam APIs during testing
6. **Handle errors gracefully** - Show friendly messages to users

Good luck integrating! 🎯

