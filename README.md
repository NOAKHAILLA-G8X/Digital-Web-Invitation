# 💍 Sujoy & Lopa Wedding Invitation Website

A beautiful, fully responsive, and interactive wedding invitation website built with vanilla HTML, CSS, and JavaScript. This is a complete static website that works without requiring a backend server.

## ✨ Features

- **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices
- **Dark/Light Theme** - Toggle between dark and light themes
- **Audio Background Music** - Beautiful background music with play/pause controls
- **Countdown Timer** - Live countdown to the wedding date
- **Image Gallery** - Beautiful carousel gallery with image preview modal
- **Comments/Wishes Section** - Guests can leave wishes and comments
- **Smooth Animations** - AOS (Animate On Scroll) animations throughout
- **Wedding Timeline** - Event schedule with location details
- **Guest Name Display** - Personalized greeting for each guest from URL parameter
- **Confetti Effects** - Celebratory confetti animations
- **Offline Support** - Works offline with cached assets
- **SEO Optimized** - Meta tags and structured data for better search visibility
- **Performance Optimized** - Lazy loading, image optimization, and bundle minification
- **Multi-language Support** - Ready for language translations

## New Feature: Device-aware calendar button

- **Description:** The "Save to Calendar" button now detects Android vs iOS.
   - **Android:** opens Google Calendar as before.
   - **iOS:** downloads an `.ics` file so users can add the event to Apple Calendar.
- **Files changed:**
   - `js/calendar-device.js` — device detection + .ics generator (included in `index.html`).
   - `css/guest.css` — adjusted `#button-theme` / `#button-music` centering and icon size.
- **Build notes:**
   - No build required — `js/calendar-device.js` is loaded directly from the page.
   - To include the change in the bundled `dist/` output, run `npm run build`.

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher) - optional, only needed for development/building
- A modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. Clone or download this repository:
```bash
git clone <repository-url>
cd SUJOY-LOPA-WEDDING-STATIC
```

2. Install dependencies (optional, for development):
```bash
npm install
```

### Running the Website

#### Option 1: Using an HTTP Server (Recommended)
```bash
npm run serve
```
This will start a local server at `http://localhost:8080`

#### Option 2: Direct File Access
Simply open `index.html` in your web browser. Most features will work, though some may be limited due to browser security restrictions.

#### Option 3: Using Python
```bash
python -m http.server 8000
```

## 🛠️ Development

### Building JavaScript (Development)
```bash
npm run build:dev
```
This creates a source map for easier debugging.

### Watching for Changes
```bash
npm run build:watch
```
This automatically rebuilds when you change any JavaScript file.

### Production Build
```bash
npm run build
```
This minifies the JavaScript for optimal file size.

### Linting
Check code quality:
```bash
npm run lint
npm run lint:js
npm run lint:css
npm run lint:html
```

## 📁 Project Structure

```
├── assets/
│   ├── images/              # Wedding photos and graphics
│   └── music/               # Background music files
├── css/
│   ├── animation.css        # Animation styles
│   ├── common.css           # Common/utility styles
│   ├── guest.css            # Guest page styles
│   └── admin.css            # Admin/dashboard styles
├── js/
│   ├── app/
│   │   ├── admin/           # Admin dashboard components
│   │   ├── components/      # Reusable components
│   │   └── guest/           # Guest page components
│   ├── common/              # Common utilities and helpers
│   ├── connection/          # API and data handling
│   └── libs/                # Third-party libraries
├── dist/                    # Bundled JavaScript output
├── index.html               # Main guest page
├── package.json             # Project dependencies and scripts
└── README.md                # This file
```

## ⚙️ Customization

### Changing Wedding Details

Edit [index.html](index.html) to update:

1. **Wedding Names**: Search for "Sujoy" and "Lopa" to replace with your names
2. **Wedding Date/Time**: Update the `data-time` attribute in the `<body>` tag:
   ```html
   <body data-audio="./assets/music/your-song.mp3" data-time="2026-05-03 19:19:00">
   ```
3. **Wedding Events**: Update the event sections for Haldi, Wedding, and Reception
4. **Images**: Replace images in the `assets/images/` folder
5. **Background Music**: Replace the music file in `assets/music/`

### Styling Customization

Modify CSS files in the `css/` folder:
- `common.css` - Base styles and utilities
- `guest.css` - Guest page specific styles
- `animation.css` - Animation definitions
- `admin.css` - Admin dashboard styles

### Adding Personalized Links

Share the wedding invitation with personalized guest names using the `to=` URL parameter:
```
https://yoursite.com/?to=Guest%20Name
```

## 🎨 Themes

The website supports automatic theme detection based on system preferences. Users can toggle between:

- **Light Theme** - Bright, elegant design
- **Dark Theme** - Dark background with light text
- **Auto Theme** - Follows system preferences

Theme preference is saved in the browser's local storage.

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔐 Privacy & Data

This is a fully static website. No user data is collected, stored, or sent to any server unless you explicitly configure a backend service for the comments section.

### Comment System Configuration

If you want to enable comments, you'll need to configure a backend. The application supports:
- Custom API endpoints
- Data storage solutions
- Authentication systems

See `js/connection/request.js` for API configuration details.

## 📦 Dependencies

### Production
- None! The website works with vanilla JavaScript and no external runtime dependencies.

### Development
- **esbuild** - Fast JavaScript bundler
- **eslint** - JavaScript linting
- **stylelint** - CSS linting
- **htmlhint** - HTML linting

### CDN Libraries (loaded in HTML)
- **Bootstrap 5** - CSS framework
- **Font Awesome 7** - Icon library
- **AOS (Animate On Scroll)** - Scroll animations
- **Google Fonts** - Typography

## 🚀 Deployment

This is a completely static website that can be deployed to any static hosting:

### Popular Options:
1. **GitHub Pages** - Free, integrated with Git
2. **Netlify** - Easy deployment, free tier available
3. **Vercel** - Optimized for static sites
4. **AWS S3 + CloudFront** - Scalable, reliable
5. **Firebase Hosting** - Google-backed hosting
6. **Any Shared Hosting** - Works on traditional web hosts

### Deployment Steps:
1. Build the project: `npm run build`
2. Upload the entire project folder to your hosting provider
3. Point your domain to the hosting provider
4. Ensure `index.html` is the default document

## 📝 File Descriptions

### Key Files

- **index.html** - Main wedding invitation page
- **js/guest.js** - Entry point for guest page
- **js/app/guest/guest.js** - Main guest app logic
- **js/common/theme.js** - Theme switching functionality
- **js/common/offline.js** - Offline support
- **js/connection/request.js** - API request handling

## 🎯 Features Detail

### Countdown Timer
- Real-time countdown to wedding date
- Updates every second
- Displays days, hours, minutes, seconds

### Media Gallery
- Responsive image carousel
- Modal preview for full-size images
- Download capability
- Lazy loading for performance

### Theme System
- Automatic dark/light theme detection
- Manual theme toggle
- Persistent user preference

### Animations
- Scroll-triggered animations (AOS)
- Smooth transitions
- Confetti effects on page load (optional)
- Love icon animations

### Audio Controls
- Background music player
- Play/pause controls
- Persistent preference saved locally
- Works offline

## 🐛 Troubleshooting

### Music not playing?
- Check if the file path in `data-audio` attribute is correct
- Ensure the audio file format is supported
- Try a different audio format (MP3, OGG, WAV)

### Theme not persisting?
- Check if browser allows local storage
- Clear browser cache and try again
- Disable any privacy extensions

### Images not loading?
- Verify file paths in HTML
- Check if image files exist in `assets/images/`
- Use absolute paths instead of relative if needed

### Countdown showing zeros?
- Verify the date format: `YYYY-MM-DD HH:MM:SS`
- Ensure the date is in the future
- Check browser console for JavaScript errors

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 👨‍💻 Authors

- **NOAKHAILLA** - Original Design & Development

## 🙏 Credits

Built with:
- [Bootstrap 5](https://getbootstrap.com/)
- [Font Awesome 7](https://fontawesome.com/)
- [AOS (Animate On Scroll)](https://michalsnik.github.io/aos/)
- [esbuild](https://esbuild.github.io/)

## 💬 Support

For questions, issues, or suggestions:
1. Check the troubleshooting section above
2. Review the code comments in JS files
3. Check browser console for error messages
4. Visit the original repository for more information

## 🎊 Enjoy Your Special Day!

We hope this website makes your wedding celebration even more special. Customize it to match your unique love story!

---

Made with 💓 for Sujoy & Lopa

Last Updated: February 2026
