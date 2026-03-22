# 🛡️ CyberComplain - Anonymous Cybercrime Reporting Platform

![Status](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![License](https://img.shields.io/badge/License-MIT-blue)
![Platform](https://img.shields.io/badge/Platform-ReactNative%2FAndroid%2FiOS-blue)

## Overview

**CyberComplain** is a modern, user-friendly mobile application that enables citizens to report cybercrime incidents anonymously and securely. The platform connects complainants with law enforcement and cybersecurity experts through an integrated backend system that processes reports and sends automated notifications.

### Key Features

🔐 **Secure Authentication**
- Firebase Email/Password authentication
- Strong password validation with real-time feedback
- Session persistence

📝 **Complaint Filing**
- Multiple crime type categories (Phishing, Fraud, Hacking, etc.)
- Detailed incident description
- Optional contact information for follow-up
- Automatic ticket generation for tracking

📧 **Email Notification System**
- Automated confirmation emails to reporters
- Real-time admin notifications
- HTML-formatted professional emails
- Gmail integration via Nodemailer

📊 **Report Tracking**
- View all filed complaints in one place
- Real-time status updates (Under Review, Resolved, Rejected)
- Ticket IDs for easy reference
- Incident date and filing timestamps

👤 **User Profile Management**
- View personal information and account stats
- Track number of reports filed
- Secure logout functionality

---

## Technology Stack

### Frontend
- **React Native** - Cross-platform mobile development
- **Expo** - Development framework and OTA updates
- **Expo Router** - File-based routing
- **Firebase Auth** - Authentication service
- **Firestore** - Real-time database
- **TypeScript** - Type safety
- **React Native Paper** - UI components (optional)

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web server framework
- **Nodemailer** - Email service
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### Database & Services
- **Firebase Firestore** - NoSQL database
- **Firebase Authentication** - User auth
- **Gmail API** - Email delivery (via Nodemailer)

---

## Project Structure

```
CyberComplain/
│
├── app/                                 # Frontend (React Native)
│   ├── index.tsx                       # Landing page
│   ├── login.tsx                       # User login
│   ├── register.tsx                    # User registration
│   ├── report-form.tsx                 # File complaint
│   ├── success.tsx                     # Success confirmation
│   ├── _layout.tsx                     # Root navigation
│   └── (tabs)/
│       ├── _layout.tsx                 # Tab navigation
│       ├── index.tsx                   # Home & statistics
│       ├── my-reports.tsx              # View complaints
│       ├── alerts.tsx                  # Notifications
│       └── profile.tsx                 # User profile
│
├── config/
│   ├── api.ts                          # API configuration
│   ├── firebase.ts                     # Firebase setup
│   └── emailjs.ts                      # EmailJS config (optional)
│
├── context/
│   └── AuthContext.tsx                 # Authentication state
│
├── utils/
│   └── passwordValidation.ts           # Password validator
│
└── assets/
    └── images/                         # App icons & images
│
cybercomplain-backend/
│
├── server.js                           # Entry point
├── package.json                        # Dependencies
├── .env.example                        # Environment template
│
└── src/
    ├── config/
    │   └── mailer.js                   # Email configuration
    │
    └── routes/
        └── report.routes.js            # API endpoints
```

---

## Getting Started

### Prerequisites
- Node.js (v18+)
- npm or yarn
- Expo CLI: `npm install -g expo-cli`
- Firebase account
- Gmail account (for email notifications)

### Installation

#### 1. Clone Repository
```bash
git clone https://github.com/YOUR_USERNAME/cybercomplain.git
cd cybercomplain
```

#### 2. Frontend Setup
```bash
cd CyberComplain
npm install
cp .env.example .env
```

#### 3. Backend Setup
```bash
cd cybercomplain-backend
npm install
cp .env.example .env
```

#### 4. Configure Environment Variables

**Backend (.env):**
```env
PORT=3000
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASS=xxxx xxxx xxxx xxxx
ADMIN_EMAIL=admin@example.com
```

**Frontend (.env):**
```env
EXPO_PUBLIC_API_BASE_URL=http://localhost:3000
```

### Running Locally

#### Terminal 1: Start Backend
```bash
cd cybercomplain-backend
npm run dev
# Expected output: 🚀 Server running on http://localhost:3000
```

#### Terminal 2: Start Frontend
```bash
cd CyberComplain
npx expo start
# Scan QR code with Expo Go app (iOS/Android)
```

---

## Configuration

### Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable **Authentication** → Email/Password
4. Create **Firestore Database** (start in test mode)
5. Copy credentials to `config/firebase.ts`

### Gmail Setup

1. Go to [myaccount.google.com/security](https://myaccount.google.com/security)
2. Enable **2-Step Verification**
3. Generate **App Password** (Mail, Windows)
4. Copy to backend `.env` as `GMAIL_APP_PASS`

### Firestore Security Rules

```json
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /userinfo/{uid} {
      allow read, write: if request.auth.uid == uid;
    }
    match /complaints/{document=**} {
      allow create: if request.auth != null && request.resource.data.userId == request.auth.uid;
      allow read: if request.auth.uid == resource.data.userId;
      allow list: if request.auth != null && resource.data.userId == request.auth.uid;
    }
  }
}
```

---

## API Documentation

### POST `/api/send-report`

Sends confirmation email to user and notification to admin.

**Request:**
```json
{
  "ticketId": "CC-2026-4821",
  "crimeType": "Phishing",
  "name": "Anonymous",
  "contact": "user@email.com",
  "description": "Suspicious email received...",
  "date": "22 March 2026",
  "userEmail": "user@example.com",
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

### GET `/health`

Health check endpoint.

**Response:**
```json
{
  "status": "CyberComplain Backend is running ✓"
}
```

---

## Deployment

### Backend Deployment
See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed instructions.

**Quick Options:**
- [Render.com](https://render.com) - Recommended for beginners
- [Railway.app](https://railway.app) - Free tier available
- [Heroku](https://heroku.com) - Traditional PaaS
- [AWS EC2](https://aws.amazon.com/ec2/) - Full control
- [DigitalOcean](https://digitalocean.com) - VPS option

### Frontend Deployment
- **Mobile**: Build APK/AAB and submit to Google Play Store
- **Web**: Deploy to Vercel, Netlify, or Firebase Hosting
- **Expo**: Share Expo link for testing via Expo Go app

---

## Security Considerations

✅ **Implemented:**
- Firebase Authentication tokens
- Firestore security rules (user-based access control)
- Environment variables for secrets
- HTTPS on all deployments
- Password strength validation

⚠️ **Best Practices:**
- Never commit `.env` files
- Rotate Gmail App Password regularly
- Monitor Firebase usage for anomalies
- Enable 2FA on all accounts
- Use strong security rules in production
- Keep dependencies updated

---

## Troubleshooting

### "Email not sending"
```bash
# Check backend is running
curl http://localhost:3000/health

# Verify .env variables
# Check Gmail App Password (no spaces)
# Ensure 2FA is enabled on Gmail
```

### "Connection refused"
```bash
# Backend not running - start with: npm run dev
# Check PORT in .env (default 3000)
# Verify firewall allows port 3000
```

### "Permission denied in Firestore"
```bash
# Verify security rules are published
# Check user UID in token matches data.userId
# Ensure user is logged in before filing report
```

### "Firebase credentials invalid"
```bash
# Update config/firebase.ts with new credentials
# From Firebase Console → Project Settings
```

---

## Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Code Standards
- Use TypeScript for type safety
- Follow existing code style
- Add descriptive commit messages
- Test changes locally before pushing

---

## License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

---

## Contact & Support

- 📧 Email: support@cybercomplain.com
- 🐛 Report Issues: [GitHub Issues](https://github.com/YOUR_USERNAME/cybercomplain/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/YOUR_USERNAME/cybercomplain/discussions)
- 📚 Documentation: [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

---

## Roadmap

- [ ] Push notifications for status updates
- [ ] File attachment support
- [ ] Multi-language support
- [ ] Admin dashboard
- [ ] Report analytics
- [ ] Integration with law enforcement APIs
- [ ] SMS notifications
- [ ] Biometric authentication

---

## Acknowledgments

- [Firebase](https://firebase.google.com/) - Backend infrastructure
- [Expo](https://expo.dev/) - React Native framework
- [Nodemailer](https://nodemailer.com/) - Email service
- [Express.js](https://expressjs.com/) - Web framework

---

## Disclaimer

CyberComplain is designed for legitimate cybercrime reporting. Users must comply with all applicable laws and regulations. Misuse for false reporting or harassment is prohibited.

---

**Made with ❤️ for a safer digital world**

Last Updated: March 22, 2026