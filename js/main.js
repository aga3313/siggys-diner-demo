import { CATEGORIES, MENU_ITEMS, formatPrice } from "./menu-data.js";
import { LOCATIONS, TESTIMONIALS } from "./site-data.js";

const clamp01 = (n) => Math.min(1, Math.max(0, n));

/* =========================================================
   NAV
   ========================================================= */
function initNav() {
  const nav = document.querySelector("[data-nav]");
  if (!nav) return;

  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const burger = document.getElementById("navBurger");
  const mobileNav = document.getElementById("mobileNav");
  const closeBtn = document.getElementById("mobileNavClose");
  if (!burger || !mobileNav || !closeBtn) return;

  function openMobileNav() {
    mobileNav.dataset.open = "true";
    burger.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }
  function closeMobileNav() {
    mobileNav.dataset.open = "false";
    burger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    burger.focus();
  }

  burger.addEventListener("click", openMobileNav);
  closeBtn.addEventListener("click", closeMobileNav);
  mobileNav.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMobileNav));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileNav.dataset.open === "true") closeMobileNav();
  });
}

/* =========================================================
   SCROLL-CONTROLLED HERO
   ========================================================= */
const HERO_FRAME_COUNT = 32;
const heroFramePath = (i) => `assets/images/hero-sequence/frame-${String(i).padStart(2, "0")}.jpg`;

function initHero() {
  const hero = document.querySelector("[data-hero]");
  const media = document.getElementById("heroMedia");
  if (!hero || !media) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) {
    document.documentElement.classList.add("is-reduced-motion");
    return; // static fallback poster, handled entirely in CSS/HTML
  }

  const phases = {
    opening: hero.querySelectorAll('[data-phase="opening"]'),
    middle: hero.querySelectorAll('[data-phase="middle"]'),
    final: hero.querySelectorAll('[data-phase="final"]'),
  };

  // The static fallback is only for no-JS/pre-init — once the frame stack
  // takes over, it must come out of the stack entirely. Left in place, two
  // semi-transparent frames compositing over it during every crossfade let
  // it bleed through underneath (worst around a 50/50 blend).
  const fallback = media.querySelector(".hero-fallback");
  if (fallback) fallback.style.display = "none";

  // Real footage frames pulled straight from the source video — each one is
  // already correctly composed (the camera move happened for real when it
  // was shot), so this only has to pick the right frame and blend into its
  // neighbor, not fake any motion.
  const frames = [];
  for (let i = 1; i <= HERO_FRAME_COUNT; i++) {
    const img = document.createElement("img");
    img.className = "hero-frame";
    img.alt = "";
    img.decoding = "async";
    img.src = heroFramePath(i);
    media.appendChild(img);
    frames.push(img);
  }

  let rafId = null;
  // Optimistic default: start the loop immediately so the hero works even if
  // IntersectionObserver is slow to report (e.g. a just-loaded page). The
  // observer below only ever narrows this to false as a perf optimization
  // once the hero has genuinely scrolled out of view.
  let inView = true;

  function computeProgress() {
    const rect = hero.getBoundingClientRect();
    const total = rect.height - window.innerHeight;
    if (total <= 0) return 0;
    return clamp01(-rect.top / total);
  }

  function setGroupOpacity(nodeList, value) {
    nodeList.forEach((el) => {
      el.style.opacity = String(value);
      el.style.visibility = value < 0.03 ? "hidden" : "visible";
    });
  }

  function applyPhaseVisibility(progress) {
    setGroupOpacity(phases.opening, 1 - clamp01(progress / 0.12));

    const midIn = clamp01((progress - 0.1) / 0.12);
    const midOut = 1 - clamp01((progress - 0.55) / 0.13);
    setGroupOpacity(phases.middle, Math.min(midIn, midOut));

    setGroupOpacity(phases.final, clamp01((progress - 0.72) / 0.2));
  }

  let lastI0 = -1;
  let lastI1 = -1;

  // Cross-dissolve between the two frames straddling the exact scroll
  // position, rather than snapping between them — this is what turns 32
  // discrete stills into what reads as continuous motion.
  function updateHeroFrames(progress) {
    const scaled = progress * (HERO_FRAME_COUNT - 1);
    const i0 = Math.floor(scaled);
    const i1 = Math.min(HERO_FRAME_COUNT - 1, i0 + 1);
    const frac = scaled - i0;

    if (i0 === lastI0 && i1 === lastI1) {
      // same neighboring pair as last call — just update the blend weight
      frames[i0].style.opacity = String(1 - frac);
      if (i1 !== i0) frames[i1].style.opacity = String(frac);
      return;
    }

    frames.forEach((img, idx) => {
      if (idx === i0) {
        img.style.opacity = String(1 - frac);
        img.style.visibility = "visible";
      } else if (idx === i1) {
        img.style.opacity = String(frac);
        img.style.visibility = "visible";
      } else {
        img.style.opacity = "0";
        img.style.visibility = "hidden";
      }
    });
    lastI0 = i0;
    lastI1 = i1;
  }

  function updateFrame() {
    const progress = computeProgress();
    applyPhaseVisibility(progress);
    updateHeroFrames(progress);
    return progress;
  }

  function tick() {
    updateFrame();
    rafId = inView ? requestAnimationFrame(tick) : null;
  }

  function startLoop() {
    if (rafId === null) rafId = requestAnimationFrame(tick);
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        inView = entry.isIntersecting;
        if (inView) startLoop();
      });
    },
    { threshold: 0 }
  );
  io.observe(hero);

  // Update immediately on the scroll event itself (not just via rAF) so the
  // layers are never more than one input event behind the scrollbar, even in
  // the rare case rAF gets throttled.
  window.addEventListener(
    "scroll",
    () => {
      updateFrame();
      if (inView) startLoop();
    },
    { passive: true }
  );

  updateFrame();
  startLoop();
}

/* =========================================================
   MENU EXPLORER
   ========================================================= */
let activeFilter = "all";

function renderMenuFilters() {
  const container = document.getElementById("menuFilters");
  if (!container) return;

  CATEGORIES.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-pill";
    btn.dataset.filter = cat.id;
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", "false");
    btn.textContent = cat.label;
    container.appendChild(btn);
  });

  container.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    setActiveFilter(btn.dataset.filter);
  });
}

function setActiveFilter(filter) {
  activeFilter = filter;
  document.querySelectorAll(".filter-pill").forEach((btn) => {
    const isActive = btn.dataset.filter === filter;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });
  renderMenuList();
}

function renderMenuList() {
  const list = document.getElementById("menuList");
  if (!list) return;
  list.innerHTML = "";

  const items = activeFilter === "all" ? MENU_ITEMS : MENU_ITEMS.filter((i) => i.category === activeFilter);

  if (!items.length) {
    const empty = document.createElement("p");
    empty.className = "menu-empty";
    empty.textContent = "No items in this category yet.";
    list.appendChild(empty);
    return;
  }

  items.forEach((item, idx) => {
    const row = document.createElement("div");
    row.className = "menu-item reveal";
    row.style.transitionDelay = `${Math.min(idx * 40, 360)}ms`;
    const nameEl = document.createElement("div");
    nameEl.className = "menu-item-left";

    const nameRow = document.createElement("div");
    nameRow.className = "menu-item-name";
    const nameSpan = document.createElement("span");
    nameSpan.textContent = item.name;
    nameRow.appendChild(nameSpan);
    if (item.tag) {
      const tag = document.createElement("span");
      tag.className = "menu-item-tag";
      tag.textContent = item.tag;
      nameRow.appendChild(tag);
    }

    const desc = document.createElement("p");
    desc.className = "menu-item-desc";
    desc.textContent = item.description;

    nameEl.appendChild(nameRow);
    nameEl.appendChild(desc);

    const price = document.createElement("span");
    price.className = "menu-item-price";
    price.textContent = formatPrice(item.price);

    row.appendChild(nameEl);
    row.appendChild(price);
    list.appendChild(row);
  });

  initReveal(list);
}

/* =========================================================
   TESTIMONIALS
   ========================================================= */
function renderTestimonials() {
  const row = document.getElementById("testimonialRow");
  if (!row) return;
  TESTIMONIALS.forEach((t) => {
    const el = document.createElement("div");
    el.className = "testimonial reveal";
    const bq = document.createElement("blockquote");
    bq.textContent = `“${t.quote}”`;
    const cite = document.createElement("cite");
    cite.textContent = t.context;
    el.appendChild(bq);
    el.appendChild(cite);
    row.appendChild(el);
  });
}

/* =========================================================
   VISIT + FOOTER LOCATIONS
   ========================================================= */
function renderVisit() {
  const grid = document.getElementById("visitGrid");
  if (!grid) return;

  LOCATIONS.forEach((loc) => {
    const card = document.createElement("article");
    card.className = `location-card reveal${loc.primary ? " is-primary" : ""}`;

    const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loc.mapQuery)}`;

    const hoursHtml = loc.hours
      .map((h) => `<div><span>${h.days}</span><span>${h.time}</span></div>`)
      .join("");

    card.innerHTML = `
      <div class="location-map" aria-hidden="true"></div>
      <h3>${loc.label}${loc.primary ? " — Flagship" : ""}</h3>
      <p class="location-address">${loc.address}</p>
      <div class="location-hours">${hoursHtml}</div>
      <div class="location-actions">
        <a class="btn btn-primary" href="${mapsHref}" target="_blank" rel="noopener">Get Directions</a>
        ${loc.phone ? `<a class="btn btn-secondary" href="tel:${loc.phoneHref}">${loc.phone}</a>` : ""}
      </div>
    `;
    grid.appendChild(card);
  });
}

function renderFooterLocations() {
  const el = document.getElementById("footerLocations");
  if (!el) return;
  LOCATIONS.forEach((loc) => {
    const p = document.createElement("p");
    p.innerHTML = `<strong>${loc.label}</strong><br>${loc.address}${loc.phone ? `<br>${loc.phone}` : ""}`;
    el.appendChild(p);
  });
}

/* =========================================================
   REVEAL ON SCROLL
   ========================================================= */
function initReveal(scope) {
  const els = (scope || document).querySelectorAll(".reveal:not(.is-visible)");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
  );
  els.forEach((el) => io.observe(el));
}

/* =========================================================
   ATMOSPHERE PARALLAX
   ========================================================= */
function initParallax() {
  const img = document.querySelector(".atmosphere img");
  if (!img) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let ticking = false;

  function update() {
    const rect = img.parentElement.getBoundingClientRect();
    const vh = window.innerHeight;
    // 0 as the section enters from the bottom, 1 as it exits the top.
    const progress = clamp01((vh - rect.top) / (vh + rect.height));
    const offset = (progress - 0.5) * 36; // small, slow drift — not a scroll gimmick
    img.style.transform = `translateY(${offset.toFixed(1)}px) scale(1.1)`;
    ticking = false;
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  update();
}

/* =========================================================
   BOOTSTRAP
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  initNav();
  renderMenuFilters();
  renderMenuList();
  renderTestimonials();
  renderVisit();
  renderFooterLocations();
  initReveal();
  initHero();
  initParallax();
});
