const yearEl = document.querySelector("#year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// Mobile nav toggle
const navToggle = document.querySelector(".mobile-nav-toggle");
const siteNav = document.querySelector("#site-nav");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    siteNav.classList.toggle("open", !expanded);
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("open");
    });
  });
}

// Header transition after scrolling past hero start
const siteHeader = document.querySelector(".site-header");
const setHeaderState = () => {
  if (!siteHeader) return;
  siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);
};
setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

// Floating chat bubble interactions
const chatPill = document.querySelector("#chat-pill");
const chatPanel = document.querySelector("#chat-panel");
const chatMinimize = document.querySelector("#chat-minimize");

function setChatExpanded(expanded) {
  if (!chatPill || !chatPanel) return;
  chatPill.setAttribute("aria-expanded", String(expanded));
  chatPanel.hidden = !expanded;
}

if (chatPill && chatPanel) {
  chatPill.addEventListener("click", () => setChatExpanded(true));
  chatMinimize?.addEventListener("click", () => setChatExpanded(false));
}

// Mini assistant demo (local logic now, easy to swap with API call)
const profileFacts = {
  name: "Kaihua (William) Hou",
  role: "PhD student at UC Berkeley and UCSF in Computational Precision Health",
  focus:
    "robust and equitable machine learning in healthcare, with an emphasis on model reliability, representation quality, and AI systems that can reason and assist in clinical workflows",
  advisors: "Ahmed Alaa and Geoff Tison",
  education: "BS in Computer Science from Johns Hopkins University",
  email: "houk@berkeley.edu",
  publications:
    "Publications include ReasonEdit at ICML 2026 and work in npj Women's Health, MLHC, Ophthalmology, and Scientific Reports. Test-Time Hinting and Diagnosis by Composition are arXiv preprints under review in 2026; AI-Enabled Prediction of Incident Heart Failure from Echocardiographic Video is also under review."
};

function simulateLocalAnswer(question) {
  const q = question.toLowerCase();
  if (q.includes("focus") || q.includes("research")) return `Current focus: ${profileFacts.focus}.`;
  if (q.includes("advisor")) return `Advisors: ${profileFacts.advisors}.`;
  if (q.includes("education") || q.includes("school") || q.includes("degree")) return `Education: ${profileFacts.education}.`;
  if (q.includes("email") || q.includes("contact")) return `You can reach William at ${profileFacts.email}.`;
  if (q.includes("publication") || q.includes("paper")) return profileFacts.publications;
  if (q.includes("who") || q.includes("name")) return `${profileFacts.name} is a ${profileFacts.role}.`;
  return "I can answer questions about William's background, focus, publications, and contact details.";
}

// Replace this function with your backend endpoint for your proprietary model.
// Example:
// async function getLLMAnswer(question) {
//   const res = await fetch("/api/ask", {
//     method: "POST",
//     headers: {"Content-Type": "application/json"},
//     body: JSON.stringify({question})
//   });
//   const data = await res.json();
//   return data.answer;
// }

function appendMessage(logEl, role, text) {
  const msg = document.createElement("div");
  msg.className = `msg ${role}`;
  msg.textContent = text;
  logEl.appendChild(msg);
  logEl.scrollTop = logEl.scrollHeight;
}

const chatForm = document.querySelector("#chat-form");
const chatInput = document.querySelector("#chat-input");
const chatLog = document.querySelector("#chat-log");

chatForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!chatInput || !chatLog) return;
  const question = chatInput.value.trim();
  if (!question) return;

  appendMessage(chatLog, "user", question);
  chatInput.value = "";

  // In template mode, we use local QA.
  const answer = simulateLocalAnswer(question);
  setTimeout(() => appendMessage(chatLog, "bot", answer), 220);
});

// ─── Lightbox (after-hours gallery) ───

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxCounter = document.getElementById("lightbox-counter");

if (lightbox && lightboxImg) {
  const galleryItems = [...document.querySelectorAll(".gallery-item")];
  let currentIndex = 0;

  function openLightbox(index) {
    currentIndex = index;
    updateLightbox();
    lightbox.classList.add("is-active");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("is-active");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function updateLightbox() {
    const item = galleryItems[currentIndex];
    if (!item) return;
    const img = item.querySelector("img");
    const caption = item.querySelector("figcaption");
    lightboxImg.style.opacity = "0";
    setTimeout(() => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      if (lightboxCaption) lightboxCaption.textContent = caption ? caption.textContent : "";
      if (lightboxCounter) lightboxCounter.textContent = `${currentIndex + 1}\u2009/\u2009${galleryItems.length}`;
    }, 60);
    lightboxImg.onload = () => { lightboxImg.style.opacity = "1"; };
  }

  function navigate(dir) {
    currentIndex = (currentIndex + dir + galleryItems.length) % galleryItems.length;
    updateLightbox();
  }

  galleryItems.forEach((item, i) => {
    item.addEventListener("click", () => openLightbox(i));
  });

  lightbox.querySelector(".lightbox-close")?.addEventListener("click", closeLightbox);
  lightbox.querySelector(".lightbox-prev")?.addEventListener("click", (e) => { e.stopPropagation(); navigate(-1); });
  lightbox.querySelector(".lightbox-next")?.addEventListener("click", (e) => { e.stopPropagation(); navigate(1); });

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("is-active")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") navigate(-1);
    if (e.key === "ArrowRight") navigate(1);
  });

  let touchStartX = 0;
  lightbox.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
  lightbox.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) navigate(dx < 0 ? 1 : -1);
  });
}
