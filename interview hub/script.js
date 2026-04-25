// Eye toggle
  const eyeBtn = document.getElementById('eyeBtn');
  const pwdInput = document.getElementById('password');
  const eyeIcon = document.getElementById('eyeIcon');
  let visible = false;
  eyeBtn.addEventListener('click', () => {
    visible = !visible;
    pwdInput.type = visible ? 'text' : 'password';
    eyeIcon.innerHTML = visible
      ? '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>'
      : '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';
  });

  // Toast
  let toastTimer;
  function showToast(msg, type='error') {
    const t = document.getElementById('toast');
    const m = document.getElementById('toastMsg');
    const i = document.getElementById('toastIcon');
    t.className = 'toast ' + type;
    m.textContent = msg;
    i.textContent = type === 'error' ? '⚠️' : '✅';
    clearTimeout(toastTimer);
    requestAnimationFrame(() => t.classList.add('show'));
    toastTimer = setTimeout(() => t.classList.remove('show'), 3500);
  }

  // Form submit
  document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const pass = document.getElementById('password').value;

    if (!email || !pass) { showToast('Please fill in all fields.', 'error'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast('Enter a valid email address.', 'error'); return; }

    const btn = document.getElementById('loginBtn');
    const bar = document.getElementById('progress');
    btn.classList.add('loading'); btn.disabled = true;
    bar.style.width = '70%';

    setTimeout(() => {
      bar.style.width = '100%';
      setTimeout(() => {
        btn.classList.remove('loading'); btn.disabled = false;
        bar.style.width = '0%';
        showToast('Login successful! Redirecting…', 'success');
        /* → redirect to dashboard here */
      }, 400);
    }, 2000);
  });

  // Input shake
  const style = document.createElement('style');
  style.textContent = '@keyframes shake { 0%,100%{transform:translateX(0)} 20%,60%{transform:translateX(-5px)} 40%,80%{transform:translateX(5px)} }';
  document.head.appendChild(style);
  document.querySelectorAll('input[type="email"], input[type="password"]').forEach(inp => {
    inp.addEventListener('blur', function() {
      if (!this.value) { this.style.animation = 'none'; this.getBoundingClientRect(); this.style.animation = 'shake 0.4s ease'; }
    });
  });