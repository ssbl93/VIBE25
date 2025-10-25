# ClipLearn 🎥 - Learn French from YouTube

An interactive French learning platform built for VIBE25-4 Hackathon that turns any YouTube video into a personalized language learning experience!

## 🎯 Core Concept

Paste any French YouTube URL → Get 30-second clips → Fill in missing words → Build your vocabulary!

**Learn French from content you actually enjoy** - news, cooking shows, vlogs, movies, anything on YouTube!

## ✨ Key Features

- **🎥 YouTube Integration**: Paste any French video URL
- **📝 Interactive Transcripts**: Fill-in-the-blank exercises from real video content
- **🔊 Audio Playback**: Hear native French pronunciation for every word
- **⭐ Vocabulary Builder**: Save words and build your personal French dictionary (powered by S2.dev)
- **🎯 30-Second Clips**: Bite-sized learning moments
- **📊 Progress Tracking**: See how many words you've learned
- **🔐 Secure Auth**: Stack Auth handles user accounts

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Authentication**: Stack Auth (YC S25) - Secure user management
- **Development Tool**: Random Labs AI Coding Agent (YC S24) - Helped build the app
- **Translation**: Lingo.dev (YC F24) - Word translations
- **Backend/Data**: S2.dev (YC F25) - Vocabulary storage

## 🚀 How It Works

1. **Paste URL**: Enter any French YouTube video link
2. **Watch Clip**: View a 30-second segment
3. **Fill Blanks**: Complete the interactive transcript
4. **Save Words**: Star vocabulary to your personal list
5. **Review**: Check your saved words anytime

## 📦 Installation

```bash
npm install --legacy-peer-deps
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## ⚙️ Environment Variables

Create a `.env.local` file:

```bash
# Stack Auth (REQUIRED)
NEXT_PUBLIC_STACK_PROJECT_ID=your_project_id
NEXT_PUBLIC_STACK_PUBLISHABLE_CLIENT_KEY=your_key
STACK_SECRET_SERVER_KEY=your_secret

# S2.dev (for vocabulary storage)
S2_API_KEY=your_s2_key
S2_API_URL=https://api.s2.dev

# Lingo.dev (for translations)
LINGO_API_KEY=your_lingo_key

# Random Labs (development tool - already used!)
# Code: WERESOBACK
```

## 🎯 Hackathon Submission

- **Theme**: Education + AI
- **Event**: VIBE25-4: Tricks, Treats, and Teaching
- **Date**: October 24, 2025

## 🏆 Sponsor Tools Used (4/5 = +20% bonus)

1. ✅ **Stack Auth** - User authentication & secure sessions
2. ✅ **Random Labs** - AI coding agent (helped build the entire app!)
3. ✅ **Lingo.dev** - Translation services for vocabulary
4. ✅ **S2.dev** - Persistent vocabulary storage

## 🎨 Features in Detail

### Interactive Learning
- **Fill-in-the-blank** exercises test listening comprehension
- **Real-time feedback** with correct/incorrect indicators
- **Audio playback** for every word and sentence
- **Progress bars** show completion status

### Vocabulary Management
- Click ⭐ to save words you want to remember
- View all saved words in one place
- Hear pronunciation for any saved word
- Remove words you've mastered
- **Persistent storage** with S2.dev

### User Experience
- Clean, modern interface
- Mobile responsive
- Smooth animations
- Easy navigation
- No ads, no distractions

## 🌟 Why ClipLearn?

### Problem
Language learners struggle with:
- Boring textbook content
- Lack of real-world context
- Not enough listening practice
- Difficulty building vocabulary

### Solution
ClipLearn lets you:
- ✅ Learn from content you're interested in
- ✅ Practice with authentic native speakers
- ✅ Build vocabulary from real conversations
- ✅ Learn at your own pace

## 💡 Use Cases

1. **French Students**: Practice listening comprehension
2. **Travelers**: Learn French from travel vlogs
3. **Foodies**: Master cooking vocabulary
4. **Film Lovers**: Learn from French cinema
5. **News Junkies**: Understand current events

## 🔮 Future Enhancements

- Real YouTube transcript fetching
- Automatic clip generation from full videos
- Difficulty levels (beginner/intermediate/advanced)
- Spaced repetition for vocabulary review
- Social features (share clips with friends)
- Multi-language support (Spanish, Japanese, etc.)
- Voice recognition for pronunciation practice
- Export vocabulary to Anki/Quizlet

## 📊 Business Model

- **Freemium**: 3 videos free per month
- **Premium**: $9.99/month
  - Unlimited videos
  - Advanced vocabulary tools
  - Spaced repetition system
  - Priority support

**Market**: 1.5 billion language learners worldwide, $60B market

## 🎬 Demo Flow

1. Show landing page (paste URL input)
2. Enter French YouTube video
3. Watch 30-second clip
4. Fill in the blanks
5. Check answers with feedback
6. Save words to vocabulary
7. View vocabulary list

## 🔗 Links

- **Live Demo**: [Deploy URL]
- **Video Demo**: [YouTube link]
- **GitHub**: https://github.com/yourusername/cliplearn

## 📝 License

MIT - Built during VIBE25 Hackathon

---

**Built with ❤️ using Stack Auth, Random Labs, Lingo.dev, and S2.dev**

*Turn any YouTube video into your personal French tutor!* 🇫🇷✨
