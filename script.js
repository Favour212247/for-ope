/**
 * Romantic Proposal & Journey Interactive Script
 * Tailored especially for Ope
 * High Performance Mobile-Optimized: Everything in Story View loads on YES click!
 */

// Real HTML5 Audio Player & Playlist
const realAudio = new Audio();
realAudio.preload = "none";
let isPlayingAudio = false;
let currentTrackIndex = 5; // Starts with the sixth song ("What If I Say" by Fireboy DML)
let celebrationLoaded = false;

// Web Audio API Ambient Synthesizer (Fallback)
let audioCtx = null;

document.addEventListener("DOMContentLoaded", () => {
  initQuestionView();
  setupProposalInteractions();
  setupParticleCanvas();
});

/* ===================================================================
   1. FAST INITIALIZATION: QUESTION SCREEN ONLY (0.01s Instant Load)
   =================================================================== */
function initQuestionView() {
  if (typeof CONFIG === "undefined") {
    console.error("CONFIG object not found. Ensure config.js is loaded.");
    return;
  }

  const name = CONFIG.herName || "Ope";
  document.title = `A Question For ${name}`;

  const proposalTag = document.getElementById("proposalTag");
  if (proposalTag) proposalTag.textContent = `A question for ${name}`;

  const heading = document.getElementById("proposalHeading");
  if (heading) heading.textContent = CONFIG.question || `${name}, can I be your boyfriend?`;

  const proposalSubtext = document.querySelector(".proposal-subtext");
  if (proposalSubtext) {
    proposalSubtext.textContent = CONFIG.proposalSubtext || "I've been wanting to ask you this for a while now.";
  }

  const btnYes = document.getElementById("btnYes");
  if (btnYes) {
    const textSpan = btnYes.querySelector(".btn-text");
    if (textSpan) textSpan.textContent = CONFIG.yesButtonText || "Yes";
  }

  const btnNo = document.getElementById("btnNo");
  if (btnNo) {
    const textSpan = btnNo.querySelector(".btn-text");
    if (textSpan) textSpan.textContent = CONFIG.noButtonText || "No";
  }

  const noMainText = document.getElementById("noMainText");
  if (noMainText) noMainText.textContent = CONFIG.noResponseText || "hmm omo nawa oo";

  const noHintText = document.getElementById("noHintText");
  if (noHintText) noHintText.textContent = CONFIG.noSubtext || "You know the right button to click.";
}

/* ===================================================================
   2. LOAD EVERYTHING THE MOMENT SHE CLICKS "YES"
   =================================================================== */
function loadCelebrationContent() {
  if (celebrationLoaded) return;
  celebrationLoaded = true;

  const name = CONFIG.herName || "Ope";

  const celebrationBadge = document.getElementById("celebrationBadge");
  if (celebrationBadge) celebrationBadge.textContent = CONFIG.celebrationBadge || `${name} said yes`;

  const celebrationTitle = document.getElementById("celebrationTitle");
  if (celebrationTitle) celebrationTitle.textContent = CONFIG.celebrationTitle || "I am really glad you said yes my love";

  const celebrationSubtitle = document.getElementById("celebrationSubtitle");
  if (celebrationSubtitle) celebrationSubtitle.textContent = CONFIG.celebrationSubtitle || "A few of our memories and things I like about you";

  const timelineDesc = document.querySelector("#section-timeline .section-desc");
  if (timelineDesc) timelineDesc.textContent = "A couple of my favorite pictures.";

  const favoritesTitle = document.querySelector("#section-favorites .section-title");
  if (favoritesTitle) favoritesTitle.textContent = "Things I Love About You";

  const footerText = document.querySelector(".footer-text");
  if (footerText) footerText.textContent = `Made for ${name}`;

  // Render Story Sections now (photos, music, memories, note, date)
  renderTimeline();
  renderFavoriteThings();
  renderPlaylistTracks();
  renderMemories();
  renderReasonsISmile();
  renderLoveLetter();
  renderDateIdea();
  setupAudioPlayer();
  setupScrollReveals();

  // Load and start playing the 6th song ("What If I Say" by Fireboy DML)
  currentTrackIndex = 5;
  if (CONFIG.playlist && CONFIG.playlist[5]) {
    loadTrackSource(CONFIG.playlist[5]);
    playCurrentSong();
  }
}

/* ===================================================================
   3. PROPOSAL INTERACTIONS (YES / NO BUTTONS)
   =================================================================== */
function setupProposalInteractions() {
  const btnYes = document.getElementById("btnYes");
  const btnNo = document.getElementById("btnNo");
  const noResponseCard = document.getElementById("noResponseCard");
  const btnTryAgain = document.getElementById("btnTryAgain");
  const questionView = document.getElementById("questionView");
  const storyView = document.getElementById("storyView");

  let noClickCount = 0;

  // Playful dodge when hovering after clicking No
  if (btnNo) {
    btnNo.addEventListener("mouseenter", () => {
      if (noClickCount >= 1 && noClickCount < 4) {
        const randomX = (Math.random() - 0.5) * 60;
        const randomY = (Math.random() - 0.5) * 30;
        btnNo.style.transform = `translate(${randomX}px, ${randomY}px) scale(${Math.max(0.7, 1 - noClickCount * 0.08)})`;
      }
    });

    // Clicking "NO" -> shows "hmm omo nawa oo"
    btnNo.addEventListener("click", () => {
      noClickCount++;
      if (noResponseCard) {
        noResponseCard.classList.remove("hidden");
      }

      // Playful scaling: makes Yes button grow
      if (btnYes) {
        const newScale = Math.min(1.35, 1 + noClickCount * 0.1);
        btnYes.style.transform = `scale(${newScale})`;
        btnYes.style.boxShadow = `0 16px 36px rgba(194, 80, 75, ${0.3 + noClickCount * 0.1})`;
      }

      // Playfully shrink No button
      const noScale = Math.max(0.68, 1 - noClickCount * 0.09);
      btnNo.style.transform = `scale(${noScale})`;
    });
  }

  // Clicking "Try again" -> resets "No" dialog
  if (btnTryAgain) {
    btnTryAgain.addEventListener("click", () => {
      if (noResponseCard) {
        noResponseCard.classList.add("hidden");
      }
      if (btnYes) {
        btnYes.style.transform = "scale(1)";
        btnYes.style.boxShadow = "";
      }
      if (btnNo) {
        btnNo.style.transform = "scale(1)";
      }
    });
  }

  // Clicking "YES" -> LOADS EVERYTHING RIGHT NOW & starts 6th song
  if (btnYes) {
    btnYes.addEventListener("click", () => {
      // Launch celebratory particle confetti
      launchConfettiBurst();

      // Load all story content and photos instantly
      loadCelebrationContent();

      // Smooth transition between screens
      questionView.style.opacity = "0";
      questionView.style.transform = "scale(0.96)";

      setTimeout(() => {
        questionView.classList.remove("active-view");
        questionView.classList.add("hidden-view");

        storyView.classList.remove("hidden-view");
        storyView.classList.add("active-view");
        storyView.style.opacity = "0";
        storyView.style.transform = "translateY(24px)";

        window.scrollTo({ top: 0, behavior: "smooth" });

        // Trigger gentle fade-in
        requestAnimationFrame(() => {
          storyView.style.transition = "opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1), transform 0.9s cubic-bezier(0.16, 1, 0.3, 1)";
          storyView.style.opacity = "1";
          storyView.style.transform = "translateY(0)";
        });
      }, 450);
    });
  }

  // Date confirmation button
  const btnConfirmDate = document.getElementById("btnConfirmDate");
  const dateConfirmation = document.getElementById("dateConfirmation");
  if (btnConfirmDate) {
    btnConfirmDate.addEventListener("click", () => {
      btnConfirmDate.classList.add("hidden");
      if (dateConfirmation) dateConfirmation.classList.remove("hidden");
      launchConfettiBurst();
    });
  }
}

/* ===================================================================
   4. TIMELINE & POLAROID PHOTO RENDERING
   =================================================================== */
function renderTimeline() {
  const container = document.getElementById("timelineGrid");
  if (!container || !CONFIG.timeline) return;

  container.innerHTML = "";

  CONFIG.timeline.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "polaroid-card";

    const rotations = [-2.5, 2.2];
    const rot = rotations[index % rotations.length];
    card.style.transform = `rotate(${rot}deg)`;

    const imgSrc = item.image || "images/us.jpg";

    card.innerHTML = `
      <div class="washi-tape"></div>
      <div class="polaroid-photo-frame">
        <img class="polaroid-img" src="${imgSrc}" alt="${item.date}" />
        <span class="polaroid-badge">${item.tag || "Us"}</span>
      </div>
      <div class="polaroid-caption-area">
        <p class="polaroid-date">${item.date}</p>
        <p class="polaroid-caption">"${item.caption}"</p>
      </div>
    `;

    container.appendChild(card);
  });
}

/* ===================================================================
   5. FAVORITE THINGS SECTION
   =================================================================== */
function renderFavoriteThings() {
  const container = document.getElementById("favoritesGrid");
  if (!container || !CONFIG.favoriteThings) return;

  container.innerHTML = "";
  CONFIG.favoriteThings.forEach((fav) => {
    const item = document.createElement("div");
    item.className = "favorite-card glass-panel";
    item.innerHTML = `
      <div class="favorite-num">${fav.number || "•"}</div>
      <h3 class="favorite-title">${fav.title}</h3>
      <p class="favorite-desc">${fav.description}</p>
    `;
    container.appendChild(item);
  });
}

/* ===================================================================
   6. PLAYLIST SECTION
   =================================================================== */
function renderPlaylistTracks() {
  const container = document.getElementById("playlistTracks");
  if (!container || !CONFIG.playlist) return;

  container.innerHTML = "";
  CONFIG.playlist.forEach((track, index) => {
    const row = document.createElement("div");
    // Start with the sixth song (index 5) marked active
    row.className = `playlist-row ${index === 5 ? "active" : ""}`;
    row.innerHTML = `
      <div class="song-left">
        <div class="song-disc-indicator">
          <span class="song-index-num">${index + 1}</span>
          <svg class="song-play-mini" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5 3 19 12 5 21 5 3"></polygon>
          </svg>
        </div>
        <div class="song-meta">
          <h4>${track.title}</h4>
          <p>${track.artist}</p>
          <div class="song-note">"${track.personalNote}"</div>
        </div>
      </div>
      <div class="song-duration">${track.duration || "0:30"}</div>
    `;

    // Row click: play track manually on demand
    row.addEventListener("click", () => {
      document.querySelectorAll(".playlist-row").forEach(r => r.classList.remove("active"));
      row.classList.add("active");
      switchTrack(index, true);
    });

    container.appendChild(row);
  });

  // Display initial track information for song #6 ("What If I Say", index 5)
  if (CONFIG.playlist.length > 5) {
    setTrackDisplay(5);
  } else if (CONFIG.playlist.length > 0) {
    setTrackDisplay(0);
  }
}

function setTrackDisplay(index) {
  if (!CONFIG.playlist || !CONFIG.playlist[index]) return;
  currentTrackIndex = index;
  const track = CONFIG.playlist[index];

  const titleElem = document.getElementById("nowPlayingTitle");
  const artistElem = document.getElementById("nowPlayingArtist");
  const durationElem = document.getElementById("totalDuration");

  if (titleElem) titleElem.textContent = track.title;
  if (artistElem) artistElem.textContent = track.artist;
  if (durationElem) durationElem.textContent = track.duration || "0:30";
}

function loadTrackSource(track) {
  if (!track) return;
  const audioSrc = track.audioUrl || track.localFile;
  if (audioSrc && realAudio.src !== audioSrc) {
    realAudio.src = audioSrc;
    realAudio.load();
  }
}

function switchTrack(index, autoPlay = false) {
  if (!CONFIG.playlist || !CONFIG.playlist[index]) return;
  setTrackDisplay(index);

  const track = CONFIG.playlist[index];
  loadTrackSource(track);

  if (autoPlay || isPlayingAudio) {
    playCurrentSong();
  }
}

/* ===================================================================
   7. SPECIAL MEMORIES SECTION
   =================================================================== */
function renderMemories() {
  const container = document.getElementById("memoriesGrid");
  const list = CONFIG.memories || CONFIG.insideJokes;
  if (!container || !list) return;

  container.innerHTML = "";
  list.forEach((mem) => {
    const card = document.createElement("div");
    card.className = "memory-card glass-panel";
    card.innerHTML = `
      <span class="memory-badge">${mem.tag || "Memory"}</span>
      <h3 class="memory-title">${mem.title}</h3>
      <p class="memory-story">${mem.story}</p>
    `;
    container.appendChild(card);
  });
}

/* ===================================================================
   8. REASONS I SMILE SECTION
   =================================================================== */
function renderReasonsISmile() {
  const container = document.getElementById("reasonsGrid");
  if (!container || !CONFIG.reasonsISmile) return;

  container.innerHTML = "";
  CONFIG.reasonsISmile.forEach((item) => {
    const card = document.createElement("div");
    card.className = "reason-card glass-panel";
    card.innerHTML = `
      <div>
        <div class="reason-quote-icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
          </svg>
        </div>
        <p class="reason-quote">"${item.quote}"</p>
      </div>
      <div class="reason-note">${item.note}</div>
    `;
    container.appendChild(card);
  });
}

/* ===================================================================
   9. LOVE LETTER SECTION
   =================================================================== */
function renderLoveLetter() {
  if (!CONFIG.loveLetter) return;
  const greeting = document.getElementById("letterGreeting");
  const body = document.getElementById("letterBody");
  const signoff = document.getElementById("letterSignoff");
  const signature = document.getElementById("letterSignature");

  if (greeting) greeting.textContent = CONFIG.loveLetter.greeting || "Hey Ope,";
  if (signoff) signoff.textContent = CONFIG.loveLetter.signoff || "";
  if (signature) signature.textContent = CONFIG.loveLetter.signature || "Always,";

  if (body && CONFIG.loveLetter.paragraphs) {
    body.innerHTML = "";
    CONFIG.loveLetter.paragraphs.forEach(p => {
      const paragraphElem = document.createElement("p");
      paragraphElem.textContent = p;
      body.appendChild(paragraphElem);
    });
  }
}

/* ===================================================================
   10. DATE IDEA SECTION
   =================================================================== */
function renderDateIdea() {
  if (!CONFIG.dateIdea) return;
  const badge = document.getElementById("dateBadge");
  const title = document.getElementById("dateTitle");
  const details = document.getElementById("dateDetails");
  const location = document.getElementById("dateLocation");
  const time = document.getElementById("dateTime");
  const prompt = document.getElementById("datePrompt");
  const btnText = document.getElementById("dateButtonText");

  if (badge) badge.textContent = CONFIG.dateIdea.tag || "Official First Date";
  if (title) title.textContent = CONFIG.dateIdea.title || "Dinner & Night Walk";
  if (details) details.textContent = CONFIG.dateIdea.details || "Good food, no rush at all, and just spending uninterrupted time together.";
  if (location) location.textContent = CONFIG.dateIdea.location || "A nice quiet restaurant";
  if (time) time.textContent = CONFIG.dateIdea.time || "Whenever we meet, baby";
  if (prompt) prompt.textContent = CONFIG.dateIdea.actionPrompt || "Are you coming with me?";
  if (btnText) btnText.textContent = CONFIG.dateIdea.actionButton || "Yes, I am";
}

/* ===================================================================
   11. REAL HTML5 AUDIO PLAYER ENGINE
   =================================================================== */
function setupAudioPlayer() {
  const btnPlay = document.getElementById("btnPlayPause");
  const progressContainer = document.querySelector(".progress-container");
  const navPill = document.getElementById("navMusicPill");

  if (btnPlay) {
    btnPlay.addEventListener("click", () => {
      toggleAudioPlayback();
    });
  }

  if (navPill) {
    navPill.addEventListener("click", () => {
      toggleAudioPlayback();
    });
  }

  // Update progress bar as audio plays
  realAudio.addEventListener("timeupdate", () => {
    if (realAudio.duration) {
      const pct = (realAudio.currentTime / realAudio.duration) * 100;
      const progressBar = document.getElementById("progressBar");
      const currentTimeElem = document.getElementById("currentTime");
      if (progressBar) progressBar.style.width = `${pct}%`;

      if (currentTimeElem) {
        const mins = Math.floor(realAudio.currentTime / 60);
        const secs = Math.floor(realAudio.currentTime % 60);
        currentTimeElem.textContent = `${mins}:${secs < 10 ? "0" : ""}${secs}`;
      }
    }
  });

  // Track metadata loaded
  realAudio.addEventListener("loadedmetadata", () => {
    const durationElem = document.getElementById("totalDuration");
    if (durationElem && realAudio.duration) {
      const mins = Math.floor(realAudio.duration / 60);
      const secs = Math.floor(realAudio.duration % 60);
      durationElem.textContent = `${mins}:${secs < 10 ? "0" : ""}${secs}`;
    }
  });

  realAudio.addEventListener("play", () => {
    isPlayingAudio = true;
    updatePlayButtonUI(true);
  });

  realAudio.addEventListener("pause", () => {
    isPlayingAudio = false;
    updatePlayButtonUI(false);
  });

  // Advance to next song automatically when current song finishes
  realAudio.addEventListener("ended", () => {
    const nextIndex = (currentTrackIndex + 1) % CONFIG.playlist.length;
    document.querySelectorAll(".playlist-row").forEach((r, i) => {
      r.classList.toggle("active", i === nextIndex);
    });
    switchTrack(nextIndex, true);
  });

  // Seeking on progress bar
  if (progressContainer) {
    progressContainer.addEventListener("click", (e) => {
      if (realAudio.duration) {
        const rect = progressContainer.getBoundingClientRect();
        const clickPos = (e.clientX - rect.left) / rect.width;
        realAudio.currentTime = clickPos * realAudio.duration;
      }
    });
  }

  // Error fallback
  realAudio.addEventListener("error", () => {
    console.warn("Could not stream audio track, falling back to ambient melody.");
    if (isPlayingAudio) {
      startRomanticMelodyFallback();
    }
  });
}

function toggleAudioPlayback() {
  if (!realAudio.src && CONFIG.playlist && CONFIG.playlist[currentTrackIndex]) {
    loadTrackSource(CONFIG.playlist[currentTrackIndex]);
  }

  if (realAudio.paused) {
    playCurrentSong();
  } else {
    realAudio.pause();
  }
}

function playCurrentSong() {
  if (!realAudio.src && CONFIG.playlist && CONFIG.playlist[currentTrackIndex]) {
    loadTrackSource(CONFIG.playlist[currentTrackIndex]);
  }

  const playPromise = realAudio.play();
  if (playPromise !== undefined) {
    playPromise.then(() => {
      isPlayingAudio = true;
      updatePlayButtonUI(true);
    }).catch(err => {
      console.warn("Audio play deferred or blocked:", err);
    });
  }
}

function updatePlayButtonUI(playing) {
  const playIcon = document.getElementById("playIcon");
  const pauseIcon = document.getElementById("pauseIcon");
  const vinyl = document.getElementById("vinylRecord");
  const navPill = document.getElementById("navMusicPill");
  const navPillText = document.getElementById("navMusicPillText");

  if (playing) {
    if (playIcon) playIcon.classList.add("hidden");
    if (pauseIcon) pauseIcon.classList.remove("hidden");
    if (vinyl) vinyl.classList.add("spinning");
    if (navPill) navPill.classList.add("playing");
    if (navPillText) navPillText.textContent = "Playing";
  } else {
    if (playIcon) playIcon.classList.remove("hidden");
    if (pauseIcon) pauseIcon.classList.add("hidden");
    if (vinyl) vinyl.classList.remove("spinning");
    if (navPill) navPill.classList.remove("playing");
    if (navPillText) navPillText.textContent = "Play Music";
  }
}

// Romantic Acoustic Melody Fallback (Fireboy DML "Like I Do")
const CHORDS = [
  [164.81, 196.00, 246.94, 329.63], // Em7
  [130.81, 164.81, 196.00, 246.94], // Cmaj7
  [98.00, 146.83, 196.00, 246.94],  // G
  [146.83, 185.00, 220.00, 293.66]  // D
];

let chordIndex = 0;
function startRomanticMelodyFallback() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  if (!audioCtx) audioCtx = new AudioContext();
  if (audioCtx.state === "suspended") audioCtx.resume();

  isPlayingAudio = true;
  updatePlayButtonUI(true);

  const notes = CHORDS[chordIndex % CHORDS.length];
  chordIndex++;

  const now = audioCtx.currentTime;
  notes.forEach((freq, idx) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now + idx * 0.08);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.3 + idx * 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.8);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now + idx * 0.08);
    osc.stop(now + 4.0);
  });

  if (isPlayingAudio) {
    setTimeout(() => {
      if (isPlayingAudio) startRomanticMelodyFallback();
    }, 3800);
  }
}

/* ===================================================================
   12. SCROLL REVEAL ANIMATIONS (SMOOTH & CRISP)
   =================================================================== */
function setupScrollReveals() {
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll(".story-section, .favorite-card, .memory-card, .reason-card, .stationery-letter, .date-ticket-card").forEach(el => {
    el.classList.add("reveal-on-scroll");
    observer.observe(el);
  });
}

/* ===================================================================
   13. CELEBRATORY CONFETTI & PARTICLES SYSTEM
   =================================================================== */
let particles = [];
let animId = null;

function setupParticleCanvas() {
  const canvas = document.getElementById("particleCanvas");
  if (!canvas) return;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  window.addEventListener("resize", resize);
  resize();
}

function launchConfettiBurst() {
  const canvas = document.getElementById("particleCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const colors = ["#C95A54", "#E89B95", "#E5BE94", "#FAD8CD", "#8E3D43", "#FFFFFF"];
  particles = [];

  for (let i = 0; i < 90; i++) {
    particles.push({
      x: window.innerWidth * 0.5 + (Math.random() - 0.5) * 80,
      y: window.innerHeight * 0.5 + (Math.random() - 0.5) * 80,
      vx: (Math.random() - 0.5) * 18,
      vy: (Math.random() - 0.8) * 20,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      rotation: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 8,
      type: Math.random() > 0.4 ? "rect" : "circle"
    });
  }

  if (animId) cancelAnimationFrame(animId);

  function renderParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let aliveCount = 0;
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.38; // gravity
      p.vx *= 0.98;
      p.alpha -= 0.009;
      p.rotation += p.vRot;

      if (p.alpha > 0) {
        aliveCount++;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);

        if (p.type === "rect") {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.4);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    });

    if (aliveCount > 0) {
      animId = requestAnimationFrame(renderParticles);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  renderParticles();
}
