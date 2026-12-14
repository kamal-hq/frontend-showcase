const canvas = document.getElementById('gameCanvas');
const c = canvas.getContext('2d');

canvas.width = 1024;
canvas.height = 576;

const gravity = 0.72;

const bgLayers = [
  new Sprite({
    position: { x: 0, y: 0 },
    imageSrc: './img/background/background_layer_1.png',
    fillWidth: canvas.width,
    fillHeight: canvas.height,
  }),
  new Sprite({
    position: { x: 0, y: 0 },
    imageSrc: './img/background/background_layer_2.png',
    fillWidth: canvas.width,
    fillHeight: canvas.height,
  }),
  new Sprite({
    position: { x: 0, y: 0 },
    imageSrc: './img/background/background_layer_3.png',
    fillWidth: canvas.width,
    fillHeight: canvas.height,
  }),
];

const shop = new Sprite({
  position: { x: 640, y: 128 },
  imageSrc: './img/decorations/shop_anim.png',
  scale: 2.75,
  framesMax: 6,
  framesHold: 7,
});

const player = new Fighter({
  position: { x: 200, y: 100 },
  velocity: { x: 0, y: 0 },
  imageSrc: './img/samurai/Idle.png',
  framesMax: 8,
  scale: 2.5,
  offset: { x: 215, y: 157 },
  nativeFacing: 1,
  facing: 1,
  attackBox: { width: 155, height: 56, yOffset: 44 },
  sprites: {
    idle: { imageSrc: './img/samurai/Idle.png', framesMax: 8 },
    run: { imageSrc: './img/samurai/Run.png', framesMax: 8 },
    jump: { imageSrc: './img/samurai/Jump.png', framesMax: 2 },
    fall: { imageSrc: './img/samurai/Fall.png', framesMax: 2 },
    attack1: { imageSrc: './img/samurai/Attack1.png', framesMax: 6 },
    attack2: { imageSrc: './img/samurai/Attack2.png', framesMax: 6 },
    takeHit: { imageSrc: './img/samurai/Take Hit.png', framesMax: 4 },
    death: { imageSrc: './img/samurai/Death.png', framesMax: 6 },
  },
});

const enemy = new Fighter({
  position: { x: 760, y: 100 },
  velocity: { x: 0, y: 0 },
  imageSrc: './img/kenji/Idle.png',
  framesMax: 4,
  scale: 2.5,
  offset: { x: 215, y: 171 },
  nativeFacing: -1,
  facing: -1,
  isAi: true,
  attackBox: { width: 150, height: 56, yOffset: 44 },
  sprites: {
    idle: { imageSrc: './img/kenji/Idle.png', framesMax: 4 },
    run: { imageSrc: './img/kenji/Run.png', framesMax: 8 },
    jump: { imageSrc: './img/kenji/Jump.png', framesMax: 2 },
    fall: { imageSrc: './img/kenji/Fall.png', framesMax: 2 },
    attack1: { imageSrc: './img/kenji/Attack1.png', framesMax: 4 },
    attack2: { imageSrc: './img/kenji/Attack2.png', framesMax: 4 },
    takeHit: { imageSrc: './img/kenji/Take hit.png', framesMax: 3 },
    death: { imageSrc: './img/kenji/Death.png', framesMax: 7 },
  },
});

const keys = {
  a: { pressed: false },
  d: { pressed: false },
  ArrowLeft: { pressed: false },
  ArrowRight: { pressed: false },
};

const sparks = [];
let shakeFrames = 0;
let matchEnded = false;
let aiThinkTick = 0;

function spawnSparks(x, y, color) {
  for (let i = 0; i < 14; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2 + Math.random() * 5;
    sparks.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.2,
      life: 16 + Math.random() * 10,
      maxLife: 26,
      color,
    });
  }
}

function updateHealthHud() {
  document.querySelector('.playerHealthBar').style.width = `${player.health}%`;
  document.querySelector('.enemyHealthBar').style.width = `${enemy.health}%`;
  document.getElementById('p1HpLabel').textContent = `${player.health} HP`;
  document.getElementById('p2HpLabel').textContent = `${enemy.health} HP`;
}

function restartMatch() {
  if (timerId) {
    clearTimeout(timerId);
    timerId = null;
  }
  timer = 60;
  matchEnded = false;
  shakeFrames = 0;
  sparks.length = 0;
  document.getElementById('timerDisplay').textContent = '60';
  document.getElementById('matchOverlay').style.display = 'none';
  player.reset();
  enemy.reset();
  updateHealthHud();
  decreaseTimer({ player, enemy });
}

function setMode(aiEnabled) {
  enemy.isAi = aiEnabled;
  document.getElementById('modeAiBtn').classList.toggle('active', aiEnabled);
  document.getElementById('mode2pBtn').classList.toggle('active', !aiEnabled);
  document.getElementById('p2Name').textContent = aiEnabled ? 'KENJI (AI)' : 'KENJI (P2)';
  document.getElementById('p2ControlsHint').innerHTML = aiEnabled
    ? '<b>P2 AI:</b> Switch to 2P Local to play ← / → · ↑ · ↓ / Enter'
    : '<b>P2:</b> ← / → Move · ↑ Jump · ↓ Light · Enter Heavy';
  restartMatch();
}

document.getElementById('modeAiBtn').addEventListener('click', () => setMode(true));
document.getElementById('mode2pBtn').addEventListener('click', () => setMode(false));
document.getElementById('rematchBtn').addEventListener('click', restartMatch);
document.getElementById('overlayRematchBtn').addEventListener('click', restartMatch);

function stepAi() {
  if (!enemy.isAi || enemy.dead || matchEnded) return;
  aiThinkTick++;

  const dx = player.position.x - enemy.position.x;
  const dist = Math.abs(dx);
  const inRange = dist < 152;

  // Move toward or space cleanly around P1
  if (dist > 142) {
    enemy.velocity.x = dx > 0 ? 4.4 : -4.4;
    enemy.switchSprite('run');
  } else if (dist < 62 && aiThinkTick % 30 < 12) {
    enemy.velocity.x = dx > 0 ? -3.2 : 3.2;
    enemy.switchSprite('run');
  } else {
    enemy.switchSprite('idle');
  }

  // Occasional defensive/aerial jump when P1 swings nearby
  if (player.isAttacking && dist < 175 && enemy.isGrounded && aiThinkTick % 9 === 0) {
    enemy.velocity.y = -17.5;
  }

  // Execute light or heavy strikes in range
  if (inRange && Math.abs(player.position.y - enemy.position.y) < 90 && enemy.attackCooldown === 0) {
    if (aiThinkTick % 7 === 0) {
      enemy.attack(aiThinkTick % 21 === 0 ? 'attack2' : 'attack1');
    }
  }
}

updateHealthHud();
decreaseTimer({ player, enemy });

function animate() {
  window.requestAnimationFrame(animate);
  c.imageSmoothingEnabled = false;

  c.save();
  if (shakeFrames > 0) {
    shakeFrames--;
    c.translate((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 6);
  }

  c.fillStyle = '#090b10';
  c.fillRect(0, 0, canvas.width, canvas.height);

  for (const layer of bgLayers) {
    layer.update();
  }
  shop.update();

  // Warm dusk atmospheric glaze
  c.fillStyle = 'rgba(18, 24, 38, 0.16)';
  c.fillRect(0, 0, canvas.width, canvas.height);

  // Dynamic facing toward opponent when grounded/idle
  if (!player.dead && !enemy.dead) {
    player.facing = enemy.position.x >= player.position.x ? 1 : -1;
    enemy.facing = player.position.x >= enemy.position.x ? 1 : -1;
  }

  player.velocity.x = 0;
  enemy.velocity.x = 0;

  if (!player.dead && !matchEnded) {
    if (keys.a.pressed && player.lastKey === 'a') {
      player.velocity.x = -5.2;
      player.switchSprite('run');
    } else if (keys.d.pressed && player.lastKey === 'd') {
      player.velocity.x = 5.2;
      player.switchSprite('run');
    } else {
      player.switchSprite('idle');
    }
  }
  if (player.velocity.y < 0) player.switchSprite('jump');
  else if (player.velocity.y > 0 && !player.isGrounded) player.switchSprite('fall');

  if (!enemy.dead && !matchEnded) {
    if (enemy.isAi) {
      stepAi();
    } else {
      if (keys.ArrowLeft.pressed && enemy.lastKey === 'ArrowLeft') {
        enemy.velocity.x = -5.2;
        enemy.switchSprite('run');
      } else if (keys.ArrowRight.pressed && enemy.lastKey === 'ArrowRight') {
        enemy.velocity.x = 5.2;
        enemy.switchSprite('run');
      } else {
        enemy.switchSprite('idle');
      }
    }
  }
  if (enemy.velocity.y < 0) enemy.switchSprite('jump');
  else if (enemy.velocity.y > 0 && !enemy.isGrounded) enemy.switchSprite('fall');

  player.update();
  enemy.update();

  // Player 1 attack collision
  if (
    !matchEnded &&
    rectangularCollision({ rectangle1: player, rectangle2: enemy }) &&
    player.isAttacking &&
    player.framesCurrent === player.hitFrame
  ) {
    const dmg = player.attackType === 'attack2' ? 22 : 14;
    enemy.takeHit(dmg);
    player.isAttacking = false;
    shakeFrames = player.attackType === 'attack2' ? 9 : 5;
    spawnSparks(enemy.position.x + enemy.width / 2, enemy.position.y + 45, '#38bdf8');
    updateHealthHud();
  }
  if (player.isAttacking && player.framesCurrent >= player.hitFrame) {
    player.isAttacking = false;
  }

  // Player 2 attack collision
  if (
    !matchEnded &&
    rectangularCollision({ rectangle1: enemy, rectangle2: player }) &&
    enemy.isAttacking &&
    enemy.framesCurrent === enemy.hitFrame
  ) {
    const dmg = enemy.attackType === 'attack2' ? 20 : 12;
    player.takeHit(dmg);
    enemy.isAttacking = false;
    shakeFrames = enemy.attackType === 'attack2' ? 9 : 5;
    spawnSparks(player.position.x + player.width / 2, player.position.y + 45, '#ff6b35');
    updateHealthHud();
  }
  if (enemy.isAttacking && enemy.framesCurrent >= enemy.hitFrame) {
    enemy.isAttacking = false;
  }

  // Render hit sparks
  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i];
    s.x += s.vx;
    s.y += s.vy;
    s.vy += 0.25;
    s.life--;
    c.globalAlpha = Math.max(0, s.life / s.maxLife);
    c.fillStyle = s.color;
    c.fillRect(s.x, s.y, 4, 4);
    if (s.life <= 0) sparks.splice(i, 1);
  }
  c.globalAlpha = 1;
  c.restore();

  if (!matchEnded && (enemy.health <= 0 || player.health <= 0)) {
    matchEnded = true;
    determineWinner({ player, enemy });
  }
}

animate();

window.addEventListener('keydown', (event) => {
  if (event.key === 'r' || event.key === 'R') {
    restartMatch();
    return;
  }
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(event.key)) {
    event.preventDefault();
  }
  if (matchEnded) return;

  if (!player.dead) {
    switch (event.key) {
      case 'd':
      case 'D':
        keys.d.pressed = true;
        player.lastKey = 'd';
        break;
      case 'a':
      case 'A':
        keys.a.pressed = true;
        player.lastKey = 'a';
        break;
      case 'w':
      case 'W':
        if (player.isGrounded) player.velocity.y = -18.5;
        break;
      case ' ':
        player.attack('attack1');
        break;
      case 's':
      case 'S':
        player.attack('attack2');
        break;
    }
  }

  if (!enemy.dead && !enemy.isAi) {
    switch (event.key) {
      case 'ArrowRight':
        keys.ArrowRight.pressed = true;
        enemy.lastKey = 'ArrowRight';
        break;
      case 'ArrowLeft':
        keys.ArrowLeft.pressed = true;
        enemy.lastKey = 'ArrowLeft';
        break;
      case 'ArrowUp':
        if (enemy.isGrounded) enemy.velocity.y = -18.5;
        break;
      case 'ArrowDown':
        enemy.attack('attack1');
        break;
      case 'Enter':
        enemy.attack('attack2');
        break;
    }
  }
});

window.addEventListener('keyup', (event) => {
  switch (event.key) {
    case 'd':
    case 'D':
      keys.d.pressed = false;
      break;
    case 'a':
    case 'A':
      keys.a.pressed = false;
      break;
    case 'ArrowRight':
      keys.ArrowRight.pressed = false;
      break;
    case 'ArrowLeft':
      keys.ArrowLeft.pressed = false;
      break;
  }
});
