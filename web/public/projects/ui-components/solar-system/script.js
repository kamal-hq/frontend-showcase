const CELESTIAL_BODIES = [
  {
    id: 'sun',
    name: 'The Sun',
    type: 'YELLOW DWARF STAR',
    color: '#fbbf24',
    orbitRadius: 0,
    size: 68,
    periodDays: 0,
    distance: '0 AU',
    periodLabel: '230M yr (Galactic)',
    diameter: '1,392,700 km',
    moons: '8 Planets',
    fact: "G-type main-sequence star containing 99.86% of the Solar System's known mass.",
  },
  {
    id: 'mercury',
    name: 'Mercury',
    type: 'TERRESTRIAL',
    color: '#b59e88',
    orbitRatio: 0.145,
    size: 11,
    speed: 1.6,
    angle: 0.4,
    distance: '0.39 AU',
    periodLabel: '88 days',
    diameter: '4,879 km',
    moons: '0',
    fact: 'Smallest planet and closest to the Sun with extreme day-to-night temperature swings.',
  },
  {
    id: 'venus',
    name: 'Venus',
    type: 'TERRESTRIAL',
    color: '#e6b86a',
    orbitRatio: 0.205,
    size: 16,
    speed: 1.15,
    angle: 2.1,
    distance: '0.72 AU',
    periodLabel: '225 days',
    diameter: '12,104 km',
    moons: '0',
    fact: 'Spins backwards relative to most planets beneath a dense runaway greenhouse atmosphere.',
  },
  {
    id: 'earth',
    name: 'Earth',
    type: 'TERRESTRIAL',
    color: '#38bdf8',
    orbitRatio: 0.275,
    size: 22,
    speed: 0.85,
    angle: 4.1,
    distance: '1.00 AU',
    periodLabel: '365.25 days',
    diameter: '12,742 km',
    moons: '1 (Luna)',
    fact: 'Our home world — the only known planet with liquid surface oceans and active plate tectonics.',
  },
  {
    id: 'mars',
    name: 'Mars',
    type: 'TERRESTRIAL',
    color: '#dc5c3b',
    orbitRatio: 0.35,
    size: 15,
    speed: 0.62,
    angle: 1.1,
    distance: '1.52 AU',
    periodLabel: '687 days',
    diameter: '6,779 km',
    moons: '2',
    fact: 'Home to Olympus Mons, the tallest volcano in the Solar System, and ancient dry river valleys.',
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    type: 'GAS GIANT',
    color: '#d99663',
    orbitRatio: 0.51,
    size: 36,
    speed: 0.34,
    angle: 5.3,
    distance: '5.20 AU',
    periodLabel: '11.9 years',
    diameter: '139,820 km',
    moons: '95',
    fact: 'Largest planet in our system; its Great Red Spot is a storm wider than Earth.',
  },
  {
    id: 'saturn',
    name: 'Saturn',
    type: 'GAS GIANT',
    color: '#e5c687',
    orbitRatio: 0.66,
    size: 30,
    speed: 0.24,
    angle: 2.8,
    distance: '9.58 AU',
    periodLabel: '29.5 years',
    diameter: '116,460 km',
    moons: '146',
    hasRings: 'saturn',
    fact: 'Adorned with an icy ring system spanning over 280,000 km while less dense than water.',
  },
  {
    id: 'uranus',
    name: 'Uranus',
    type: 'ICE GIANT',
    color: '#7ee8fa',
    orbitRatio: 0.8,
    size: 22,
    speed: 0.16,
    angle: 0.85,
    distance: '19.2 AU',
    periodLabel: '84 years',
    diameter: '50,724 km',
    moons: '28',
    hasRings: 'uranus',
    fact: 'Rotates sideways at a 98-degree axial tilt inside a cold methane-tinted atmosphere.',
  },
  {
    id: 'neptune',
    name: 'Neptune',
    type: 'ICE GIANT',
    color: '#4f7cff',
    orbitRatio: 0.93,
    size: 21,
    speed: 0.12,
    angle: 3.9,
    distance: '30.1 AU',
    periodLabel: '165 years',
    diameter: '49,244 km',
    moons: '16',
    fact: 'Farthest known major planet, swept by supersonic winds exceeding 2,000 km/h.',
  },
];

const stageEl = document.getElementById('solarStage');
const dockEl = document.getElementById('planetDock');
const inspectorCard = document.getElementById('inspectorCard');
const playPauseBtn = document.getElementById('playPauseBtn');
const speedSlider = document.getElementById('speedSlider');
const speedLabel = document.getElementById('speedLabel');
const toggleOrbitsBtn = document.getElementById('toggleOrbitsBtn');
const toggleLabelsBtn = document.getElementById('toggleLabelsBtn');
const asteroidBelt = document.getElementById('asteroidBelt');
const starCanvas = document.getElementById('starfield');
const starCtx = starCanvas.getContext('2d');

let playing = true;
let speedMultiplier = 1;
let selectedId = 'earth';
let moonAngle = 0;

// Starfield background
const stars = Array.from({ length: 180 }, () => ({
  x: Math.random(),
  y: Math.random(),
  r: 0.6 + Math.random() * 1.5,
  phase: Math.random() * Math.PI * 2,
  speed: 0.6 + Math.random() * 1.5,
}));

function resizeStars() {
  starCanvas.width = window.innerWidth;
  starCanvas.height = window.innerHeight;
}
resizeStars();
window.addEventListener('resize', resizeStars);

// Build planet DOM nodes, orbits, and dock pills
const planetNodes = new Map();
const orbitNodes = new Map();
const dockPills = new Map();

const moonNode = document.createElement('div');
moonNode.className = 'moon-node';
stageEl.appendChild(moonNode);

function selectBody(id) {
  selectedId = id;
  const info = CELESTIAL_BODIES.find((b) => b.id === id);
  if (!info) return;

  inspectorCard.classList.remove('hidden');
  document.getElementById('insType').textContent = info.type;
  document.getElementById('insName').textContent = info.name;
  document.getElementById('insFact').textContent = info.fact;
  document.getElementById('insDist').textContent = info.distance;
  document.getElementById('insPeriod').textContent = info.periodLabel;
  document.getElementById('insDiameter').textContent = info.diameter;
  document.getElementById('insMoons').textContent = info.moons;

  for (const [key, node] of planetNodes) {
    node.classList.toggle('selected', key === id);
  }
  for (const [key, ring] of orbitNodes) {
    ring.classList.toggle('selected', key === id);
  }
  for (const [key, pill] of dockPills) {
    pill.classList.toggle('active', key === id);
  }
}

for (const body of CELESTIAL_BODIES) {
  const pill = document.createElement('button');
  pill.type = 'button';
  pill.className = 'dock-pill';
  pill.innerHTML = `<span style="background:${body.color}"></span>${body.name}`;
  pill.addEventListener('click', () => selectBody(body.id));
  dockEl.appendChild(pill);
  dockPills.set(body.id, pill);

  if (body.id === 'sun') continue;

  const orbit = document.createElement('div');
  orbit.className = 'orbit-ring';
  stageEl.appendChild(orbit);
  orbitNodes.set(body.id, orbit);

  const node = document.createElement('div');
  node.className = `planet-node ${body.id}`;
  node.style.width = `${body.size}px`;
  node.style.height = `${body.size}px`;

  const sphere = document.createElement('div');
  sphere.className = 'planet-body';
  if (body.id !== 'earth' && body.id !== 'jupiter') {
    sphere.style.background = `radial-gradient(circle at 32% 32%, #ffffff55 0%, ${body.color} 55%, #090d16 100%)`;
    sphere.style.boxShadow = `0 0 12px ${body.color}55`;
  }
  node.appendChild(sphere);

  if (body.hasRings === 'saturn') {
    const ring = document.createElement('div');
    ring.className = 'saturn-ring';
    node.appendChild(ring);
  } else if (body.hasRings === 'uranus') {
    const ring = document.createElement('div');
    ring.className = 'uranus-ring';
    node.appendChild(ring);
  }

  const label = document.createElement('span');
  label.className = 'planet-label';
  label.textContent = body.name;
  node.appendChild(label);

  node.addEventListener('click', () => selectBody(body.id));
  stageEl.appendChild(node);
  planetNodes.set(body.id, node);
}

document.getElementById('sunNode').addEventListener('click', () => selectBody('sun'));
document.getElementById('closeInspector').addEventListener('click', () => {
  inspectorCard.classList.add('hidden');
});

playPauseBtn.addEventListener('click', () => {
  playing = !playing;
  playPauseBtn.textContent = playing ? 'Pause' : 'Play';
});

speedSlider.addEventListener('input', (event) => {
  speedMultiplier = Number(event.target.value);
  speedLabel.textContent = `${speedMultiplier.toFixed(1)}x`;
});

toggleOrbitsBtn.addEventListener('click', () => {
  const hidden = stageEl.classList.toggle('hide-orbits');
  toggleOrbitsBtn.classList.toggle('active', !hidden);
});

toggleLabelsBtn.addEventListener('click', () => {
  const hidden = stageEl.classList.toggle('hide-labels');
  toggleLabelsBtn.classList.toggle('active', !hidden);
});

selectBody('earth');

let lastTs = performance.now();
function tick(now) {
  const dt = Math.min(0.05, (now - lastTs) / 1000);
  lastTs = now;
  const t = now * 0.001;

  // Draw twinkling stars
  starCtx.clearRect(0, 0, starCanvas.width, starCanvas.height);
  for (const star of stars) {
    const alpha = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * star.speed + star.phase));
    starCtx.fillStyle = `rgba(226, 238, 255, ${alpha.toFixed(2)})`;
    starCtx.beginPath();
    starCtx.arc(star.x * starCanvas.width, star.y * starCanvas.height, star.r, 0, Math.PI * 2);
    starCtx.fill();
  }

  const stageSize = stageEl.clientWidth || 640;
  const half = stageSize / 2;

  asteroidBelt.style.width = `${stageSize * 0.425}px`;
  asteroidBelt.style.height = `${stageSize * 0.425}px`;

  if (playing) {
    moonAngle += dt * 3.4 * speedMultiplier;
  }

  for (const body of CELESTIAL_BODIES) {
    if (body.id === 'sun') continue;
    if (playing) {
      body.angle += dt * body.speed * speedMultiplier;
    }

    const r = half * body.orbitRatio;
    const x = half + Math.cos(body.angle) * r;
    const y = half + Math.sin(body.angle) * r;

    const orbit = orbitNodes.get(body.id);
    if (orbit) {
      orbit.style.width = `${r * 2}px`;
      orbit.style.height = `${r * 2}px`;
    }

    const node = planetNodes.get(body.id);
    if (node) {
      node.style.left = `${x}px`;
      node.style.top = `${y}px`;
    }

    if (body.id === 'earth') {
      const moonR = Math.max(18, stageSize * 0.032);
      moonNode.style.left = `${x + Math.cos(moonAngle) * moonR}px`;
      moonNode.style.top = `${y + Math.sin(moonAngle) * moonR}px`;
    }
  }

  window.requestAnimationFrame(tick);
}

window.requestAnimationFrame(tick);
