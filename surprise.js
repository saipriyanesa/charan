const memories = [
  { image: "img1.jpeg", chapter: "birthday boy energy", title: "The day the whole room celebrated you.", message: "A birthday full of smiles, family, and a reminder that you have been making our world brighter from day one." },
  { image: "img2.jpeg", chapter: "my built-in bestie", title: "A picture with your forever cheerleader.", message: "No matter how tall you get or how grown-up you act, you will always be my little brother and one of my favorite people." },
  { image: "img3.jpeg", chapter: "chasing the wide-open sky", title: "Here's to a year of big horizons.", message: "May the year ahead bring you beautiful views, brave plans, and the confidence to follow every road that feels like yours." },
  { image: "img4.jpeg", chapter: "a little everyday magic", title: "One smile, and the whole photo gets better.", message: "You have this way of making a regular moment feel like something worth saving. I hope you never lose that spark." },
  { image: "img5.jpeg", chapter: "standing tall, always", title: "Keep growing into your own kind of wonderful.", message: "I am proud of the person you are and excited for all the good things still finding their way to you." },
  { image: "img6.jpeg", chapter: "your main-character moment", title: "Serving confidence without even trying.", message: "Wishing you a year with more sunny days, spontaneous plans, and a hundred reasons to feel proud of yourself." },
  { image: "img7.jpeg", chapter: "a little sunset pause", title: "May your next chapter glow like this.", message: "When life gets busy, I hope you remember to pause, look around, and enjoy how far you have already come." },
  { image: "img8.jpeg", chapter: "a day among the wonders", title: "The world is waiting for you to explore it.", message: "Here is to new places, curious detours, and stories you will still be telling us around the dinner table." },
  { image: "img9.jpeg", chapter: "out making memories", title: "You make every outing more fun.", message: "I hope this birthday year is full of little adventures, favorite snacks, and the people who make you feel at home." },
  { image: "img10.jpeg", chapter: "one for the family album", title: "A favorite moment with a favorite person.", message: "This photo makes me smile every time. May you always have people nearby who show up, cheer loudly, and love you big." },
  { image: "img11.jpeg", chapter: "fresh-air kind of day", title: "Keep that bright spirit of yours.", message: "You bring so much laughter and warmth wherever you go. Our family would not be quite the same without you." },
  { image: "img12.jpeg", chapter: "a little sunshine", title: "You have always had a way of shining.", message: "May your days ahead be as colorful as your biggest dreams, and may you always know how loved you are." },
  { image: "img13.jpeg", chapter: "the good old days", title: "Some memories just get sweeter.", message: "From all the silly moments to the ones that made us proud, I would keep every chapter with you." },
  { image: "img6.jpeg", chapter: "the classic Saicharan smile", title: "Officially one of my favorite views.", message: "You bring the good mood, the funny stories, and just enough mischief to keep the rest of us on our toes." },
  { image: "img2.jpeg", chapter: "always in your corner", title: "You will never have to do life alone.", message: "Whatever this next year brings, your Akka is right here: cheering for you, listening to you, and always on your side." },
  { image: "img11.jpeg", chapter: "the best is still ahead", title: "More adventures, please and thank you.", message: "I hope we keep collecting moments like these, making new plans, and laughing about the little things." },
  { image: "img4.jpeg", chapter: "my favorite little brother", title: "Growing up looks good on you.", message: "I love watching you find your own way. Keep being thoughtful, funny, curious, and completely yourself." },
  { image: "img9.jpeg", chapter: "one more story to tell", title: "Here's to all the places you'll go.", message: "May the next trip be even better than the last, and may there always be room for one more photo together." },
  { image: "img3.jpeg", chapter: "just a little reminder", title: "You are loved on every kind of day.", message: "Not just on your birthday, not just when everything is going perfectly. Always, exactly as you are." },
  { image: "img13.jpeg", chapter: "twenty little keepsakes", title: "One birthday wish, from your biggest fan.", message: "I hope you feel celebrated today, and remember that no number of photos could ever fit all the love I have for you." }
];

const screens = [
  document.querySelector("#welcome-screen"),
  document.querySelector("#memories-screen"),
  document.querySelector("#cake-screen"),
  document.querySelector("#letter-screen"),
  document.querySelector("#finale-screen")
];
const memoriesScreen = screens[1];
const introCurtain = document.querySelector("#intro-curtain");
const chapterCounter = document.querySelector("#chapter-counter");
const storyProgress = document.querySelector("#story-progress");
const storyProgressFill = document.querySelector("#story-progress-fill");
const experienceStatus = document.querySelector("#experience-status");
const musicToggle = document.querySelector("#music-toggle");
const musicLabel = document.querySelector("#music-label");
const songFile = document.querySelector("#song-file");
const songPickerLabel = document.querySelector(".song-picker-label");
const localAudio = document.querySelector("#local-audio");
const headerActions = document.querySelector(".header-actions");

const memoryCard = document.querySelector("#memory-card");
const memoryKicker = document.querySelector("#memory-kicker");
const memoryHeading = document.querySelector("#memory-heading");
const memoryMessage = document.querySelector("#memory-message");
const memoryCount = document.querySelector("#memory-count");
const memoryProgress = document.querySelector(".memory-progress-track");
const memoryProgressFill = document.querySelector("#memory-progress-fill");
const photoComposition = document.querySelector("#photo-composition");
const photoTiles = [...document.querySelectorAll(".photo-tile")];
const previousButton = document.querySelector("#previous-button");
const nextButton = document.querySelector("#next-button");
const memoryNavigation = document.querySelector(".memory-navigation");
const nextLabel = document.querySelector("#next-label");
const photoViewer = document.querySelector("#photo-viewer");
const photoViewerImage = document.querySelector("#photo-viewer-image");
const photoViewerCaption = document.querySelector("#photo-viewer-caption");
const viewerClose = document.querySelector("#viewer-close");

let currentScreen = 0;
let currentMemory = 0;
let audioContext;
let musicTimer;
let musicPlaying = false;
let touchStart;
let activeAudioUrl;
let memoryTransitionTimer;
let slideshowTimer;
let slideshowPlaying = false;
let slideshowButton;
let youtubePlayer;
let youtubePlayerReady = false;
let youtubePlayerLoading = false;
let youtubePlaybackRequested = false;
let youtubeIsPlaying = false;
let youtubeApiPromise;
let youtubeControl;
let youtubeStatus;
let youtubeSummaryStatus;
let youtubePlayButton;
let youtubeVolume;
let memoryIntroTimer;
let memoryIntroExitTimer;
let photoViewerMemoryIndex = 0;
let memoryInterlude;
let memoryFilmIntro;
let memoryFilmEnding;
let viewerPreviousButton;
let viewerNextButton;
let viewerCount;

const memoryInterludes = new Map([
  [3, "Every picture holds a little piece of happiness."],
  [8, "Growing up, making memories and creating moments that last forever."],
  [13, "Some memories never need words."],
  [17, "These little moments are the ones we treasure most."]
]);

const memoryScenes = [
  { layout: "wide", atmosphere: "velvet" },
  { layout: "split", atmosphere: "champagne" },
  { layout: "overlap", atmosphere: "oxblood" },
  { layout: "film", atmosphere: "noir" },
  { layout: "spotlight", atmosphere: "spotlight" }
];

const beatDuration = 0.39;
const phraseLength = beatDuration * 16;
const chords = [
  [261.63, 329.63, 392.00, 493.88],
  [349.23, 440.00, 523.25, 659.25],
  [220.00, 261.63, 329.63, 392.00],
  [196.00, 246.94, 293.66, 392.00]
];
const birthdayMelody = [
  523.25, 659.25, 783.99, 659.25,
  698.46, 783.99, 880.00, 783.99,
  587.33, 698.46, 783.99, 698.46,
  659.25, 587.33, 523.25, 392.00
];

function playTone(frequency, startAt, duration, volume, bright = false) {
  const oscillator = audioContext.createOscillator();
  const envelope = audioContext.createGain();
  oscillator.type = bright ? "triangle" : "sine";
  oscillator.frequency.value = frequency;
  envelope.gain.setValueAtTime(0.0001, startAt);
  envelope.gain.linearRampToValueAtTime(volume, startAt + (bright ? 0.025 : 0.16));
  if (bright) {
    envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
  } else {
    envelope.gain.setValueAtTime(volume, startAt + duration * 0.72);
    envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
  }
  oscillator.connect(envelope);
  envelope.connect(audioContext.destination);
  oscillator.start(startAt);
  oscillator.stop(startAt + duration + 0.02);
}

function playBirthdayPhrase() {
  if (!audioContext || audioContext.state !== "running") return;
  const startAt = audioContext.currentTime + 0.04;
  const barDuration = beatDuration * 4;

  chords.forEach((chord, bar) => {
    chord.forEach((frequency) => {
      playTone(frequency, startAt + bar * barDuration, barDuration * 1.08, 0.0045);
    });
  });

  birthdayMelody.forEach((frequency, note) => {
    const noteStart = startAt + note * beatDuration;
    playTone(frequency, noteStart, beatDuration * 0.88, 0.018, true);
    playTone(frequency * 2, noteStart, beatDuration * 0.58, 0.0025, true);
  });
}

function updateMusicButton(isPlaying, label = "Music") {
  musicPlaying = isPlaying;
  musicToggle.setAttribute("aria-pressed", String(isPlaying));
  musicToggle.setAttribute("aria-label", `${isPlaying ? "Pause" : "Play"} ${label.toLowerCase()}`);
  musicLabel.textContent = `${label} ${isPlaying ? "on" : "off"}`;
}

function clearMusicTimer() {
  if (musicTimer) window.clearInterval(musicTimer);
  musicTimer = undefined;
}

async function startMusic() {
  pauseYouTubeForOtherMusic();
  if (localAudio.src) {
    await localAudio.play();
    updateMusicButton(true, "Your song");
    return;
  }

  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) {
    updateMusicButton(false, "Music");
    experienceStatus.textContent = "Birthday music is not supported in this browser. The photo story is still ready to enjoy.";
    return;
  }

  if (!audioContext || audioContext.state === "closed") audioContext = new AudioContextConstructor();
  await audioContext.resume();
  clearMusicTimer();
  playBirthdayPhrase();
  musicTimer = window.setInterval(playBirthdayPhrase, phraseLength * 1000);
  updateMusicButton(true, "Music");
}

async function toggleMusic() {
  try {
    if (musicPlaying) {
      clearMusicTimer();
      if (localAudio.src) localAudio.pause();
      if (audioContext && audioContext.state === "running") await audioContext.suspend();
      updateMusicButton(false, localAudio.src ? "Your song" : "Music");
    } else {
      await startMusic();
    }
  } catch (error) {
    console.error("Could not change birthday music playback.", error);
    updateMusicButton(false, localAudio.src ? "Your song" : "Music");
    experienceStatus.textContent = "The music could not be played. Try the music control again.";
  }
}

function updateYouTubeControls(status, summaryStatus, isPlaying = youtubeIsPlaying || youtubePlaybackRequested) {
  if (!youtubeStatus) return;
  youtubeStatus.textContent = status;
  youtubeSummaryStatus.textContent = summaryStatus;
  youtubePlayButton.textContent = isPlaying ? "Pause YouTube music" : "Play YouTube music";
  youtubePlayButton.setAttribute("aria-pressed", String(isPlaying));
}

function pauseYouTubeForOtherMusic() {
  if (!youtubePlayer || !youtubePlayerReady || (!youtubeIsPlaying && !youtubePlaybackRequested)) return;
  youtubePlayer.pauseVideo();
  youtubeIsPlaying = false;
  youtubePlaybackRequested = false;
  updateYouTubeControls("Paused", "Paused", false);
}

function pauseExistingMusicForYouTube() {
  clearMusicTimer();
  if (localAudio.src) localAudio.pause();
  if (audioContext && audioContext.state === "running") {
    audioContext.suspend().catch((error) => {
      console.error("Could not pause birthday music before YouTube playback.", error);
      experienceStatus.textContent = "Birthday music could not be paused before starting the YouTube video.";
    });
  }
  updateMusicButton(false, localAudio.src ? "Your song" : "Music");
}

function loadYouTubeApi() {
  if (window.YT && window.YT.Player) return Promise.resolve();
  if (youtubeApiPromise) return youtubeApiPromise;

  youtubeApiPromise = new Promise((resolve, reject) => {
    const previousCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      window.onYouTubeIframeAPIReady = previousCallback;
      resolve();
      if (typeof previousCallback === "function") previousCallback();
    };

    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    script.onerror = () => {
      youtubeApiPromise = undefined;
      script.remove();
      reject(new Error("The YouTube IFrame Player API could not be loaded."));
    };
    document.head.append(script);
  });
  return youtubeApiPromise;
}

async function prepareYouTubePlayer() {
  if (youtubePlayer || youtubePlayerLoading) return;
  youtubePlayerLoading = true;
  youtubePlayButton.disabled = true;
  updateYouTubeControls("Loading YouTube player…", "Loading");
  try {
    await loadYouTubeApi();
    const playerVars = { autoplay: 0, controls: 0, playsinline: 1, rel: 0, modestbranding: 1 };
    if (window.location.protocol !== "file:" && window.location.origin !== "null") {
      playerVars.origin = window.location.origin;
    }
    youtubePlayer = new window.YT.Player("youtube-player-frame", {
      width: 320,
      height: 180,
      videoId: "WHZYxpiAwPY",
      playerVars,
      events: {
        onReady(event) {
          youtubePlayerReady = true;
          youtubePlayButton.disabled = false;
          event.target.setVolume(Number(youtubeVolume.value));
          const iframe = event.target.getIframe();
          iframe.title = "Saicharan's birthday music video";
          updateYouTubeControls("Ready — press play", "Off", false);
        },
        onStateChange(event) {
          const state = window.YT.PlayerState;
          if (event.data === state.PLAYING) {
            youtubeIsPlaying = true;
            youtubePlaybackRequested = true;
            updateYouTubeControls("Playing on YouTube", "Playing", true);
          } else if (event.data === state.PAUSED) {
            youtubeIsPlaying = false;
            youtubePlaybackRequested = false;
            updateYouTubeControls("Paused", "Paused", false);
          } else if (event.data === state.ENDED) {
            youtubeIsPlaying = false;
            youtubePlaybackRequested = false;
            updateYouTubeControls("Video ended — press play to replay", "Ended", false);
          } else if (event.data === state.BUFFERING) {
            updateYouTubeControls("Starting YouTube video…", "Starting");
          }
        },
        onError(event) {
          youtubeIsPlaying = false;
          youtubePlaybackRequested = false;
          youtubePlayerReady = false;
          youtubePlayButton.disabled = true;
          const message = event.data === 101 || event.data === 150
            ? "This YouTube video does not allow embedding."
            : event.data === 153
              ? "YouTube needs this site served over HTTP or HTTPS. Run it on localhost or deploy it to GitHub Pages."
              : `The YouTube player reported error ${event.data}.`;
          console.error("YouTube player reported a playback error.", event.data);
          updateYouTubeControls(message, "Unavailable", false);
          experienceStatus.textContent = message;
        }
      }
    });
  } catch (error) {
    console.error("Could not prepare the YouTube birthday player.", error);
    youtubePlayButton.disabled = true;
    updateYouTubeControls("YouTube could not load. Close and reopen to retry.", "Unavailable", false);
  } finally {
    youtubePlayerLoading = false;
  }
}

function toggleYouTubePlayback() {
  if (!youtubePlayerReady || !youtubePlayer) return;
  try {
    if (youtubeIsPlaying || youtubePlaybackRequested) {
      youtubePlayer.pauseVideo();
      updateYouTubeControls("Pausing YouTube video…", "Pausing", false);
      return;
    }
    pauseExistingMusicForYouTube();
    youtubePlayer.setVolume(Number(youtubeVolume.value));
    youtubePlayer.unMute();
    youtubePlaybackRequested = true;
    updateYouTubeControls("Starting YouTube video…", "Starting", true);
    youtubePlayer.playVideo();
  } catch (error) {
    youtubeIsPlaying = false;
    youtubePlaybackRequested = false;
    console.error("Could not start the YouTube birthday video.", error);
    updateYouTubeControls("Could not start. Try again.", "Unavailable", false);
    experienceStatus.textContent = "The YouTube video could not start. Please try again.";
  }
}

function createYouTubeMusicControl() {
  youtubeControl = document.createElement("details");
  youtubeControl.className = "youtube-player-control";
  const summary = document.createElement("summary");
  summary.className = "youtube-player-summary";
  summary.setAttribute("aria-label", "YouTube music controls");
  const icon = document.createElement("span");
  icon.className = "youtube-player-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = "♫";
  const label = document.createElement("span");
  label.className = "youtube-player-label";
  label.textContent = "YouTube";
  youtubeSummaryStatus = document.createElement("span");
  youtubeSummaryStatus.className = "youtube-summary-status";
  youtubeSummaryStatus.textContent = "Off";
  summary.append(icon, label, youtubeSummaryStatus);

  const panel = document.createElement("div");
  panel.className = "youtube-player-panel";
  const frame = document.createElement("div");
  frame.className = "youtube-video-frame";
  const playerTarget = document.createElement("div");
  playerTarget.id = "youtube-player-frame";
  frame.append(playerTarget);
  youtubeStatus = document.createElement("p");
  youtubeStatus.className = "youtube-player-status";
  youtubeStatus.setAttribute("aria-live", "polite");
  youtubeStatus.textContent = "Open to load the video. It will not autoplay.";

  const controls = document.createElement("div");
  controls.className = "youtube-player-controls";
  youtubePlayButton = document.createElement("button");
  youtubePlayButton.className = "youtube-play-button";
  youtubePlayButton.type = "button";
  youtubePlayButton.textContent = "Play YouTube music";
  youtubePlayButton.setAttribute("aria-pressed", "false");
  youtubePlayButton.disabled = true;
  youtubePlayButton.addEventListener("click", toggleYouTubePlayback);

  const volumeLabel = document.createElement("label");
  volumeLabel.className = "youtube-volume-control";
  const volumeText = document.createElement("span");
  volumeText.textContent = "Volume";
  youtubeVolume = document.createElement("input");
  youtubeVolume.type = "range";
  youtubeVolume.min = "0";
  youtubeVolume.max = "100";
  youtubeVolume.value = "60";
  youtubeVolume.setAttribute("aria-label", "YouTube video volume");
  youtubeVolume.addEventListener("input", () => {
    if (youtubePlayerReady && youtubePlayer) youtubePlayer.setVolume(Number(youtubeVolume.value));
  });
  volumeLabel.append(volumeText, youtubeVolume);
  controls.append(youtubePlayButton, volumeLabel);
  panel.append(frame, youtubeStatus, controls);
  youtubeControl.append(summary, panel);
  youtubeControl.addEventListener("toggle", () => {
    if (youtubeControl.open) prepareYouTubePlayer();
  });
  headerActions.append(youtubeControl);
}

function showScreen(index) {
  if (index !== 1) stopSlideshow();
  currentScreen = index;
  document.body.classList.toggle("is-intro", index === 0);
  screens.forEach((screen, screenIndex) => {
    screen.hidden = screenIndex !== index;
    screen.classList.toggle("is-active", screenIndex === index);
  });
  chapterCounter.innerHTML = `${String(index + 1).padStart(2, "0")} <span>/ 05</span>`;
  storyProgress.setAttribute("aria-valuenow", String(index + 1));
  storyProgressFill.style.width = `${((index + 1) / screens.length) * 100}%`;
  storyProgress.hidden = index === 0;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function preloadMemory(index) {
  if (index < 0 || index >= memories.length) return;
  const image = new Image();
  image.src = `./images/${memories[index].image}`;
}

function getPhotoSelection(index) {
  const selection = [{ memory: memories[index], index }];
  const usedImages = new Set([memories[index].image]);
  for (let offset = 1; offset < memories.length && selection.length < photoTiles.length; offset += 1) {
    const memoryIndex = (index + offset) % memories.length;
    const memory = memories[memoryIndex];
    if (usedImages.has(memory.image)) continue;
    usedImages.add(memory.image);
    selection.push({ memory, index: memoryIndex });
  }
  return selection;
}

function createFilmOverlay(className, id, label) {
  const overlay = document.createElement("section");
  overlay.className = className;
  overlay.id = id;
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", label);
  overlay.tabIndex = -1;
  overlay.hidden = true;
  overlay.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && overlay === memoryFilmIntro) {
      event.preventDefault();
      finishMemoriesIntroduction();
      return;
    }
    if (event.key !== "Tab") return;
    const buttons = [...overlay.querySelectorAll("button:not(:disabled)")];
    if (!buttons.length) return;
    const firstButton = buttons[0];
    const lastButton = buttons[buttons.length - 1];
    if (event.shiftKey && document.activeElement === firstButton) {
      event.preventDefault();
      lastButton.focus();
    } else if (!event.shiftKey && document.activeElement === lastButton) {
      event.preventDefault();
      firstButton.focus();
    }
  });
  return overlay;
}

function createActionButton(className, label) {
  const button = document.createElement("button");
  button.className = className;
  button.type = "button";
  button.textContent = label;
  return button;
}

function ensureMemoriesCinematicElements() {
  if (memoryFilmIntro) return;

  memoryInterlude = document.createElement("p");
  memoryInterlude.className = "memory-interlude";
  memoryInterlude.hidden = true;
  memoryMessage.insertAdjacentElement("afterend", memoryInterlude);

  memoryFilmIntro = createFilmOverlay(
    "memories-film-intro",
    "memories-film-intro",
    "Cinematic introduction to Saicharan's memories"
  );
  const introContent = document.createElement("div");
  introContent.className = "memories-film-content";
  const introEyebrow = document.createElement("p");
  introEyebrow.className = "memories-film-eyebrow";
  introEyebrow.textContent = "A birthday story for Saicharan";
  introContent.append(introEyebrow);
  ["20 MOMENTS.", "COUNTLESS MEMORIES.", "ONE SPECIAL BOY."].forEach((line, index) => {
    const paragraph = document.createElement("p");
    paragraph.className = "memories-film-line";
    paragraph.dataset.line = String(index + 1);
    paragraph.textContent = line;
    introContent.append(paragraph);
  });
  const introSkip = createActionButton("memories-film-action", "Enter the memories");
  introSkip.addEventListener("click", finishMemoriesIntroduction);
  introContent.append(introSkip);
  memoryFilmIntro.append(introContent);

  memoryFilmEnding = createFilmOverlay(
    "memories-film-ending",
    "memories-film-ending",
    "The end of the memories film"
  );
  const endingContent = document.createElement("div");
  endingContent.className = "memories-film-content";
  [
    ["memories-ending-line", "These are not just photographs..."],
    ["memories-ending-line", "They are pieces of a lifetime of happiness."],
    ["memories-ending-line", "And many more beautiful memories are yet to come."],
    ["memories-ending-signoff", "Lots of love, from your Akka."]
  ].forEach(([className, line], index) => {
    const paragraph = document.createElement("p");
    paragraph.className = className;
    paragraph.dataset.line = String(index + 1);
    paragraph.textContent = line;
    endingContent.append(paragraph);
  });
  const endingActions = document.createElement("div");
  endingActions.className = "memories-ending-actions";
  const endingBack = createActionButton("memories-film-action memories-film-action-secondary", "Back to the final photo");
  endingBack.addEventListener("click", () => {
    memoryFilmEnding.hidden = true;
    memoryFilmEnding.classList.remove("is-visible");
    renderMemory(memories.length - 1);
    nextButton.focus();
  });
  const endingContinue = createActionButton("memories-film-action", "Continue to the birthday wish");
  endingContinue.addEventListener("click", () => {
    memoryFilmEnding.hidden = true;
    memoryFilmEnding.classList.remove("is-visible");
    showScreen(2);
  });
  endingActions.append(endingBack, endingContinue);
  endingContent.append(endingActions);
  memoryFilmEnding.append(endingContent);
  document.body.append(memoryFilmIntro, memoryFilmEnding);

  const viewerNavigation = document.createElement("div");
  viewerNavigation.className = "viewer-navigation";
  viewerPreviousButton = createActionButton("viewer-step", "Previous");
  viewerPreviousButton.setAttribute("aria-label", "Previous photograph");
  viewerCount = document.createElement("span");
  viewerCount.className = "viewer-count";
  viewerCount.setAttribute("aria-live", "polite");
  viewerNextButton = createActionButton("viewer-step", "Next");
  viewerNextButton.setAttribute("aria-label", "Next photograph");
  viewerNavigation.append(viewerPreviousButton, viewerCount, viewerNextButton);
  photoViewer.insertBefore(viewerNavigation, photoViewerCaption);
  viewerPreviousButton.addEventListener("click", () => stepPhotoViewer(-1));
  viewerNextButton.addEventListener("click", () => stepPhotoViewer(1));
  slideshowButton = createActionButton("memory-slideshow-toggle", "Play film");
  slideshowButton.setAttribute("aria-label", "Play memory slideshow");
  slideshowButton.setAttribute("aria-pressed", "false");
  slideshowButton.addEventListener("click", toggleSlideshow);
  memoryNavigation.insertBefore(slideshowButton, nextButton);
  photoViewer.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepPhotoViewer(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      stepPhotoViewer(1);
    }
  });
}

function finishMemoriesIntroduction() {
  if (!memoryFilmIntro || memoryFilmIntro.hidden) return;
  window.clearTimeout(memoryIntroTimer);
  window.clearTimeout(memoryIntroExitTimer);
  memoryFilmIntro.classList.add("is-leaving");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    memoryFilmIntro.hidden = true;
    memoryFilmIntro.classList.remove("is-visible", "is-leaving");
    return;
  }
  memoryIntroExitTimer = window.setTimeout(() => {
    memoryFilmIntro.hidden = true;
    memoryFilmIntro.classList.remove("is-visible", "is-leaving");
  }, 850);
}

function beginMemoriesIntroduction() {
  ensureMemoriesCinematicElements();
  window.clearTimeout(memoryIntroTimer);
  window.clearTimeout(memoryIntroExitTimer);
  memoryFilmIntro.hidden = false;
  memoryFilmIntro.classList.remove("is-leaving");
  void memoryFilmIntro.offsetWidth;
  memoryFilmIntro.classList.add("is-visible");
  memoryFilmIntro.querySelector("button").focus({ preventScroll: true });
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  memoryIntroTimer = window.setTimeout(finishMemoriesIntroduction, reducedMotion ? 2200 : 5100);
}

function showMemoriesEnding() {
  stopSlideshow();
  ensureMemoriesCinematicElements();
  memoryFilmEnding.hidden = false;
  memoryFilmEnding.classList.remove("is-visible");
  void memoryFilmEnding.offsetWidth;
  memoryFilmEnding.classList.add("is-visible");
  experienceStatus.textContent = "The memories film has reached its final chapter.";
  memoryFilmEnding.querySelector(".memories-film-action").focus({ preventScroll: true });
}

function updatePhotoViewer(index) {
  photoViewerMemoryIndex = index;
  const memory = memories[index];
  photoViewerImage.classList.remove("is-changing");
  void photoViewerImage.offsetWidth;
  photoViewer.style.setProperty("--viewer-image", `url("./images/${memory.image}")`);
  photoViewerImage.src = `./images/${memory.image}`;
  photoViewerImage.alt = `Saicharan — ${memory.chapter}`;
  photoViewerCaption.textContent = `${memory.title} · ${memory.chapter}`;
  viewerCount.textContent = `${String(index + 1).padStart(2, "0")} / ${String(memories.length).padStart(2, "0")}`;
  viewerPreviousButton.disabled = index === 0;
  viewerNextButton.disabled = index === memories.length - 1;
  photoViewerImage.classList.add("is-changing");
}

function stepPhotoViewer(direction) {
  const nextIndex = photoViewerMemoryIndex + direction;
  if (nextIndex < 0 || nextIndex >= memories.length) return;
  updatePhotoViewer(nextIndex);
}

function updateSlideshowControl() {
  if (!slideshowButton) return;
  slideshowButton.textContent = slideshowPlaying ? "Pause film" : "Play film";
  slideshowButton.setAttribute("aria-label", `${slideshowPlaying ? "Pause" : "Play"} memory slideshow`);
  slideshowButton.setAttribute("aria-pressed", String(slideshowPlaying));
}

function stopSlideshow() {
  window.clearTimeout(slideshowTimer);
  slideshowTimer = undefined;
  slideshowPlaying = false;
  updateSlideshowControl();
}

function scheduleSlideshow() {
  window.clearTimeout(slideshowTimer);
  if (!slideshowPlaying || currentScreen !== 1) return;
  slideshowTimer = window.setTimeout(() => {
    if (currentMemory === memories.length - 1) {
      showMemoriesEnding();
      return;
    }
    renderMemory(currentMemory + 1);
  }, 8200);
}

function toggleSlideshow() {
  if (slideshowPlaying) {
    stopSlideshow();
    return;
  }
  if (currentScreen !== 1) return;
  if (currentMemory === memories.length - 1) renderMemory(0);
  slideshowPlaying = true;
  updateSlideshowControl();
  scheduleSlideshow();
}

function updateMemoryHeading(title, index) {
  const revealWords = index % 4 === 1 || index % 4 === 3;
  memoryHeading.classList.toggle("is-word-reveal", revealWords);
  if (!revealWords) {
    memoryHeading.textContent = title;
    return;
  }

  const fragment = document.createDocumentFragment();
  let wordIndex = 0;
  title.split(/(\s+)/).forEach((part) => {
    if (/^\s+$/.test(part)) {
      fragment.append(document.createTextNode(part));
      return;
    }
    const word = document.createElement("span");
    word.className = "memory-word";
    word.style.setProperty("--word-delay", `${wordIndex * 75}ms`);
    word.textContent = part;
    fragment.append(word);
    wordIndex += 1;
  });
  memoryHeading.replaceChildren(fragment);
}

function renderMemory(index) {
  if (!Number.isInteger(index) || index < 0 || index >= memories.length) return;
  window.clearTimeout(memoryTransitionTimer);
  currentMemory = index;

  const updateScene = () => {
    const memory = memories[index];
    const selection = getPhotoSelection(index);
    const scene = memoryScenes[index % memoryScenes.length];
    memoriesScreen.classList.add("is-film-mode");
    memoriesScreen.dataset.atmosphere = scene.atmosphere;
    photoComposition.setAttribute("aria-label", `Photograph ${index + 1} of ${memories.length}: ${memory.chapter}`);
    memoryCard.dataset.layout = String(index % 4);
    memoryCard.dataset.scene = scene.layout;
    selection.forEach(({ memory: photo, index: photoIndex }, tileIndex) => {
      const tile = photoTiles[tileIndex];
      const image = tile.querySelector("img");
      const caption = tile.querySelector(".photo-tile-caption");
      const photoNumber = tile.querySelector(".photo-tile-number");
      const trigger = tile.querySelector(".photo-view-trigger");
      image.src = `./images/${photo.image}`;
      trigger.style.setProperty("--memory-image", `url("./images/${photo.image}")`);
      image.alt = `Saicharan — ${photo.chapter}`;
      image.dataset.memoryIndex = String(photoIndex);
      caption.textContent = photo.chapter;
      photoNumber.textContent = String(photoIndex + 1).padStart(2, "0");
      trigger.setAttribute("aria-label", `View full-size photo: ${photo.chapter}`);
      preloadMemory(photoIndex);
    });
    memoryKicker.textContent = memory.chapter;
    updateMemoryHeading(memory.title, index);
    memoryMessage.textContent = memory.message;
    memoryInterlude.textContent = memoryInterludes.get(index) || "";
    memoryInterlude.hidden = !memoryInterludes.has(index);
    memoryCount.textContent = `${String(index + 1).padStart(2, "0")} / ${String(memories.length).padStart(2, "0")}`;
    memoryProgressFill.style.width = `${((index + 1) / memories.length) * 100}%`;
    memoryProgress.setAttribute("aria-valuenow", String(index + 1));
    previousButton.disabled = index === 0;
    nextLabel.textContent = index === memories.length - 1 ? "The final moments" : "Next memory";
    memoryCard.classList.remove("is-leaving", "is-changing");
    void memoryCard.offsetWidth;
    memoryCard.classList.add("is-changing");
    memoryCard.dataset.initialized = "true";
    if (currentScreen === 1) experienceStatus.textContent = `Photo ${index + 1} of ${memories.length}: ${memory.title}`;
    scheduleSlideshow();
  };

  memoryCard.classList.remove("is-changing");
  if (!memoryCard.dataset.initialized || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    updateScene();
    return;
  }

  memoryCard.classList.add("is-leaving");
  memoryTransitionTimer = window.setTimeout(updateScene, 260);
}

function createConfetti() {
  const field = document.querySelector("#confetti-field");
  const colors = ["#e990ad", "#c5a9df", "#9dcae1", "#f0d48e", "#fff"];
  field.textContent = "";
  for (let index = 0; index < 44; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = colors[index % colors.length];
    piece.style.setProperty("--delay", `${-Math.random() * 6}s`);
    piece.style.setProperty("--fall", `${4 + Math.random() * 4}s`);
    field.append(piece);
  }
}

document.querySelector("#open-surprise").addEventListener("click", async () => {
  introCurtain.classList.add("is-opening");
  showScreen(1);
  renderMemory(0);
  beginMemoriesIntroduction();
  try {
    await startMusic();
  } catch (error) {
    console.error("Could not start birthday music.", error);
    updateMusicButton(false, localAudio.src ? "Your song" : "Music");
    experienceStatus.textContent = "The photo story is open, but the music could not start.";
  }
});

introCurtain.addEventListener("animationend", (event) => {
  if (event.animationName === "intro-curtain-open") introCurtain.classList.remove("is-opening");
});

previousButton.addEventListener("click", () => {
  if (currentMemory > 0) renderMemory(currentMemory - 1);
});

nextButton.addEventListener("click", () => {
  if (currentMemory < memories.length - 1) renderMemory(currentMemory + 1);
  else showMemoriesEnding();
});

document.querySelector("#cake-previous").addEventListener("click", () => {
  showScreen(1);
  beginMemoriesIntroduction();
});
document.querySelector("#cake-continue").addEventListener("click", () => showScreen(3));
document.querySelector("#letter-previous").addEventListener("click", () => showScreen(2));
document.querySelector("#letter-continue").addEventListener("click", () => {
  showScreen(4);
  createConfetti();
});

document.querySelector("#wish-button").addEventListener("click", (event) => {
  const candles = document.querySelector("#candles");
  candles.classList.add("candles-out");
  candles.setAttribute("aria-label", "Birthday candles blown out");
  event.currentTarget.disabled = true;
  event.currentTarget.innerHTML = "<span>Wish sent to the universe</span><span aria-hidden=\"true\">♡</span>";
  document.querySelector("#cake-wish-note").textContent = "Wish made! May it find its way to you this year ✨";
  experienceStatus.textContent = "The candles are out, and Saicharan's birthday wish is on its way.";
});

document.querySelector("#letter-trigger").addEventListener("click", (event) => {
  const envelope = event.currentTarget;
  envelope.classList.add("is-open");
  envelope.setAttribute("aria-expanded", "true");
  envelope.disabled = true;
  document.querySelector("#letter-paper").hidden = false;
  document.querySelector("#envelope-hint").hidden = true;
  document.querySelector("#letter-continue").hidden = false;
  experienceStatus.textContent = "Your birthday letter from Akka is open.";
});

musicToggle.addEventListener("click", toggleMusic);

songFile.addEventListener("change", async () => {
  const file = songFile.files[0];
  if (!file) return;
  if (localAudio.src) localAudio.pause();
  if (activeAudioUrl) URL.revokeObjectURL(activeAudioUrl);
  activeAudioUrl = URL.createObjectURL(file);
  localAudio.src = activeAudioUrl;
  songPickerLabel.textContent = file.name;
  songFile.labels[0].title = `Playing ${file.name}. Choose another audio file to change the music.`;
  clearMusicTimer();
  try {
    if (audioContext && audioContext.state === "running") await audioContext.suspend();
    await startMusic();
    experienceStatus.textContent = `${file.name} is playing for Saicharan's birthday.`;
  } catch (error) {
    console.error("Could not play the selected local audio file.", error);
    updateMusicButton(false, "Your song");
    experienceStatus.textContent = "That audio file could not be played. Try choosing a different song.";
  }
});

photoComposition.addEventListener("click", (event) => {
  const trigger = event.target.closest(".photo-view-trigger");
  if (!trigger) return;
  const image = trigger.querySelector("img");
  const photoIndex = Number(image.dataset.memoryIndex);
  updatePhotoViewer(Number.isInteger(photoIndex) ? photoIndex : currentMemory);
  photoViewer.showModal();
});

viewerClose.addEventListener("click", () => photoViewer.close());
photoViewer.addEventListener("click", (event) => {
  if (event.target === photoViewer) photoViewer.close();
});

document.querySelector("#replay-button").addEventListener("click", async () => {
  pauseYouTubeForOtherMusic();
  clearMusicTimer();
  if (localAudio.src) localAudio.pause();
  if (audioContext && audioContext.state !== "closed") {
    await audioContext.close();
    audioContext = undefined;
  }
  updateMusicButton(false, localAudio.src ? "Your song" : "Music");
  currentMemory = 0;
  renderMemory(0);
  document.querySelector("#candles").classList.remove("candles-out");
  document.querySelector("#candles").setAttribute("aria-label", "Five glowing birthday candles");
  const wishButton = document.querySelector("#wish-button");
  wishButton.disabled = false;
  wishButton.innerHTML = "<span>Blow out the candles</span><span aria-hidden=\"true\">✧</span>";
  document.querySelector("#cake-wish-note").textContent = "A wish made from the heart always finds its way ✨";
  document.querySelector("#letter-paper").hidden = true;
  document.querySelector("#letter-trigger").disabled = false;
  document.querySelector("#letter-trigger").classList.remove("is-open");
  document.querySelector("#letter-trigger").setAttribute("aria-expanded", "false");
  document.querySelector("#envelope-hint").hidden = false;
  document.querySelector("#letter-continue").hidden = true;
  showScreen(0);
  experienceStatus.textContent = "The birthday story is ready to replay.";
});

document.addEventListener("keydown", (event) => {
  if (currentScreen !== 1 || photoViewer.open || (memoryFilmIntro && !memoryFilmIntro.hidden) ||
      (memoryFilmEnding && !memoryFilmEnding.hidden) || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === "ArrowLeft" && currentMemory > 0) renderMemory(currentMemory - 1);
  if (event.key === "ArrowRight") {
    if (currentMemory < memories.length - 1) renderMemory(currentMemory + 1);
    else showMemoriesEnding();
  }
});

memoryCard.addEventListener("touchstart", (event) => {
  const touch = event.changedTouches[0];
  touchStart = { x: touch.clientX, y: touch.clientY };
}, { passive: true });

memoryCard.addEventListener("touchend", (event) => {
  if (!touchStart) return;
  const touch = event.changedTouches[0];
  const deltaX = touch.clientX - touchStart.x;
  const deltaY = touch.clientY - touchStart.y;
  touchStart = undefined;
  if (Math.abs(deltaX) < 55 || Math.abs(deltaX) < Math.abs(deltaY) * 1.3) return;
  if (deltaX < 0 && currentMemory < memories.length - 1) renderMemory(currentMemory + 1);
  else if (deltaX > 0 && currentMemory > 0) renderMemory(currentMemory - 1);
}, { passive: true });

createYouTubeMusicControl();
ensureMemoriesCinematicElements();
renderMemory(0);
