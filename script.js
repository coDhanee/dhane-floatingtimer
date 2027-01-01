const STORAGE_KEY = "dhane-stopwatch";

let ms = 0;
let interval = null;
let isRunning = false;

const pipBtn = document.getElementById("pipBtn");
const box = document.querySelector("div");
const timerText = document.getElementById("t");

function saveState() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      ms,
      isRunning,
      lastUpdated: Date.now(),
    })
  );
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    updateLayar();
    return;
  }

  try {
    const state = JSON.parse(raw);
    ms = Number(state.ms) || 0;
    isRunning = Boolean(state.isRunning);

    if (isRunning && state.lastUpdated) {
      const elapsedRealMs = Math.max(0, Date.now() - Number(state.lastUpdated));
      const addedTicks = Math.floor(elapsedRealMs / 10);
      ms += addedTicks;
    }

    updateLayar();

    if (isRunning) {
      isRunning = false;
      start();
    }
  } catch (e) {
    console.log("Gagal memuat state:", e);
    updateLayar();
  }
}

function updateLayar() {
  const j = String(Math.floor(ms / 360000)).padStart(2, "0");
  const m = String(Math.floor((ms % 360000) / 6000)).padStart(2, "0");
  const d = String(Math.floor((ms % 6000) / 100)).padStart(2, "0");
  const mss = String(Math.floor(ms % 100)).padStart(2, "0");

  timerText.textContent = `${j}:${m}:${d},${mss}`;
}

function start() {
  if (interval) return;
  isRunning = true;
  saveState();

  interval = setInterval(() => {
    ms++;
    updateLayar();
  }, 10);
}

function jeda() {
  clearInterval(interval);
  interval = null;
  isRunning = false;
  saveState();
}

function reset() {
  ms = 0;
  jeda();
  updateLayar();
  localStorage.removeItem(STORAGE_KEY);
}

pipBtn.addEventListener("click", async () => {
  const pipWindow = await documentPictureInPicture.requestWindow({
    width: 260,
    height: 130,
  });

  [...document.styleSheets].forEach((styleSheets) => {
    try {
      const cssRules = [...styleSheets.cssRules]
        .map((rule) => rule.cssText)
        .join("");
      const style = document.createElement("style");
      style.textContent = cssRules;
      pipWindow.document.head.appendChild(style);
    } catch (e) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = styleSheets.href;
      console.log("error", e);
      pipWindow.document.head.appendChild(link);
    }
  });

  pipWindow.start = start;
  pipWindow.jeda = jeda;
  pipWindow.reset = reset;

  pipWindow.document.body.style.margin = "0";
  pipWindow.document.body.style.display = "flex";
  pipWindow.document.body.style.justifyContent = "center";
  pipWindow.document.body.style.alignItems = "center";
  pipWindow.document.body.style.height = "100vh";

  pipWindow.document.body.append(box);
  pipBtn.style.display = "none";

  pipWindow.addEventListener("pagehide", () => {
    document.body.append(box);
    pipBtn.style.display = "inline-block";
  });
});

window.addEventListener("beforeunload", saveState);

loadState();