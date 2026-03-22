# 📋 GitHub & Deployment Quick Checklist

Use this checklist before pushing to GitHub and deploying to production.

---

## 🔒 Before GitHub Upload

### Security Check
- [ ] `.env` files are NOT in git
- [ ] `.gitignore` includes `.env` and `node_modules/`
- [ ] No API keys visible in source code
- [ ] No passwords in comments or config files
- [ ] Firebase config only in `config/firebase.ts`
- [ ] Gmail credentials only in `.env` file
- [ ] No private keys committed
- [ ] `.env.example` files created with placeholders

### File Organization
- [ ] `.env.example` exists in both frontend and backend
- [ ] `DEPLOYMENT_GUIDE.md` is complete
- [ ] `README.md` or `README_GITHUB.md` explains project
- [ ] `package.json` has correct version and description
- [ ] All dependencies are listed in `package.json`

### Code Quality
- [ ] No console errors when running locally
- [ ] No `console.log()` statements left in production code
- [ ] Backend runs with `npm run dev` command
- [ ] Frontend runs with `npx expo start` command
- [ ] Email sending works end-to-end
- [ ] All screens navigable and functional

### Documentation
- [ ] QUICK_START.md for setup instructions
- [ ] BACKEND_SETUP.md for backend configuration
- [ ] AUTHENTICATION_SETUP.md for auth setup
- [ ] DEPLOYMENT_GUIDE.md for production deployment
- [ ] Comments in complex code sections
- [ ] README explains all features

---

## 🚀 Push to GitHub

### Prepare Git
```bash
cd c:\Users\panda\OneDrive\Desktop\CyberComplain

# Initialize if needed
git init
git add .
git commit -m "Initial commit: CyberComplain - Anonymous cybercrime reporting app"
```

### Create GitHub Repository
1. Go to github.com
2. Create new repository: `cybercomplain`
3. **DO NOT** initialize with README
4. Copy repository URL

### Push Code
```bash
git remote add origin https://github.com/YOUR_USERNAME/cybercomplain.git
git branch -M main
git push -u origin main
```

### Verify Upload
- [ ] All files uploaded (no .env files)
- [ ] `.env.example` files present
- [ ] Documentation files uploaded
- [ ] `.gitignore` working correctly
- [ ] No sensitive data in history

---

## ⚙️ Deploy Backend

### Choose Platform
- [ ] Render.com (recommended)
- [ ] Railway.app
- [ ] Heroku
- [ ] DigitalOcean
- [ ] AWS EC2

### Deploy Steps

#### For Render:
1. [ ] Sign up at render.com with GitHub
2. [ ] Connect repository
3. [ ] Create Web Service
4. [ ] Set environment variables:
   - [ ] `PORT=3000`
   - [ ] `GMAIL_USER=your-email@gmail.com`
   - [ ] `GMAIL_APP_PASS=xxxx xxxx xxxx xxxx`
   - [ ] `ADMIN_EMAIL=admin@example.com`
5. [ ] Deploy
6. [ ] Get backend URL

#### For Railway:
1. [ ] Sign up at railway.app with GitHub
2. [ ] New project from repo
3. [ ] Add Node.js service
4. [ ] Set environment variables (same as above)
5. [ ] Get backend URL from deployments

### Post-Deploy Backend
- [ ] Backend URL is accessible
- [ ] Health check: `curl https://your-backend.com/health`
- [ ] Email sending works
- [ ] No errors in logs
- [ ] Server responds to requests

---

## 📱 Deploy Frontend

### Choose Platform
- [ ] Google Play Store (Android)
- [ ] Apple App Store (iOS)
- [ ] Web (Vercel, Netlify, Firebase)
- [ ] Expo Go (testing only)

### Update API URL
Edit `CyberComplain/config/api.ts`:
```typescript
export const API_BASE_URL = 'https://your-backend-url.com';
```

### Build & Deploy

#### For Android (Google Play Store):
```bash
cd CyberComplain
eas build --platform android
# Upload to Play Console
```

#### For iOS (Apple App Store):
```bash
eas build --platform ios
# Upload to App Store Connect
```

#### For Web:
```bash
npx expo export --platform web
vercel --prod
```

### Post-Deploy Frontend
- [ ] App installs successfully
- [ ] Can register/login
- [ ] Can file complaint
- [ ] Email received
- [ ] Report appears in "My Reports"
- [ ] Status updates in real-time

---

## 🔥 Firebase Configuration

- [ ] Authentication enabled (Email/Password)
- [ ] Firestore database created
- [ ] Security rules published (see DEPLOYMENT_GUIDE.md)
- [ ] Collections created: `userinfo`, `complaints`
- [ ] No test mode in production
- [ ] Backups enabled if available

---

## 🔐 Gmail Setup

- [ ] Gmail 2FA enabled: https://myaccount.google.com/security
- [ ] App Password generated
- [ ] App Password saved in `.env` (backend only)
- [ ] Test email sending before production

---

## 📊 Pre-Production Checklist

### Testing
- [ ] All screens load without errors
- [ ] Navigation works smoothly
- [ ] Authentication flow works
- [ ] Report filing works end-to-end
- [ ] Emails send to user and admin
- [ ] Status updates work
- [ ] Profile page displays correctly
- [ ] Logout works

### Performance
- [ ] App loads in < 3 seconds
- [ ] Report filing < 2 seconds
- [ ] No memory leaks (check with DevTools)
- [ ] Database queries optimized
- [ ] Images optimized

### Security
- [ ] All `.env` files removed from git
- [ ] HTTPS enabled everywhere
- [ ] Firestore rules enforced
- [ ] No console errors
- [ ] No sensitive data in logs
- [ ] Password validation working

### Monitoring
- [ ] Backend logs accessible
- [ ] Firebase console monitored
- [ ] Email delivery tracked
- [ ] Database usage typical
- [ ] No error spikes

---

## 📈 Production Monitoring

### Daily
- [ ] Check backend logs for errors
- [ ] Monitor Firebase read/write operations
- [ ] Check email delivery status
- [ ] Review new complaints filed

### Weekly
- [ ] Export Firestore data backup
- [ ] Check Firebase security usage
- [ ] Monitor app performance metrics
- [ ] Review user feedback/issues

### Monthly
- [ ] Update dependencies
- [ ] Review security logs
- [ ] Analyze usage statistics
- [ ] Plan feature improvements

---

## 🆘 Emergency Contacts

- Firebase Support: support@firebase.google.com
- GitHub Support: support@github.com
- Your Email: supported@yourcompany.com

---

## 📝 Important URLs

- GitHub Repo: https://github.com/YOUR_USERNAME/cybercomplain
- Firebase Console: https://console.firebase.google.com/project/cybercomplain-b8a93
- Backend URL: https://your-backend-url.com
- App Store Links: [to be added after deployment]

---

## ✅ Final Checklist Before Going Live

- [ ] All code committed to git
- [ ] Backend deployed and working
- [ ] Frontend built and submitted to stores
- [ ] Firebase configured properly
- [ ] Gmail credentials set
- [ ] Firestore rules published
- [ ] Documentation complete
- [ ] Team notified
- [ ] Monitoring set up
- [ ] Backup system configured

---

**Status:** ⏳ Pending Deployment
**Last Updated:** March 22, 2026
**Next Step:** Review this checklist and proceed with deployment