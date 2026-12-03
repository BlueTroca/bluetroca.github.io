const audio = document.getElementById("bgMusic");
const toggle = document.getElementById("soundToggle");
const label = document.getElementById("soundLabel");
const icon = document.getElementById("soundIcon");
const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}
function setPlaying(playing) {
  toggle.classList.toggle("playing", playing);
  toggle.setAttribute("aria-pressed", String(playing));
  toggle.setAttribute("aria-label", playing ? "خاموش کردن موسیقی" : "فعال‌سازی موسیقی");
  label.textContent = playing ? "خاموش کردن صدا" : "فعال‌سازی صدا";
  icon.textContent = playing ? "♫" : "♪";
}
async function startMusic() {
  try {
    audio.volume = 0.42;
    await audio.play();
    setPlaying(true);
    return true;
  } catch (error) {
    setPlaying(false);
    return false;
  }
}
toggle.addEventListener("click", async () => {
  if (audio.paused) {
    const ok = await startMusic();
    if (!ok) showToast("پخش موسیقی ممکن نشد؛ اتصال اینترنت یا دسترسی فایل صوتی را بررسی کن.");
  } else {
    audio.pause();
    setPlaying(false);
  }
});
audio.addEventListener("error", () => showToast("فایل موسیقی در دسترس نیست. لینک فایل صوتی را بررسی کن."));
// Try audible autoplay. Most browsers block it until the visitor interacts.
window.addEventListener("load", async () => {
  const started = await startMusic();
  if (!started) showToast("برای شنیدن موسیقی، دکمه فعال‌سازی صدا را لمس کن.");
}, { once: true });

// Subtle animated star field
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
let stars = [];
function resizeStars() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  stars = Array.from({length: Math.min(95, Math.floor(innerWidth / 13))}, () => ({
    x: Math.random() * innerWidth, y: Math.random() * innerHeight,
    r: Math.random() * 1.1 + .2, a: Math.random() * .45 + .12,
    s: Math.random() * .18 + .025
  }));
}
function drawStars() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  for (const p of stars) {
    p.y -= p.s; if (p.y < -2) { p.y = innerHeight + 2; p.x = Math.random() * innerWidth; }
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(142,207,255,${p.a})`; ctx.fill();
  }
  requestAnimationFrame(drawStars);
}
resizeStars(); drawStars();
window.addEventListener("resize", resizeStars);
