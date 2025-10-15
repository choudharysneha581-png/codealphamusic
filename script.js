const songs = [
  {
    title: "Song One",
    artist: "Artist A",
    src: "music/song1.mp3",
    cover: "images/cover1.jpg"
  },
  {
    title: "Song Two",
    artist: "Artist B",
    src: "music/song2.mp3",
    cover: "images/cover2.jpg"
  },
  {
    title: "Song Three",
    artist: "Artist C",
    src: "music/song3.mp3",
    cover: "images/cover3.jpg"
  }
];

let songIndex = 0;
const audio = new Audio();
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const progressContainer = document.getElementById("progress-container");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const volumeSlider = document.getElementById("volume");
const playlistEl = document.getElementById("playlist");

// Load playlist UI
songs.forEach((song, index) => {
  const li = document.createElement("li");
  li.textContent = `${song.title} - ${song.artist}`;
  li.addEventListener("click", () => loadSong(index, true));
  playlistEl.appendChild(li);
});

// Load song
function loadSong(index, playNow = false) {
  songIndex = index;
  audio.src = songs[songIndex].src;
  title.textContent = songs[songIndex].title;
  artist.textContent = songs[songIndex].artist;
  cover.src = songs[songIndex].cover;
  updatePlaylistUI();
  if (playNow) playSong();
}

// Play
function playSong() {
  audio.play();
  playBtn.textContent = "⏸";
}

// Pause
function pauseSong() {
  audio.pause();
  playBtn.textContent = "▶";
}

// Toggle
playBtn.addEventListener("click", () => {
  if (audio.paused) {
    playSong();
  } else {
    pauseSong();
  }
});

// Next
function nextSong() {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songIndex, true);
}

// Previous
function prevSong() {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songIndex, true);
}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

// Progress update
audio.addEventListener("timeupdate", (e) => {
  const { currentTime, duration } = e.srcElement;
  const progressPercent = (currentTime / duration) * 100;
  progress.style.width = `${progressPercent}%`;

  // Update time
  currentTimeEl.textContent = formatTime(currentTime);
  if (duration) durationEl.textContent = formatTime(duration);
});

// Seek
progressContainer.addEventListener("click", (e) => {
  const width = progressContainer.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;
  audio.currentTime = (clickX / width) * duration;
});

// Format time
function formatTime(sec) {
  const minutes = Math.floor(sec / 60);
  const seconds = Math.floor(sec % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

// Volume
volumeSlider.addEventListener("input", (e) => {
  audio.volume = e.target.value;
});

// Autoplay next
audio.addEventListener("ended", nextSong);

// Update Playlist UI
function updatePlaylistUI() {
  document.querySelectorAll("#playlist li").forEach((li, idx) => {
    li.classList.toggle("active", idx === songIndex);
  });
}

// Init
loadSong(songIndex);
