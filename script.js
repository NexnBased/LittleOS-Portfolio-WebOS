const apps = {
  welcome: {
    title: "Welcome",
    icon: "👋",
    width: 450,
    height: 210,
    render: () => `
      <div class="hero">
        <h1>Hi, I'm Nexn</h1>
        <p class="muted" style="margin:0">17 · learning GoLang</p>
      </div>
      <p>Started coding in 2021. Mostly I make JavaScript projects.</p>
      <p>Right now I'm learning <b>GoLang</b> and a lil bit of <b>Java</b>.</p>
    `,
  },

  projects: {
    title: "Projects",
    icon: "📁",
    width: 560,
    height: 420,
    render: () => `
      <h1>Projects</h1>
      <div class="project-list">
        <div class="project">
          <div class="project-icon">🖥️</div>
          <div>
            <h3>NexOS</h3>
            <p>A whole desktop in the web. With a working filesystem and many apps.</p>
            <div class="tags"><span>TailwindCSS</span><span>Typescript</span><span>React</span></div>
          </div>
        </div>
        <div class="project">
          <div class="project-icon">🌐</div>
          <div>
            <h3>GoFetch</h3>
            <p>A CLI downloader made in GoLang, support torrents and any file</p>
            <div class="tags"><span>Go</span></div>
          </div>
        </div>
        <a href="https://gitlab.com/users/NexnBased/projects">View All GitLab Projects</a>
        <a href="https://github.com/NexnBased?tab=repositories">View All GitHub Projects</a>
      </div>
    `,
  },

  skills: {
    title: "Skills",
    icon: "⚡",
    width: 460,
    height: 450,
    render: () => `
      <h1>Skills</h1>
      <div class="skills">
        <div class="skill">
          <div class="skill-top">
            <span>HTML &amp; CSS</span>
            <span>Completed</span>
          </div>
          <div class="skill-bar">
            <div style="width: 100%"></div>
          </div>
        </div>
        <div class="skill">
          <div class="skill-top">
            <span>JavaScript</span>
            <span>Almost completed</span>
          </div>
            <div class="skill-bar">
            <div style="width: 90%"></div>
          </div>
        </div>
        <div class="skill">
          <div class="skill-top">
            <span>Python</span>
            <span>learning</span>
          </div>
            <div class="skill-bar">
              <div style="width: 45%"></div>
            </div>
          </div>
        </div>
        <div class="skill">
          <div class="skill-top"><span>Git</span><span>learning</span></div>
          <div class="skill-bar"><div style="width: 60%"></div></div>
        </div>
        <div class="skill">
          <div class="skill-top"><span>Rust</span><span>learning</span></div>
          <div class="skill-bar"><div style="width: 10%"></div></div>
        </div>
        <div class="skill">
          <div class="skill-top"><span>GoLang</span><span>learning</span></div>
          <div class="skill-bar"><div style="width: 35%"></div></div>
        </div>
        <div class="skill">
          <div class="skill-top"><span>Lua</span><span>learning</span></div>
          <div class="skill-bar"><div style="width: 60%"></div></div>
        </div>
      </div>
    `,
  },

  contact: {
    title: "Contact",
    icon: "✉️",
    width: 420,
    height: 290,
    render: () => `
      <h1>Contact</h1>
      <div class="contact-list">
        <a class="contact" href="mailto:nexn1000@proton.me">
          <div><small>Email</small><b>nexn1000@proton.me</b></div>
        </a>
        <a class="contact" target="_blank" href="https://github.com/NexnBased">
          <div><small>GitHub</small><b>@NexnBased</b></div>
        </a>
      </div>
    `,
  },

  settings: {
    title: "Settings",
    icon: "⚙️",
    width: 440,
    height: 200,
    render: () => `
      <h1>Settings</h1>
      <div class="wp-grid">
        ${["original", "sunset", "dusk", "ocean"]
          .map(
            (w) =>
              `<button class="wp-opt${(document.body.dataset.wp || "original") === w ? " active" : ""}" data-wp="${w}"></button>`,
          )
          .join("")}
      </div>
    `,
    after: (root) => {
      root.querySelectorAll(".wp-opt").forEach((btn) => {
        btn.addEventListener("click", () => {
          const w = btn.dataset.wp;
          document.body.dataset.wp = w;
          localStorage.setItem("wp", w);
          root
            .querySelectorAll(".wp-opt")
            .forEach((b) => b.classList.toggle("active", b === btn));
        });
      });
    },
  },
};

const savedWp = localStorage.getItem("wp");
if (savedWp) document.body.dataset.wp = savedWp;

let zTop = 100;
const open = new Map();

const $ = (id) => document.getElementById(id);
const dockEl = $("dock");
const winLayer = $("windows");
const appNameEl = $("appName");
const clockEl = $("clock");

Object.entries(apps).forEach(([id, app]) => {
  const btn = document.createElement("button");
  btn.className = "dock-app";
  btn.dataset.app = id;
  btn.title = app.title;
  btn.textContent = app.icon;
  btn.addEventListener("click", () => {
    const entry = open.get(id);
    if (!entry) return openApp(id);
    focusApp(id);
  });
  dockEl.appendChild(btn);
});

function openApp(id) {
  const app = apps[id];
  if (!app) return;

  const win = document.createElement("div");
  win.className = "window";
  win.dataset.app = id;

  const w = Math.min(app.width, window.innerWidth - 40);
  const h = Math.min(app.height, window.innerHeight - 130);
  const left = Math.max(
    20,
    (window.innerWidth - w) / 2 + (Math.random() - 0.5) * 80,
  );
  const top = Math.max(
    40,
    (window.innerHeight - h) / 2 + (Math.random() - 0.5) * 60,
  );

  win.style.width = w + "px";
  win.style.height = h + "px";
  win.style.left = left + "px";
  win.style.top = top + "px";

  win.innerHTML = `
    <div class="titlebar">
      <div class="traffic">
        <button class="tl close" aria-label="Close"></button>
      </div>
      <div class="window-title">${app.title}</div>
    </div>
    <div class="window-body"></div>
    <div class="rz n"></div><div class="rz s"></div>
    <div class="rz e"></div><div class="rz w"></div>
    <div class="rz ne"></div><div class="rz nw"></div>
    <div class="rz se"></div><div class="rz sw"></div>
  `;

  const body = win.querySelector(".window-body");
  body.innerHTML = app.render();
  if (app.after) app.after(body, win);

  winLayer.appendChild(win);

  open.set(id, {
    el: win,
    prevRect: null,
    title: app.title,
  });

  win.querySelector(".tl.close").addEventListener("click", (e) => {
    e.stopPropagation();
    closeApp(id);
  });
  win.addEventListener("pointerdown", (e) => {
    if (!e.target.closest(".traffic")) focusApp(id);
  });

  makeDraggable(win);
  makeResizable(win, id);

  focusApp(id);
  updateDock();
}

function focusApp(id) {
  const entry = open.get(id);
  if (!entry) return;
  zTop++;
  entry.el.style.zIndex = zTop;

  document
    .querySelectorAll(".window.focused")
    .forEach((w) => w.classList.remove("focused"));
  entry.el.classList.add("focused");
  appNameEl.textContent = entry.title;
}

function closeApp(id) {
  const entry = open.get(id);
  if (!entry) return;
  entry.el.remove();
  open.delete(id);
  updateDock();
  focusTop();
}

function focusTop() {
  let top = null;
  let bestZ = -1;
  open.forEach((entry, id) => {
    const z = parseInt(entry.el.style.zIndex) || 0;
    if (z > bestZ) {
      bestZ = z;
      top = id;
    }
  });
  if (top) focusApp(top);
  else {
    appNameEl.textContent = "";
    document
      .querySelectorAll(".window.focused")
      .forEach((w) => w.classList.remove("focused"));
  }
}

function updateDock() {
  document.querySelectorAll(".dock-app").forEach((btn) => {
    const id = btn.dataset.app;
    const entry = open.get(id);
    btn.classList.toggle("running", !!entry);
  });
}

function makeDraggable(win) {
  const bar = win.querySelector(".titlebar");
  let dragging = false;
  let px = 0,
    py = 0,
    sx = 0,
    sy = 0;

  bar.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    if (e.target.closest(".traffic")) return;

    dragging = true;
    px = e.clientX;
    py = e.clientY;
    sx = win.offsetLeft;
    sy = win.offsetTop;
    bar.setPointerCapture(e.pointerId);
    e.preventDefault();
  });

  bar.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const nx = sx + (e.clientX - px);
    const ny = sy + (e.clientY - py);
    win.style.left =
      Math.max(-win.offsetWidth + 80, Math.min(window.innerWidth - 80, nx)) +
      "px";
    win.style.top = Math.max(28, Math.min(window.innerHeight - 60, ny)) + "px";
  });

  const stop = (e) => {
    if (!dragging) return;
    dragging = false;
    try {
      bar.releasePointerCapture(e.pointerId);
    } catch (_) {}
  };
  bar.addEventListener("pointerup", stop);
  bar.addEventListener("pointercancel", stop);
}

function makeResizable(win, id) {
  const MIN_W = 260,
    MIN_H = 150;

  win.querySelectorAll(".rz").forEach((handle) => {
    const dir = handle.className.split(" ")[1];
    let active = false;
    let px = 0,
      py = 0,
      sw = 0,
      sh = 0,
      sl = 0,
      st = 0;

    handle.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      const entry = open.get(id);
      if (entry) return;

      active = true;
      px = e.clientX;
      py = e.clientY;
      sw = win.offsetWidth;
      sh = win.offsetHeight;
      sl = win.offsetLeft;
      st = win.offsetTop;
      handle.setPointerCapture(e.pointerId);
      e.preventDefault();
      e.stopPropagation();
    });

    handle.addEventListener("pointermove", (e) => {
      if (!active) return;
      const dx = e.clientX - px;
      const dy = e.clientY - py;

      if (dir.includes("e")) win.style.width = Math.max(MIN_W, sw + dx) + "px";
      if (dir.includes("s")) win.style.height = Math.max(MIN_H, sh + dy) + "px";

      if (dir.includes("w")) {
        const nw = Math.max(MIN_W, sw - dx);
        win.style.width = nw + "px";
        win.style.left = sl + sw - nw + "px";
      }
      if (dir.includes("n")) {
        const nh = Math.max(MIN_H, sh - dy);
        win.style.height = nh + "px";
        win.style.top = st + sh - nh + "px";
      }
    });

    const stop = (e) => {
      if (!active) return;
      active = false;
      try {
        handle.releasePointerCapture(e.pointerId);
      } catch (_) {}
    };
    handle.addEventListener("pointerup", stop);
    handle.addEventListener("pointercancel", stop);
  });
}

function tickClock() {
  const d = new Date();
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  clockEl.textContent = `${days[d.getDay()]} ${hh}:${mm}`;
}

tickClock();
setInterval(tickClock, 10000);
openApp("welcome");
