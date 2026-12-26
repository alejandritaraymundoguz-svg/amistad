
const songs = [
    { name: "00:00", file: "00-00.mp4" },
    { name: "Únicos", file: "unicos.mp4" },
    { name: "Brújula", file: "brujula.mp4" },
    { name: "Ser parte", file: "ser-parte.mp4" },
    { name: "Paraíso lunar", file: "paraiso-lunar.mp4" },
    { name: "Tú y yo y tú", file: "tu-y-yo-y-tu.mp4" },
    { name: "Bacalar", file: "bacalar.mp4" },
    { name: "Diamantes", file: "diamantes.mp4" },
    { name: "Náufrago", file: "naufragio.mp4" }
  ];
  
  let currentSong = 0;
  
  const audio = document.getElementById("audioPlayer");
  const playPause = document.getElementById("playPause");
  const prevSong = document.getElementById("prevSong");
  const nextSong = document.getElementById("nextSong");
  const trackTitle = document.getElementById("trackTitle");
  const playerStatus = document.getElementById("playerStatus");
  const progress = document.getElementById("progress");
  const currentTime = document.getElementById("currentTime");
  const duration = document.getElementById("duration");
  const songList = document.getElementById("songList");
  

  function renderSongs() {
    songList.innerHTML = "";
  
    songs.forEach((song, index) => {
      const button = document.createElement("button");
  
      button.className = "song-item";
  
      button.innerHTML = `
        <span class="song-number">
          ${String(index + 1).padStart(2, "0")}
        </span>
  
        <span class="song-details">
          <span class="song-name">${song.name}</span>
          <span class="song-artist">SIDDHARTHA</span>
        </span>
  
        <span class="song-symbol">♫</span>
      `;
  
      button.addEventListener("click", () => {
        loadSong(index);
        playSong();
      });
  
      songList.appendChild(button);
    });
  }
  
 
  function loadSong(index) {
    currentSong = index;
  
    const song = songs[currentSong];
  
    audio.src = `musica/${song.file}`;
    audio.load();
  
    trackTitle.textContent = song.name;
    playerStatus.textContent = "Lista para reproducir";
  
    playPause.textContent = "▶";
    progress.value = 0;
  
    currentTime.textContent = "0:00";
    duration.textContent = "0:00";
  
    document.querySelectorAll(".song-item").forEach((item, i) => {
      item.classList.toggle("playing", i === currentSong);
    });
  }
  
 
  function playSong() {
    audio.play()
      .then(() => {
        playPause.textContent = "Ⅱ";
        playerStatus.textContent = "Reproduciendo ahora";
      })
      .catch(() => {
        playPause.textContent = "▶";
        playerStatus.textContent = "No se pudo reproducir";
      });
  }
  
    function pauseSong() {
    audio.pause();
  
    playPause.textContent = "▶";
    playerStatus.textContent = "Música en pausa";
  }
  
 
  playPause.addEventListener("click", () => {
    if (!audio.src) {
      loadSong(currentSong);
    }
  
    if (audio.paused) {
      playSong();
    } else {
      pauseSong();
    }
  });
  
  
  function nextTrack() {
    currentSong = (currentSong + 1) % songs.length;
    loadSong(currentSong);
    playSong();
  }
  
 
  function previousTrack() {
    currentSong = (currentSong - 1 + songs.length) % songs.length;
    loadSong(currentSong);
    playSong();
  }
  
  nextSong.addEventListener("click", nextTrack);
  prevSong.addEventListener("click", previousTrack);
  
 
  audio.addEventListener("ended", nextTrack);
  
  
  function formatTime(seconds) {
    if (!Number.isFinite(seconds)) {
      return "0:00";
    }
  
    const minutes = Math.floor(seconds / 60);
    const remaining = Math.floor(seconds % 60);
  
    return `${minutes}:${String(remaining).padStart(2, "0")}`;
  }
  
 
  audio.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(audio.duration);
  });
  
  
  audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
      progress.value = (audio.currentTime / audio.duration) * 100;
    }
  
    currentTime.textContent = formatTime(audio.currentTime);
  });
  
  
  progress.addEventListener("input", () => {
    if (audio.duration) {
      audio.currentTime = (progress.value / 100) * audio.duration;
    }
  });
  
  
  function showSection(sectionId) {
    const currentSection = document.querySelector(".page-section.active");
  
    
    if (
      currentSection &&
      currentSection.id === "detalle" &&
      sectionId !== "detalle"
    ) {
      pauseSong();
    }
  
    document.querySelectorAll(".page-section").forEach(section => {
      section.classList.remove("active");
    });
  
    const selected = document.getElementById(sectionId);
  
    if (selected) {
      selected.classList.add("active");
  
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    }
  }
  
 
  document.querySelectorAll(".next-button").forEach(button => {
    button.addEventListener("click", () => {
      showSection(button.dataset.next);
    });
  });
  

  document.querySelectorAll(".back-button").forEach(button => {
    button.addEventListener("click", () => {
      showSection(button.dataset.back);
    });
  });
  
  
  const intro = document.getElementById("intro");
  const startButton = document.getElementById("startButton");
  
  startButton.addEventListener("click", () => {
    intro.classList.add("hidden");
    showSection("bienvenida");
  });
  
  
  const openLetter = document.getElementById("openLetter");
  const letter = document.getElementById("letter");
  
  openLetter.addEventListener("click", () => {
    letter.classList.toggle("open");
  
    openLetter.textContent = letter.classList.contains("open")
      ? "Cerrar carta ✉"
      : "Abrir carta ✉";
  });

  const homeButton = document.getElementById("homeButton");
  
  homeButton.addEventListener("click", () => {
    pauseSong();
  
    letter.classList.remove("open");
    openLetter.textContent = "Abrir carta ✉";
  
    showSection("bienvenida");
  
    intro.classList.remove("hidden");
  });
  
 
  renderSongs();
  loadSong(0);
  