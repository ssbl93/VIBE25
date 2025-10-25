# Setup Guide for Parlez - French Learning AI

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
# Stack Auth - User Authentication
# Get your keys from: https://login.new or https://stack-auth.com
NEXT_PUBLIC_STACK_PROJECT_ID=your_project_id
NEXT_PUBLIC_STACK_PUBLISHABLE_CLIENT_KEY=your_publishable_key
STACK_SECRET_SERVER_KEY=your_secret_key

# Random Labs - AI Conversation
# API Key provided by hackathon: WERESOBACK
# Documentation: https://randomlabs.ai/
RANDOM_LABS_API_KEY=WERESOBACK
RANDOM_LABS_API_URL=https://api.randomlabs.ai

# Lingo.dev - Translation Services
# Join Discord for API access: https://discord.com/invite/rJ8zGYJQj5
LINGO_API_KEY=your_lingo_key

# S2.dev - Backend Data Management
# Documentation: https://s2.dev/docs/quickstart
S2_API_KEY=your_s2_key
S2_API_URL=https://api.s2.dev
```

### 3. Set Up Stack Auth

1. Go to https://login.new
2. Create a new project
3. Copy your project ID and API keys
4. Paste them in `.env.local`
5. Configure allowed redirect URLs in Stack Auth dashboard

### 4. Configure Random Labs

1. Visit https://randomlabs.ai/
2. Use the code: **WERESOBACK** (provided by hackathon)
3. Get your API credentials
4. Update `.env.local` with your API key

### 5. Set Up Lingo.dev

1. Join their Discord: https://discord.com/invite/rJ8zGYJQj5
2. Request API access
3. Get your API key
4. Add to `.env.local`

### 6. Configure S2.dev

1. Visit https://s2.dev/docs/quickstart
2. Create an account
3. Get API credentials
4. Update `.env.local`

### 7. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser!

## 📱 Features to Demo

### 1. Landing Page
- Beautiful French-themed design
- Feature showcase
- Call-to-action buttons

### 2. Authentication (Stack Auth)
- Sign up / Sign in
- User profiles
- Secure session management

### 3. Dashboard
- Progress tracking
- Stats display (points, streak, words learned)
- Learning paths
- Achievements
- Daily goals

### 4. Chat Interface
- Real-time AI conversation in French
- Message history
- Translation toggle
- Text-to-speech (browser built-in)
- Points system

### 5. Gamification
- Points for each conversation
- Streak tracking
- Achievement badges
- Progress levels

## 🛠️ Integration Details

### Stack Auth Integration
- **Location**: `app/layout.tsx`, `lib/stackAuth.ts`
- **Usage**: Wraps app with `StackProvider`
- **Features**: Authentication, user management, protected routes

### Random Labs Integration
- **Location**: `lib/randomLabs.ts`, `app/api/chat/route.ts`
- **Usage**: Generates AI responses for French conversation
- **Features**: Context-aware chat, personalized learning

### Lingo.dev Integration
- **Location**: `lib/lingoDev.ts`, `app/api/translate/route.ts`
- **Usage**: Translation between French and English
- **Features**: Instant translation, pronunciation help

### S2.dev Integration
- **Location**: `lib/s2Dev.ts`, `app/api/progress/route.ts`
- **Usage**: Store and retrieve user progress data
- **Features**: Progress tracking, conversation history

## 🎥 Creating Your Demo Video

Record a 2-3 minute video showing:

1. **Landing Page** (10 seconds)
   - Show the beautiful UI
   
2. **Sign Up Flow** (20 seconds)
   - Create account with Stack Auth
   
3. **Dashboard Tour** (30 seconds)
   - Show stats, achievements, learning paths
   
4. **Chat Demo** (60 seconds)
   - Have a conversation in French
   - Show translation feature
   - Demonstrate text-to-speech
   - Show points increasing
   
5. **Value Proposition** (20 seconds)
   - Explain the problem you're solving
   - Who would use this
   - Why it's better than alternatives

## 📤 Deployment Options

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Deploy the .next folder
```

## 📝 Submission Checklist

- [ ] GitHub repository is public
- [ ] README.md is complete with sponsor tool info
- [ ] .env.local.example is included
- [ ] All 4 sponsor tools are integrated
- [ ] Demo video is recorded and uploaded
- [ ] Live demo URL is working
- [ ] Submission form is filled out

## 🏆 Scoring Optimization

Your project uses **4 out of 5 tools** = **+20% bonus**!

- ✅ Stack Auth - User authentication
- ✅ Random Labs - AI conversations
- ✅ Lingo.dev - Translation
- ✅ S2.dev - Data management

Consider adding **Cactus Compute** for +5% more:
- Could use for GPU-accelerated speech recognition
- Or for processing large language models

## 💡 Demo Tips

1. **Prepare talking points** - Know what to say about each feature
2. **Have a script** - Don't wing the demo
3. **Show real usage** - Actually use the app, don't just click around
4. **Highlight integrations** - Mention each sponsor tool by name
5. **Explain the impact** - Who benefits and how

## 🐛 Troubleshooting

### Issue: Stack Auth not working
- Check that all 3 env variables are set
- Verify redirect URLs in Stack dashboard
- Clear browser cache and cookies

### Issue: Chat not responding
- Check Random Labs API key
- Verify API endpoint is correct
- Check browser console for errors

### Issue: Translation not working
- Confirm Lingo.dev API key
- Check API rate limits
- Verify language codes (fr, en)

## 📚 Additional Resources

- Stack Auth Docs: https://docs.stack-auth.com
- Random Labs: https://randomlabs.ai/
- Lingo.dev Discord: https://discord.com/invite/rJ8zGYJQj5
- S2.dev Quickstart: https://s2.dev/docs/quickstart

Good luck! 🚀

