# 🔧 Troubleshooting Guide

## Common Issues and Solutions

---

### 🚫 Audio Issues

#### Problem: Songs won't play at all
**Symptoms**: Click play button, nothing happens

**Solutions**:
1. **Check file paths**:
   - Open browser console (F12)
   - Look for 404 errors
   - Verify MP3 files are in `songs/` folder
   - Check file names match exactly in `script.js`

2. **Check file format**:
   - Ensure files are MP3 format
   - Try converting with online tool if needed
   - Some browsers support OGG, WEBM as alternatives

3. **Browser autoplay policy**:
   - Some browsers block autoplay
   - User must click play button first
   - This is normal behavior

4. **Use local server**:
   ```bash
   python -m http.server 8000
   ```
   Then open: http://localhost:8000

**How to verify**:
```javascript
// Open browser console and type:
document.getElementById('audioPlayer').src
// Should show the correct path
```

---

#### Problem: Audio plays but no sound
**Symptoms**: Progress bar moves, but no audio

**Solutions**:
1. Check volume slider is not at 0
2. Click mute button to unmute
3. Check system volume
4. Check browser tab is not muted (right-click tab)
5. Try different browser

---

#### Problem: Audio stutters or lags
**Symptoms**: Choppy playback

**Solutions**:
1. Close other browser tabs
2. Check file size (keep under 10MB per song)
3. Use lower bitrate MP3 (128-192 kbps)
4. Clear browser cache
5. Check CPU usage

---

### 🖼️ Image Issues

#### Problem: Album covers don't show
**Symptoms**: Broken image icons

**Solutions**:
1. **Check file paths**:
   - Verify images are in `images/` folder
   - Check file names match in `script.js`
   - File names are case-sensitive!

2. **Check file format**:
   - Use JPG or PNG format
   - Avoid special characters in filenames
   - Keep filenames simple: cover1.jpg, cover2.jpg

3. **Add default cover**:
   - Create `images/default-cover.jpg`
   - This shows when other images fail

**Quick fix**:
```javascript
// In script.js, the onerror handler provides fallback:
onerror="this.src='images/default-cover.jpg'"
```

---

#### Problem: Images load slowly
**Symptoms**: Delay before images appear

**Solutions**:
1. Optimize image size:
   - Recommended: 500x500px
   - Keep under 200KB per image
   - Use JPG for photos, PNG for graphics

2. Use image compression tools:
   - TinyPNG.com
   - Squoosh.app
   - ImageOptim (Mac)

---

### 🎮 Control Issues

#### Problem: Progress bar doesn't work
**Symptoms**: Can't seek in song

**Solutions**:
1. Wait for song to load completely
2. Check if audio duration is available:
   ```javascript
   // In console:
   document.getElementById('audioPlayer').duration
   // Should return a number
   ```
3. Try clicking instead of dragging
4. Refresh page and try again

---

#### Problem: Volume control not working
**Symptoms**: Volume slider doesn't change sound

**Solutions**:
1. Check if browser supports volume control
2. Some mobile browsers ignore volume API
3. Try different browser
4. Check system volume isn't at 0

---

#### Problem: Next/Previous buttons skip songs
**Symptoms**: Buttons don't work as expected

**Solutions**:
1. Check `currentSongIndex` in console:
   ```javascript
   // Should be between 0 and songs.length-1
   ```
2. Verify songs array has multiple songs
3. Check for JavaScript errors in console

---

### 📱 Layout Issues

#### Problem: Layout looks broken
**Symptoms**: Elements overlapping or misaligned

**Solutions**:
1. **Clear browser cache**:
   - Chrome: Ctrl+Shift+Delete (Cmd+Shift+Delete on Mac)
   - Or hard refresh: Ctrl+F5 (Cmd+Shift+R on Mac)

2. **Check all files are present**:
   - index.html
   - style.css
   - script.js

3. **Verify CSS is loading**:
   - Open browser console
   - Look for 404 errors
   - Check Network tab

4. **Browser compatibility**:
   - Use modern browser (Chrome, Firefox, Edge, Safari)
   - Update to latest version

---

#### Problem: Mobile layout doesn't work
**Symptoms**: Desktop layout on mobile

**Solutions**:
1. Check viewport meta tag in HTML:
   ```html
   <meta name="viewport" content="width=device-width, initial-scale=1.0">
   ```
2. Test in browser's responsive mode (F12 → Device toolbar)
3. Clear mobile browser cache
4. Try different mobile browser

---

#### Problem: Player bar covers content
**Symptoms**: Bottom content hidden

**Solutions**:
1. This is intentional design
2. Main content has padding to account for player
3. Scroll to see all content
4. Adjust CSS if needed:
   ```css
   .main-content {
       padding-bottom: 120px; /* Increase if needed */
   }
   ```

---

### 💻 Browser Console Errors

#### Error: "Failed to load resource: net::ERR_FILE_NOT_FOUND"
**Meaning**: File path is wrong or file doesn't exist

**Fix**:
1. Check file exists in correct folder
2. Verify path in code matches actual location
3. Check for typos in filename
4. Remember: paths are case-sensitive

---

#### Error: "Uncaught TypeError: Cannot read property 'X' of null"
**Meaning**: JavaScript can't find an element

**Fix**:
1. Check element ID matches in HTML and JS
2. Ensure script.js loads after HTML elements
3. Verify script tag is before closing `</body>`

---

#### Error: "CORS policy: No 'Access-Control-Allow-Origin' header"
**Meaning**: Browser blocking local file access

**Fix**:
1. Use local server (see SETUP_GUIDE.txt)
2. Don't open HTML file directly (file://)
3. Use http://localhost instead

---

### 🔍 Debugging Tips

#### Enable Browser Console
- **Chrome/Edge**: F12 or Ctrl+Shift+I
- **Firefox**: F12 or Ctrl+Shift+K
- **Safari**: Cmd+Option+I (enable in Preferences first)

#### Check Network Tab
1. Open DevTools (F12)
2. Go to Network tab
3. Refresh page
4. Look for red (failed) requests
5. Click failed request to see details

#### Check Console Tab
1. Open DevTools (F12)
2. Go to Console tab
3. Look for red error messages
4. Read error message carefully
5. Note line numbers for debugging

#### Test JavaScript
```javascript
// In browser console, test if elements exist:
document.getElementById('audioPlayer')
document.getElementById('playBtn')
document.getElementById('songGrid')

// Should return HTML elements, not null
```

#### Test Audio
```javascript
// In console, manually test audio:
const audio = document.getElementById('audioPlayer');
audio.src = 'songs/song1.mp3';
audio.play();

// Should play if file exists
```

---

### 📋 Pre-Flight Checklist

Before asking for help, verify:

- [ ] All files are in correct folders
- [ ] File names match exactly (case-sensitive)
- [ ] MP3 files are valid audio files
- [ ] Images are JPG or PNG format
- [ ] Browser console shows no errors
- [ ] Using modern browser (latest version)
- [ ] Tried hard refresh (Ctrl+F5)
- [ ] Tested in different browser
- [ ] Using local server (not file://)

---

### 🆘 Still Having Issues?

#### Quick Fixes to Try
1. **Restart browser** completely
2. **Clear all cache** and cookies
3. **Disable browser extensions** temporarily
4. **Try incognito/private mode**
5. **Test on different device**

#### Gather Information
When seeking help, provide:
- Browser name and version
- Operating system
- Console error messages (screenshot)
- What you clicked/did before error
- Whether it worked before

#### Test with Minimal Setup
1. Use just 1 song and 1 image
2. Simplify songs array to single entry
3. Test if that works
4. Gradually add more songs

---

### 🎯 Performance Optimization

#### If player feels slow:

1. **Optimize images**:
   - Resize to 500x500px max
   - Compress to under 200KB
   - Use JPG format

2. **Optimize audio**:
   - Use 128-192 kbps MP3
   - Keep files under 5MB
   - Avoid FLAC or WAV

3. **Browser optimization**:
   - Close unused tabs
   - Clear cache regularly
   - Update browser
   - Disable heavy extensions

4. **Code optimization**:
   - Already optimized in provided code
   - Uses CSS animations (GPU accelerated)
   - Minimal DOM manipulation

---

### 📞 Getting Help

If you're still stuck:

1. **Check README.md** for detailed documentation
2. **Review FEATURES.md** for how things should work
3. **Read SETUP_GUIDE.txt** for setup instructions
4. **Search online** for specific error messages
5. **Ask in developer communities** (Stack Overflow, Reddit)

---

**Remember**: Most issues are simple file path or format problems. Double-check the basics first! 🎵
