# 🚀 Quick Start - CyberComplain Backend

## 📂 New Backend Project Created at:
```
c:\Users\panda\OneDrive\Desktop\CyberComplain\cybercomplain-backend\
```

---

## ⚡ Quick Setup (5 minutes)

### 1️⃣ Gmail App Password
- Go: https://myaccount.google.com/security
- Enable 2-Step Verification
- Search "App passwords" → Mail + Windows
- Copy 16-char password

### 2️⃣ Create .env in Backend
```powershell
cd cybercomplain-backend

@"
PORT=3000
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASS=xxxx xxxx xxxx xxxx
ADMIN_EMAIL=your-email@gmail.com
"@ | Out-File -Encoding utf8 .env
```

### 3️⃣ Install & Start Backend
```powershell
npm install
npm run dev
```
✓ Should say: "🚀 Server running on http://localhost:3000"

### 4️⃣ Update Firestore Rules
- Firebase Console → Firestore Database → Rules
- Replace with rules from BACKEND_SETUP.md
- Click Publish

### 5️⃣ Start Frontend (New Terminal)
```powershell
cd CyberComplain
npx expo start
```

---

## ✅ Workflow is Now:

```
1. User files complaint in app
   ↓
2. Saved to Firestore (complaints/ collection)
   ↓
3. Express API called → Sends 2 emails (user + admin)
   ↓
4. My Reports page shows complaint with live status
```

---

## 📡 API Endpoint

### POST `http://localhost:3000/api/send-report`

**Request:**
```json
{
  "ticketId": "CC-2026-4821",
  "crimeType": "Phishing",
  "name": "Anonymous",
  "contact": "user@email.com",
  "description": "Suspicious email...",
  "date": "22 March 2026",
  "userEmail": "user@email.com",
  "userName": "John Doe"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Report email sent successfully",
  "ticketId": "CC-2026-4821"
}
```

---

## 🎯 What's Updated in Frontend

✅ **Report Form** → Saves to Firestore + calls API
✅ **My Reports** → Shows all user complaints with status
✅ **Profile** → Shows user info + logout
✅ **API Config** → In `config/api.ts` (localhost:3000)

---

## 📧 Emails Sent

### To User:
- Ticket ID for tracking
- Crime type & incident date
- Report status
- Expected next steps

### To Admin:
- Full report details
- Reporter's email
- Crime type & description
- Link to Firebase Console

---

## 🔍 Firestore Structure

Collection: `complaints/{auto-id}`
```
ticketId:    "CC-2026-4821"
crimeType:   "Phishing"
userId:      "firebase_uid"
status:      "under_review"  ← YOU update this in Firebase Console
...
```

**Update Status:**
1. Firebase Console → Firestore
2. Click complaints collection
3. Edit `status`: under_review | resolved | rejected

---

## ❌ Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| "Email failed" | Check .env file exists & GMAIL_APP_PASS is correct |
| "Port 3000 in use" | Change PORT in .env to 3001 |
| "Backend not found" | Ensure `npm run dev` is running |
| "Permission denied" | Update Firestore rules & publish them |

---

## 📁 Project Structure

```
cybercomplain-backend/
├── server.js                 ← Entry point
├── package.json
├── .env                      ← ADD THIS (your credentials)
└── src/
    ├── config/
    │   └── mailer.js         ← Nodemailer setup
    └── routes/
        └── report.routes.js  ← POST /send-report endpoint

CyberComplain/
├── config/
│   ├── api.ts                ← Backend URL (localhost:3000)
│   └── firebase.ts
├── app/
│   ├── report-form.tsx       ← NOW calls Express API
│   └── (tabs)/
│       ├── my-reports.tsx    ← NEW: Shows all complaints
│       └── profile.tsx       ← NEW: User info + logout
└── BACKEND_SETUP.md          ← Full documentation
```

---

## 🎓 How It Works

```
App fills form
   ↓ handleSubmit()
   ├─→ addDoc(collection(db, 'complaints'), data)  [Firestore write]
   └─→ fetch(POST /api/send-report, data)          [Express API call]
                ↓
        Nodemailer sends 2 emails
                ↓
        Returns success to app
                ↓
        Navigate to success page with ticket ID
```

---

## 💡 Pro Tips

1. **Monitor emails**: Check spam folder if not receiving
2. **Test emails**: Use different emails for GMAIL_USER and ADMIN_EMAIL first
3. **Update status**: Change complaint status in Firebase Console to see change in app
4. **Scale up**: When ready, deploy backend to Render/Railway (free tier available)

---

## 📞 Support

- Check `BACKEND_SETUP.md` for detailed documentation
- View backend terminal for email sending logs
- Firebase Console for Firestore data verification

**Ready? Start with Step 1 above! 🚀**
