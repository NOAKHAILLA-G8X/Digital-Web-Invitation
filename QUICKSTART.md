# ⚡ QUICK START GUIDE

## For the Impatient (30 seconds!)

### Option 1: Open Directly in Browser (Fastest)
```
Just double-click index.html in the folder!
```

### Option 2: Start Local Server (Recommended)
```bash
npm install
npm run serve
```
Then open `http://localhost:8080` in your browser.

---

## What You Just Got

✅ Complete wedding invitation website with all features:
- Beautiful responsive design for all devices
- Dark/Light theme switching
- Background music with controls
- Countdown timer to wedding date
- Image gallery with modal previews
- Comments/wishes section (ready for backend)
- Smooth scroll animations
- Confetti effects
- Offline support
- SEO optimized

✅ Everything is **production-ready** - no build required to use!

✅ All files are **bundled and optimized** in the `dist/` folder

---

## File Locations to Customize

### 1. Change Wedding Info (Edit `index.html`)
**Line 54**: Wedding date
```html
<body data-audio="./assets/music/pure-love-304010.mp3" data-time="2026-05-03 19:19:00">
```
Change `2026-05-03 19:19:00` to your wedding date

**Search for these and replace**:
- "Sujoy Sarker" → Your groom's name
- "Lopa Mudra Biswas" → Your bride's name
- "Subrata Sarker" → Parent names
- Haldi/Wedding/Reception details

### 2. Replace Images
Place your images in `assets/images/`:
- `bg.webp` - Main background
- `cowo.webp` - Groom's photo
- `cewe.webp` - Bride's photo  
- `gal-1.webp`, `gal-2.webp`, `gal-3.webp` - Gallery

### 3. Change Music
Place your audio file in `assets/music/` and update filename in index.html

### 4. Customize Colors
Edit `css/common.css` to change colors, fonts, and themes

### 5. Edit Event Details
Search for "Haldi", "Wedding", "Reception" in index.html to update dates and locations

---

## Next Steps

### To Start Local Development:
```bash
cd f:\SUJOY-LOPA-WEDDING-STATIC
npm install
npm run serve
```

### To Build for Production:
```bash
npm run build
```

### To Check Code Quality:
```bash
npm run lint
```

---

## Key Features Explained

### 📝 Personalized Greetings
Share personalized links with guests:
```
yoursite.com/?to=Guest%20Name
```

### 🎨 Themes
Website automatically uses dark/light based on system settings.  
Users can toggle manually.

### 🎵 Music Control
Music playlist with play/pause. Preference saved in browser.

### ⏰ Countdown Timer
Automatically counts down to wedding date from `data-time` attribute.

### 📸 Image Gallery
Click images to open in modal. Download available.

### ✍️ Comments Section
Ready for backend integration. See `js/connection/request.js` for API setup.

---

## Need Help?

1. **Read** [README.md](README.md) - Complete documentation
2. **Check** [SETUP.md](SETUP.md) - Detailed setup instructions  
3. **Look** at HTML/CSS/JS files - Well commented
4. **Search** file names for what you want to change

---

## Deploy to Live Website

### GitHub Pages (Free)
1. Push to GitHub
2. Enable Pages in repository settings
3. Done! Share the link

### Netlify (Free)  
1. Go to netlify.com
2. Connect GitHub
3. Auto-deploy on every push

### Your Own Hosting
Upload all files to your hosting server. That's it!

---

## File Structure Quick Reference

```
├── index.html           ← Main webpage (EDIT THIS!)
├── css/
│   ├── common.css      ← Global styles (colors, fonts)
│   ├── guest.css       ← Main page styles
│   └── animation.css   ← Animations
├── js/
│   ├── app/            ← Application logic
│   └── common/         ← Utilities
├── assets/
│   ├── images/         ← Your photos
│   └── music/          ← Background music
├── dist/               ← Bundled JavaScript (don't edit)
├── package.json        ← Project config
├── README.md           ← Full documentation
└── SETUP.md            ← Setup guide
```

---

## Common Customizations

### Disable Music
Remove or empty `data-audio` from body tag in index.html

### Disable Confetti  
Change `data-confetti="true"` to `false` in index.html

### Change Primary Colors
Edit `--color-*` variables in `css/common.css`

### Change Fonts
Update `@import` URLs in `css/common.css` or HTML head

### Change Layout
Edit Bootstrap grid classes (`col-sm-*`, `col-md-*`, etc.) in index.html

---

## Browser Support

✅ Chrome 90+
✅ Firefox 88+
✅ Safari 14+
✅ Edge 90+
✅ All modern mobile browsers

---

## Tips for Best Results

1. **Use WebP images** - 70% smaller than PNG (tinypng.com)
2. **Optimize audio** - Use MP3 format (smaller file= faster load)
3. **Test on mobile** - Use Chrome DevTools device emulation
4. **Share with ?to= parameter** - Personalizes for each guest
5. **Keep customizations simple** - Less is more in CSS

---

## Important Notes

✓ This is a **completely static website** - no server required
✓ All JavaScript is **bundled and optimized**
✓ Works **offline** with service workers
✓ **No database** needed (unless enabling comments backend)
✓ **Free to deploy** to GitHub Pages, Netlify, etc.

---

**You're all set! Start customizing and share with your guests! 🎉**

For detailed help, see [README.md](README.md) and [SETUP.md](SETUP.md)
