// ===== SONG DATA ARRAY =====
// Array containing all songs with their metadata
const songs = [
    {
        id: 1,
        title: "Summer Vibes",
        artist: "The Chill Band",
        album: "Relaxation",
        duration: 245,
        cover: "images/cover1.jpg",
        audio: "songs/song1.mp3"
    },
    {
        id: 2,
        title: "Night Drive",
        artist: "Electronic Dreams",
        album: "Midnight",
        duration: 198,
        cover: "images/cover2.jpg",
        audio: "songs/song2.mp3"
    },
    {
        id: 3,
        title: "Morning Coffee",
        artist: "Jazz Collective",
        album: "Brew",
        duration: 223,
        cover: "images/cover3.jpg",
        audio: "songs/song3.mp3"
    },
    {
        id: 4,
        title: "Workout Energy",
        artist: "Pump It Up",
        album: "Fitness",
        duration: 187,
        cover: "images/cover4.jpg",
        audio: "songs/song4.mp3"
    },
    {
        id: 5,
        title: "Focus Flow",
        artist: "Ambient Sounds",
        album: "Concentration",
        duration: 312,
        cover: "images/cover5.jpg",
        audio: "songs/song5.mp3"
    },
    {
        id: 6,
        title: "Party Time",
        artist: "DJ Beats",
        album: "Club Mix",
        duration: 201,
        cover: "images/cover6.jpg",
        audio: "songs/song6.mp3"
    }
];

// Made For You playlists
const madeForYou = [
    { title: "Daily Mix 1", artist: "Your favorite songs", type: "playlist" },
    { title: "Daily Mix 2", artist: "Chill vibes", type: "playlist" },
    { title: "Discover Weekly", artist: "Your weekly mixtape", type: "playlist" },
    { title: "Release Radar", artist: "New music Friday", type: "playlist" },
    { title: "On Repeat", artist: "Songs you can't stop playing", type: "playlist" },
    { title: "Repeat Rewind", artist: "Your throwback favorites", type: "playlist" }
];

// Popular Artists
const artists = [
    { name: "The Weeknd", type: "Artist" },
    { name: "Taylor Swift", type: "Artist" },
    { name: "Drake", type: "Artist" },
    { name: "Billie Eilish", type: "Artist" },
    { name: "Ed Sheeran", type: "Artist" },
    { name: "Ariana Grande", type: "Artist" }
];

// Top Mixes
const topMixes = [
    { title: "Rock Mix", artist: "Metallica, AC/DC and more", type: "mix" },
    { title: "Pop Mix", artist: "Top hits of the year", type: "mix" },
    { title: "Hip Hop Mix", artist: "Rap and R&B", type: "mix" },
    { title: "Jazz Mix", artist: "Smooth and relaxing", type: "mix" },
    { title: "Electronic Mix", artist: "EDM and house", type: "mix" },
    { title: "Indie Mix", artist: "Alternative vibes", type: "mix" }
];

// ===== DOM ELEMENTS =====
const audioPlayer = document.getElementById('audioPlayer');
const songGrid = document.getElementById('songGrid');
const madeForYouGrid = document.getElementById('madeForYouGrid');
const artistGrid = document.getElementById('artistGrid');
const topMixesGrid = document.getElementById('topMixesGrid');

// Player controls
const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const playIcon = document.getElementById('playIcon');
const pauseIcon = document.getElementById('pauseIcon');

// Song info display
const playerSongName = document.getElementById('playerSongName');
const playerArtistName = document.getElementById('playerArtistName');
const playerAlbumCover = document.getElementById('playerAlbumCover');

// Progress bar elements
const progressBar = document.getElementById('progressBar');
const progressFilled = document.getElementById('progressFilled');
const progressHandle = document.getElementById('progressHandle');
const currentTime = document.getElementById('currentTime');
const totalTime = document.getElementById('totalTime');

// Volume controls
const volumeBtn = document.getElementById('volumeBtn');
const volumeBar = document.getElementById('volumeBar');
const volumeFilled = document.getElementById('volumeFilled');
const volumeHandle = document.getElementById('volumeHandle');
const volumeIcon = document.getElementById('volumeIcon');
const muteIcon = document.getElementById('muteIcon');

// ===== STATE VARIABLES =====
let currentSongIndex = 0;
let isPlaying = false;
let currentVolume = 1;
let previousVolume = 1;

// ===== INITIALIZATION =====
// Load songs into the grid when page loads
function init() {
    loadSongs();
    loadMadeForYou();
    loadArtists();
    loadTopMixes();
    audioPlayer.volume = currentVolume;
    
    // Set up event listeners
    setupEventListeners();
}

// ===== LOAD SONGS INTO GRID =====
function loadSongs() {
    songGrid.innerHTML = '';
    
    songs.forEach((song, index) => {
        const songCard = document.createElement('div');
        songCard.className = 'song-card';
        
        // Create a gradient background for each song card
        const gradients = [
            'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
            'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
            'linear-gradient(135deg, #30cfd0 0%, #330867 100%)'
        ];
        
        songCard.innerHTML = `
            <div class="song-card-img" style="background: ${gradients[index % gradients.length]}; display: flex; align-items: center; justify-content: center; font-size: 48px;">
                🎵
            </div>
            <button class="song-card-play" onclick="playSongFromCard(${index})">
                <svg viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                </svg>
            </button>
            <div class="song-card-title">${song.title}</div>
            <div class="song-card-artist">${song.artist}</div>
        `;
        
        // Click on card to play song
        songCard.addEventListener('click', (e) => {
            if (!e.target.closest('.song-card-play')) {
                playSongFromCard(index);
            }
        });
        
        songGrid.appendChild(songCard);
    });
}

// ===== LOAD MADE FOR YOU SECTION =====
function loadMadeForYou() {
    if (!madeForYouGrid) return;
    
    madeForYouGrid.innerHTML = '';
    
    const gradients = [
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        'linear-gradient(135deg, #30cfd0 0%, #330867 100%)'
    ];
    
    madeForYou.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'song-card';
        card.innerHTML = `
            <div class="song-card-img" style="background: ${gradients[index % gradients.length]}; display: flex; align-items: center; justify-content: center; font-size: 48px;">
                🎧
            </div>
            <button class="song-card-play">
                <svg viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                </svg>
            </button>
            <div class="song-card-title">${item.title}</div>
            <div class="song-card-artist">${item.artist}</div>
        `;
        madeForYouGrid.appendChild(card);
    });
}

// ===== LOAD ARTISTS SECTION =====
function loadArtists() {
    if (!artistGrid) return;
    
    artistGrid.innerHTML = '';
    
    const gradients = [
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(135deg, #30cfd0 0%, #330867 100%)'
    ];
    
    artists.forEach((artist, index) => {
        const card = document.createElement('div');
        card.className = 'song-card';
        card.innerHTML = `
            <div class="song-card-img" style="background: ${gradients[index % gradients.length]}; display: flex; align-items: center; justify-content: center; font-size: 48px;">
                🎤
            </div>
            <button class="song-card-play">
                <svg viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                </svg>
            </button>
            <div class="song-card-title">${artist.name}</div>
            <div class="song-card-artist">${artist.type}</div>
        `;
        artistGrid.appendChild(card);
    });
}

// ===== LOAD TOP MIXES SECTION =====
function loadTopMixes() {
    if (!topMixesGrid) return;
    
    topMixesGrid.innerHTML = '';
    
    const gradients = [
        'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
        'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    ];
    
    topMixes.forEach((mix, index) => {
        const card = document.createElement('div');
        card.className = 'song-card';
        card.innerHTML = `
            <div class="song-card-img" style="background: ${gradients[index % gradients.length]}; display: flex; align-items: center; justify-content: center; font-size: 48px;">
                🎼
            </div>
            <button class="song-card-play">
                <svg viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                </svg>
            </button>
            <div class="song-card-title">${mix.title}</div>
            <div class="song-card-artist">${mix.artist}</div>
        `;
        topMixesGrid.appendChild(card);
    });
}

// ===== PLAY SONG FROM CARD =====
function playSongFromCard(index) {
    currentSongIndex = index;
    loadSong(currentSongIndex);
    playSong();
}

// ===== LOAD SONG =====
function loadSong(index) {
    const song = songs[index];
    
    // Update audio source
    audioPlayer.src = song.audio;
    
    // Update player UI
    playerSongName.textContent = song.title;
    playerArtistName.textContent = song.artist;
    
    // Update album cover - check if it's an img or div
    if (playerAlbumCover.tagName === 'IMG') {
        playerAlbumCover.src = song.cover;
        playerAlbumCover.onerror = function() {
            this.src = 'images/default-cover.jpg';
        };
    } else {
        // It's a div, set background image
        playerAlbumCover.style.backgroundImage = `url('${song.cover}')`;
        playerAlbumCover.style.backgroundSize = 'cover';
        playerAlbumCover.style.backgroundPosition = 'center';
        playerAlbumCover.textContent = ''; // Clear emoji when image loads
    }
    
    // Update total time
    totalTime.textContent = formatTime(song.duration);
}

// ===== PLAY SONG =====
function playSong() {
    audioPlayer.play();
    isPlaying = true;
    playIcon.style.display = 'none';
    pauseIcon.style.display = 'block';
}

// ===== PAUSE SONG =====
function pauseSong() {
    audioPlayer.pause();
    isPlaying = false;
    playIcon.style.display = 'block';
    pauseIcon.style.display = 'none';
}

// ===== TOGGLE PLAY/PAUSE =====
function togglePlayPause() {
    if (isPlaying) {
        pauseSong();
    } else {
        // If no song is loaded, load the first one
        if (!audioPlayer.src || audioPlayer.src === '') {
            loadSong(0);
        }
        playSong();
    }
}

// ===== PREVIOUS SONG =====
function previousSong() {
    currentSongIndex--;
    if (currentSongIndex < 0) {
        currentSongIndex = songs.length - 1;
    }
    loadSong(currentSongIndex);
    if (isPlaying) {
        playSong();
    }
}

// ===== NEXT SONG =====
function nextSong() {
    currentSongIndex++;
    if (currentSongIndex >= songs.length) {
        currentSongIndex = 0;
    }
    loadSong(currentSongIndex);
    if (isPlaying) {
        playSong();
    }
}

// ===== FORMAT TIME =====
// Convert seconds to MM:SS format
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// ===== UPDATE PROGRESS BAR =====
function updateProgress() {
    const { currentTime: current, duration } = audioPlayer;
    
    if (duration) {
        const progressPercent = (current / duration) * 100;
        progressFilled.style.width = `${progressPercent}%`;
        progressHandle.style.left = `${progressPercent}%`;
        currentTime.textContent = formatTime(current);
    }
}

// ===== SEEK FUNCTIONALITY =====
function setProgress(e) {
    const width = progressBar.clientWidth;
    const clickX = e.offsetX;
    const duration = audioPlayer.duration;
    
    if (duration) {
        audioPlayer.currentTime = (clickX / width) * duration;
    }
}

// ===== VOLUME CONTROL =====
function setVolume(e) {
    const width = volumeBar.clientWidth;
    const clickX = e.offsetX;
    const volume = clickX / width;
    
    audioPlayer.volume = volume;
    currentVolume = volume;
    updateVolumeUI(volume);
}

// ===== UPDATE VOLUME UI =====
function updateVolumeUI(volume) {
    const volumePercent = volume * 100;
    volumeFilled.style.width = `${volumePercent}%`;
    volumeHandle.style.left = `${volumePercent}%`;
    
    // Update volume icon
    if (volume === 0) {
        volumeIcon.style.display = 'none';
        muteIcon.style.display = 'block';
    } else {
        volumeIcon.style.display = 'block';
        muteIcon.style.display = 'none';
    }
}

// ===== TOGGLE MUTE =====
function toggleMute() {
    if (currentVolume > 0) {
        previousVolume = currentVolume;
        audioPlayer.volume = 0;
        currentVolume = 0;
        updateVolumeUI(0);
    } else {
        audioPlayer.volume = previousVolume;
        currentVolume = previousVolume;
        updateVolumeUI(previousVolume);
    }
}

// ===== EVENT LISTENERS SETUP =====
function setupEventListeners() {
    // Play/Pause button
    playBtn.addEventListener('click', togglePlayPause);
    
    // Previous/Next buttons
    prevBtn.addEventListener('click', previousSong);
    nextBtn.addEventListener('click', nextSong);
    
    // Audio player events
    audioPlayer.addEventListener('timeupdate', updateProgress);
    audioPlayer.addEventListener('ended', nextSong);
    
    // Progress bar click
    progressBar.addEventListener('click', setProgress);
    
    // Volume controls
    volumeBar.addEventListener('click', setVolume);
    volumeBtn.addEventListener('click', toggleMute);
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space' && e.target === document.body) {
            e.preventDefault();
            togglePlayPause();
        }
    });
}

// ===== DRAG FUNCTIONALITY FOR PROGRESS BAR =====
let isDraggingProgress = false;

progressBar.addEventListener('mousedown', (e) => {
    isDraggingProgress = true;
    setProgress(e);
});

document.addEventListener('mousemove', (e) => {
    if (isDraggingProgress) {
        const rect = progressBar.getBoundingClientRect();
        const offsetX = e.clientX - rect.left;
        const width = progressBar.clientWidth;
        const duration = audioPlayer.duration;
        
        if (duration && offsetX >= 0 && offsetX <= width) {
            audioPlayer.currentTime = (offsetX / width) * duration;
        }
    }
});

document.addEventListener('mouseup', () => {
    isDraggingProgress = false;
});

// ===== DRAG FUNCTIONALITY FOR VOLUME BAR =====
let isDraggingVolume = false;

volumeBar.addEventListener('mousedown', (e) => {
    isDraggingVolume = true;
    setVolume(e);
});

document.addEventListener('mousemove', (e) => {
    if (isDraggingVolume) {
        const rect = volumeBar.getBoundingClientRect();
        const offsetX = e.clientX - rect.left;
        const width = volumeBar.clientWidth;
        
        if (offsetX >= 0 && offsetX <= width) {
            const volume = offsetX / width;
            audioPlayer.volume = volume;
            currentVolume = volume;
            updateVolumeUI(volume);
        }
    }
});

document.addEventListener('mouseup', () => {
    isDraggingVolume = false;
});

// ===== START APPLICATION =====
// Initialize the app when DOM is fully loaded
document.addEventListener('DOMContentLoaded', init);
