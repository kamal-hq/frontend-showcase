const diffButtons = document.querySelectorAll(".difficulty button");
const attemptsEl = document.getElementById("attempts");
const rangeLabelEl = document.getElementById("rangeLabel");
const bestScoreEl = document.getElementById("bestScore");
const heatLabelEl = document.getElementById("heatLabel");
const hintTextEl = document.getElementById("hintText");
const heatBarEl = document.getElementById("heatBar");
const guessForm = document.getElementById("guessForm");
const guessInput = document.getElementById("guessInput");
const submitBtn = document.getElementById("submitBtn");
const resetBtn = document.getElementById("resetBtn");
const historyEl = document.getElementById("history");

let maxNum = 100;
let secret = 0;
let attempts = 0;
let won = false;

function bestKey() {
  return `ng_best_${maxNum}`;
}

function renderBest() {
  const best = localStorage.getItem(bestKey());
  bestScoreEl.textContent = best ? `${best} tries` : "—";
}

function startNewGame(nextMax = maxNum) {
  maxNum = nextMax;
  secret = Math.floor(Math.random() * maxNum) + 1;
  attempts = 0;
  won = false;
  attemptsEl.textContent = "0";
  rangeLabelEl.textContent = `1 – ${maxNum}`;
  guessInput.min = "1";
  guessInput.max = String(maxNum);
  guessInput.value = "";
  guessInput.disabled = false;
  submitBtn.disabled = false;
  heatLabelEl.textContent = "READY TO PLAY";
  heatLabelEl.style.color = "#67d6ff";
  hintTextEl.textContent = `Pick a number between 1 and ${maxNum}`;
  heatBarEl.style.width = "0%";
  historyEl.innerHTML = "";
  renderBest();
  guessInput.focus();
}

diffButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    diffButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    startNewGame(Number(btn.dataset.max) || 100);
  });
});

resetBtn.addEventListener("click", () => startNewGame(maxNum));

guessForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (won) {
    startNewGame(maxNum);
    return;
  }

  const guess = Number.parseInt(guessInput.value, 10);
  if (Number.isNaN(guess) || guess < 1 || guess > maxNum) {
    hintTextEl.textContent = `Please enter a valid number (1–${maxNum})`;
    return;
  }

  attempts += 1;
  attemptsEl.textContent = String(attempts);
  guessInput.value = "";

  const chip = document.createElement("span");
  if (guess === secret) {
    won = true;
    heatBarEl.style.width = "100%";
    heatLabelEl.textContent = "LOCKED ON!";
    heatLabelEl.style.color = "#4ade80";
    hintTextEl.textContent = `Spot on! ${secret} solved in ${attempts} ${attempts === 1 ? "try" : "tries"}.`;
    chip.className = "chip win";
    chip.textContent = `✓ ${guess}`;
    historyEl.prepend(chip);

    const prevBest = Number(localStorage.getItem(bestKey()) || "9999");
    if (attempts < prevBest) {
      localStorage.setItem(bestKey(), String(attempts));
      renderBest();
    }
    submitBtn.disabled = true;
    guessInput.disabled = true;
    return;
  }

  const dist = Math.abs(secret - guess);
  const closeness = Math.max(8, Math.round((1 - dist / maxNum) * 100));
  heatBarEl.style.width = `${closeness}%`;

  const heat =
    dist <= Math.max(2, Math.floor(maxNum * 0.04))
      ? ["BURNING HOT", "#fb7185"]
      : dist <= Math.max(8, Math.floor(maxNum * 0.14))
        ? ["WARM", "#fbbf24"]
        : ["COOL", "#38bdf8"];

  heatLabelEl.textContent = heat[0];
  heatLabelEl.style.color = heat[1];

  if (guess < secret) {
    hintTextEl.textContent = `${guess} is too low — go Higher ↑`;
    chip.className = "chip low";
    chip.textContent = `↑ ${guess}`;
  } else {
    hintTextEl.textContent = `${guess} is too high — go Lower ↓`;
    chip.className = "chip high";
    chip.textContent = `↓ ${guess}`;
  }
  historyEl.prepend(chip);
  guessInput.focus();
});

startNewGame(100);
