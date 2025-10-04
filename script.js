// Enhanced Music Player JavaScript
class MusicPlayer {
  constructor() {
    this.tracks = [
      {
        audioSrc: 'tracks/The Kid LAROI - STAY Ft. Justin Bieber.mp3',
        coverSrc: 'images/song1.jpg',
        name: 'STAY',
        artist: 'The Kid LAROI feat. Justin Bieber',
        duration: '2:21',
        id: 0,
      },
      {
        audioSrc: 'tracks/jungkook - dreamers.mp3',
        coverSrc: 'images/song6.jpeg',
        name: 'Dreamers',
        artist: 'Jungkook',
        duration: '3:19',
        id: 1,
      },
      {
        audioSrc: 'tracks/Faded - Alan Walker.mp3',
        coverSrc: 'images/song7.jpeg',
        name: 'Faded',
        artist: 'Alan Walker',
        duration: '3:32',
        id: 2,
      },
      {
        audioSrc: 'tracks/lily rose depp - one of the girls english song.mp3',
        coverSrc: 'images/song2.jpg',
        name: 'One of the Girls',
        artist: 'Lily Rose Depp feat. The Weeknd',
        duration: '4:04',
        id: 3,
      },
      {
        audioSrc: 'tracks/one day - helena song english.mp3',
        coverSrc: 'images/song3.jpeg',
        name: 'One Day',
        artist: 'Helena',
        duration: '3:45',
        id: 4,
      },
      {
        audioSrc: 'tracks/MobCup double take - speed up - dhruv english song.mp3',
        coverSrc: 'images/song4.jpeg',
        name: 'Double Take',
        artist: 'Dhruv',
        duration: '2:58',
        id: 5,
      },
      {
        audioSrc: 'tracks/MobCup lover - taylor swift english song.mp3',
        coverSrc: 'images/song5.jpeg',
        name: 'Lover',
        artist: 'Taylor Swift',
        duration: '3:41',
        id: 6,
      },
    ];

    this.currentTrackIndex = 0;
    this.isPlaying = false;
    this.isShuffled = false;
    this.repeatMode = 'none'; // 'none', 'one', 'all'
    this.volume = 0.7;
    this.isMuted = false;
    this.shuffledIndices = [];

    this.initializeElements();
    this.initializeEventListeners();
    this.loadTrackList();
    this.loadTrack(this.currentTrackIndex);
  }

  initializeElements() {
    // Audio element
    this.audio = document.getElementById('audio');
    
    // Current track display
    this.currentCover = document.querySelector('.current-cover');
    this.currentTrackName = document.querySelector('.current-track-name');
    this.currentTrackDesc = document.querySelector('.current-track-desc');
    
    // Track list
    this.trackList = document.getElementById('trackList');
    
    // Control buttons
    this.playPauseBtn = document.getElementById('playPauseBtn');
    this.prevBtn = document.getElementById('prevBtn');
    this.nextBtn = document.getElementById('nextBtn');
    this.shuffleBtn = document.getElementById('shuffleBtn');
    this.repeatBtn = document.getElementById('repeatBtn');
    this.volumeBtn = document.getElementById('volumeBtn');
    
    // Progress bar
    this.progressBar = document.getElementById('progressBar');
    this.progressFill = document.getElementById('progressFill');
    this.progressHandle = document.getElementById('progressHandle');
    
    // Time display
    this.currentTime = document.getElementById('currentTime');
    this.totalTime = document.getElementById('totalTime');
    
    // Volume control
    this.volumeSlider = document.getElementById('volumeSlider');
    
    // Search
    this.searchInput = document.getElementById('search');
  }

  initializeEventListeners() {
    // Play/Pause button
    this.playPauseBtn.addEventListener('click', () => this.togglePlayPause());
    
    // Navigation buttons
    this.prevBtn.addEventListener('click', () => this.previousTrack());
    this.nextBtn.addEventListener('click', () => this.nextTrack());
    
    // Shuffle and repeat
    this.shuffleBtn.addEventListener('click', () => this.toggleShuffle());
    this.repeatBtn.addEventListener('click', () => this.toggleRepeat());
    
    // Volume control
    this.volumeBtn.addEventListener('click', () => this.toggleMute());
    this.volumeSlider.addEventListener('input', (e) => this.setVolume(e.target.value / 100));
    
    // Progress bar
    this.progressBar.addEventListener('click', (e) => this.seekTo(e));
    
    // Audio events
    this.audio.addEventListener('timeupdate', () => this.updateProgress());
    this.audio.addEventListener('loadedmetadata', () => this.updateDuration());
    this.audio.addEventListener('ended', () => this.handleTrackEnd());
    this.audio.addEventListener('error', (e) => this.handleAudioError(e));
    
    // Search functionality
    this.searchInput.addEventListener('input', (e) => this.searchTracks(e.target.value));
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => this.handleKeyboard(e));
  }

  loadTrackList() {
    this.trackList.innerHTML = '';
    
    this.tracks.forEach((track, index) => {
      const trackItem = document.createElement('li');
      trackItem.className = 'track-item';
      trackItem.dataset.trackId = track.id;
      
      trackItem.innerHTML = `
        <span class="track-number">${String(index + 1).padStart(2, '0')}</span>
        <img class="track-img" src="${track.coverSrc}" alt="${track.name}" loading="lazy">
        <div class="track-details">
          <div class="track-name">${track.name}</div>
          <div class="track-desc">${track.artist}</div>
        </div>
        <span class="track-duration">${track.duration}</span>
      `;
      
      trackItem.addEventListener('click', () => this.playTrack(index));
      this.trackList.appendChild(trackItem);
    });
  }

  loadTrack(index) {
    if (index < 0 || index >= this.tracks.length) return;
    
    const track = this.tracks[index];
    this.currentTrackIndex = index;
    
    // Update current track display
    this.currentCover.src = track.coverSrc;
    this.currentCover.alt = track.name;
    this.currentTrackName.textContent = track.name;
    this.currentTrackDesc.textContent = track.artist;
    
    // Update audio source
    this.audio.src = track.audioSrc;
    
    // Update active track in list
    this.updateActiveTrack();
    
    // Add fade-in animation
    this.currentCover.classList.add('fade-in');
    setTimeout(() => this.currentCover.classList.remove('fade-in'), 500);
  }

  playTrack(index) {
    this.loadTrack(index);
    this.play();
  }

  play() {
    this.audio.play()
      .then(() => {
        this.isPlaying = true;
        this.updatePlayPauseButton();
        this.currentCover.classList.add('pulse');
      })
      .catch(error => {
        console.error('Error playing audio:', error);
        this.showNotification('Error playing track', 'error');
      });
  }

  pause() {
    this.audio.pause();
    this.isPlaying = false;
    this.updatePlayPauseButton();
    this.currentCover.classList.remove('pulse');
  }

  togglePlayPause() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  previousTrack() {
    let newIndex;
    if (this.isShuffled) {
      const currentShuffleIndex = this.shuffledIndices.indexOf(this.currentTrackIndex);
      newIndex = currentShuffleIndex > 0 
        ? this.shuffledIndices[currentShuffleIndex - 1]
        : this.shuffledIndices[this.shuffledIndices.length - 1];
    } else {
      newIndex = this.currentTrackIndex > 0 
        ? this.currentTrackIndex - 1 
        : this.tracks.length - 1;
    }
    
    this.loadTrack(newIndex);
    if (this.isPlaying) this.play();
  }

  nextTrack() {
    let newIndex;
    if (this.isShuffled) {
      const currentShuffleIndex = this.shuffledIndices.indexOf(this.currentTrackIndex);
      newIndex = currentShuffleIndex < this.shuffledIndices.length - 1
        ? this.shuffledIndices[currentShuffleIndex + 1]
        : this.shuffledIndices[0];
    } else {
      newIndex = this.currentTrackIndex < this.tracks.length - 1 
        ? this.currentTrackIndex + 1 
        : 0;
    }
    
    this.loadTrack(newIndex);
    if (this.isPlaying) this.play();
  }

  toggleShuffle() {
    this.isShuffled = !this.isShuffled;
    this.shuffleBtn.classList.toggle('active', this.isShuffled);
    
    if (this.isShuffled) {
      this.generateShuffledIndices();
      this.showNotification('Shuffle enabled', 'success');
    } else {
      this.showNotification('Shuffle disabled', 'info');
    }
  }

  generateShuffledIndices() {
    this.shuffledIndices = [...Array(this.tracks.length).keys()];
    for (let i = this.shuffledIndices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.shuffledIndices[i], this.shuffledIndices[j]] = [this.shuffledIndices[j], this.shuffledIndices[i]];
    }
  }

  toggleRepeat() {
    const modes = ['none', 'one', 'all'];
    const currentModeIndex = modes.indexOf(this.repeatMode);
    this.repeatMode = modes[(currentModeIndex + 1) % modes.length];
    
    this.repeatBtn.className = 'control-btn repeat-btn';
    switch (this.repeatMode) {
      case 'one':
        this.repeatBtn.classList.add('active');
        this.showNotification('Repeat one track', 'info');
        break;
      case 'all':
        this.repeatBtn.classList.add('active');
        this.showNotification('Repeat all tracks', 'info');
        break;
      default:
        this.showNotification('Repeat disabled', 'info');
    }
  }

  setVolume(volume) {
    this.volume = Math.max(0, Math.min(1, volume));
    this.audio.volume = this.isMuted ? 0 : this.volume;
    this.volumeSlider.value = this.volume * 100;
    this.updateVolumeButton();
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    this.audio.volume = this.isMuted ? 0 : this.volume;
    this.updateVolumeButton();
  }

  updateVolumeButton() {
    const icon = this.volumeBtn.querySelector('i');
    if (this.isMuted || this.volume === 0) {
      icon.className = 'fas fa-volume-mute';
    } else if (this.volume < 0.5) {
      icon.className = 'fas fa-volume-down';
    } else {
      icon.className = 'fas fa-volume-up';
    }
  }

  seekTo(event) {
    const rect = this.progressBar.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const percentage = clickX / rect.width;
    const newTime = percentage * this.audio.duration;
    
    if (!isNaN(newTime)) {
      this.audio.currentTime = newTime;
    }
  }

  updateProgress() {
    if (this.audio.duration) {
      const percentage = (this.audio.currentTime / this.audio.duration) * 100;
      this.progressFill.style.width = `${percentage}%`;
      
      const handlePosition = (this.progressBar.offsetWidth * percentage) / 100;
      this.progressHandle.style.left = `${handlePosition}px`;
      
      this.currentTime.textContent = this.formatTime(this.audio.currentTime);
    }
  }

  updateDuration() {
    this.totalTime.textContent = this.formatTime(this.audio.duration);
  }

  updatePlayPauseButton() {
    const icon = this.playPauseBtn.querySelector('i');
    icon.className = this.isPlaying ? 'fas fa-pause' : 'fas fa-play';
  }

  updateActiveTrack() {
    // Remove active class from all tracks
    document.querySelectorAll('.track-item').forEach(item => {
      item.classList.remove('active');
    });
    
    // Add active class to current track
    const currentTrackItem = document.querySelector(`[data-track-id="${this.tracks[this.currentTrackIndex].id}"]`);
    if (currentTrackItem) {
      currentTrackItem.classList.add('active');
    }
  }

  handleTrackEnd() {
    switch (this.repeatMode) {
      case 'one':
        this.audio.currentTime = 0;
        this.play();
        break;
      case 'all':
        this.nextTrack();
        break;
      default:
        if (this.currentTrackIndex < this.tracks.length - 1) {
          this.nextTrack();
        } else {
          this.pause();
        }
    }
  }

  handleAudioError(error) {
    console.error('Audio error:', error);
    this.showNotification('Error loading track', 'error');
  }

  searchTracks(query) {
    const trackItems = document.querySelectorAll('.track-item');
    const searchTerm = query.toLowerCase();
    
    trackItems.forEach(item => {
      const trackName = item.querySelector('.track-name').textContent.toLowerCase();
      const trackArtist = item.querySelector('.track-desc').textContent.toLowerCase();
      
      if (trackName.includes(searchTerm) || trackArtist.includes(searchTerm)) {
        item.style.display = 'flex';
      } else {
        item.style.display = 'none';
      }
    });
  }

  handleKeyboard(event) {
    // Prevent default behavior for space bar
    if (event.code === 'Space') {
      event.preventDefault();
      this.togglePlayPause();
    }
    
    // Arrow keys for navigation
    if (event.code === 'ArrowLeft') {
      event.preventDefault();
      this.previousTrack();
    } else if (event.code === 'ArrowRight') {
      event.preventDefault();
      this.nextTrack();
    }
    
    // Volume control
    if (event.code === 'ArrowUp') {
      event.preventDefault();
      this.setVolume(this.volume + 0.1);
    } else if (event.code === 'ArrowDown') {
      event.preventDefault();
      this.setVolume(this.volume - 0.1);
    }
  }

  formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }

  showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    Object.assign(notification.style, {
      position: 'fixed',
      top: '20px',
      right: '20px',
      padding: '12px 20px',
      borderRadius: '8px',
      color: 'white',
      fontWeight: '500',
      zIndex: '1000',
      transform: 'translateX(100%)',
      transition: 'transform 0.3s ease-in-out',
      backgroundColor: type === 'error' ? '#ef4444' : type === 'success' ? '#10b981' : '#6366f1'
    });
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 3000);
  }
}

// Initialize the music player when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  const player = new MusicPlayer();
  
  // Make player globally accessible for debugging
  window.musicPlayer = player;
});

// Service Worker registration for offline functionality
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('SW registered: ', registration);
      })
      .catch(registrationError => {
        console.log('SW registration failed: ', registrationError);
      });
  });
}