const EXERCISES = {
  triangle: {
    title: '1. Looping a Triangle',
    prompt: 'Challenge: Write a loop that prints 7 console.log lines forming a # staircase from 1 to 7 hashes.',
    starter: `// Edit this code and click "Run Code"\nlet line = "";\nfor (let i = 0; i < 7; i++) {\n  line += "#";\n  console.log(line);\n}`,
    solution: `for (let line = "#"; line.length <= 7; line += "#") {\n  console.log(line);\n}`,
  },
  fizzbuzz: {
    title: '2. FizzBuzz',
    prompt: 'Challenge: Print numbers 1 to 30, substituting "Fizz" (÷3), "Buzz" (÷5), and "FizzBuzz" (both).',
    starter: `for (let n = 1; n <= 30; n++) {\n  let out = "";\n  if (n % 3 === 0) out += "Fizz";\n  if (n % 5 === 0) out += "Buzz";\n  console.log(out || n);\n}`,
    solution: `const list = Array.from({ length: 30 }, (_, i) => {\n  const n = i + 1;\n  if (n % 15 === 0) return "FizzBuzz";\n  if (n % 3 === 0) return "Fizz";\n  if (n % 5 === 0) return "Buzz";\n  return n;\n});\nconsole.log(list.join(" · "));`,
  },
  chessboard: {
    title: '3. Chessboard Grid',
    prompt: 'Challenge: Build an 8×8 string grid alternating spaces and # characters with newline breaks.',
    starter: `const size = 8;\nlet board = "";\nfor (let y = 0; y < size; y++) {\n  for (let x = 0; x < size; x++) {\n    board += (x + y) % 2 === 0 ? " " : "#";\n  }\n  board += "\\n";\n}\nconsole.log(board);`,
    solution: `function makeBoard(size = 8) {\n  return Array.from({ length: size }, (_, r) =>\n    Array.from({ length: size }, (_, c) => ((r + c) % 2 ? "#" : " ")).join("")\n  ).join("\\n");\n}\nconsole.log(makeBoard(8));`,
  },
  sandbox: {
    title: '4. Free JS Sandbox',
    prompt: 'Experiment freely with arrays, functions, async logic, or algorithms. Output appears live on the right.',
    starter: `const scores = [78, 92, 85, 64, 99, 88];\nconst average = scores.reduce((a, b) => a + b, 0) / scores.length;\nconst top = Math.max(...scores);\n\nconsole.log("Scores:", scores.join(", "));\nconsole.log("Average:", average.toFixed(1));\nconsole.log("Top Score:", top);`,
    solution: `function fibonacci(count) {\n  const seq = [0, 1];\n  for (let i = 2; i < count; i++) {\n    seq.push(seq[i - 1] + seq[i - 2]);\n  }\n  return seq;\n}\nconsole.log("Fibonacci (10):", fibonacci(10).join(", "));`,
  },
};

const STORAGE_KEY = 'eloquent_js_lab_snippets_v1';
let activeExKey = 'triangle';

const codeEditor = document.getElementById('codeEditor');
const consoleScreen = document.getElementById('consoleScreen');
const editorTitle = document.getElementById('editorTitle');
const exercisePrompt = document.getElementById('exercisePrompt');
const runMeta = document.getElementById('runMeta');
const historyList = document.getElementById('historyList');
const historyCount = document.getElementById('historyCount');

function formatArg(val) {
  if (typeof val === 'string') return val;
  if (val === undefined) return 'undefined';
  try {
    return JSON.stringify(val);
  } catch {
    return String(val);
  }
}

function appendLog(kind, text) {
  const row = document.createElement('div');
  row.className = `log-row ${kind}`;
  row.textContent = text;
  consoleScreen.appendChild(row);
}

function runCode() {
  consoleScreen.innerHTML = '';
  const code = codeEditor.value;
  const start = performance.now();
  let logCount = 0;

  const sandboxConsole = {
    log: (...args) => {
      logCount++;
      appendLog('log', args.map(formatArg).join(' '));
    },
    warn: (...args) => {
      logCount++;
      appendLog('warn', 'WARN: ' + args.map(formatArg).join(' '));
    },
    error: (...args) => {
      logCount++;
      appendLog('error', 'ERROR: ' + args.map(formatArg).join(' '));
    },
  };

  try {
    const fn = new Function('console', code);
    const returned = fn(sandboxConsole);
    if (returned !== undefined) {
      logCount++;
      appendLog('ret', `=> ${formatArg(returned)}`);
    }
    if (logCount === 0) {
      consoleScreen.innerHTML = '<div class="console-empty">Executed with no console output. Use console.log(...) to print values.</div>';
    }
    const elapsed = (performance.now() - start).toFixed(2);
    runMeta.textContent = `Ran in ${elapsed} ms`;
  } catch (err) {
    appendLog('error', err && err.message ? `${err.name}: ${err.message}` : String(err));
    runMeta.textContent = 'Runtime error';
  }
}

function selectExercise(key) {
  activeExKey = key;
  const ex = EXERCISES[key];
  document.querySelectorAll('.ex-tab').forEach((btn) => btn.classList.toggle('active', btn.dataset.ex === key));
  editorTitle.textContent = `${ex.title} — Editor`;
  exercisePrompt.textContent = ex.prompt;
  codeEditor.value = ex.starter;
  runCode();
}

function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

function renderHistory() {
  const items = loadHistory();
  historyCount.textContent = String(items.length);
  if (!items.length) {
    historyList.innerHTML = '<div class="console-empty">No saved snippets yet. Click "Save Snippet" to store your work.</div>';
    return;
  }
  historyList.innerHTML = '';
  items.forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'history-item';
    const preview = document.createElement('code');
    preview.textContent = item.code.slice(0, 140);
    const meta = document.createElement('div');
    meta.className = 'history-item-actions';
    meta.innerHTML = `<span>${item.label}</span>`;

    const actions = document.createElement('div');
    actions.style.display = 'flex';
    actions.style.gap = '6px';

    const loadBtn = document.createElement('button');
    loadBtn.type = 'button';
    loadBtn.className = 'btn-subtle';
    loadBtn.textContent = 'Load';
    loadBtn.addEventListener('click', () => {
      codeEditor.value = item.code;
      runCode();
    });

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'btn-subtle';
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', () => {
      const next = loadHistory().filter((_, i) => i !== index);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      renderHistory();
    });

    actions.append(loadBtn, delBtn);
    meta.appendChild(actions);
    card.append(preview, meta);
    historyList.appendChild(card);
  });
}

document.querySelectorAll('.ex-tab').forEach((btn) => {
  btn.addEventListener('click', () => selectExercise(btn.dataset.ex));
});

document.getElementById('runBtn').addEventListener('click', runCode);
document.getElementById('solutionBtn').addEventListener('click', () => {
  codeEditor.value = EXERCISES[activeExKey].solution;
  runCode();
});
document.getElementById('resetBtn').addEventListener('click', () => {
  codeEditor.value = EXERCISES[activeExKey].starter;
  runCode();
});
document.getElementById('clearConsoleBtn').addEventListener('click', () => {
  consoleScreen.innerHTML = '<div class="console-empty">Console cleared.</div>';
  runMeta.textContent = 'Cleared';
});
document.getElementById('saveSnippetBtn').addEventListener('click', () => {
  const list = loadHistory();
  list.unshift({ label: EXERCISES[activeExKey].title, code: codeEditor.value });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 12)));
  renderHistory();
  document.getElementById('historyDrawer').open = true;
});

// Tab indentation + Ctrl/Cmd+Enter run inside textarea
codeEditor.addEventListener('keydown', (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
    event.preventDefault();
    runCode();
    return;
  }
  if (event.key === 'Tab') {
    event.preventDefault();
    const s = codeEditor.selectionStart;
    const e = codeEditor.selectionEnd;
    codeEditor.value = codeEditor.value.slice(0, s) + '  ' + codeEditor.value.slice(e);
    codeEditor.selectionStart = codeEditor.selectionEnd = s + 2;
  }
});

// Top view switcher (Code Runner vs Visual Lab)
document.querySelectorAll('.view-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    const view = btn.dataset.view;
    document.querySelectorAll('.view-tab').forEach((b) => b.classList.toggle('active', b === btn));
    document.getElementById('editorView').hidden = view !== 'editor';
    document.getElementById('visualView').hidden = view !== 'visual';
  });
});

// Visual Lab interactive renderers
function renderTriangle() {
  const rows = Number(document.getElementById('triRange').value);
  document.getElementById('triLabel').textContent = `Height: ${rows}`;
  const out = [];
  for (let i = 1; i <= rows; i++) out.push('#'.repeat(i));
  document.getElementById('triOut').textContent = out.join('\n');
}

function renderFizzBuzz() {
  const max = Number(document.getElementById('fbRange').value);
  document.getElementById('fbLabel').textContent = `Limit: ${max}`;
  const container = document.getElementById('fbOut');
  container.innerHTML = '';
  for (let i = 1; i <= max; i++) {
    const span = document.createElement('span');
    let cls = 'fb-pill';
    let text = String(i);
    if (i % 15 === 0) {
      cls += ' fizzbuzz';
      text = 'FizzBuzz';
    } else if (i % 3 === 0) {
      cls += ' fizz';
      text = 'Fizz';
    } else if (i % 5 === 0) {
      cls += ' buzz';
      text = 'Buzz';
    }
    span.className = cls;
    span.textContent = text;
    container.appendChild(span);
  }
}

function renderChess() {
  const size = Number(document.getElementById('chessRange').value);
  document.getElementById('chessLabel').textContent = `${size} × ${size}`;
  let grid = '';
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      grid += (r + c) % 2 === 0 ? '□' : '■';
    }
    grid += '\n';
  }
  document.getElementById('chessOut').textContent = grid;
}

document.getElementById('triRange').addEventListener('input', renderTriangle);
document.getElementById('fbRange').addEventListener('input', renderFizzBuzz);
document.getElementById('chessRange').addEventListener('input', renderChess);

renderTriangle();
renderFizzBuzz();
renderChess();
renderHistory();
selectExercise('triangle');
