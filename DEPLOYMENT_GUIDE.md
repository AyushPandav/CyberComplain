# 🚀 CyberComplain - Complete Deployment Guide

## Table of Contents
1. [Pre-Deployment Checklist](#pre-deployment-checklist)
2. [Preparing for GitHub](#preparing-for-github)
3. [Deploying Backend](#deploying-backend)
4. [Deploying Frontend](#deploying-frontend)
5. [Post-Deployment Setup](#post-deployment-setup)
6. [Troubleshooting](#troubleshooting)

---

## Pre-Deployment Checklist

### ✅ Code Quality
- [ ] All `.env` files removed from git (use `.env.example` instead)
- [ ] No API keys or secrets in code
- [ ] Firebase config only used in `config/firebase.ts`
- [ ] Email credentials only in backend `.env`
- [ ] All dependencies installed and tested locally

### ✅ Testing
- [ ] Frontend runs without errors: `npx expo start`
- [ ] Backend runs without errors: `npm run dev` (in backend folder)
- [ ] Email sending works end-to-end
- [ ] Firestore rules are properly configured
- [ ] All buttons and flows tested manually

### ✅ Documentation
- [ ] README.md is up to date
- [ ] DEPLOYMENT_GUIDE.md created (this file)
- [ ] `.env.example` files created for all environments
- [ ] `.gitignore` properly configured

---

## Preparing for GitHub

### Step 1: Create `.gitignore` Files

Both your frontend and backend already have `.gitignore` files. Make sure they include:

**Frontend (.gitignore exists):**
```
.env
.env.local
.env.*.local
node_modules/
dist/
.expo/
```

**Backend (update if needed):**
```
.env
.env.local
node_modules/
*.log
.DS_Store
```

### Step 2: Create `.env.example` Files

**Frontend:** `CyberComplain/.env.example`
```
# Firebase Configuration (safe to share - from Firebase Console)
EXPO_PUBLIC_FIREBASE_API_KEY=AIzaSyAPA_mG2GkvEqxXo4JKZ0DznF6ciLpRm2c
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=cybercomplain-b8a93.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=cybercomplain-b8a93
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=cybercomplain-b8a93.firebasestorage.app
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=813681298240
EXPO_PUBLIC_FIREBASE_APP_ID=1:813681298240:web:fa492104334f1b7eb708a5
EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID=G-GWCFXT8NP2

# Backend URL (change when deployed)
EXPO_PUBLIC_API_BASE_URL=http://localhost:3000
```

**Backend:** `cybercomplain-backend/.env.example`
```
# Server Configuration
PORT=3000

# Gmail Configuration (get from myaccount.google.com)
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASS=xxxx xxxx xxxx xxxx

# Admin Email (receives notifications)
ADMIN_EMAIL=your-email@gmail.com
```

### Step 3: Initialize Git Repository

```powershell
# If not already initialized
cd c:\Users\panda\OneDrive\Desktop\CyberComplain
git init
git add .
git commit -m "Initial commit: CyberComplain - Cybercrime Reporting App"
```

### Step 4: Create GitHub Repository

1. Go to [GitHub.com](https://github.com)
2. Click **+** → **New repository**
3. Name: `cybercomplain`
4. Description: `Anonymous cybercrime reporting platform with Firebase and Express backend`
5. Make it **Public** (or Private if preferred)
6. DO NOT initialize with README (you have one)
7. Click **Create repository**

### Step 5: Push to GitHub

```powershell
cd c:\Users\panda\OneDrive\Desktop\CyberComplain
git remote add origin https://github.com/YOUR_USERNAME/cybercomplain.git
git branch -M main
git push -u origin main
```

---

## Deploying Backend

### Option 1: Deploy to Render (Recommended for Beginners)

#### Setup:
1. Go to [render.com](https://render.com)
2. Sign up with GitHub account
3. Click **New +** → **Web Service**
4. Connect your GitHub repository
5. Fill in details:
   - **Name:** `cybercomplain-backend`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Region:** Choose closest to you

#### Environment Variables:
Click **Environment** and add:
```
PORT=3000
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASS=xxxx xxxx xxxx xxxx
ADMIN_EMAIL=admin@example.com
```

#### Deploy:
- Click **Create Web Service**
- Wait 2-3 minutes for deployment
- Copy your backend URL (e.g., `https://cybercomplain-backend.onrender.com`)

### Option 2: Deploy to Railway

#### Setup:
1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Click **New Project** → **Deploy from GitHub repo**
4. Select your repository
5. Add service: **Node.js**

#### Environment Variables:
```
PORT=3000
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASS=xxxx xxxx xxxx xxxx
ADMIN_EMAIL=admin@example.com
```

#### Deploy:
- Railway auto-deploys on push to main
- Get URL from **Deployments** tab

### Option 3: Deploy to Heroku

```powershell
# Install Heroku CLI
# Go to heroku.com, sign up, then:

heroku login
heroku create cybercomplain-backend
heroku config:set PORT=3000
heroku config:set GMAIL_USER=your-email@gmail.com
heroku config:set GMAIL_APP_PASS=xxxx xxxx xxxx xxxx
heroku config:set ADMIN_EMAIL=admin@example.com
git push heroku main
heroku logs --tail
```

---

## Deploying Frontend (React Native)

### Option 1: Build APK/AAB for Android

```powershell
cd c:\Users\panda\OneDrive\Desktop\CyberComplain\CyberComplain

# Build APK
eas build --platform android

# Build AAB (for Play Store)
eas build --platform android --type app-bundle
```

Then upload to [Google Play Store](https://play.google.com/console)

### Option 2: Build IPA for iOS

```powershell
eas build --platform ios
```

Then upload to [Apple App Store](https://appstoreconnect.apple.com)

### Option 3: Expo Go (Fastest for Testing)

Just share your Expo account link:
```powershell
npx expo start
# Scan QR code with Expo Go app (iOS/Android)
```

### Option 4: Web Deployment

```powershell
cd c:\Users\panda\OneDrive\Desktop\CyberComplain\CyberComplain

# Build
npx expo export --platform web

# Deploy to Vercel
npm install -g vercel
vercel --prod
```

---

## Post-Deployment Setup

### Step 1: Update API URL in Frontend

Edit `CyberComplain/config/api.ts`:

```typescript
const getBaseUrl = () => {
  if (__DEV__) {
    // Development
    const LOCAL_IP = '192.168.0.102';
    if (Platform.OS === 'android') {
      return `http://${LOCAL_IP}:3000`;
    }
    return 'http://localhost:3000';
  }
  // Production - change to your deployed backend URL
  return 'https://cybercomplain-backend.onrender.com';
};
```

### Step 2: Update Firestore Rules

Go to Firebase Console → Firestore → Rules → Update with production rules:

```json
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Users can only read/write their own user info
    match /userinfo/{uid} {
      allow read, write: if request.auth.uid == uid;
    }
    
    // Users can write their own complaints
    match /complaints/{document=**} {
      allow create: if request.auth != null && request.resource.data.userId == request.auth.uid;
      allow read: if request.auth.uid == resource.data.userId;
      allow list: if request.auth != null && resource.data.userId == request.auth.uid;
    }
  }
}
```

### Step 3: Enable Firebase Authentication

1. Firebase Console → Authentication → Sign-in method
2. Enable **Email/Password**
3. Disable "Anonymous" if enabled

### Step 4: Test Everything

1. Register a new account
2. File a complaint
3. Check email received
4. Verify complaint appears in "My Reports"
5. Monitor logs for errors

---

## Production Checklist

### Security
- [ ] Remove all `.env` files from git
- [ ] Use `.env.example` for documentation
- [ ] Enable HTTPS (automatic on Render/Railway/Heroku)
- [ ] Set strong Firebase security rules
- [ ] Enable 2FA on Gmail account
- [ ] Enable 2FA on GitHub account

### Performance
- [ ] Test with real data
- [ ] Monitor backend response times
- [ ] Check Firestore read/write costs
- [ ] Enable Firestore indexes if needed

### Monitoring
- [ ] Set up error tracking (Sentry, Rollbar)
- [ ] Monitor email delivery (Gmail logs)
- [ ] Check backend logs regularly
- [ ] Monitor Firebase usage in console

### Backup & Recovery
- [ ] Export Firestore data regularly
- [ ] Keep backup of Gmail App Password
- [ ] Document deployment URLs
- [ ] Have rollback plan ready

---

## Troubleshooting

### Backend Won't Start
```
✓ Check all .env variables are set
✓ Verify port is not in use
✓ Check Gmail App Password is correct
✓ Verify Gmail 2FA is enabled
```

### Email Not Sending
```
✓ Check backend logs: heroku logs --tail
✓ Verify GMAIL_USER and GMAIL_APP_PASS
✓ Check Gmail spam folder
✓ Ensure 2FA is enabled on Gmail
```

### Frontend Can't Connect to Backend
```
✓ Check API_BASE_URL is correct
✓ Verify backend is running
✓ Check CORS is enabled
✓ Verify network connectivity
```

### Firestore Permission Denied
```
✓ Check user is logged in
✓ Verify security rules are published
✓ Check user UID in token matches data.userId
```

---

## Project Structure Summary

```
CyberComplain/
├── app/                          # Frontend (React Native)
│   ├── login.tsx                 # Login screen
│   ├── register.tsx              # Registration with password validation
│   ├── report-form.tsx           # File complaints
│   ├── success.tsx               # Success confirmation
│   └── (tabs)/                   # Main app screens
│       ├── index.tsx             # Home with stats
│       ├── my-reports.tsx        # View filed complaints
│       ├── alerts.tsx            # Notifications
│       └── profile.tsx           # User profile & logout
├── config/
│   ├── firebase.ts               # Firebase initialization
│   ├── api.ts                    # Backend API URLs
│   └── emailjs.ts                # EmailJS config (optional)
├── context/
│   └── AuthContext.tsx           # Auth state management
├── utils/
│   └── passwordValidation.ts     # Password strength validation
└── package.json

cybercomplain-backend/
├── server.js                     # Express server entry point
├── package.json
├── .env.example                  # Environment variables template
└── src/
    ├── config/
    │   └── mailer.js             # Nodemailer setup
    └── routes/
        └── report.routes.js      # POST /api/send-report endpoint
```

---

## Key Features Deployed

✅ Firebase Authentication (Email/Password)
✅ Firestore Database (Complaints Collection)
✅ Express Backend API
✅ Nodemailer Email System
✅ Password Strength Validation
✅ Real-time Report Status Tracking
✅ Admin Notification System
✅ User Profile Management
✅ Complete Error Handling

---

## Support & Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Express.js Guide](https://expressjs.com/)
- [Expo Documentation](https://docs.expo.dev)
- [Render Deployment Docs](https://render.com/docs)
- [GitHub Help](https://docs.github.com/)

---

**Deployment Date:** March 22, 2026
**Status:** Ready for Production
**Last Updated:** March 22, 2026
