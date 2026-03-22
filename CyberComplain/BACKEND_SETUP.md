# Complete Backend + Email Setup Guide

## 🚀 Architecture Overview

```
Frontend (React Native) ↕️ Backend (Express) ↕️ Gmail
                         ↕️
                      Firestore
```

### Flow:
1. User submits complaint → Saved to `complaints/` collection in Firestore
2. Express API receives data → Nodemailer sends formatted emails
3. User sees ticket ID & status updates live from Firestore

---

## ✅ Step 1: Gmail App Password

1. Go to https://myaccount.google.com/security
2. Enable **2-Step Verification** (if needed)
3. Search for **App passwords** → Select **Mail** and **Windows Computer**
4. **Copy** the 16-character password (without spaces for testing)

---

## ✅ Step 2: Set Up Backend Server

Open PowerShell:

```powershell
cd c:\Users\panda\OneDrive\Desktop\CyberComplain\cybercomplain-backend
npm install
```

Create `.env` file in the backend folder:

```powershell
@"
PORT=3000
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASS=xxxx xxxx xxxx xxxx
ADMIN_EMAIL=your-email@gmail.com
"@ | Out-File -Encoding utf8 .env
```

**Replace with your actual:**
- `GMAIL_USER`: Your Gmail address
- `GMAIL_APP_PASS`: 16-char password from Step 1
- `ADMIN_EMAIL`: Where to send admin notifications (can be same as GMAIL_USER)

Test the server:

```powershell
npm run dev
```

You should see:
```
🚀 Server running on http://localhost:3000
📧 Email notifications enabled
✅ Email service ready
```

---

## ✅ Step 3: Update Firestore Security Rules

Go to **Firebase Console** → Your Project → **Build** → **Firestore Database** → **Rules**

Replace all rules with:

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
    
    // Fallback for other collections
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

Click **Publish**.

---

## ✅ Step 4: Start Both Servers

### Backend (Express) - Keep Running:
```powershell
cd cybercomplain-backend
npm run dev
```

### Frontend (React Native) - New Terminal:
```powershell
cd CyberComplain
npx expo start
```

---

## ✅ Step 5: Test the System

1. **Open app** and login/register
2. **File a complaint** with:
   - Crime Type: Select one (e.g., Phishing)
   - Description: Write something
   - Name: Optional
   - Contact: Optional
   - Date: Optional
3. **Click Submit**
4. **Check your email** for:
   - ✓ Confirmation email (your Gmail)
   - ✓ Admin notification (ADMIN_EMAIL)

---

## 📋 Firestore Collection Structure

Documents stored at `complaints/{auto-id}`:

```json
{
  "ticketId": "CC-2026-4821",
  "crimeType": "Phishing",
  "name": "Anonymous",
  "contact": "reporter@example.com",
  "description": "I got a suspicious link...",
  "date": "22 March 2026",
  "userId": "firebase_uid_here",
  "userEmail": "user@example.com",
  "userName": "John Doe",
  "status": "under_review",           ← Update manually in Firebase Console
  "createdAt": timestamp
}
```

### Update Report Status:
1. Firebase Console → Firestore → `complaints` collection
2. Click a document → Edit `status` field:
   - `under_review` → Yellow
   - `resolved` → Green  
   - `rejected` → Red

---

## 📱 Frontend Features Now Active

### Report Form (`/report-form`)
- ✅ Saves to Firestore `complaints/` collection
- ✅ Calls Express API to send emails
- ✅ Shows loading state while submitting
- ✅ Displays ticket ID on success

### My Reports (`/(tabs)/my-reports`)
- ✅ Lists all user's filed complaints
- ✅ Shows ticket ID, crime type, description
- ✅ Displays live status (updates when you change in Firebase)
- ✅ Shows when report was filed

### Profile (`/(tabs)/profile`)
- ✅ Displays user info (name, email, member since)
- ✅ Shows count of filed reports
- ✅ Logout button

---

## 🔧 Troubleshooting

### "Failed to send email"
```
✓ Check .env file exists in cybercomplain-backend folder
✓ GMAIL_APP_PASS is correct (no extra spaces)
✓ Gmail 2-Step Verification is enabled
✓ Backend is running (npm run dev)
```

### "Firestore permission denied"
```
✓ Check security rules are published
✓ Verify user is logged in before submitting
✓ Check userId is saved in complaint
```

### "Backend URL not found"
```
✓ Make sure localhost:3000 is running
✓ Check API_BASE_URL in config/api.ts
✓ Frontend and backend must be on different ports
```

### Check Backend Logs
```powershell
# In backend terminal, you'll see:
✅ Emails sent for ticket CC-2026-1234
```

---

## 🌍 Deploying to Production

### Backend Deployment (Render / Railway / Heroku)

1. Create account on [Render](https://render.com) or [Railway](https://railway.app)
2. Connect your GitHub repo
3. Set environment variables in dashboard:
   - `PORT`: 3000
   - `GMAIL_USER`: your-email@gmail.com
   - `GMAIL_APP_PASS`: xxxx xxxx xxxx xxxx
   - `ADMIN_EMAIL`: admin@gmail.com
4. Deploy backend

5. Update `config/api.ts` in frontend:
```typescript
export const API_BASE_URL = 'https://your-backend-url.com';
```

---

## 📧 Email Customization

Edit **`cybercomplain-backend/src/routes/report.routes.js`** to modify:
- Email template HTML
- Subject lines
- CSS styling
- Any business logic

---

## ✨ Complete Features List

- ✅ Firebase Authentication (register/login)
- ✅ Firestore database (complaints collection)
- ✅ Express backend API
- ✅ Nodemailer email system
- ✅ Report filing with validation
- ✅ Email notifications to user & admin
- ✅ My Reports page with live status
- ✅ User profile with stats
- ✅ Logout functionality
- ✅ Error handling & loading states

---

**Questions?** Check logs in both terminals or review the individual setup guides.
