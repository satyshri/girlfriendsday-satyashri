/* ═══════════════════════════════════════════════════════════
   GIRLFRIEND DAY SURPRISE — script.js
   ─────────────────────────────────────────────────────────
   CONFIGURATION — paste filenames here if auto-detect fails
═══════════════════════════════════════════════════════════ */

const CONFIG = {
  // ── IMAGES: add/remove as needed ──
  images: [
    "1.jpeg","2.jpeg","3.jpeg","4.jpeg","5.jpeg",
    "6.jpeg","7.jpeg","8.jpeg","9.jpeg","10.jpeg",
    "11.jpeg","12.jpeg","13.jpeg","14.jpeg","15.jpeg"
  ],

  // ── AUDIO: filename of your song ──
  audio: "Aaj Din Chadheya - Lyrical Video  Saif Ali Khan, Deepika P  Love Aaj Kal  Rahat Fateh Ali Khan.mp3",

  // ── LOVE COUNTER start date (YYYY, MM-1, DD, HH, MM, SS) ──
  // Month is 0-indexed. Change this to your actual relationship start date.
  startDate: new Date(2024, 0, 1, 0, 0, 0), // Jan 1 2024

  // ── TIMELINE MOMENTS ──
  timeline: [
    { icon:"🌟", title:"First Hello",     desc:"The moment that changed everything — when I first saw your smile." },
    { icon:"☕", title:"First Date",       desc:"Nervous hearts, warm coffee, and laughter that never stopped." },
    { icon:"🎂", title:"Your Birthday",   desc:"I wanted to make it the most special day just for you." },
    { icon:"🌙", title:"Late Night Talks", desc:"Hours felt like minutes whenever we talked about everything and nothing." },
    { icon:"🌸", title:"Our Little Fights",desc:"Even our arguments made us understand each other better." },
    { icon:"💫", title:"Right Now",        desc:"Today, on Girlfriend Day, I celebrate the most beautiful chapter of my life." }
  ]
};

/* ═══════════════════════════════════════════════════════════
   CANVAS — Stars, Fireflies, Glowing Particles
═══════════════════════════════════════════════════════════ */
(function initBgCanvas() {
  const canvas = document.getElementById("bgCanvas");
  const ctx    = canvas.getContext("2d");
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  /* Build particle pool */
  function createParticles() {
    particles = [];
    const total = Math.min(Math.floor(W * H / 6000) + 80, 220);
    for (let i = 0; i < total; i++) {
      const type = Math.random() < 0.6 ? "star" : Math.random() < 0.5 ? "firefly" : "glow";
      particles.push({
        type,
        x:     Math.random() * W,
        y:     Math.random() * H,
        r:     type === "star" ? Math.random() * 1.8 + 0.3 : Math.random() * 3 + 1,
        alpha: Math.random(),
        speed: Math.random() * 0.4 + 0.1,
        angle: Math.random() * Math.PI * 2,
        drift: (Math.random() - 0.5) * 0.3,
        twinkle: Math.random() * 0.02 + 0.005,
        color: type === "star"    ? "#fff" :
               type === "firefly" ? `hsl(${320 + Math.random()*60},90%,70%)` :
                                    `hsl(${280 + Math.random()*80},80%,65%)`
      });
    }
  }
  createParticles();
  window.addEventListener("resize", createParticles);

  function draw() {
    ctx.clearRect(0, 0, W, H);

    /* aurora gradient (behind particles) */
    const grad = ctx.createRadialGradient(W*0.3,H*0.4,0,W*0.3,H*0.4,W*0.7);
    grad.addColorStop(0,  "rgba(155,89,182,0.08)");
    grad.addColorStop(0.5,"rgba(255,110,180,0.04)");
    grad.addColorStop(1,  "transparent");
    ctx.fillStyle = grad; ctx.fillRect(0,0,W,H);

    particles.forEach(p => {
      p.alpha += p.twinkle;
      if (p.alpha > 1 || p.alpha < 0) p.twinkle *= -1;

      if (p.type === "firefly") {
        p.x += Math.cos(p.angle) * p.speed;
        p.y += Math.sin(p.angle) * p.speed + 0.1;
        p.angle += p.drift * 0.05;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        if (p.y > H) p.y = 0;
      } else if (p.type === "glow") {
        p.y -= p.speed * 0.3;
        p.x += Math.sin(p.angle) * 0.4; p.angle += 0.01;
        if (p.y < 0) { p.y = H; p.x = Math.random() * W; }
      }

      ctx.save();
      if (p.type !== "star") {
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3);
        g.addColorStop(0, p.color.replace(")", `,${p.alpha})`).replace("hsl(","hsla("));
        g.addColorStop(1, "transparent");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI*2);
        ctx.fill();
      }
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fill();
      ctx.restore();
    });

    requestAnimationFrame(draw);
  }
  draw();
})();

/* ═══════════════════════════════════════════════════════════
   CANVAS — Mouse Heart & Sparkle Trail
═══════════════════════════════════════════════════════════ */
(function initHeartCanvas() {
  const canvas = document.getElementById("heartCanvas");
  const ctx    = canvas.getContext("2d");
  let W, H;
  const emojis   = ["❤️","💕","💖","💗","💓","✨","⭐","🌟","💫"];
  const particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize(); window.addEventListener("resize", resize);

  document.addEventListener("mousemove", e => {
    if (Math.random() < 0.35) spawnAt(e.clientX, e.clientY);
  });
  document.addEventListener("touchmove", e => {
    const t = e.touches[0];
    if (Math.random() < 0.5) spawnAt(t.clientX, t.clientY);
  }, { passive: true });

  function spawnAt(x, y) {
    particles.push({
      x, y,
      vx:  (Math.random() - 0.5) * 3,
      vy:  -(Math.random() * 3 + 1.5),
      alpha: 1, scale: Math.random() * 0.8 + 0.5,
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
      size:  Math.floor(Math.random() * 14) + 12
    });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x    += p.vx;
      p.y    += p.vy;
      p.vy   += 0.06;
      p.alpha -= 0.022;
      if (p.alpha <= 0) { particles.splice(i, 1); continue; }
      ctx.globalAlpha = p.alpha;
      ctx.font = `${p.size * p.scale}px serif`;
      ctx.fillText(p.emoji, p.x, p.y);
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ═══════════════════════════════════════════════════════════
   INTRO TYPING ANIMATION
═══════════════════════════════════════════════════════════ */
const introMessages = [
  "Happy Girlfriend Day ❤️",
  "I Made Something Special For You...",
  "Please Wear Earphones 🎧"
];

const typedEl  = document.getElementById("typed-text");
const continueBtn = document.getElementById("continue-btn");
let   msgIdx = 0, charIdx = 0, isDeleting = false, pauseTimer = null;

function typeNext() {
  const msg = introMessages[msgIdx];

  if (!isDeleting) {
    typedEl.textContent = msg.slice(0, ++charIdx);
    if (charIdx === msg.length) {
      if (msgIdx === introMessages.length - 1) {
        // Last message — show button
        setTimeout(() => { continueBtn.style.display = "inline-block"; }, 800);
        return;
      }
      isDeleting = true;
      pauseTimer = setTimeout(typeNext, 1500);
      return;
    }
  } else {
    typedEl.textContent = msg.slice(0, --charIdx);
    if (charIdx === 0) {
      isDeleting = false;
      msgIdx++;
    }
  }
  const speed = isDeleting ? 40 : 65;
  setTimeout(typeNext, speed);
}
setTimeout(typeNext, 800);

/* ═══════════════════════════════════════════════════════════
   AUDIO SETUP
═══════════════════════════════════════════════════════════ */
const audio = document.getElementById("bg-audio");
audio.src   = encodeURIComponent(CONFIG.audio).replace(/%2F/g, "/");

// Fallback — try raw path if encoded fails
audio.onerror = () => { audio.src = CONFIG.audio; };

const playPauseBtn = document.getElementById("play-pause-btn");
const muteBtn      = document.getElementById("mute-btn");
const progressBar  = document.getElementById("progress-bar");
const volSlider    = document.getElementById("volume-slider");
const currentTimeEl= document.getElementById("current-time");
const totalTimeEl  = document.getElementById("total-time");

audio.volume = 0.7;

function fmt(s) {
  const m = Math.floor(s / 60), sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2,"0")}`;
}

audio.addEventListener("timeupdate", () => {
  const pct = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
  progressBar.value     = pct;
  currentTimeEl.textContent = fmt(audio.currentTime);
});
audio.addEventListener("loadedmetadata", () => {
  totalTimeEl.textContent = fmt(audio.duration);
});
progressBar.addEventListener("input", () => {
  if (audio.duration) audio.currentTime = (progressBar.value / 100) * audio.duration;
});
volSlider.addEventListener("input", () => {
  audio.volume = parseFloat(volSlider.value);
  audio.muted  = audio.volume === 0;
  muteBtn.textContent = audio.muted ? "🔇" : "🔊";
});
muteBtn.addEventListener("click", () => {
  audio.muted = !audio.muted;
  muteBtn.textContent = audio.muted ? "🔇" : "🔊";
});
playPauseBtn.addEventListener("click", () => {
  audio.paused ? audio.play() : audio.pause();
  playPauseBtn.textContent = audio.paused ? "▶" : "⏸";
});

/* ═══════════════════════════════════════════════════════════
   CONTINUE BUTTON → SHOW MAIN
═══════════════════════════════════════════════════════════ */
continueBtn.addEventListener("click", () => {
  const intro = document.getElementById("intro-screen");
  const main  = document.getElementById("main-content");

  // Play audio
  audio.play().catch(() => { audio.muted = true; audio.play(); });

  gsap.to(intro, {
    opacity: 0, scale: 0.97, duration: 1.2,
    ease: "power2.inOut",
    onComplete: () => {
      intro.style.display = "none";
      main.style.display  = "block";
      gsap.from(main, { opacity: 0, duration: 0.8, ease: "power2.out" });

      // Init AOS
      AOS.init({ duration: 900, once: false, mirror: true, offset: 80 });

      buildGallery();
      buildTimeline();
      startCounter();
      startLetter();
      initSurprise();
      initFinalFireworks();
    }
  });
});

/* ═══════════════════════════════════════════════════════════
   GALLERY
═══════════════════════════════════════════════════════════ */
const galleryGrid = document.getElementById("gallery-grid");
let   lbIndex = 0, slideshowInterval = null;

function buildGallery() {
  CONFIG.images.forEach((src, i) => {
    const item = document.createElement("div");
    item.className = "gallery-item";
    item.style.animationDelay = `${(i % 5) * 0.4}s`;
    item.dataset.aos = "zoom-in";
    item.dataset.aosDelay = String((i % 6) * 80);

    const img = document.createElement("img");
    img.src = src; img.alt = `Memory ${i + 1}`; img.loading = "lazy";

    const overlay = document.createElement("div");
    overlay.className = "gallery-overlay";
    overlay.innerHTML = `<span class="gallery-overlay-icon">🔍</span>
                         <span class="gallery-idx">Memory ${i + 1}</span>`;

    item.appendChild(img);
    item.appendChild(overlay);
    item.addEventListener("click", () => openLightbox(i));

    /* 3D tilt on hover */
    item.addEventListener("mousemove", e => {
      const { left, top, width, height } = item.getBoundingClientRect();
      const xRot = ((e.clientY - top)  / height - 0.5) * -18;
      const yRot = ((e.clientX - left) / width  - 0.5) *  18;
      item.style.transform = `translateY(-12px) rotateX(${xRot}deg) rotateY(${yRot}deg) scale(1.03)`;
    });
    item.addEventListener("mouseleave", () => {
      item.style.transform = "";
    });

    galleryGrid.appendChild(item);
  });
  AOS.refreshHard();
}

/* ── LIGHTBOX ─────────────────────────────────────────────── */
const lightbox   = document.getElementById("lightbox");
const lbOverlay  = document.getElementById("lb-overlay");
const lbImg      = document.getElementById("lb-img");
const lbCounter  = document.getElementById("lb-counter");
const lbClose    = document.getElementById("lb-close");
const lbPrev     = document.getElementById("lb-prev");
const lbNext     = document.getElementById("lb-next");

function openLightbox(idx) {
  lbIndex = idx;
  lbImg.src = CONFIG.images[lbIndex];
  lbCounter.textContent = `${lbIndex + 1} / ${CONFIG.images.length}`;
  lightbox.classList.add("open");
  lbOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeLightbox() {
  lightbox.classList.remove("open");
  lbOverlay.classList.remove("open");
  document.body.style.overflow = "";
}
function lbNavigate(dir) {
  lbIndex = (lbIndex + dir + CONFIG.images.length) % CONFIG.images.length;
  gsap.to(lbImg, { opacity:0, x: dir*30, duration:0.2, onComplete:() => {
    lbImg.src = CONFIG.images[lbIndex];
    lbCounter.textContent = `${lbIndex+1} / ${CONFIG.images.length}`;
    gsap.to(lbImg, { opacity:1, x:0, duration:0.3 });
  }});
}

lbClose.addEventListener("click", closeLightbox);
lbOverlay.addEventListener("click", closeLightbox);
lbPrev.addEventListener("click", () => lbNavigate(-1));
lbNext.addEventListener("click", () => lbNavigate(1));
document.addEventListener("keydown", e => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "ArrowLeft")  lbNavigate(-1);
  if (e.key === "ArrowRight") lbNavigate(1);
  if (e.key === "Escape")     closeLightbox();
});

/* ── SLIDESHOW ────────────────────────────────────────────── */
const slideshowBtn = document.getElementById("slideshow-btn");
slideshowBtn.addEventListener("click", () => {
  if (slideshowInterval) {
    clearInterval(slideshowInterval); slideshowInterval = null;
    slideshowBtn.textContent = "▶ Slideshow";
    slideshowBtn.classList.remove("active");
    closeLightbox();
  } else {
    openLightbox(0);
    slideshowInterval = setInterval(() => {
      lbIndex = (lbIndex + 1) % CONFIG.images.length;
      lbImg.src = CONFIG.images[lbIndex];
      lbCounter.textContent = `${lbIndex+1} / ${CONFIG.images.length}`;
    }, 4000);
    slideshowBtn.textContent = "⏹ Stop";
    slideshowBtn.classList.add("active");
  }
});

/* ═══════════════════════════════════════════════════════════
   LOVE COUNTER
═══════════════════════════════════════════════════════════ */
function startCounter() {
  function tick() {
    const now  = new Date();
    const diff = Math.max(0, now - CONFIG.startDate);
    const days  = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins  = Math.floor((diff % 3600000)  / 60000);
    const secs  = Math.floor((diff % 60000)    / 1000);

    document.getElementById("cnt-days").textContent  = String(days).padStart(3,"0");
    document.getElementById("cnt-hours").textContent = String(hours).padStart(2,"0");
    document.getElementById("cnt-mins").textContent  = String(mins).padStart(2,"0");
    document.getElementById("cnt-secs").textContent  = String(secs).padStart(2,"0");
  }
  tick(); setInterval(tick, 1000);
}

/* ═══════════════════════════════════════════════════════════
   LOVE LETTER (line-by-line typing)
═══════════════════════════════════════════════════════════ */
const letterLines = [
  "Happy Girlfriend Day ❤️",
  "",
  "Thank you for making my life beautiful.",
  "Every smile of yours makes my day brighter.",
  "You are my favorite person.",
  "",
  "No matter what happens,",
  "I always want to see you smiling.",
  "",
  "Thank you for being in my life.",
  "",
  "I Love You ❤️"
];

function startLetter() {
  const body = document.getElementById("letter-body");

  // Trigger when section is in view
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      observer.disconnect();
      revealLines(body);
    }
  }, { threshold: 0.3 });
  observer.observe(document.getElementById("letter-section"));
}

function revealLines(container) {
  container.innerHTML = "";
  letterLines.forEach((line, i) => {
    const span = document.createElement("span");
    span.className = "letter-line";
    span.textContent = line || "\u00A0";
    span.style.animationDelay = `${i * 0.55}s`;
    container.appendChild(span);
    container.appendChild(document.createTextNode("\n"));
  });
}

/* ═══════════════════════════════════════════════════════════
   TIMELINE
═══════════════════════════════════════════════════════════ */
function buildTimeline() {
  const container = document.getElementById("timeline-container");
  CONFIG.timeline.forEach((item, i) => {
    const div = document.createElement("div");
    div.className = "timeline-item";
    div.dataset.aos = i % 2 === 0 ? "fade-right" : "fade-left";
    div.dataset.aosDelay = String(i * 100);
    div.style.animationDelay = `${i * 0.6}s`;

    div.innerHTML = `
      <div class="timeline-card">
        <div class="timeline-icon">${item.icon}</div>
        <div class="timeline-title">${item.title}</div>
        <div class="timeline-desc">${item.desc}</div>
      </div>`;
    container.appendChild(div);
  });
  AOS.refreshHard();
}

/* ═══════════════════════════════════════════════════════════
   SURPRISE BUTTON
═══════════════════════════════════════════════════════════ */
function initSurprise() {
  const btn = document.getElementById("surprise-btn");
  const msg = document.getElementById("surprise-msg");

  btn.addEventListener("click", () => {
    /* Confetti burst */
    const count = 200, defaults = { origin: { y: 0.65 } };
    function fire(ratio, opts) {
      confetti(Object.assign({}, defaults, opts, { particleCount: Math.floor(count * ratio) }));
    }
    fire(0.25, { spread: 26, startVelocity: 55, colors: ["#ff6eb4","#c2185b","#9b59b6"] });
    fire(0.2,  { spread: 60, colors: ["#ff6eb4","#ffb3d9","#fff"] });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8, colors: ["#b76e79","#e8b4b8","#9b59b6"] });
    fire(0.1,  { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1,  { spread: 120, startVelocity: 45, colors: ["#ffb3d9","#ff6eb4"] });

    /* Heart explosion from button */
    const rect = btn.getBoundingClientRect();
    const cx = (rect.left + rect.right) / 2 / window.innerWidth;
    const cy = (rect.top + rect.bottom) / 2 / window.innerHeight;
    confetti({
      particleCount: 60, spread: 360, startVelocity: 20,
      origin: { x: cx, y: cy },
      shapes: ["circle"], colors: ["#ff6eb4","#c2185b","#b76e79"]
    });

    /* Screen glow pulse */
    gsap.to("body", { filter: "brightness(1.3)", duration: 0.3, yoyo: true, repeat: 3, ease: "power2.inOut" });

    /* Show message */
    msg.style.display = "block";
    gsap.from(msg, { opacity: 0, y: 30, scale: 0.8, duration: 0.8, ease: "back.out(1.7)" });

    btn.disabled = true;
    btn.style.opacity = "0.5";
  });
}

/* ═══════════════════════════════════════════════════════════
   FINAL SECTION — FIREWORKS
═══════════════════════════════════════════════════════════ */
function initFinalFireworks() {
  const section = document.getElementById("final-section");
  let fwInterval = null;

  function launchFirework() {
    confetti({
      particleCount: 80,
      angle: Math.random() * 360,
      spread: 80,
      startVelocity: 35,
      origin: { x: Math.random(), y: Math.random() * 0.5 + 0.1 },
      colors: ["#ff6eb4","#9b59b6","#b76e79","#fff","#ffb3d9","#e8b4b8"],
      ticks: 200, gravity: 0.8, scalar: 0.9
    });
  }

  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      if (!fwInterval) {
        launchFirework();
        fwInterval = setInterval(launchFirework, 1200);
      }
    } else {
      clearInterval(fwInterval); fwInterval = null;
    }
  }, { threshold: 0.3 });
  observer.observe(section);

  /* Floating rose emoji rain */
  function spawnRose() {
    const rose = document.createElement("div");
    rose.textContent = ["🌹","🌸","💐","🌺","🌷"][Math.floor(Math.random()*5)];
    Object.assign(rose.style, {
      position: "absolute",
      left: Math.random() * 100 + "%",
      top: "-2rem",
      fontSize: (Math.random() * 1.5 + 1) + "rem",
      animation: `rosefall ${Math.random()*4+4}s linear forwards`,
      zIndex: "1", pointerEvents: "none"
    });
    section.appendChild(rose);
    setTimeout(() => rose.remove(), 8000);
  }

  /* CSS for falling roses */
  if (!document.getElementById("roseStyle")) {
    const s = document.createElement("style");
    s.id = "roseStyle";
    s.textContent = `
      @keyframes rosefall {
        0%   { transform: translateY(0) rotate(0deg);   opacity:1; }
        100% { transform: translateY(110vh) rotate(360deg); opacity:0; }
      }`;
    document.head.appendChild(s);
  }
  setInterval(spawnRose, 600);
}

/* ═══════════════════════════════════════════════════════════
   GSAP SCROLL ANIMATIONS
═══════════════════════════════════════════════════════════ */
window.addEventListener("load", () => {
  gsap.registerPlugin(ScrollTrigger);

  /* Counter section pulse */
  gsap.from(".counter-card", {
    scrollTrigger: { trigger: "#counter-section", start: "top 70%" },
    scale: 0.7, opacity: 0, stagger: 0.15, duration: 0.8, ease: "back.out(1.5)"
  });

  /* Hero parallax */
  gsap.to(".hero-content", {
    scrollTrigger: {
      trigger: "#hero-section",
      start: "top top", end: "bottom top",
      scrub: 1
    },
    y: 80, opacity: 0.5
  });
});

/* ═══════════════════════════════════════════════════════════
   SMOOTH SCROLL + GSAP ENTRANCE for #main-content sections
═══════════════════════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", e => {
    e.preventDefault();
    document.querySelector(a.getAttribute("href"))?.scrollIntoView({ behavior:"smooth" });
  });
});

/* Prevent body scroll on lightbox */
document.addEventListener("wheel", e => {
  if (lightbox.classList.contains("open")) e.preventDefault();
}, { passive: false });

/* ═══════════════════════════════════════════════════════════
   FLIPBOOK PHOTO ALBUM
   – Pages are pairs: [img1, img2?]  (last page may be single)
   – State machine: currentPage = index into pages[]
     page 0 = cover (never turned),  page N+1 = back cover
═══════════════════════════════════════════════════════════ */
function buildFlipbook() {
  const container = document.getElementById("fb-pages-container");
  const imgs      = CONFIG.images;

  /* ── Build page pairs ── */
  const pages = []; // each entry: [src1, src2?]
  for (let i = 0; i < imgs.length; i += 2) {
    if (i + 1 < imgs.length) pages.push([imgs[i], imgs[i+1]]);
    else                      pages.push([imgs[i]]);
  }

  const totalPages = pages.length; // photo pages only
  // DOM order we need:  cover | photo-pages | back-cover
  // We collect ALL .fb-page elements in an array for z-index management
  const coverFront = document.getElementById("fb-cover-front");
  const backCover  = document.getElementById("fb-back-cover");

  /* ── Build photo page DOM ── */
  const photoDivs = []; // parallel to pages[]
  pages.forEach((pair, idx) => {
    const pg = document.createElement("div");
    pg.className = `fb-page fb-photo-page ${pair.length === 2 ? "double" : "single"}`;
    pg.id = `fb-pg-${idx}`;

    const inner = document.createElement("div");
    inner.className = "fb-page-inner";

    pair.forEach(src => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = `Memory`;
      img.loading = "lazy";
      inner.appendChild(img);
    });

    const cap = document.createElement("div");
    cap.className = "fb-page-caption";
    cap.textContent = `Memory ${idx * 2 + 1}${pair[1] ? ` & ${idx * 2 + 2}` : ""}`;
    inner.appendChild(cap);

    pg.appendChild(inner);
    container.appendChild(pg);
    photoDivs.push(pg);
  });

  /* ── ALL pages in visual order: cover, ...photo, backCover ── */
  // index 0 = front cover, 1..N = photos, N+1 = back cover
  const allPages = [coverFront, ...photoDivs, backCover];
  const N = allPages.length - 1; // last index

  /* ── current "open" position ── */
  // openAt=0  → cover visible (nothing turned)
  // openAt=k  → first k pages turned → page[k] on top
  // openAt=N  → all turned, back cover visible
  let openAt = 0;

  function setZIndices() {
    allPages.forEach((pg, i) => {
      // Pages already turned: low z (behind)
      // Pages not yet turned: stacked — closer to openAt = higher z
      if (i < openAt) {
        pg.style.zIndex = i;           // turned pile, back-most first
      } else {
        pg.style.zIndex = N - i + 50; // unturned pile, front-most on top
      }
    });
  }

  function render() {
    allPages.forEach((pg, i) => {
      if (i < openAt) {
        pg.classList.add("fb-turned");
        pg.style.boxShadow = "-8px 0 30px rgba(0,0,0,0.6)";
      } else {
        pg.classList.remove("fb-turned");
        pg.style.boxShadow = i === openAt ? "8px 0 40px rgba(0,0,0,0.7)" : "";
      }
    });
    setZIndices();
    updateControls();
  }

  function updateControls() {
    const prevBtn   = document.getElementById("fb-prev-btn");
    const nextBtn   = document.getElementById("fb-next-btn");
    const pageNum   = document.getElementById("fb-page-num");

    prevBtn.disabled = openAt === 0;
    nextBtn.disabled = openAt === N;

    if (openAt === 0)     pageNum.textContent = "Cover";
    else if (openAt === N) pageNum.textContent = "The End";
    else {
      const photoIdx = openAt - 1; // 0-based photo page
      const p = pages[photoIdx];
      const first = photoIdx * 2 + 1;
      pageNum.textContent = p[1] ? `${first} – ${first+1} / ${imgs.length}` : `${first} / ${imgs.length}`;
    }
  }

  function goNext() {
    if (openAt < N) { openAt++; render(); }
  }
  function goPrev() {
    if (openAt > 0) { openAt--; render(); }
  }

  render(); // initial state

  /* ── Button controls ── */
  document.getElementById("fb-next-btn").addEventListener("click", goNext);
  document.getElementById("fb-prev-btn").addEventListener("click", goPrev);

  /* ── Keyboard ── */
  document.addEventListener("keydown", e => {
    // Don't interfere while lightbox open
    if (lightbox.classList.contains("open")) return;
    if (e.key === "ArrowRight") goNext();
    if (e.key === "ArrowLeft")  goPrev();
  });

  /* ── Touch / Swipe ── */
  let touchStartX = 0;
  const scene = document.getElementById("flipbook-scene");
  scene.addEventListener("touchstart", e => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });
  scene.addEventListener("touchend", e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40) dx < 0 ? goNext() : goPrev();
  }, { passive: true });
}

/* ═══════════════════════════════════════════════════════════
   PROPOSAL SECTION — Ambient Particles
═══════════════════════════════════════════════════════════ */
function initProposal() {
  const bg      = document.getElementById("proposal-bg");
  const section = document.getElementById("proposal-section");
  const emojis  = ["❤️","💕","🌹","🌸","💫","✨","⭐","💝","🌷","🥀"];
  let  spawnTimer = null;

  function spawnParticle() {
    if (!bg) return;
    const el = document.createElement("div");
    el.className = "prop-particle";
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    const size = Math.random() * 1.2 + 0.7;
    const dur  = Math.random() * 6 + 5;
    el.style.cssText = `
      left:${Math.random() * 100}%;
      bottom:-2rem;
      font-size:${size}rem;
      animation-duration:${dur}s;
    `;
    bg.appendChild(el);
    setTimeout(() => el.remove(), dur * 1000);
  }

  /* Start/stop spawning when in view */
  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      if (!spawnTimer) spawnTimer = setInterval(spawnParticle, 500);
    } else {
      clearInterval(spawnTimer); spawnTimer = null;
    }
  }, { threshold: 0.2 });
  obs.observe(section);

  /* ── YES BUTTON ── */
  const yesBtn = document.getElementById("prop-yes-btn");
  const noBtn  = document.getElementById("prop-no-btn");

  yesBtn.addEventListener("click", () => {
    /* 1 – Heart explosion confetti */
    const fire = (ratio, opts) => confetti(Object.assign({
      particleCount: Math.floor(300 * ratio),
      origin: { x: 0.5, y: 0.5 }
    }, opts));
    fire(0.3, { spread: 80,  startVelocity: 60, colors: ["#ff6eb4","#c2185b","#9b59b6"] });
    fire(0.25,{ spread: 120, startVelocity: 45, colors: ["#fff","#ffb3d9","#b76e79"] });
    fire(0.2, { spread: 200, startVelocity: 30, decay: 0.9, colors: ["#ff6eb4","#ffb3d9"] });
    fire(0.15,{ spread: 360, startVelocity: 20, shapes: ["circle"], colors: ["#ff6eb4","#c2185b"] });

    /* 2 – Multiple firework bursts */
    let fw = 0;
    const fwInt = setInterval(() => {
      confetti({
        particleCount: 90, angle: Math.random() * 360, spread: 80,
        startVelocity: 40, origin: { x: Math.random(), y: Math.random() * 0.6 },
        colors: ["#ff6eb4","#9b59b6","#fff","#ffb3d9","#e8b4b8"],
        ticks: 250, gravity: 0.7
      });
      if (++fw > 6) clearInterval(fwInt);
    }, 300);

    /* 3 – Screen glow pulse */
    gsap.to("body", { filter: "brightness(1.5) saturate(1.3)", duration: 0.4,
      yoyo: true, repeat: 5, ease: "power2.inOut",
      onComplete: () => document.body.style.filter = "" });

    /* 4 – Open WhatsApp after short delay */
    setTimeout(() => {
      window.open(
        "https://wa.me/918115868387?text=Yes%20I%20will%20be%20your%20only%20forever%20%E2%9D%A4%EF%B8%8F",
        "_blank"
      );
    }, 1800);
  });

  /* ── NO BUTTON ── */
  const noPopup    = document.getElementById("no-popup");
  const noEmoji    = document.getElementById("no-popup-emoji");
  const noMsg      = document.getElementById("no-popup-msg");
  let noClicks = 0;

  const noResponses = [
    { emoji: "🥺", msg: "Please think once again..." },
    { emoji: "❤️",  msg: "I promise to always make you smile." },
    { emoji: "🥹", msg: "Are you really sure? Give me one more chance..." }
  ];

  /* Click popup backdrop to dismiss */
  noPopup.addEventListener("click", e => {
    if (e.target === noPopup) hideNoPopup();
  });

  function showNoPopup(data) {
    noEmoji.textContent = data.emoji;
    noMsg.textContent   = data.msg;
    /* Re-trigger bounce animation */
    noPopup.classList.remove("show");
    void noPopup.offsetWidth; // reflow
    noPopup.classList.add("show");

    // Shake NO button
    gsap.fromTo(noBtn, { x: -8 }, { x: 8, duration: 0.08, repeat: 5, yoyo: true,
      onComplete: () => gsap.set(noBtn, { x: 0 }) });

    // Auto-hide after 2.8s
    setTimeout(hideNoPopup, 2800);
  }

  function hideNoPopup() {
    noPopup.classList.remove("show");
  }

  noBtn.addEventListener("click", () => {
    noClicks++;

    if (noClicks <= 3) {
      showNoPopup(noResponses[noClicks - 1]);
    }

    if (noClicks >= 3) {
      /* After 3rd click: shrink and remove NO button */
      setTimeout(() => {
        gsap.to(noBtn, {
          scale: 0, opacity: 0, duration: 0.7, ease: "back.in(1.7)",
          onComplete: () => {
            noBtn.remove();
            yesBtn.classList.add("only-yes");
            gsap.fromTo(yesBtn,
              { scale: 1.15 },
              { scale: 1.2, duration: 0.5, ease: "back.out(1.5)" }
            );
          }
        });
      }, 3200); // after popup auto-hides
    }
  });
}

/* ── Hook new features into continueBtn flow ── */
(function patchContinue() {
  const origBtn = document.getElementById("continue-btn");
  const _orig   = origBtn.onclick;

  /* We patch by listening AFTER the existing listener fires */
  origBtn.addEventListener("click", () => {
    /* Wait for main content to be visible (gsap callback delay ~1.3s) */
    setTimeout(() => {
      buildFlipbook();
      initProposal();
    }, 1400);
  });
})();
