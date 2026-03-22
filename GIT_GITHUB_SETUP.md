# 🔧 Git & GitHub Setup - Step by Step

Follow this guide to set up Git, prepare your project, and push to GitHub.

---

## Step 1: Install Git (If not already installed)

### Windows:
1. Go to https://git-scm.com/download/win
2. Download and run installer
3. Use default settings
4. Verify installation:
```powershell
git --version
```

---

## Step 2: Configure Git (First Time Only)

```powershell
# Set your name
git config --global user.name "Your Name"

# Set your email
git config --global user.email "your-email@gmail.com"

# Verify
git config --global --list
```

---

## Step 3: Initialize Git Repository

```powershell
# Navigate to project root
cd c:\Users\panda\OneDrive\Desktop\CyberComplain

# Initialize git
git init

# Check status
git status
```

**Expected output:** Shows untracked files and directories

---

## Step 4: Create `.gitignore` Files

**Already done!** We updated:
- ✅ `CyberComplain/.gitignore`
- ✅ `cybercomplain-backend/.gitignore`

Verify they ignore `.env` files:
```powershell
git status
# Should NOT show .env files
```

---

## Step 5: Add and Commit Files

```powershell
# Add all files (except those in .gitignore)
git add .

# Verify what will be committed
git status

# Commit with message
git commit -m "Initial commit: CyberComplain - Anonymous cybercrime reporting platform"
```

**Expected output:** Shows all files committed except `.env`

---

## Step 6: Create GitHub Repository

### Option A: Using Web Browser (Recommended)

1. Go to https://github.com/login
2. Sign in with your account
3. Click **+** icon (top right) → **New repository**
4. Fill in details:
   - **Repository name:** `cybercomplain`
   - **Description:** `Anonymous cybercrime reporting platform with Firebase and Express`
   - **Visibility:** `Public` (or Private if preferred)
   - **DO NOT** check "Initialize this repository with:"
5. Click **Create repository**
6. Copy the repository URL (HTTPS)

### Option B: Using GitHub CLI

```powershell
# Install GitHub CLI from https://cli.github.com/

gh auth login
# Choose: GitHub.com → HTTPS → Authenticate

gh repo create cybercomplain --public --source=. --remote=origin --push
```

---

## Step 7: Connect Local Repository to GitHub

### If you used web browser (Option A):

```powershell
# Copy the HTTPS URL from GitHub (looks like below)
# https://github.com/YOUR_USERNAME/cybercomplain.git

# Add remote
git remote add origin https://github.com/YOUR_USERNAME/cybercomplain.git

# Rename branch to main (if needed)
git branch -M main

# Push code to GitHub
git push -u origin main
```

**Replace `YOUR_USERNAME` with your actual GitHub username**

### If you used GitHub CLI (Option B):

Already done! Your code is pushed.

---

## Step 8: Verify on GitHub

1. Go to https://github.com/YOUR_USERNAME/cybercomplain
2. Verify all files are uploaded
3. Check `.env` files are NOT present
4. Confirm `.env.example` files ARE present
5. Check all documentation files uploaded

---

## Step 9: Common Git Commands

### Check Repository Status
```powershell
git status
```

### View Commit History
```powershell
git log --oneline
# Shows recent commits
```

### Make Changes and Push

```powershell
# Edit file
# ... make changes ...

# Add changes
git add .

# Commit
git commit -m "Description of changes"

# Push to GitHub
git push
```

### Sync with Remote
```powershell
# Pull latest changes from GitHub
git pull

# Push local changes to GitHub
git push
```

---

## Step 10: Git Ignore Verification

**Make sure .env files are NOT tracked:**

```powershell
# Check if .env is ignored
git check-ignore -v .env cybercomplain-backend/.env

# If not in git history (should output paths)
# Then you're good!
```

---

## Step 11: Add Team Members (Optional)

If working with a team:

1. Go to GitHub repo settings
2. **Collaborators and teams** (left sidebar)
3. **Add people**
4. Invite by email or username
5. They can now push/pull

---

## Common Issues & Solutions

### "fatal: not a git repository"
```powershell
cd c:\Users\panda\OneDrive\Desktop\CyberComplain
git init
```

### ".env file is being tracked (shouldn't be)"
```powershell
# Remove from git history but keep locally
git rm --cached .env
git commit -m "Remove .env from tracking"
git push

# Make sure .gitignore has .env
# git status should now ignore it
```

### "Permission denied (publickey)"
```powershell
# Generate SSH key (optional, advanced)
ssh-keygen -t ed25519 -C "your-email@gmail.com"

# Add to GitHub → Settings → SSH Keys
# Or stick with HTTPS (recommended for beginners)
```

### "Updates were rejected"
```powershell
# Someone else pushed changes
git pull origin main
# Merge or resolve conflicts
git push origin main
```

### "Want to undo last commit"
```powershell
# Keep changes locally
git reset --soft HEAD~1

# Delete changes
git reset --hard HEAD~1
```

---

## Step-by-Step Command Summary

```powershell
# 1. Navigate to project
cd c:\Users\panda\OneDrive\Desktop\CyberComplain

# 2. Configure git (first time only)
git config --global user.name "Your Name"
git config --global user.email "your@email.com"

# 3. Initialize repository
git init

# 4. Add files
git add .

# 5. Commit
git commit -m "Initial commit: CyberComplain"

# 6. Add GitHub remote
git remote add origin https://github.com/YOUR_USERNAME/cybercomplain.git

# 7. Rename branch
git branch -M main

# 8. Push to GitHub
git push -u origin main

# 9. Verify
git remote -v
git log --oneline
```

---

## After GitHub Upload

### Next: Deploy Backend

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

```
Recommended order:
1. ✅ Git & GitHub (this file)
2. ⏳ Deploy Backend (Render/Railway)
3. ⏳ Deploy Frontend (Play Store/App Store)
4. ⏳ Production Testing
```

---

## Resources

- [Git Documentation](https://git-scm.com/doc)
- [GitHub Help](https://docs.github.com/)
- [GitHub Desktop (GUI)](https://desktop.github.com/)
- [Pro Git Book (Free)](https://git-scm.com/book/en/v2)

---

**Questions?** Refer to specific error messages and search GitHub troubleshooting docs.

**Ready?** Push to GitHub, then follow DEPLOYMENT_GUIDE.md for backend & frontend deployment!