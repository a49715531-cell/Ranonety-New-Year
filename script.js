const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const STORY_PASSWORD = "Ranonety";
const passwordGate = document.getElementById("password-gate");
const passwordForm = document.getElementById("password-form");
const passwordInput = document.getElementById("story-password");
const passwordError = document.getElementById("password-error");
const passwordVisibility = document.querySelector(".password-visibility");
const unlockButton = document.querySelector(".unlock-button");
const siteHeader = document.querySelector(".site-header");
const siteMain = document.querySelector("main");

passwordForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (passwordInput.value !== STORY_PASSWORD) {
    passwordError.hidden = false;
    passwordInput.setAttribute("aria-invalid", "true");
    passwordInput.focus();
    return;
  }

  passwordError.hidden = true;
  passwordInput.value = "";
  passwordInput.removeAttribute("aria-invalid");
  unlockButton.disabled = true;
  siteHeader.hidden = false;
  siteMain.hidden = false;
  passwordGate.classList.add("is-unlocking");

  const unlockDelay = reduceMotion ? 0 : 550;
  window.setTimeout(() => {
    passwordGate.hidden = true;
    document.body.classList.remove("is-locked");
  }, unlockDelay);
});

passwordInput.addEventListener("input", () => {
  passwordError.hidden = true;
  passwordInput.removeAttribute("aria-invalid");
});

passwordVisibility.addEventListener("click", () => {
  const showPassword = passwordInput.type === "password";
  passwordInput.type = showPassword ? "text" : "password";
  passwordVisibility.setAttribute("aria-pressed", String(showPassword));
  passwordVisibility.setAttribute("aria-label", showPassword ? "Hide password" : "Show password");
  passwordInput.focus();
});

passwordInput.focus();

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

document.querySelectorAll(".wish-toggle").forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    const content = document.getElementById(toggle.getAttribute("aria-controls"));
    toggle.setAttribute("aria-expanded", String(!expanded));
    content.hidden = expanded;
  });
});

const song = document.getElementById("love-song");
const musicButton = document.querySelector(".music-button");
const musicLabel = document.querySelector(".music-button-label");
const musicError = document.querySelector(".music-error");

function setMusicPlaying(isPlaying) {
  musicButton.classList.toggle("is-playing", isPlaying);
  musicButton.setAttribute("aria-pressed", String(isPlaying));
  musicButton.setAttribute("aria-label", isPlaying ? "Pause song" : "Play song");
  musicLabel.textContent = isPlaying ? "Pause our song" : "Play our song";
}

musicButton.addEventListener("click", async () => {
  musicError.hidden = true;
  if (!song.paused) {
    song.pause();
    return;
  }

  try {
    await song.play();
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") return;
    musicError.hidden = false;
  }
});

song.addEventListener("play", () => setMusicPlaying(true));
song.addEventListener("pause", () => setMusicPlaying(false));
song.addEventListener("ended", () => setMusicPlaying(false));
song.addEventListener("error", () => {
  setMusicPlaying(false);
  if (song.error && song.error.code === MediaError.MEDIA_ERR_ABORTED) return;
  musicError.hidden = false;
});
