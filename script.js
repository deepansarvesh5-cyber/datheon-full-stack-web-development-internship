/* ==========================================================
   Developer Portfolio - script.js (ES6+)
   - Theme toggle (persisted)
   - Mobile hamburger menu
   - Scroll-spy active nav link
   - Project cards + accessible modal
   - Scroll reveal, contact form (mailto), footer year
   ========================================================== */

"use strict";

/* ---------- Edit your projects here ---------- */
const PROJECTS = [
  {
    title: "TaskFlow",
    short: "A kanban-style task manager with drag-and-drop and real-time sync.",
    description:
      "A collaborative task board where teams can create boards, drag cards between columns and see updates instantly across devices.",
    points: [
      "Drag-and-drop with optimistic UI updates",
      "Real-time sync using WebSockets",
      "JWT authentication and role-based access",
    ],
    tech: ["React", "Node.js", "MongoDB", "Socket.io"],
    live: "https://example.com",
    code: "https://github.com/your-username/taskflow",
    gradient: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    icon: "{ }",
  },
  {
    title: "WeatherNow",
    short: "Clean weather dashboard with 7-day forecasts and location search.",
    description:
      "A fast, accessible weather app that auto-detects location, supports city search and caches results for offline viewing.",
    points: [
      "Geolocation and city autocomplete",
      "Service worker caching for offline use",
      "Responsive charts for hourly temperature",
    ],
    tech: ["JavaScript", "REST API", "Chart.js", "PWA"],
    live: "https://example.com",
    code: "https://github.com/your-username/weathernow",
    gradient: "linear-gradient(135deg, #0ea5e9, #22d3ee)",
    icon: "☀",
  },
  {
    title: "ShopLane",
    short: "Full-stack e-commerce store with cart, checkout and admin panel.",
    description:
      "An e-commerce platform featuring product search, filtering, a persistent cart, Stripe checkout and an admin dashboard for inventory.",
    points: [
      "Server-side pagination and search filters",
      "Stripe payments with webhook handling",
      "Admin dashboard with sales analytics",
    ],
    tech: ["Next.js", "PostgreSQL", "Prisma", "Stripe"],
    live: "https://example.com",
    code: "https://github.com/your-username/shoplane",
    gradient: "linear-gradient(135deg, #f43f5e, #fb923c)",
    icon: "🛒",
  },
];

/* ---------- Helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const root = document.documentElement;
const body = document.body;

/* ==========================================================
   Theme toggle
   ========================================================== */
const themeBtn = $("#theme-toggle");

function setTheme(theme) {
  root.setAttribute("data-theme", theme);
  try { localStorage.setItem("theme", theme); } catch (e) { /* storage unavailable */ }
  const meta = $('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#0b0f1a" : "#f8fafc");
}

themeBtn.addEventListener("click", () => {
  setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

/* ==========================================================
   Mobile menu
   ========================================================== */
const menuBtn = $("#menu-toggle");
const nav = $("#site-nav");

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));

// Close after choosing a link
$$("a", nav).forEach((link) => link.addEventListener("click", () => setMenu(false)));

// Close on Escape or when resizing to desktop
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menuBtn.focus();
  }
});
window.matchMedia("(min-width: 768px)").addEventListener("change", (e) => {
  if (e.matches) setMenu(false);
});

/* ==========================================================
   Scroll-spy: highlight the nav link of the visible section
   ========================================================== */
const navLinks = $$('.site-nav a[href^="#"]');
const sections = navLinks
  .map((a) => $(a.getAttribute("href")))
  .filter(Boolean);

const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((a) =>
        a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`)
      );
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((s) => spy.observe(s));

/* ==========================================================
   Projects + modal
   ========================================================== */
const grid = $("#projects-grid");
const modal = $("#modal");
const modalPanel = $(".modal-panel", modal);
let lastFocused = null;

function renderProjects() {
  grid.innerHTML = "";
  PROJECTS.forEach((p, i) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "project-card reveal";
    card.setAttribute("aria-haspopup", "dialog");
    card.dataset.index = i;

    card.innerHTML = `
      <div class="project-thumb" style="background:${p.gradient}" aria-hidden="true">${p.icon}</div>
      <div class="project-body">
        <h3></h3>
        <p></p>
        <ul class="chips"></ul>
        <span class="project-more">View details →</span>
      </div>`;

    // textContent keeps user-editable data from being parsed as HTML
    $("h3", card).textContent = p.title;
    $("p", card).textContent = p.short;
    p.tech.slice(0, 3).forEach((t) => {
      const li = document.createElement("li");
      li.textContent = t;
      $(".chips", card).appendChild(li);
    });

    card.addEventListener("click", () => openModal(i));
    grid.appendChild(card);
  });
}

function fillList(listEl, items) {
  listEl.innerHTML = "";
  items.forEach((text) => {
    const li = document.createElement("li");
    li.textContent = text;
    listEl.appendChild(li);
  });
}

function openModal(index) {
  const p = PROJECTS[index];
  lastFocused = document.activeElement;

  $("#modal-title").textContent = p.title;
  $("#modal-desc").textContent = p.description;
  $("#modal-gradient").style.background = p.gradient;
  fillList($("#modal-points"), p.points);
  fillList($("#modal-tech"), p.tech);
  $("#modal-live").href = p.live;
  $("#modal-code").href = p.code;

  modal.hidden = false;
  body.classList.add("no-scroll");
  modalPanel.focus();
}

function closeModal() {
  modal.hidden = true;
  body.classList.remove("no-scroll");
  if (lastFocused) lastFocused.focus();
}

modal.addEventListener("click", (e) => {
  if (e.target.closest("[data-close]")) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (modal.hidden) return;
  if (e.key === "Escape") return closeModal();

  // Simple focus trap
  if (e.key === "Tab") {
    const focusable = $$("a[href], button:not([disabled])", modalPanel);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

renderProjects();

/* ==========================================================
   Scroll reveal
   ========================================================== */
const revealObserver = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
$$(".reveal").forEach((el) => revealObserver.observe(el));

/* ==========================================================
   Contact form (opens the visitor's email client)
   For a real backend, swap this for Formspree / Netlify Forms.
   ========================================================== */
const CONTACT_EMAIL = "you@example.com";
const form = $("#contact-form");
const statusEl = $("#form-status");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = (data.get("name") || "").trim();
  const email = (data.get("email") || "").trim();
  const message = (data.get("message") || "").trim();

  let valid = true;
  $$("input, textarea", form).forEach((field) => {
    const ok = field.value.trim() !== "" && field.checkValidity();
    field.classList.toggle("invalid", !ok);
    if (!ok) valid = false;
  });

  statusEl.classList.toggle("error", !valid);
  if (!valid) {
    statusEl.textContent = "Please fill in all fields with a valid email.";
    return;
  }

  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const bodyText = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${bodyText}`;

  statusEl.textContent = "Opening your email app…";
  form.reset();
});

/* ==========================================================
   Footer year
   ========================================================== */
$("#year").textContent = new Date().getFullYear();
