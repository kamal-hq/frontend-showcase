const displayEl = document.getElementById('display');
const historyEl = document.getElementById('history');
let expression = '';
let justEvaluated = false;

function render() {
  displayEl.value = expression || '0';
}

function appendValue(val) {
  const ops = ['+', '-', '*', '/', '%'];
  if (justEvaluated && !ops.includes(val)) {
    expression = '';
  }
  justEvaluated = false;

  const lastChar = expression.slice(-1);
  if (ops.includes(val)) {
    if (!expression && val !== '-') return;
    if (ops.includes(lastChar)) {
      expression = expression.slice(0, -1) + val;
      render();
      return;
    }
  }

  if (val === '.') {
    const parts = expression.split(/[+\-*/%]/);
    if (parts[parts.length - 1].includes('.')) return;
    if (!parts[parts.length - 1]) expression += '0';
  }

  expression += val;
  render();
}

function clearDisplay() {
  expression = '';
  historyEl.innerHTML = '&nbsp;';
  justEvaluated = false;
  render();
}

function deleteLast() {
  if (justEvaluated) {
    clearDisplay();
    return;
  }
  expression = expression.slice(0, -1);
  render();
}

function safeEvaluate(expr) {
  const cleaned = expr.replace(/[+\-*/%]+$/, '');
  if (!cleaned) return '0';
  if (!/^[0-9+\-*/.%() ]+$/.test(cleaned)) {
    throw new Error('Invalid');
  }
  const result = Function('"use strict"; return (' + cleaned + ')')();
  if (!Number.isFinite(result)) throw new Error('Math error');
  return String(Math.round((result + Number.EPSILON) * 1e10) / 1e10);
}

function calculateResult() {
  if (!expression) return;
  try {
    const formatted = expression.replace(/\*/g, '×').replace(/\//g, '÷');
    const result = safeEvaluate(expression);
    historyEl.textContent = `${formatted} =`;
    expression = result;
    justEvaluated = true;
    render();
  } catch {
    historyEl.textContent = 'Invalid expression';
    expression = '';
    displayEl.value = 'Error';
    justEvaluated = true;
  }
}

document.querySelectorAll('.buttons button').forEach((btn) => {
  btn.addEventListener('click', () => {
    const { val, action } = btn.dataset;
    if (action === 'clear') clearDisplay();
    else if (action === 'delete') deleteLast();
    else if (action === 'equals') calculateResult();
    else if (val) appendValue(val);
  });
});

window.addEventListener('keydown', (event) => {
  const k = event.key;
  if (/^[0-9+\-*/.%]$/.test(k)) {
    event.preventDefault();
    appendValue(k);
  } else if (k === 'Enter' || k === '=') {
    event.preventDefault();
    calculateResult();
  } else if (k === 'Backspace') {
    event.preventDefault();
    deleteLast();
  } else if (k === 'Escape' || k === 'c' || k === 'C') {
    clearDisplay();
  }
});
