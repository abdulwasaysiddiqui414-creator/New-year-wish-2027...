const SECRET_PASS = "APRNZB2027"; // Change to whatever password you share with Zaiba

const memories = [
  { title: "Late-night talks & laughs", img: "assets/memory-1.jpeg" },
  { title: "Always having my back", img: "assets/memory-2.jpeg" },
  { title: "Tea & snack breaks", img: "assets/memory-3.jpeg" },
  { title: "Exam & life stress survival", img: "assets/memory-4.jpeg" },
  { title: "Random voice notes", img: "assets/memory-5.jpeg" },
  { title: "Best-friend energy all year", img: "assets/memory-6.jpeg" }
];

const wheelItems = [
  { label: "Send a Voice Note", emoji: "🎙️", desc: "Record a 15-second New Year message for 2027!" },
  { label: "Make Me Laugh", emoji: "😂", desc: "Drop your funniest meme or story right now." },
  { label: "Coffee / Treat", emoji: "☕", desc: "You officially owe a treat on our next hangout." },
  { label: "Umrah in 2027", emoji: "🕋", desc: "May Allah invite you and your family for a peaceful Umrah in 2027." },
  { label: "Dreams Come True", emoji: "🌟", desc: "May every sincere dream you worked for in 2026 bloom in 2027." },
  { label: "Lasting Friendship", emoji: "🤝", desc: "May our bond stay loyal, respectful, and strong for years to come." },
  { label: "1 Prayer", emoji: "🤲", desc: "Make one dua for both of us entering 2027." },
  { label: "Kindest Soul", emoji: "✨", desc: "Your gentleness and empathy make every room feel lighter, Zaiba." },
  { label: "Purest Heart", emoji: "💜", desc: "Rarely do people stay this genuine—2027 is lucky to have your energy." },
  { label: "Spin Again", emoji: "🔄", desc: "Plot twist! Take one more spin and claim another 2027 surprise." }
];

const wishesAndPromises = [
  "💜 I’ll always keep you in my prayers for peace and success.",
  "✨ I’ll cheer for every goal you chase in 2027.",
  "🤍 I’ll stay honest and show up when things get heavy.",
  "🌸 I’ll protect our friendship with patience and respect.",
  "☕ I’ll never run out of bad jokes to fix your mood.",
  "🤲 May every hard day turn into an answered dua."
];

let isFireworksActive = false;

const showScreen = (id) => {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  isFireworksActive = id === "screen-fireworks";
  if (isFireworksActive) spawnFireworkBurst();
};

// Lock screen
const passInput = document.getElementById("passwordInput");
const lockError = document.getElementById("lockError");

document.getElementById("togglePass").addEventListener("click", () => {
  passInput.type = passInput.type === "password" ? "text" : "password";
});

document.getElementById("unlockBtn").addEventListener("click", () => {
  if (passInput.value.trim().toLowerCase() === SECRET_PASS.toLowerCase()) {
    lockError.textContent = "";
    runCountdown();
  } else {
    lockError.textContent = "Wrong password — try again!";
  }
});

// Countdown
function runCountdown() {
  showScreen("screen-countdown");
  let count = 7;
  const numEl = document.getElementById("countdownNum");
  const startBtn = document.getElementById("startBtn");
  startBtn.classList.add("hidden");
  numEl.textContent = count;

  const timer = setInterval(() => {
    count -= 1;
    numEl.textContent = Math.max(count, 0);
    if (count <= 0) {
      clearInterval(timer);
      startBtn.classList.remove("hidden");
    }
  }, 850);
}

document.getElementById("startBtn").addEventListener("click", () => showScreen("screen-memories"));

// Memories
const grid = document.getElementById("memoriesGrid");
const modal = document.getElementById("modal");
memories.forEach((m) => {
  const card = document.createElement("div");
  card.className = "mem-card";
  card.innerHTML = `<img src="${m.img}" alt="${m.title}" /><span>${m.title}</span>`;
  card.addEventListener("click", () => {
    document.getElementById("modalImg").src = m.img;
    document.getElementById("modalCaption").textContent = m.title;
    modal.classList.remove("hidden");
  });
  grid.appendChild(card);
});
document.getElementById("closeModal").addEventListener("click", () => modal.classList.add("hidden"));

// Wheel
const wheelCanvas = document.getElementById("wheelCanvas");
const wctx = wheelCanvas.getContext("2d");
const sliceAngle = (Math.PI * 2) / wheelItems.length;
const colors = [
  "#7e22ce",
  "#db2777",
  "#6d28d9",
  "#c026d3",
  "#9333ea",
  "#e11d48",
  "#5b21b6",
  "#be185d",
  "#a21caf"
];

function drawWheel() {
  wctx.clearRect(0, 0, wheelCanvas.width, wheelCanvas.height);

  wheelItems.forEach((item, i) => {
    const start = i * sliceAngle;
    wctx.beginPath();
    wctx.moveTo(150, 150);
    wctx.arc(150, 150, 146, start, start + sliceAngle);
    wctx.closePath();
    wctx.fillStyle = colors[i % colors.length];
    wctx.fill();

    wctx.save();
    wctx.translate(150, 150);
    wctx.rotate(start + sliceAngle / 2);
    wctx.fillStyle = "#fff";
    wctx.font = "600 10.5px Poppins";
    wctx.textAlign = "right";
    wctx.textBaseline = "middle";
    wctx.fillText(`${item.emoji} ${item.label}`, 136, 0);
    wctx.restore();
  });
}
drawWheel();

let currentDeg = 0;
const wheelModal = document.getElementById("wheelModal");
const wheelEmoji = wheelModal ? wheelModal.querySelector(".wheel-emoji") : null;

function spinWheel() {
  const sliceDeg = 360 / wheelItems.length;
  const targetIdx = Math.floor(Math.random() * wheelItems.length);

  const sliceCenterDeg = targetIdx * sliceDeg + sliceDeg / 2;
  const desiredMod = (270 - sliceCenterDeg + 360) % 360;
  const currentMod = ((currentDeg % 360) + 360) % 360;
  const deltaToTarget = (desiredMod - currentMod + 360) % 360;

  currentDeg += 360 * 5 + deltaToTarget;
  wheelCanvas.style.transform = `rotate(${currentDeg}deg)`;

  setTimeout(() => {
    if (wheelEmoji) wheelEmoji.textContent = wheelItems[targetIdx].emoji;
    document.getElementById("wheelTitle").textContent = wheelItems[targetIdx].label;
    document.getElementById("wheelDesc").textContent = wheelItems[targetIdx].desc;
    wheelModal.classList.remove("hidden");
  }, 4100);
}

document.getElementById("spinBtn").addEventListener("click", spinWheel);
document.getElementById("spinAgainBtn").addEventListener("click", () => {
  wheelModal.classList.add("hidden");
  spinWheel();
});
document.getElementById("closeWheelModal").addEventListener("click", () => wheelModal.classList.add("hidden"));

// Envelope Open / Centered Letter Overlay
const envelopeEl = document.getElementById("envelope");
const letterOverlay = document.getElementById("letterOverlay");
const closeLetterBtn = document.getElementById("closeLetterBtn");
const tapHintEl = document.getElementById("tapHint");
let envelopeOpenTimer = null;

function openEnvelopeLetter() {
  if (!envelopeEl) return;
  clearTimeout(envelopeOpenTimer);
  envelopeEl.classList.add("opening");
  if (tapHintEl) tapHintEl.textContent = "Opening letter...";

  if (!letterOverlay) return;
  envelopeOpenTimer = setTimeout(() => {
    letterOverlay.classList.remove("hidden");
  }, 260);
}

function closeEnvelopeLetter() {
  clearTimeout(envelopeOpenTimer);
  if (letterOverlay) letterOverlay.classList.add("hidden");
  if (envelopeEl) envelopeEl.classList.remove("opening");
  if (tapHintEl) tapHintEl.textContent = "Tap the envelope";
}

if (envelopeEl) {
  envelopeEl.addEventListener("click", (e) => {
    e.preventDefault();
    openEnvelopeLetter();
  });

  envelopeEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openEnvelopeLetter();
    }
  });
}

if (closeLetterBtn) {
  closeLetterBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    closeEnvelopeLetter();
  });
}

if (letterOverlay) {
  letterOverlay.addEventListener("click", (e) => {
    if (e.target === letterOverlay) closeEnvelopeLetter();
  });
}

// Promises reveal
let promiseIdx = 0;
const promisesList = document.getElementById("promisesList");
document.getElementById("revealPromiseBtn").addEventListener("click", () => {
  if (promiseIdx >= wishesAndPromises.length) return;
  const div = document.createElement("div");
  div.className = "promise-item";
  div.textContent = wishesAndPromises[promiseIdx++];
  promisesList.appendChild(div);
});

// Navigation & Replay
document.querySelectorAll("[data-next]").forEach((btn) => {
  btn.addEventListener("click", () => showScreen(btn.dataset.next));
});

document.getElementById("replayBtn").addEventListener("click", () => {
  promiseIdx = 0;
  promisesList.innerHTML = "";
  passInput.value = "";
  closeEnvelopeLetter();
  showScreen("screen-lock");
});

// Floating petals, hearts & fireworks finale
const bgCanvas = document.getElementById("bgCanvas");
const bctx = bgCanvas.getContext("2d");
let particles = [];
let fireworks = [];

function resizeBg() {
  bgCanvas.width = window.innerWidth;
  bgCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeBg);
resizeBg();

const petalColors = [
  "rgba(255, 166, 224, 0.85)",
  "rgba(232, 164, 255, 0.8)",
  "rgba(255, 220, 248, 0.9)"
];

for (let i = 0; i < 36; i++) {
  particles.push({
    x: Math.random() * bgCanvas.width,
    y: Math.random() * bgCanvas.height,
    size: Math.random() * 8 + 6,
    vy: Math.random() * 0.9 + 0.45,
    vx: (Math.random() - 0.5) * 0.7,
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.04,
    kind: i % 5 === 0 ? "heart" : "petal",
    color: petalColors[i % petalColors.length]
  });
}

function drawPetal(p) {
  bctx.save();
  bctx.translate(p.x, p.y);
  bctx.rotate(p.rot);
  bctx.fillStyle = p.color;
  bctx.beginPath();
  bctx.ellipse(0, 0, p.size * 0.65, p.size * 0.35, 0, 0, Math.PI * 2);
  bctx.fill();
  bctx.restore();
}

function drawHeart(p) {
  const s = p.size * 0.42;
  bctx.save();
  bctx.translate(p.x, p.y);
  bctx.fillStyle = "rgba(255, 110, 199, 0.85)";
  bctx.beginPath();
  bctx.moveTo(0, s);
  bctx.bezierCurveTo(-s * 1.6, -s * 0.4, -s * 0.7, -s * 1.7, 0, -s * 0.5);
  bctx.bezierCurveTo(s * 0.7, -s * 1.7, s * 1.6, -s * 0.4, 0, s);
  bctx.fill();
  bctx.restore();
}

function spawnFireworkBurst() {
  const cx = Math.random() * bgCanvas.width * 0.8 + bgCanvas.width * 0.1;
  const cy = Math.random() * bgCanvas.height * 0.45 + 60;
  const palette = ["#ff6ec7", "#d8b4fe", "#ffd166", "#67e8f9", "#f472b6"];
  const hue = palette[Math.floor(Math.random() * palette.length)];

  for (let i = 0; i < 28; i++) {
    const angle = (Math.PI * 2 * i) / 28;
    const speed = Math.random() * 3.5 + 1.6;
    fireworks.push({
      x: cx,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      color: hue
    });
  }
}

setInterval(() => {
  if (isFireworksActive) spawnFireworkBurst();
}, 750);

function animateBg() {
  bctx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);

  for (const p of particles) {
    p.y += p.vy;
    p.x += p.vx + Math.sin(p.rot) * 0.35;
    p.rot += p.vRot;

    if (p.y > bgCanvas.height + 20) {
      p.y = -20;
      p.x = Math.random() * bgCanvas.width;
    }
    if (p.kind === "heart") drawHeart(p);
    else drawPetal(p);
  }

  for (let i = fireworks.length - 1; i >= 0; i--) {
    const f = fireworks[i];
    f.x += f.vx;
    f.y += f.vy;
    f.vy += 0.04;
    f.alpha -= 0.018;

    bctx.globalAlpha = Math.max(f.alpha, 0);
    bctx.fillStyle = f.color;
    bctx.beginPath();
    bctx.arc(f.x, f.y, 2.8, 0, Math.PI * 2);
    bctx.fill();
    bctx.globalAlpha = 1;

    if (f.alpha <= 0) fireworks.splice(i, 1);
  }

  requestAnimationFrame(animateBg);
}
animateBg();
