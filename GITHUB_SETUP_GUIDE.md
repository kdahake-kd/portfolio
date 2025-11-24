# 📚 Step-by-Step Guide: Push Portfolio to GitHub

Follow these steps to add your portfolio project to GitHub.

## Step 1: Check Current Git Status

First, let's check if git is already initialized:

```bash
cd /Users/kirandahake/Downloads/portfilio-copy
git status
```

## Step 2: Initialize Git Repository (if needed)

If git is not initialized or you want to start fresh:

```bash
# Remove existing .git folder if you want to start fresh
rm -rf .git

# Initialize a new git repository
git init
```

## Step 3: Add All Files to Git

```bash
# Add all files to staging
git add .

# Check what will be committed
git status
```

## Step 4: Create Your First Commit

```bash
git commit -m "Initial commit: Portfolio website with React, TypeScript, and Vite"
```

## Step 5: Create a New Repository on GitHub

1. **Go to GitHub**: Open [https://github.com](https://github.com) in your browser
2. **Sign in** to your GitHub account
3. **Click the "+" icon** in the top right corner
4. **Select "New repository"**
5. **Fill in the details**:
   - Repository name: `portfolio` (or your preferred name)
   - Description: "Personal portfolio website showcasing projects and experience"
   - Visibility: Choose **Public** or **Private**
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. **Click "Create repository"**

## Step 6: Connect Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these:

```bash
# Add the remote repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git

# Verify the remote was added
git remote -v
```

**Example:**
```bash
git remote add origin https://github.com/kdahake-kd/portfolio.git
```

## Step 7: Push Your Code to GitHub

```bash
# Rename branch to main (if needed)
git branch -M main

# Push your code to GitHub
git push -u origin main
```

**Note**: If you're using GitHub with 2FA or SSH, you might need to:
- Use a Personal Access Token instead of password
- Or set up SSH keys

## Step 8: Verify on GitHub

1. Go to your repository on GitHub: `https://github.com/YOUR_USERNAME/portfolio`
2. You should see all your files
3. The README.md should display at the bottom of the repository page

## 🔐 Authentication Options

### Option A: Personal Access Token (Recommended)

1. Go to GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token (classic)
3. Select scopes: `repo` (full control of private repositories)
4. Copy the token
5. When pushing, use the token as your password

### Option B: SSH Keys (More Secure)

1. Generate SSH key:
   ```bash
   ssh-keygen -t ed25519 -C "your_email@example.com"
   ```

2. Add SSH key to GitHub:
   - Copy your public key: `cat ~/.ssh/id_ed25519.pub`
   - Go to GitHub Settings → SSH and GPG keys → New SSH key
   - Paste your key

3. Change remote URL to SSH:
   ```bash
   git remote set-url origin git@github.com:YOUR_USERNAME/portfolio.git
   ```

## 📝 Future Updates

After making changes to your portfolio:

```bash
# Check what changed
git status

# Add changed files
git add .

# Commit changes
git commit -m "Update: Description of your changes"

# Push to GitHub
git push
```

## 🚀 Deploy Your Portfolio

After pushing to GitHub, you can deploy it:

### Deploy to Vercel (Recommended - Free)
1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "New Project"
4. Import your portfolio repository
5. Vercel will auto-detect Vite settings
6. Click "Deploy"
7. Your site will be live at `your-portfolio.vercel.app`

### Deploy to Netlify (Free)
1. Go to [netlify.com](https://netlify.com)
2. Sign in with GitHub
3. Click "Add new site" → "Import an existing project"
4. Select your portfolio repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

## ✅ Checklist

- [ ] Git repository initialized
- [ ] All files committed
- [ ] GitHub repository created
- [ ] Remote origin added
- [ ] Code pushed to GitHub
- [ ] README.md visible on GitHub
- [ ] Portfolio deployed (optional)

## 🆘 Troubleshooting

### Issue: "remote origin already exists"
```bash
# Remove existing remote
git remote remove origin

# Add new remote
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
```

### Issue: "Authentication failed"
- Use Personal Access Token instead of password
- Or set up SSH keys

### Issue: "Permission denied"
- Check your GitHub username is correct
- Verify you have access to the repository

---

**Need Help?** Check GitHub documentation: [https://docs.github.com](https://docs.github.com)

