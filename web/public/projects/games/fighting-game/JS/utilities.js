function rectangularCollision({ rectangle1, rectangle2 }) {
  return (
    rectangle1.attackBox.position.x + rectangle1.attackBox.width >= rectangle2.position.x &&
    rectangle1.attackBox.position.x <= rectangle2.position.x + rectangle2.width &&
    rectangle1.attackBox.position.y + rectangle1.attackBox.height >= rectangle2.position.y &&
    rectangle1.attackBox.position.y <= rectangle2.position.y + rectangle2.height
  );
}

let timer = 60;
let timerId = null;

function determineWinner({ player, enemy }) {
  if (timerId) {
    clearTimeout(timerId);
    timerId = null;
  }
  const msgEl = document.getElementById('matchOverlay');
  const resultText = document.getElementById('matchResultText');
  if (!msgEl || !resultText) return;

  msgEl.style.display = 'flex';
  if (player.health === enemy.health) {
    resultText.textContent = 'Tie Match';
  } else if (player.health > enemy.health) {
    resultText.textContent = 'Samurai Mack Wins!';
  } else {
    resultText.textContent = enemy.isAi ? 'Kenji (AI) Wins!' : 'Kenji (P2) Wins!';
  }
}

function decreaseTimer({ player, enemy }) {
  if (player.health <= 0 || enemy.health <= 0) return;
  if (timer > 0) {
    timer--;
    const timerEl = document.getElementById('timerDisplay');
    if (timerEl) timerEl.textContent = String(timer);
    if (timer > 0) {
      timerId = setTimeout(() => decreaseTimer({ player, enemy }), 1000);
      return;
    }
  }
  determineWinner({ player, enemy });
}
