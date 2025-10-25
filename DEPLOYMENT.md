# Deployment Guide for Parlez

## 🚀 Quick Deploy to Vercel (Recommended - 5 minutes)

### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

### Step 2: Login to Vercel
```bash
vercel login
```

### Step 3: Deploy
```bash
vercel
```

Follow the prompts:
- Set up and deploy? **Y**
- Which scope? (select your account)
- Link to existing project? **N**
- What's your project's name? **parlez-ai** (or your choice)
- In which directory is your code located? **./**
- Want to override settings? **N**

### Step 4: Add Environment Variables

After deployment, add your environment variables:

```bash
vercel env add NEXT_PUBLIC_STACK_PROJECT_ID
vercel env add NEXT_PUBLIC_STACK_PUBLISHABLE_CLIENT_KEY
vercel env add STACK_SECRET_SERVER_KEY
vercel env add RANDOM_LABS_API_KEY
vercel env add LINGO_API_KEY
vercel env add S2_API_KEY
```

For each, paste the value when prompted and select "Production, Preview, Development"

### Step 5: Redeploy with Environment Variables
```bash
vercel --prod
```

### Step 6: Update Stack Auth Redirect URLs
1. Go to your Stack Auth dashboard
2. Add your Vercel URL: `https://your-app.vercel.app/api/auth/callback`
3. Add to allowed redirect URLs

Your app is now live! 🎉

---

## 🌐 Alternative: Deploy to Netlify

### Step 1: Build the App
```bash
npm run build
```

### Step 2: Install Netlify CLI
```bash
npm install -g netlify-cli
```

### Step 3: Login and Deploy
```bash
netlify login
netlify deploy --prod
```

### Step 4: Set Environment Variables
In Netlify dashboard:
1. Go to Site Settings > Environment Variables
2. Add all your env vars from `.env.local`

---

## 📱 Testing Your Deployment

After deployment, test these critical paths:

1. ✅ Landing page loads
2. ✅ Sign up works (Stack Auth)
3. ✅ Dashboard displays after sign in
4. ✅ Chat interface loads
5. ✅ Can send messages
6. ✅ Translation toggle works
7. ✅ Points update correctly
8. ✅ Mobile responsive (test on phone)

---

## 🎥 Recording Your Demo Video

### Option 1: Loom (Easiest)
1. Install Loom extension: https://www.loom.com/
2. Click record > Full screen
3. Follow your `DEMO_SCRIPT.md`
4. Stop recording
5. Share link (public)

### Option 2: OBS Studio (More Control)
1. Download OBS: https://obsproject.com/
2. Set up scene with browser source
3. Record your screen
4. Edit in iMovie/DaVinci Resolve
5. Upload to YouTube (unlisted)

### Option 3: QuickTime (Mac)
1. Open QuickTime Player
2. File > New Screen Recording
3. Select area
4. Record demo
5. Export and upload

### Video Requirements
- **Length**: 2-3 minutes max
- **Quality**: 1080p minimum
- **Audio**: Clear voice, no background noise
- **Format**: MP4 or MOV
- **Platform**: YouTube (unlisted), Vimeo, or Loom

### Video Structure
```
0:00-0:15  Introduction + Problem
0:15-0:30  Solution Overview
0:30-1:30  Live Demo (main features)
1:30-2:00  Tech Stack + Integrations
2:00-2:30  Impact + Vision
2:30-3:00  Call to Action + Outro
```

---

## 📤 Submission Checklist

### Before 9:30 PM Deadline

- [ ] **GitHub Repository**
  - [ ] Repository is public
  - [ ] README.md is complete
  - [ ] Code is well commented
  - [ ] .gitignore is set up
  - [ ] All files are committed and pushed

- [ ] **Deployment**
  - [ ] App is deployed and accessible
  - [ ] Live URL works
  - [ ] Environment variables are set
  - [ ] All features work in production
  - [ ] Mobile responsive

- [ ] **Demo Video**
  - [ ] Video is recorded (2-3 min)
  - [ ] Uploaded to YouTube/Vimeo/Loom
  - [ ] Link is public/unlisted
  - [ ] Shows all major features
  - [ ] Mentions all 4 sponsor tools

- [ ] **Submission Form**
  - [ ] GitHub link: `https://github.com/yourusername/parlez-ai`
  - [ ] Live demo link: `https://your-app.vercel.app`
  - [ ] Video link: `https://youtu.be/...`
  - [ ] Project description written
  - [ ] Team member info filled

### Submit at: https://vibe25judge-d28fd0f44b7a.herokuapp.com/submit

---

## 🏆 Final Polish Touches

### 1. Add Sponsor Logos/Links in Footer

Edit `app/page.tsx` footer to include clickable links:

```tsx
<footer className="container mx-auto px-4 py-8 text-center text-gray-600 border-t">
  <p className="mb-4">Built for VIBE25-4 Hackathon 🚀</p>
  <p className="text-sm mb-4">Powered by:</p>
  <div className="flex justify-center gap-4 flex-wrap">
    <a href="https://stack-auth.com" target="_blank" className="text-blue-600 hover:underline">
      Stack Auth
    </a>
    <a href="https://randomlabs.ai" target="_blank" className="text-blue-600 hover:underline">
      Random Labs
    </a>
    <a href="https://lingo.dev" target="_blank" className="text-blue-600 hover:underline">
      Lingo.dev
    </a>
    <a href="https://s2.dev" target="_blank" className="text-blue-600 hover:underline">
      S2.dev
    </a>
  </div>
</footer>
```

### 2. Update README with Live Links

Add these sections to README.md:
```markdown
## 🔗 Links

- **Live Demo**: https://your-app.vercel.app
- **Video Demo**: https://youtu.be/...
- **GitHub**: https://github.com/yourusername/parlez-ai

## 🛠️ Sponsor Tools

This project proudly uses:
- [Stack Auth](https://stack-auth.com) - Authentication
- [Random Labs](https://randomlabs.ai) - AI Engine
- [Lingo.dev](https://lingo.dev) - Translation
- [S2.dev](https://s2.dev) - Data Management
```

### 3. Test on Mobile

Open your deployed URL on your phone and verify:
- Layout looks good
- Buttons are tappable
- Text is readable
- Chat interface works
- No horizontal scrolling

---

## 🐛 Common Deployment Issues

### Issue: Build fails on Vercel
**Solution**: 
```bash
# Test build locally first
npm run build

# If it works locally but not on Vercel:
# - Check Node version (should be 18+)
# - Verify all dependencies are in package.json
# - Check for any hardcoded localhost URLs
```

### Issue: Environment variables not working
**Solution**:
- Make sure you added them in Vercel dashboard
- Redeploy after adding env vars
- Check spelling and case sensitivity
- Use `NEXT_PUBLIC_` prefix for client-side vars

### Issue: Stack Auth redirect not working
**Solution**:
- Add your production URL to Stack Auth dashboard
- Format: `https://your-app.vercel.app/api/auth/callback`
- Clear browser cookies and try again

### Issue: API routes returning 404
**Solution**:
- Ensure `app/api/` folder structure is correct
- Check that files are named `route.ts` not `route.tsx`
- Verify they're included in git commit

---

## 📊 Monitoring After Deploy

Check these after deployment:
1. Vercel Analytics (free)
2. Check browser console for errors
3. Test from different devices
4. Ask a friend to try it

---

## 🎤 Presentation Day Tips

1. **Have backup plan**
   - Screenshot of working app
   - Pre-recorded video
   - Local version ready to demo

2. **Bring**
   - Laptop charger
   - Backup of code on USB
   - Printed notes

3. **Before presenting**
   - Clear browser cache
   - Close other tabs
   - Check internet connection
   - Test deployed app one more time

4. **During demo**
   - Speak clearly and confidently
   - Don't apologize for "bugs" - just move on
   - Mention each sponsor tool by name
   - End with impact statement

---

Good luck! You've got this! 🚀🇫🇷

