const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 1. Sticky chrome glass on scroll
const topChrome = document.querySelector(".top-chrome");
window.addEventListener(
  "scroll",
  () => {
    if (!topChrome) return;
    topChrome.classList.toggle("is-scrolled", window.scrollY > 24);
  },
  { passive: true }
);

// 2. Orvante-style sliding pill navigation
const navPill = document.getElementById("navPill");
const navSlider = document.getElementById("navSlider");
const navLinks = navPill ? Array.from(navPill.querySelectorAll(".nav-link")) : [];

function moveSliderTo(link) {
  if (!navPill || !navSlider || !link) return;
  const pillRect = navPill.getBoundingClientRect();
  const linkRect = link.getBoundingClientRect();
  navSlider.style.width = `${linkRect.width}px`;
  navSlider.style.transform = `translateX(${linkRect.left - pillRect.left - 4}px)`;
}

if (navLinks.length && navSlider) {
  let activeLink = navLinks.find((l) => l.classList.contains("is-active")) || navLinks[0];
  requestAnimationFrame(() => moveSliderTo(activeLink));
  window.addEventListener("resize", () => moveSliderTo(activeLink));

  navLinks.forEach((link) => {
    link.addEventListener("mouseenter", () => {
      navLinks.forEach((l) => l.classList.remove("is-hovered"));
      link.classList.add("is-hovered");
      moveSliderTo(link);
    });
    link.addEventListener("click", () => {
      activeLink = link;
      navLinks.forEach((l) => l.classList.remove("is-active"));
      link.classList.add("is-active");
      moveSliderTo(activeLink);
    });
  });

  navPill.addEventListener("mouseleave", () => {
    navLinks.forEach((l) => l.classList.remove("is-hovered"));
    moveSliderTo(activeLink);
  });
}

// 3. Mobile drawer toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileDrawer = document.getElementById("mobileDrawer");

if (mobileMenuBtn && mobileDrawer) {
  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = mobileMenuBtn.getAttribute("aria-expanded") === "true";
    mobileMenuBtn.setAttribute("aria-expanded", String(!isOpen));
    mobileDrawer.hidden = isOpen;
  });

  mobileDrawer.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      mobileDrawer.hidden = true;
    });
  });
}

// 4. Hero subtle parallax drift (0.12x scroll)
const heroVideo = document.getElementById("heroVideo");
if (heroVideo && !prefersReduced) {
  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY < window.innerHeight * 1.2) {
        heroVideo.style.transform = `translate3d(0, ${window.scrollY * 0.12}px, 0)`;
      }
    },
    { passive: true }
  );
}

// 5. Orvante Signature: Scroll-scrubbed word-by-word manifesto fill (grey -> crisp white)
const manifestoEl = document.getElementById("manifestoText");
if (manifestoEl) {
  const words = manifestoEl.textContent.trim().split(/\s+/);
  manifestoEl.innerHTML = words
    .map((w) => `<span class="manifesto-word">${w}</span>`)
    .join(" ");

  const wordSpans = Array.from(manifestoEl.querySelectorAll(".manifesto-word"));

  function updateManifestoFill() {
    if (prefersReduced) {
      wordSpans.forEach((s) => (s.style.color = "#f4f6f4"));
      return;
    }
    const rect = manifestoEl.getBoundingClientRect();
    const vh = window.innerHeight;
    const start = vh * 0.86;
    const end = vh * 0.24;
    const rawProgress = (start - rect.top) / (start - end + rect.height * 0.45);
    const progress = Math.max(0, Math.min(1, rawProgress));
    const head = progress * (wordSpans.length + 3);

    wordSpans.forEach((span, idx) => {
      const t = Math.max(0, Math.min(1, (head - idx) / 3));
      const r = Math.round(76 + (244 - 76) * t);
      const g = Math.round(94 + (246 - 94) * t);
      const b = Math.round(85 + (244 - 85) * t);
      span.style.color = `rgb(${r}, ${g}, ${b})`;
    });
  }

  updateManifestoFill();
  window.addEventListener("scroll", updateManifestoFill, { passive: true });
  window.addEventListener("resize", updateManifestoFill);
}

// 6. Animated count-up metrics (hero on load, trust panel on intersect)
function animateCounter(el, target, suffix = "", duration = 1200) {
  if (prefersReduced) {
    el.textContent = `${target.toLocaleString()}${suffix}`;
    return;
  }
  const startTime = performance.now();
  function tick(now) {
    const p = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    const val = Math.round(target * eased);
    el.textContent = `${val.toLocaleString()}${suffix}`;
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

document.querySelectorAll("[data-count]").forEach((el) => {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix || "";
  animateCounter(el, target, suffix, 1350);
});

const trustPanel = document.getElementById("trustPanel");
if (trustPanel) {
  const trustCounters = trustPanel.querySelectorAll("[data-trust-count]");
  let trustRan = false;
  const observer = new IntersectionObserver(
    (entries) => {
      if (trustRan) return;
      if (entries.some((e) => e.isIntersecting)) {
        trustRan = true;
        trustCounters.forEach((el) => {
          animateCounter(el, Number(el.dataset.trustCount), el.dataset.suffix || "", 1300);
        });
        observer.disconnect();
      }
    },
    { threshold: 0.25 }
  );
  observer.observe(trustPanel);
}

// 7. Interactive Mobile Gullit 3-Model Fleet Explorer
const FLEET_MODELS = {
  modelA: {
    title: "Flat-Pack Push-Cart Store",
    badge: "No Rear Wheels Needed",
    img: "assets/model-a-pushcart.jpg",
    alt: "Model A Flat-Pack Push-Cart Store studio photograph",
    desc: "Zero-pedal flat-pack steel retail push-cart with rear push handlebar, chain-supported fold-out side counters, multi-tier upper shelving, front swivel caster, and branded Oxford canopy. Designed to mount onto buyer's existing 20-inch rear wheel stock.",
    vol: "1,000 Phase 1 pilot / 40,000 per year",
    drive: "Zero-pedal push frame, CO2/MAG welded steel display panels, swivel caster",
    load: "Multi-tier shelves, fold-out counters, branded UV/waterproof Oxford canopy",
    hq: "500+ nested flat-pack kits per 40ft HQ container"
  },
  modelB: {
    title: "6-Speed Event & Vending Cycle",
    badge: "Turnkey CKD Kit",
    img: "assets/model-b-vending-cycle.jpg",
    alt: "Model B 6-Speed Event and Vending Cycle studio photograph",
    desc: "Heavy-duty 26-inch cargo chassis built with a wide-range 36T x 14-34T 6-speed drivetrain for Addis Ababa hills, paired with a pre-drilled bolt-on rear steel display rack, multi-tier shelves, side pegboard, fold-out counter, and branded Oxford canopy.",
    vol: "1,000 Phase 1 pilot / 50,000 per year",
    drive: "36T x 14-34T indexed 6-speed, Shimano Tourney TZ / LTWOO class",
    load: "36H heavy rims, 14G galvanized spokes, 80-120 kg retail load",
    hq: "350-450 nested turnkey kits per 40ft HQ container"
  },
  modelC: {
    title: "Detachable 2-Wheel Trailer",
    badge: "Universal Bike Tow Hitch",
    img: "assets/model-c-trailer.jpg",
    alt: "Model C Detachable 2-Wheel Vending Trailer studio photograph",
    desc: "Heavy-duty towable retail trailer kit with universal bicycle tow hitch, dual 20-inch heavy-duty wheelsets, lower lockable steel storage box, three-tier display shelving, fold-out service counters, and full scalloped branded Oxford canopy.",
    vol: "500 Phase 1 pilot / 30,000 per year",
    drive: "Universal bicycle tow hitch (trailer unit only, no front pedal bike)",
    load: "2 x 20-inch heavy wheelsets (36H rims, 14G spokes), lockable storage box",
    hq: "450-550 nested trailer kits per 40ft HQ container"
  }
};

const fleetTabs = document.querySelectorAll(".fleet-tab");
const fleetImg = document.getElementById("fleetImg");
const fleetTitle = document.getElementById("fleetTitle");
const fleetBadge = document.getElementById("fleetBadge");
const fleetDesc = document.getElementById("fleetDesc");
const specVol = document.getElementById("specVol");
const specDrive = document.getElementById("specDrive");
const specLoad = document.getElementById("specLoad");
const specHq = document.getElementById("specHq");

fleetTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const model = FLEET_MODELS[tab.dataset.model];
    if (!model) return;
    fleetTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
    fleetImg.src = model.img;
    fleetImg.alt = model.alt;
    fleetTitle.textContent = model.title;
    fleetBadge.textContent = model.badge;
    fleetDesc.textContent = model.desc;
    specVol.textContent = model.vol;
    specDrive.textContent = model.drive;
    specLoad.textContent = model.load;
    specHq.textContent = model.hq;
  });
});

// 8. Honest WhatsApp & Clipboard Inquiry Builder
const inquiryForm = document.getElementById("inquiryForm");
const copySummaryBtn = document.getElementById("copySummaryBtn");
const formStatus = document.getElementById("formStatus");

function formatInquiry() {
  const name = document.getElementById("inqName").value.trim() || "Prospective Partner";
  const org = document.getElementById("inqOrg").value.trim();
  const division = document.getElementById("inqDivision").value;
  const notes = document.getElementById("inqNotes").value.trim();

  return [
    "Hello Golden Valley Holdings,",
    `Name: ${name}`,
    org ? `Organization: ${org}` : null,
    `Division: ${division}`,
    notes ? `Details: ${notes}` : null
  ]
    .filter(Boolean)
    .join("\n");
}

if (inquiryForm) {
  inquiryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = formatInquiry();
    window.open(`https://wa.me/251929398040?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    formStatus.textContent = "Opened WhatsApp inquiry to +251 929 398 040.";
  });
}

if (copySummaryBtn) {
  copySummaryBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(formatInquiry());
      formStatus.textContent = "Inquiry summary copied to clipboard.";
    } catch {
      formStatus.textContent = "Clipboard access unavailable. Use Open WhatsApp inquiry.";
    }
  });
}
