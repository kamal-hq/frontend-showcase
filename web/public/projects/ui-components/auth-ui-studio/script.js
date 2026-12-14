const root = document.documentElement;
const authCard = document.getElementById('authCard');
const authToast = document.getElementById('authToast');

function showToast(msg) {
  authToast.textContent = msg;
}

document.querySelectorAll('.style-pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    root.setAttribute('data-style', btn.dataset.style || 'coral');
    document.querySelectorAll('.style-pill').forEach((b) => b.classList.toggle('active', b === btn));
    showToast(`Theme switched to ${btn.textContent}`);
  });
});

document.getElementById('toSignUp').addEventListener('click', () => {
  authCard.classList.add('right-panel-active');
});

document.getElementById('toSignIn').addEventListener('click', () => {
  authCard.classList.remove('right-panel-active');
});

document.querySelectorAll('.mobile-switch').forEach((btn) => {
  btn.addEventListener('click', () => {
    authCard.classList.toggle('right-panel-active', btn.dataset.target === 'signup');
  });
});

document.querySelectorAll('.eye-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const input = btn.previousElementSibling;
    const isHidden = input.type === 'password';
    input.type = isHidden ? 'text' : 'password';
    btn.innerHTML = isHidden ? '<i class="fa-regular fa-eye-slash"></i>' : '<i class="fa-regular fa-eye"></i>';
  });
});

document.querySelectorAll('.auth-form').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const email = form.querySelector('input[name="email"]').value.trim();
    showToast(`${form.dataset.mode} validated for ${email} (demo mode).`);
  });
});

document.querySelectorAll('.social-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    showToast(`${btn.getAttribute('aria-label')} clicked.`);
  });
});

document.getElementById('forgotTrigger').addEventListener('click', (event) => {
  event.preventDefault();
  showToast('Password reset link simulation sent!');
});
