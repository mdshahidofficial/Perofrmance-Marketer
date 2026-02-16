# 🚀 QUICK DEPLOYMENT GUIDE

## Step 1: Upload to GitHub (5 minutes)

1. Go to https://github.com/new
2. Repository name: `your-username.github.io` OR any name like `my-website`
3. Make it **Public**
4. Click **"Create repository"**

## Step 2: Upload Files

**Option A: Drag & Drop (Easiest)**
1. Click "uploading an existing file"
2. Drag ALL files and folders from `mdshahid-website` folder
3. Commit changes

**Option B: GitHub Desktop**
1. Download GitHub Desktop
2. Clone your repository
3. Copy all files from `mdshahid-website` to repo folder
4. Commit and Push

## Step 3: Enable GitHub Pages

1. Go to your repository
2. Click **Settings** → **Pages** (left sidebar)
3. Source: **Deploy from a branch**
4. Branch: **main** (or master)
5. Folder: **/ (root)**
6. Click **Save**

## Step 4: Your Website is LIVE! 🎉

**URL will be:**
- If repo name is `username.github.io`: https://username.github.io/
- If repo name is `my-website`: https://username.github.io/my-website/

**Wait time:** 2-5 minutes for first deployment

## Step 5: Customize (Important!)

### Update Contact Info (Required)

Search and replace in ALL HTML files:

- `918800493151` → Your WhatsApp number
- `contact@mdshahid.com` → Your email
- Add your social media links in footer

### Files to update:
- index.html
- contact.html
- services/index.html
- portfolio/index.html
- blog/index.html

### Update Form (Important!)

In `contact.html`, line ~80:
```html
<form action="https://formspree.io/f/xlgweqak" method="POST">
```

1. Go to https://formspree.io/
2. Sign up (free)
3. Create a new form
4. Replace `xlgweqak` with your form ID

## Step 6: SEO Setup

### Update sitemap.xml

Replace `https://mdshahidofficial.github.io/` with your actual URL

### Submit to Google

1. Go to https://search.google.com/search-console
2. Add your property (your website URL)
3. Verify ownership
4. Submit your sitemap: `https://yoursite.com/sitemap.xml`

## Common Issues

### "404 Page Not Found"
- Wait 5 minutes after enabling Pages
- Check if branch is set to `main` or `master`
- Make sure index.html is in root folder

### "CSS not loading"
- Check file paths are correct
- Clear browser cache (Ctrl+Shift+R)

### "Form not working"
- Update Formspree form ID
- Check email in Formspree dashboard

### "WhatsApp button not working"
- Format: `918800493151` (country code + number, no spaces)
- Test link: `https://wa.me/918800493151`

## Need Custom Domain?

### Buy domain from:
- Namecheap.com
- GoDaddy.com
- Google Domains

### Connect to GitHub Pages:

1. In repo: Settings → Pages → Custom domain
2. Enter your domain (e.g., `mydomain.com`)
3. In domain registrar, add DNS records:

```
Type: A
Host: @
Value: 185.199.108.153

Type: A
Host: @
Value: 185.199.109.153

Type: A
Host: @
Value: 185.199.110.153

Type: A
Host: @
Value: 185.199.111.153

Type: CNAME
Host: www
Value: yourusername.github.io
```

4. Wait 24-48 hours for DNS propagation

## Alternative Hosting (If you prefer)

### Netlify (Recommended - Easier than GitHub Pages)

1. Go to https://www.netlify.com/
2. Sign up with GitHub
3. Click "Add new site" → "Import an existing project"
4. Select your GitHub repository
5. Click "Deploy site"
6. **Done!** Your site is live in 30 seconds

**Benefits:**
- Faster setup
- Automatic HTTPS
- Better performance
- Easy custom domain
- Automatic deployments

### Vercel

1. Go to https://vercel.com/
2. Sign up with GitHub
3. Click "New Project"
4. Import your repository
5. Click "Deploy"
6. **Done!**

## 📞 Support

If you need help:
1. Check README.md for detailed instructions
2. Open browser console (F12) to check for errors
3. WhatsApp me (update number in files)

## 🎉 Congratulations!

Your professional website is now live!

**Next steps:**
- Share on LinkedIn
- Add to email signature
- Submit to Google Search Console
- Start posting on blog
- Update portfolio with new projects

---

**Made for:** Mohammad Shahid  
**Version:** 1.0.0  
**Last Updated:** February 2026
