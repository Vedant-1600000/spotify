# 🎵 Spotify Clone - Music Web Player

A fully functional, responsive music player web application inspired by Spotify. Built with pure HTML, CSS, and Vanilla JavaScript - no frameworks or dependencies!

## 🌐 Live Demo

**[View Live Site](https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/)** ← Replace with your actual GitHub Pages URL

## ✨ Features

### 🎵 Multiple Music Sections
- **Recently Played** - Your favorite tracks
- **Made For You** - Personalized playlists (Daily Mix, Discover Weekly, etc.)
- **Popular Artists** - Trending artists with circular images
- **Your Top Mixes** - Genre-based playlists

### 🎮 Full Player Controls
- ▶️ Play/Pause with visual feedback
- ⏮️ Previous/Next track navigation
- 🔀 Shuffle mode
- 🔁 Repeat mode
- 📊 Progress bar with click/drag seek
- ⏱️ Real-time duration display
- 🔊 Volume control with mute toggle
- ❤️ Like/Save functionality
- 📋 Queue management
- 📱 Device connection
- ⛶ Full screen mode

### 🎨 User Interface
- 🌑 Authentic Spotify dark theme
- 📱 Fully responsive (mobile, tablet, desktop)
- ✨ Smooth animations and transitions
- 🎨 Beautiful gradient backgrounds
- 🖱️ Hover effects and interactions
- 🎯 Clean, modern design

## 🛠️ Built With

- **HTML5** - Semantic structure
- **CSS3** - Grid, Flexbox, Variables, Animations
- **Vanilla JavaScript** - ES6+, Audio API, DOM manipulation
- **Zero Dependencies** - No frameworks or libraries!

## 📸 Screenshots

![Spotify Clone Screenshot](screenshot.png)

*Add a screenshot of your app here*

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Optional: MP3 files for playback

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
   cd YOUR-REPO-NAME
   ```

2. **Open in browser**
   - Simply open `index.html` in your browser
   - Or use a local server:
     ```bash
     python -m http.server 8000
     ```
     Then visit: `http://localhost:8000`

3. **Add your music (optional)**
   - Place MP3 files in the `songs/` folder
   - Add album covers to the `images/` folder
   - Update song info in `script.js`

## 📁 Project Structure

```
spotify-clone/
├── index.html          # Main HTML structure
├── style.css           # All styling
├── script.js           # Player functionality
├── images/             # Album cover images
├── songs/              # Audio files (MP3)
└── README.md           # This file
```

## 🎯 Key Features Explained

### Dynamic Content Loading
Songs, playlists, and artists are loaded dynamically from JavaScript arrays, making it easy to add or modify content.

### Audio Control
Uses HTML5 Audio API for complete playback control including play, pause, seek, and volume adjustment.

### Responsive Design
Mobile-first approach with breakpoints at 768px and 480px ensures perfect display on all devices.

### Gradient Backgrounds
Beautiful color gradients serve as placeholders and can be replaced with actual album artwork.

## 🎨 Customization

### Change Colors
Edit CSS variables in `style.css`:
```css
:root {
    --spotify-green: #1db954;
    --spotify-black: #191414;
    --spotify-dark-gray: #121212;
    /* ... more colors */
}
```

### Add Songs
Edit the songs array in `script.js`:
```javascript
const songs = [
    {
        id: 1,
        title: "Your Song",
        artist: "Artist Name",
        duration: 245,
        cover: "images/cover.jpg",
        audio: "songs/song.mp3"
    },
    // Add more...
];
```

## 📱 Responsive Breakpoints

- **Desktop** (>768px): Full layout with all features
- **Tablet** (768px): Compact sidebar, adjusted grid
- **Mobile** (<480px): Icon-only sidebar, stacked player

## 🌟 Highlights

- ✅ **100% Vanilla JavaScript** - No frameworks
- ✅ **Zero Dependencies** - Lightweight and fast
- ✅ **Production Ready** - Complete error handling
- ✅ **Well Documented** - Comprehensive comments
- ✅ **Responsive** - Works on all devices
- ✅ **Accessible** - Semantic HTML structure

## 📊 Project Stats

- **Lines of Code**: ~1,500+
- **Files**: 3 core files (HTML, CSS, JS)
- **Features**: 20+ implemented
- **Sections**: 4 music sections
- **Controls**: 11 player buttons
- **Load Time**: <1 second

## 🎓 Learning Outcomes

This project demonstrates:
- HTML5 Audio API usage
- CSS Grid and Flexbox layouts
- JavaScript DOM manipulation
- Event handling and state management
- Responsive web design
- Modern ES6+ JavaScript

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the project
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Your Name**
- GitHub: [@YOUR-USERNAME](https://github.com/YOUR-USERNAME)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/your-profile)
- Portfolio: [your-website.com](https://your-website.com)

## 🙏 Acknowledgments

- Inspired by [Spotify](https://spotify.com)
- Icons and design patterns from Spotify's UI
- Built as a learning project

## 📞 Contact

Have questions or suggestions? Feel free to reach out!

- Create an [Issue](https://github.com/YOUR-USERNAME/YOUR-REPO-NAME/issues)
- Email: your.email@example.com

---

⭐ **Star this repo** if you found it helpful!

🔗 **Share it** with others learning web development!

---

**Made with ❤️ and JavaScript**

## 🎵 Features

### User Interface
- **Left Sidebar**: Navigation menu with Home, Search, and Your Library
- **Main Content Area**: Grid layout displaying song cards with album covers
- **Bottom Player Bar**: Fixed music player with full controls
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark Theme**: Spotify-inspired color scheme

### Music Player Controls
- ✅ Play / Pause functionality
- ✅ Next / Previous song navigation
- ✅ Progress bar with seek functionality (click or drag)
- ✅ Current time and total duration display
- ✅ Volume control with mute/unmute toggle
- ✅ Drag-to-adjust volume
- ✅ Auto-play next song when current song ends
- ✅ Keyboard shortcut (Spacebar to play/pause)

### Dynamic Features
- Songs loaded dynamically from JavaScript array
- UI updates automatically when song changes
- Hover effects on song cards with play button
- Smooth transitions and animations
- Error handling for missing images/audio files

## 📁 Project Structure

```
spotify-clone/
│
├── index.html          # Main HTML structure
├── style.css           # All styling and responsive design
├── script.js           # JavaScript logic and player controls
├── README.md           # This file
│
├── images/             # Album cover images
│   ├── cover1.jpg
│   ├── cover2.jpg
│   ├── cover3.jpg
│   ├── cover4.jpg
│   ├── cover5.jpg
│   ├── cover6.jpg
│   └── default-cover.jpg
│
├── songs/              # Audio files (MP3)
│   ├── song1.mp3
│   ├── song2.mp3
│   ├── song3.mp3
│   ├── song4.mp3
│   ├── song5.mp3
│   └── song6.mp3
│
└── SVG Icons (in root)
    ├── logo.svg
    ├── home.svg
    ├── search.svg
    ├── playlist.svg
    └── download.svg
```

## 🚀 How to Run

### Method 1: Direct File Opening
1. Download or clone this project
2. Add your MP3 files to the `songs/` folder (name them song1.mp3, song2.mp3, etc.)
3. Add album cover images to the `images/` folder (cover1.jpg, cover2.jpg, etc.)
4. Double-click `index.html` to open in your default browser

### Method 2: Local Server (Recommended)
Using a local server prevents CORS issues with audio files:

**Using Python:**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Using Node.js (http-server):**
```bash
npx http-server -p 8000
```

**Using VS Code:**
- Install "Live Server" extension
- Right-click on `index.html`
- Select "Open with Live Server"

Then open your browser and navigate to:
```
http://localhost:8000
```

## 🎨 Customization

### Adding Your Own Songs

1. **Update the songs array in `script.js`:**
```javascript
const songs = [
    {
        id: 1,
        title: "Your Song Title",
        artist: "Artist Name",
        album: "Album Name",
        duration: 245,  // Duration in seconds
        cover: "images/your-cover.jpg",
        audio: "songs/your-song.mp3"
    },
    // Add more songs...
];
```

2. **Add corresponding files:**
   - Place MP3 files in the `songs/` folder
   - Place album cover images (JPG/PNG) in the `images/` folder

### Changing Colors

Edit CSS variables in `style.css`:
```css
:root {
    --spotify-green: #1db954;
    --spotify-black: #191414;
    --spotify-dark-gray: #121212;
    --spotify-gray: #282828;
    --spotify-light-gray: #b3b3b3;
    --spotify-white: #ffffff;
}
```

## 🎯 Key Code Sections

### HTML Structure
- **Sidebar**: Navigation and playlists
- **Main Content**: Song grid with dynamic cards
- **Player Bar**: Controls, progress bar, and volume

### CSS Features
- Flexbox and Grid layouts
- CSS variables for theming
- Media queries for responsiveness
- Custom scrollbar styling
- Hover effects and transitions

### JavaScript Functionality
- **Song Management**: Dynamic loading from array
- **Player Controls**: Play, pause, next, previous
- **Progress Bar**: Click and drag seek functionality
- **Volume Control**: Adjustable with mute toggle
- **Event Listeners**: Keyboard shortcuts and UI interactions

## 🔧 Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## 📝 Notes

- Replace placeholder image and audio files with your actual media
- Ensure audio files are in MP3 format for best compatibility
- Album covers should be square (1:1 aspect ratio) for best display
- Default fallback images are used if files are missing

## 🎓 Learning Resources

This project demonstrates:
- HTML5 Audio API
- CSS Grid and Flexbox
- DOM manipulation
- Event handling
- Responsive design principles
- Modern JavaScript (ES6+)

## 📄 License

Free to use for learning and personal projects.

## 🤝 Contributing

Feel free to fork, modify, and enhance this project!

---

**Enjoy your music! 🎵**
