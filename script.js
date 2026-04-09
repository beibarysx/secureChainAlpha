// ── GRID CANVAS ──
const gridCanvas = document.getElementById("grid-canvas");
const gctx = gridCanvas.getContext("2d");
function drawGrid() {
  gridCanvas.width = window.innerWidth;
  gridCanvas.height = window.innerHeight;
  gctx.strokeStyle = "#0d3a5c";
  gctx.lineWidth = 0.5;
  const size = 60;
  for (let x = 0; x <= gridCanvas.width; x += size) {
    gctx.beginPath();
    gctx.moveTo(x, 0);
    gctx.lineTo(x, gridCanvas.height);
    gctx.stroke();
  }
  for (let y = 0; y <= gridCanvas.height; y += size) {
    gctx.beginPath();
    gctx.moveTo(0, y);
    gctx.lineTo(gridCanvas.width, y);
    gctx.stroke();
  }
}
drawGrid();
window.addEventListener("resize", drawGrid);

// ── THREAT COUNTER ANIMATION ──
let count = 0;
const target = 148372;
const el = document.getElementById("threats-blocked");
const step = Math.ceil(target / 80);
const ticker = setInterval(() => {
  count = Math.min(count + step, target);
  el.textContent = count.toLocaleString();
  if (count >= target) clearInterval(ticker);
}, 18);

// ── THREAT MAP CANVAS ──
const tc = document.getElementById("threat-canvas");
const tctx = tc.getContext("2d");
let nodes = [],
  pulses = [];

function resizeTc() {
  tc.width = tc.offsetWidth * window.devicePixelRatio;
  tc.height = tc.offsetHeight * window.devicePixelRatio;
  tctx.scale(window.devicePixelRatio, window.devicePixelRatio);
  initNodes();
}

function initNodes() {
  nodes = [];
  const W = tc.offsetWidth,
    H = tc.offsetHeight;
  for (let i = 0; i < 18; i++) {
    nodes.push({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() > 0.8 ? 5 : 3,
    });
  }
}

function drawThreatMap() {
  const W = tc.offsetWidth,
    H = tc.offsetHeight;
  tctx.clearRect(0, 0, W, H);
  tctx.fillStyle = "#050d14";
  tctx.fillRect(0, 0, W, H);

  // edges
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
      if (d < 120) {
        tctx.strokeStyle = `rgba(13,58,92,${1 - d / 120})`;
        tctx.lineWidth = 0.8;
        tctx.beginPath();
        tctx.moveTo(nodes[i].x, nodes[i].y);
        tctx.lineTo(nodes[j].x, nodes[j].y);
        tctx.stroke();
      }
    }
  }

  // pulses
  pulses = pulses.filter((p) => p.r < p.maxR);
  pulses.forEach((p) => {
    p.r += 1.5;
    tctx.beginPath();
    tctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    tctx.strokeStyle = `rgba(${p.c},${1 - p.r / p.maxR})`;
    tctx.lineWidth = 1;
    tctx.stroke();
  });

  // nodes
  nodes.forEach((n) => {
    n.x += n.vx;
    n.y += n.vy;
    if (n.x < 0 || n.x > W) n.vx *= -1;
    if (n.y < 0 || n.y > H) n.vy *= -1;
    tctx.beginPath();
    tctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
    tctx.fillStyle = n.r > 4 ? "#ff3d00" : "#00e5ff";
    tctx.fill();
  });

  requestAnimationFrame(drawThreatMap);
}

resizeTc();
drawThreatMap();

setInterval(() => {
  const n = nodes[Math.floor(Math.random() * nodes.length)];
  pulses.push({
    x: n.x,
    y: n.y,
    r: 0,
    maxR: 40 + Math.random() * 30,
    c: Math.random() > 0.3 ? "0,229,255" : "255,61,0",
  });
}, 600);

// ── LIVE TERMINAL ──
const events = [
  {
    delay: 800,
    html: '<span class="t-warn">⚠ ALERT brute-force detected — 185.220.101.x</span>',
  },
  {
    delay: 1600,
    html: '<span class="t-ok">✓ IP blocked — ruleset updated</span>',
  },
  {
    delay: 2600,
    html: '<span class="t-info">ℹ Scanning port sweep — origin AS64496</span>',
  },
  {
    delay: 3400,
    html: '<span class="t-ok">✓ Honeypot engaged — attacker fingerprinted</span>',
  },
  {
    delay: 4600,
    html: '<span class="t-warn">⚠ Phishing domain detected: secure-nexcore-login[.]com</span>',
  },
  {
    delay: 5400,
    html: '<span class="t-ok">✓ Domain takedown initiated via registrar</span>',
  },
  {
    delay: 6800,
    html: '<span class="t-info">ℹ CVE-2025-4891 exploit attempt blocked — endpoint 10.4.22.7</span>',
  },
  {
    delay: 7600,
    html: '<span class="t-ok">✓ Patch status: ██████████ 100% of fleet</span>',
  },
  {
    delay: 9000,
    html: '<span class="t-prompt">sc@soc:~$ </span><span class="t-cmd">_</span><span class="cursor"></span>',
  },
];

const output = document.getElementById("terminal-output");
events.forEach((e) => {
  setTimeout(() => {
    const line = document.createElement("span");
    line.className = "terminal-line";
    line.innerHTML = e.html;
    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
  }, e.delay);
});

// ── SCROLL REVEALS ──
const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("visible");
    });
  },
  { threshold: 0.1 },
);
reveals.forEach((r) => observer.observe(r));
// ── AUTH SYSTEM ──
const authModal = document.getElementById("auth-modal");
const accountBtn = document.getElementById("account-btn");
const closeModal = document.getElementById("close-modal");
const tabLogin = document.getElementById("tab-login");
const tabRegister = document.getElementById("tab-register");
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const authMessage = document.getElementById("auth-message");

let currentUser = null;

// Open modal
accountBtn.addEventListener("click", () => {
  if (currentUser) {
    if (confirm(`Logged in as ${currentUser.name}. Logout?`)) {
      logout();
    }
    return;
  }
  authModal.style.display = "flex";
  showLogin();
});

// Close modal
closeModal.addEventListener("click", () => {
  authModal.style.display = "none";
  authMessage.textContent = "";
});

// Tab switching
tabLogin.addEventListener("click", showLogin);
tabRegister.addEventListener("click", showRegister);

function showLogin() {
  tabLogin.classList.add("active");
  tabRegister.classList.remove("active");
  loginForm.classList.add("active");
  registerForm.classList.remove("active");
}

function showRegister() {
  tabRegister.classList.add("active");
  tabLogin.classList.remove("active");
  registerForm.classList.add("active");
  loginForm.classList.remove("active");
}

// Fake login
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("login-email").value;

  authMessage.style.color = "var(--acid)";
  authMessage.textContent = "✓ AUTHENTICATING...";

  setTimeout(() => {
    currentUser = {
      name: email.split("@")[0].toUpperCase(),
      email: email,
    };
    updateAccountButton();
    authModal.style.display = "none";
    authMessage.textContent = "";
    showNotification(`Welcome back, ${currentUser.name}`);
  }, 1200);
});

// Fake registration
registerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("reg-name").value;
  const email = document.getElementById("reg-email").value;
  const pass = document.getElementById("reg-password").value;
  const confirm = document.getElementById("reg-confirm").value;

  if (pass !== confirm) {
    authMessage.style.color = "var(--warn)";
    authMessage.textContent = "Passwords do not match";
    return;
  }

  authMessage.style.color = "var(--acid)";
  authMessage.textContent = "✓ CREATING SECURE ACCOUNT...";

  setTimeout(() => {
    currentUser = { name: name.split(" ")[0].toUpperCase(), email };
    updateAccountButton();
    authModal.style.display = "none";
    showNotification(
      `Account created successfully. Welcome, ${currentUser.name}!`,
    );
  }, 1500);
});

function updateAccountButton() {
  document.getElementById("account-text").textContent = currentUser.name;
  accountBtn.style.background = "rgba(57, 255, 20, 0.1)";
  accountBtn.style.borderColor = "var(--acid)";
  accountBtn.style.color = "var(--acid)";
}

function logout() {
  currentUser = null;
  document.getElementById("account-text").textContent = "ACCOUNT";
  accountBtn.style.background = "transparent";
  accountBtn.style.borderColor = "var(--accent)";
  accountBtn.style.color = "var(--accent)";
  showNotification("Logged out successfully");
}

function showNotification(text) {
  const notif = document.createElement("div");
  notif.style.position = "fixed";
  notif.style.bottom = "30px";
  notif.style.left = "50%";
  notif.style.transform = "translateX(-50%)";
  notif.style.background = "var(--panel)";
  notif.style.border = "1px solid var(--accent)";
  notif.style.color = "var(--accent)";
  notif.style.padding = "12px 28px";
  notif.style.fontFamily = "var(--mono)";
  notif.style.fontSize = "13px";
  notif.style.zIndex = "2000";
  notif.style.borderRadius = "0";
  notif.textContent = text;
  document.body.appendChild(notif);

  setTimeout(() => {
    notif.style.transition = "opacity 0.6s";
    notif.style.opacity = "0";
    setTimeout(() => notif.remove(), 600);
  }, 2800);
}
