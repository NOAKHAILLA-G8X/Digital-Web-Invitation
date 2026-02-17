# 🚀 SETUP GUIDE - Wedding Invitation Website

## Quick Start (30 seconds)

### No Build Required - Direct Usage
Simply open `index.html` in your browser!

### Or Use a Local Server
```bash
npm install
npm run serve
```
Then visit `http://localhost:8080`

---

## Complete Setup Instructions

### Step 1: Prerequisites
- **Node.js**: Download from https://nodejs.org (v16 or higher recommended)
- **Git** (Optional): For version control
- **A text editor**: VS Code, Sublime Text, or any editor you prefer

### Step 2: Clone/Download Project
```bash
# Option A: Clone from Git
git clone <repository-url>
cd SUJOY-LOPA-WEDDING-STATIC

# Option B: Download ZIP and extract
# Extract the ZIP file and open the folder
```

### Step 3: Install Dependencies
```bash
npm install
```

This installs:
- esbuild - JavaScript bundler
- ESLint - Code quality tool
- StyleLint - CSS quality tool
- HTMLHint - HTML validator

### Step 4: Run the Development Server
```bash
npm run serve
```

The website opens automatically at `http://localhost:8080`

---

## Available Commands

### Development
```bash
# Start development server (auto-reload)
npm run dev

# Start server on specific port
npm run serve

# Build with source maps for debugging
npm run build:dev

# Watch and rebuild on file changes
npm run build:watch
```

### Production
```bash
# Create optimized, minified build
npm run build
```

### Code Quality
```bash
# Check JavaScript code
npm run lint:js

# Check CSS code
npm run lint:css

# Check HTML code
npm run lint:html

# Check everything
npm run lint
```

---

## 📝 Customization Guide

### 1. Basic Information

Edit **index.html** (around line 54):

Change the date:
```html
<body data-audio="./assets/music/pure-love-304010.mp3" data-confetti="true" data-time="2026-05-03 19:19:00">
```

Replace:
- `2026-05-03 19:19:00` with your wedding date and time
- `pure-love-304010.mp3` with your background music file

### 2. Names

Search for these and replace:
- "Sujoy Sarker" → Your groom's name
- "Lopa Mudra Biswas" → Your bride's name

### 3. Wedding Details

Update these sections:
- Haldi Night details (date, time, location)
- Wedding details (date, time, location)
- Reception details (date, time, location)
- Family member names
- Parent/family information

### 4. Images

Replace images in `assets/images/`:
- `bg.webp` - Main background image
- `cowo.webp` - Groom's photo
- `cewe.webp` - Bride's photo
- `gal-1.webp`, `gal-2.webp`, `gal-3.webp` - Gallery images
- `pcbg-*.webp` - Desktop mode background images

### 5. Colors & Styling

Edit CSS files in `css/`:
- `common.css` - Global colors and fonts
- `guest.css` - Main page styles
- `animation.css` - Animation effects

### 6. Music/Audio

Place your audio file in `assets/music/` and update the filename in index.html

### 7. Features Toggle

In **index.html** body tag:

```html
<!-- Disable confetti -->
<body data-confetti="false" ...>

<!-- Disable music -->
<!-- Remove or leave empty the data-audio attribute -->
<body data-audio="" ...>
```

---

## 🎨 Styling the Website

### Theme Colors

Main colors are defined in `css/common.css`. Look for:
```css
--color-primary: #...
--color-secondary: #...
--color-light: #...
--color-dark: #...
```

### Fonts

Change font in HTML `<head>` section or in CSS `common.css`

### Layout Changes

- Desktop layout: Edit media queries in CSS files
- Mobile layout: Adjust Bootstrap grid classes in HTML

---

## 📱 Testing

### Before Publishing

1. **Test all browsers**:
   - Chrome, Firefox, Safari, Edge
   - Mobile devices

2. **Test all features**:
   - [x] Theme toggle (dark/light)
   - [x] Audio playback
   - [x] Countdown timer
   - [x] Image carousel
   - [x] Modal image view
   - [x] Scroll animations
   - [x] Responsive design (mobile/tablet/desktop)

3. **Performance check**:
   - Run: `npm run build` for production build
   - Check file sizes in `dist/` folder
   - Use Chrome DevTools to check performance

### Test URLs

```
# Test personalized greeting
http://localhost:8080/?to=John%20Doe

# Test different themes (add to URL)
# The website auto-detects theme, but you can override via CSS
```

---

## 🌐 Deployment

### Option 1: GitHub Pages (Free)

1. Create GitHub account and new repository
2. Push project to `main` branch
3. Go to Settings → Pages
4. Select `main` branch as source
5. Your site is live at `https://username.github.io/repo-name`

### Option 2: Netlify (Free)

1. Go to https://netlify.com
2. Connect your GitHub account
3. Select this repository
4. Click Deploy
5. Your site is automatically live

### Option 3: Vercel (Free)

1. Go to https://vercel.com
2. Click "New Project"
3. Import from Git
4. Deploy with one click

### Option 4: Traditional Hosting

1. Build project: `npm run build`
2. Upload entire folder via FTP/SFTP
3. Set `index.html` as default document

---

## 🔧 Troubleshooting

### Issue: npm command not found
**Solution**: Install Node.js from https://nodejs.org

### Issue: Port 8080 already in use
**Solution**: Modify package.json serve script:
```json
"serve": "npx http-server . -p 3000"
```

### Issue: Images not loading
**Solution**: 
- Check file paths are correct
- Ensure images are in `assets/images/`
- Use relative paths starting with `./`

### Issue: Music not playing
**Solution**:
- Verify audio file exists in `assets/music/`
- Check file format is supported (MP3 recommended)
- Check browser console for errors

### Issue: Countdown not updating
**Solution**:
- Verify date format: `YYYY-MM-DD HH:MM:SS`
- Ensure wedding date is in the future
- Check that JavaScript is enabled

### Issue: Theme not saving
**Solution**:
- Check browser allows local storage
- Disable privacy extensions
- Try in incognito/private mode

---

## 📚 File Structure Explained

```
SUJOY-LOPA-WEDDING-STATIC/
├── assets/
│   ├── images/          # All images (.webp, .png, .jpg)
│   └── music/           # Background audio files
├── css/
│   ├── animation.css    # Keyframe animations
│   ├── common.css       # Shared styles
│   ├── guest.css        # Main page styles
│   └── admin.css        # Dashboard styles
├── js/
│   ├── app/             # Core application logic
│   ├── common/          # Utilities (theme, storage, offline)
│   ├── connection/      # API and data handling
│   ├── libs/            # Bundled libraries
│   ├── guest.js         # Entry point for guest page
│   └── admin.js         # Entry point for admin page
├── dist/                # Bundled output (auto-generated)
├── index.html           # Main wedding invitation page
├── package.json         # Project config and dependencies
├── README.md            # User documentation
├── SETUP.md             # This file
├── esbuild.config.js    # Bundle configuration
├── eslint.config.mjs    # Code quality rules
└── .gitignore           # Git ignore rules
```

---

## 🚀 Building for Production

### Step 1: Optimize images
Place optimized WebP images in `assets/images/` (reduces file size by 70%)

### Step 2: Create production build
```bash
npm run build
```

### Step 3: Verify build
```bash
# Check dist folder size
dir dist
```

### Step 4: Deploy
Upload the entire project folder (all files including assets, css, dist, index.html) to your hosting

---

## 📞 Support Resources

- **JavaScript Help**: https://developer.mozilla.org/en-US/docs/Web/JavaScript
- **HTML/CSS Help**: https://developer.mozilla.org/en-US/docs/Web
- **Bootstrap Docs**: https://getbootstrap.com/docs
- **Font Awesome Icons**: https://fontawesome.com/icons
- **esbuild Docs**: https://esbuild.github.io

---

## 💡 Tips & Best Practices

1. **Always test locally before deploying**
   ```bash
   npm run serve
   ```

2. **Keep a backup of original files**
   - Use Git to track changes
   - Commit regularly with messages

3. **Optimize images**
   - Use WebP format when possible
   - Compress images (tinypng.com)
   - Use appropriate image sizes

4. **Test on mobile**
   - Use Chrome DevTools device emulation
   - Test on actual mobile devices
   - Test all features on mobile

5. **Security**
   - This is a static site - no server vulnerabilities
   - Comments feature needs backend implementation if used
   - Always validate user input

6. **Performance**
   - Minimize CSS/JS (npm run build)
   - Use lazy loading for images (use data-src)
   - Monitor Core Web Vitals with Chrome DevTools

---

## 🎯 Next Steps

1. ✅ Install and run locally
2. ✅ Customize wedding details
3. ✅ Add your photos
4. ✅ Test all features
5. ✅ Deploy to hosting
6. ✅ Share with guests using: `?to=Guest%20Name` parameter

---

**Created with 💓 for your special day!**

For more help, check the README.md file or visit the project repository.
