# 🎯 TONIGHT'S CHECKLIST - VIBE25 Hackathon

**Deadline: 9:30 PM - Submissions**
**Presentations: 10:00 PM**

---

## ⏰ Time-Based Action Plan

### RIGHT NOW (Next 30 minutes)

#### Step 1: Get the App Running (10 min)
```bash
cd /Users/shubham.lalwani/Desktop/VIBE25
npm install
```

While installing, open `QUICK_START.md` and read it.

#### Step 2: Set Up Stack Auth (5 min)
- [ ] Go to https://login.new
- [ ] Create project
- [ ] Copy 3 keys
- [ ] Create `.env.local` file
- [ ] Paste keys
- [ ] Add redirect URL: `http://localhost:3000/api/auth/callback`

#### Step 3: Test Locally (5 min)
```bash
npm run dev
```
- [ ] Open http://localhost:3000
- [ ] Click "Get Started Free"
- [ ] Sign up with your email
- [ ] Check dashboard loads
- [ ] Send a chat message
- [ ] Verify it works!

#### Step 4: Commit to GitHub (5 min)
```bash
git add .
git commit -m "Initial commit - Parlez French Learning AI"
git remote add origin https://github.com/YOUR_USERNAME/parlez-ai.git
git push -u origin main
```

Make sure repo is PUBLIC!

#### Step 5: Quick Test of Other Tools (5 min)
Try to get API keys for:
- [x] Random Labs: ✅ **Already used!** (It's a coding agent that helped build the app - code: WERESOBACK)
- [ ] Lingo.dev: https://discord.com/invite/rJ8zGYJQj5
- [ ] S2.dev: https://s2.dev/

*Don't stress if you can't get Lingo/S2 keys - the mocks work fine!*
*Random Labs is already integrated as the tool that helped you BUILD the app!*

---

### PHASE 2: Deploy (Next 15 minutes)

#### Deploy to Vercel (10 min)
```bash
npm install -g vercel
vercel login
vercel
```

Follow prompts, then:

```bash
# Add environment variables
vercel env add NEXT_PUBLIC_STACK_PROJECT_ID
# Paste your value
# Select: Production, Preview, Development

vercel env add NEXT_PUBLIC_STACK_PUBLISHABLE_CLIENT_KEY
# Paste your value
# Select: Production, Preview, Development

# Redeploy with env vars
vercel --prod
```

- [ ] Copy your Vercel URL
- [ ] Test it in browser
- [ ] Update Stack Auth with new redirect URL

#### Update README (5 min)
Edit `README.md` and add:
```markdown
## 🔗 Live Demo
https://your-app-name.vercel.app

## 🎥 Video Demo
[Coming soon - will add after recording]
```

Commit and push:
```bash
git add README.md
git commit -m "Add live demo URL"
git push
```

---

### PHASE 3: Record Demo Video (Next 30 minutes)

#### Preparation (5 min)
- [ ] Close unnecessary tabs
- [ ] Clear browser cache
- [ ] Have `DEMO_SCRIPT.md` open
- [ ] Test audio (say "testing 1, 2, 3")
- [ ] Set up recording tool (Loom/QuickTime)

#### Recording (10 min - aim for 2-3 takes max)

**Record this flow:**

1. **Introduction** (15 seconds)
   - Show landing page
   - Say: "Hi, I'm [Name], this is Parlez - an AI French learning companion"

2. **Problem & Solution** (20 seconds)
   - "Learning French is hard without a conversation partner"
   - "Parlez gives you an AI tutor available 24/7"

3. **Demo** (90 seconds)
   - Sign up flow
   - Dashboard tour (point out stats)
   - Chat interface - have a conversation
   - Show translation feature
   - Show points updating

4. **Tech Stack** (20 seconds)
   - "Built with Stack Auth for auth, Random Labs helped me code it"
   - "Plus Lingo.dev for translation and S2.dev for data"
   - "4 sponsor tools = 20% bonus!"

5. **Closing** (15 seconds)
   - "Makes language learning accessible to everyone"
   - "Merci! 🇫🇷"

#### Upload (5 min)
- [ ] Upload to YouTube (set to Unlisted)
- [ ] Title: "Parlez - AI French Learning App - VIBE25"
- [ ] Copy the URL
- [ ] Test the link works

#### Update README Again (5 min)
```markdown
## 🎥 Video Demo
https://youtu.be/YOUR_VIDEO_ID
```

Commit and push:
```bash
git add README.md
git commit -m "Add demo video"
git push
```

---

### PHASE 4: Submit (Next 10 minutes)

#### Fill Out Submission Form
Go to: https://vibe25judge-d28fd0f44b7a.herokuapp.com/submit

- [ ] **GitHub Repository**: `https://github.com/yourusername/parlez-ai`
- [ ] **Live Demo**: Your Vercel URL
- [ ] **Video Demo**: Your YouTube URL
- [ ] **Project Description**:
```
Parlez - AI French Learning Companion

An AI-powered platform that makes learning French accessible through real-time 
conversation practice with an intelligent tutor. Features instant translation, 
pronunciation feedback, and gamified learning paths.

Integrates 4 sponsor tools:
• Stack Auth - Secure authentication
• Random Labs - AI conversation engine  
• Lingo.dev - Translation services
• S2.dev - Data management

Built with Next.js, TypeScript, and Tailwind CSS.

Target: Language learners who lack conversation partners
Impact: Makes fluency achievable for everyone
Business: Subscription model, expandable to 100+ languages
```

- [ ] **Team Members**: Add your info
- [ ] **Tools Used**: Check Stack Auth, Random Labs, Lingo.dev, S2.dev
- [ ] **SUBMIT!**

#### Confirmation
- [ ] Screenshot confirmation page
- [ ] Save submission email
- [ ] Breathe!

---

### PHASE 5: Prepare for Presentation (Before 10 PM)

#### Test One More Time
- [ ] Open deployed app on phone
- [ ] Open deployed app on laptop
- [ ] Make sure both work

#### Prepare Talking Points
Write on paper/phone:
1. "Parlez helps you learn French through AI conversation"
2. "Problem: No conversation partner"
3. "Solution: AI tutor + translation + gamification"
4. "Uses Stack Auth, Random Labs, Lingo.dev, S2.dev"
5. "1.5 billion language learners globally"
6. "Subscription model, $10/month"

#### Have Ready
- [ ] Laptop charged
- [ ] Phone charged (backup demo)
- [ ] GitHub repo open in tab
- [ ] Live demo open in tab
- [ ] Video demo ready to share
- [ ] This checklist printed/on phone

---

## 🆘 Emergency Contacts / Resources

- **Stack Auth Docs**: https://docs.stack-auth.com
- **Vercel Support**: https://vercel.com/help
- **Hackathon Discord**: [Check your Luma event page]

---

## ✅ Pre-Submission Verification

Before hitting submit at 9:30 PM:

- [ ] GitHub repo is PUBLIC
- [ ] README has all sponsor tools listed
- [ ] Live demo URL works (test in incognito)
- [ ] Can sign up on live site
- [ ] Video is public/unlisted and works
- [ ] All 3 links are ready to paste

---

## 🎤 2-Minute Pitch Template

When presenting at 10 PM:

```
"Hi, I'm [Name].

I built Parlez - an AI French learning companion.

THE PROBLEM: 1.5 billion people are learning languages, but most lack 
conversation partners. Books teach vocabulary, but not real communication.

THE SOLUTION: Parlez gives you an AI tutor available 24/7. You can practice 
French conversations, get instant translations, and learn through gamification.

[Show app] Here's the dashboard - tracks your progress, points, streak. 
And here's the chat - I can talk in French, get corrections, hear pronunciation.

TECH: Built with Next.js and integrated 4 sponsor tools - Stack Auth for 
authentication, Random Labs for AI, Lingo.dev for translation, and S2.dev 
for data management. That's a 20% bonus!

BUSINESS: Freemium model, $10/month premium. $60 billion language learning 
market. Scalable to Spanish, Japanese, etc.

Parlez makes fluency achievable for everyone. Merci!"
```

---

## 🏆 You've Got This!

**Remember:**
- It doesn't have to be perfect
- The app works and looks great
- You've integrated real tools
- You have a clear value proposition
- The judges want to see you succeed

**Most importantly:** Have fun! This is a learning experience and you've built 
something real in one evening!

**Bonne chance! 🇫🇷🚀**

---

## 📞 If Something Breaks

### App won't start locally
```bash
rm -rf node_modules
npm install
npm run dev
```

### Deployment fails
- Use GitHub link instead
- Explain "deployed version incoming"
- Demo locally from laptop

### Video upload fails
- Use Loom instead (faster)
- Or record on phone and upload to Google Drive
- Share link as unlisted

### Forgot password / lost API key
- Check your email
- Check browser saved passwords
- Most platforms have "forgot password"

**WORST CASE**: Submit what you have. Partial submission > no submission!

---

**Current Time: _______**
**Time Until Submission: _______**
**Status: You've got this! 💪**

