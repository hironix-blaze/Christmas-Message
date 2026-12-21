const LETTERS = [
  {
    id: "christmas-morning",
    accent: "crimson",
    seal: "✦ Starlight Seal",
    title: "Open on Christmas morning",
    body: "Merry Christmas! Even from a screen, I wanted you to have something warm and bright today. Thank you for being one of my favorite parts of this year. Genuinely grateful for you. You don't know how much you've made me happy."
  },
  {
    id: "miss-me",
    accent: "purple",
    seal: "✦ Velvet Ribbon",
    title: "Open when you miss me",
    body: "I don't know if you miss me lols, but I just wanted you to know that I do and think of that na 'di pwede sumuko kase may nakakamiss sayo XD."
  },
  {
    id: "tough-day",
    accent: "pine",
    seal: "✦ Mistletoe Seal",
    title: "Open on a tough day",
    body: "I know it is tough and it will get much more difficult but I know you are strong not because you can do things but because you are trying and success doesn't start at planning, it starts when you move. Even when you failed that is progress so rest saglit, sabak ulit!"
  },
  {
    id: "cant-sleep",
    accent: "crimson",
    seal: "❅ Snowflake Seal",
    title: "Open when you can't sleep",
    body: "I don't know how to ease the pain and overthinking but I wish I could give you a hug or maybe treat you ng food, feel ko food makakapagpachill sayo haha. Sleeping is rest so rest-up and 'di mo kailangang madaliin or maghirap sa lahat."
  },
  {
    id: "doubt-yourself",
    accent: "purple",
    seal: "✦ Crown Seal",
    title: "Open when you doubt yourself",
    body: "I believe in you even when you don't, you just need to find the things you enjoy. Forcing things dahil needed might be a situation but don't forget to do things as well you enjoy. Find hope and passion."
  }
];

const AUDIO_SRC = "assets/Sia - Snowman (Karaoke Version).mp3";

let snowFlakes = [];
let snowCanvas = null;
let snowCtx = null;
let bgAudio = null;

function openLetterModal(letter) {
  document.getElementById("letter-title").textContent = letter.title;
  document.getElementById("letter-body").textContent = letter.body;
  document.getElementById("letter-backdrop").classList.add("open");
}

function closeLetterModal() {
  document.getElementById("letter-backdrop").classList.remove("open");
}

function buildEnvelopeCard(letter) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `envelope-card is-${letter.accent}`;

  const label = document.createElement("div");
  label.className = "envelope-label";
  label.textContent = letter.seal;

  const title = document.createElement("h2");
  title.className = "envelope-title";
  title.textContent = letter.title;

  button.append(label, title);
  button.addEventListener("click", () => openLetterModal(letter));
  return button;
}

function renderLetters() {
  const grid = document.getElementById("letters-grid");
  grid.innerHTML = "";

  for (const letter of LETTERS) {
    grid.appendChild(buildEnvelopeCard(letter));
  }
}

function initAudio() {
  bgAudio = new Audio(AUDIO_SRC);
  bgAudio.loop = true;
  bgAudio.volume = 0.45;
  bgAudio.preload = "auto";
}

async function startAudio() {
  if (!bgAudio) {
    return false;
  }

  try {
    await bgAudio.play();
    return true;
  } catch {
    return false;
  }
}

function armAudioFallback() {
  const unlockOnce = async () => {
    const started = await startAudio();
    if (started) {
      document.removeEventListener("pointerdown", unlockOnce);
      document.removeEventListener("keydown", unlockOnce);
    }
  };

  document.addEventListener("pointerdown", unlockOnce);
  document.addEventListener("keydown", unlockOnce);
}

function createFlake(width, height, randomY = true) {
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -10,
    radius: 1.5 + Math.random() * 2.8,
    speedY: 0.6 + Math.random() * 1.4,
    drift: (Math.random() - 0.5) * 0.7,
    alpha: 0.45 + Math.random() * 0.5
  };
}

function resizeSnowCanvas() {
  if (!snowCanvas) {
    return;
  }
  snowCanvas.width = window.innerWidth;
  snowCanvas.height = window.innerHeight;
  const targetCount = Math.min(110, Math.max(45, Math.floor(window.innerWidth / 14)));
  snowFlakes = Array.from({ length: targetCount }, () =>
    createFlake(snowCanvas.width, snowCanvas.height, true)
  );
}

function stepSnow() {
  if (!snowCanvas || !snowCtx) {
    return;
  }

  snowCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);

  for (const flake of snowFlakes) {
    flake.y += flake.speedY;
    flake.x += flake.drift + Math.sin(flake.y * 0.015) * 0.25;

    if (flake.y > snowCanvas.height + 12) {
      Object.assign(flake, createFlake(snowCanvas.width, snowCanvas.height, false));
    }
    if (flake.x > snowCanvas.width + 12) {
      flake.x = -12;
    } else if (flake.x < -12) {
      flake.x = snowCanvas.width + 12;
    }

    snowCtx.beginPath();
    snowCtx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
    snowCtx.fillStyle = `rgba(255, 253, 249, ${flake.alpha})`;
    snowCtx.fill();
  }

  requestAnimationFrame(stepSnow);
}

function initSnow() {
  snowCanvas = document.getElementById("snow-canvas");
  if (!snowCanvas) {
    return;
  }
  snowCtx = snowCanvas.getContext("2d");
  resizeSnowCanvas();
  window.addEventListener("resize", resizeSnowCanvas);
  requestAnimationFrame(stepSnow);
}

function bindEvents() {
  const backdrop = document.getElementById("letter-backdrop");
  const closeBtn = document.getElementById("close-letter-btn");

  closeBtn.addEventListener("click", closeLetterModal);
  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) {
      closeLetterModal();
    }
  });
}

function initApp() {
  bindEvents();
  renderLetters();
  initSnow();
  initAudio();
  armAudioFallback();
  startAudio();
}

document.addEventListener("DOMContentLoaded", initApp);