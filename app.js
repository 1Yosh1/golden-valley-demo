const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 1. Sticky chrome glass on scroll
const topChrome = document.querySelector(".top-chrome");
window.addEventListener(
  "scroll",
  () => {
    if (topChrome) topChrome.classList.toggle("is-scrolled", window.scrollY > 24);
  },
  { passive: true }
);

// 2. Orvante sliding pill navigation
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

// 3. Mobile menu toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileDrawer = document.getElementById("mobileDrawer");
if (mobileMenuBtn && mobileDrawer) {
  mobileMenuBtn.addEventListener("click", () => {
    const open = mobileMenuBtn.getAttribute("aria-expanded") === "true";
    mobileMenuBtn.setAttribute("aria-expanded", String(!open));
    mobileDrawer.hidden = open;
  });
  mobileDrawer.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      mobileDrawer.hidden = true;
    })
  );
}

// 4. Full EN / AM (Amharic) Bilingual Toggle (fixing partial translation bug on goldenvalleyplc.com)
const I18N = {
  en: {
    nav_network: "Network",
    nav_ecosystem: "Ecosystem",
    nav_fleet: "Mobile Gullit",
    nav_academy: "Academy",
    nav_roadmap: "Roadmap",
    nav_media: "Media",
    nav_contact: "Contact",
    hero_tagline: "Building Ethiopia's Silicon Valley",
    hero_lead:
      "Golden Valley Holdings connects 10 ventures across finance, agro-industry, commerce, logistics, executive education, and media to build a self-reliant Ethiopian business ecosystem.",
    hero_cta_primary: "Explore our ecosystem",
    hero_cta_secondary: "Executive advisory",
    hero_partner_link: "Partner with Golden Valley",
    kpi_est: "Established",
    kpi_ventures: "Ecosystem ventures",
    kpi_team: "Core team",
    kpi_target: "Global market target",
    vision_label: "Our vision",
    mission_label: "Our mission",
    network_heading: "Connected ideas. Measurable growth in motion.",
    chart_heading: "Ecosystem growth & industrial scale telemetry",
    ecosystem_heading: "Ten connected ventures across six sectors",
    academy_heading: "Executive advisory & practical enterprise education",
    roadmap_heading: "The journey ahead: 2023 to 2030",
    media_heading: "Media, civic dialogue & the Golden Valley Journal",
    contact_heading: "Build with Golden Valley"
  },
  am: {
    nav_network: "ኔትወርክ",
    nav_ecosystem: "ኢኮሲስተም",
    nav_fleet: "ሞባይል ጉሊት",
    nav_academy: "አካዳሚ",
    nav_roadmap: "ፍኖተ ካርታ",
    nav_media: "ሚዲያ",
    nav_contact: "ያግኙን",
    hero_tagline: "የኢትዮጵያን ሲሊከን ቫሊ መገንባት",
    hero_lead:
      "ጎልደን ቫሊ ሆልዲንግስ ፋይናንስን፣ አግሮ ኢንዱስትሪን፣ ንግድን፣ ሎጂስቲክስን፣ ትምህርትን እና ሚዲያን በ10 ተያያዥ ድርጅቶች በማገናኘት ጠንካራ የኢትዮጵያ ቢዝነስ ኢኮሲስተም ይገነባል።",
    hero_cta_primary: "ኢኮሲስተማችንን ይመልከቱ",
    hero_cta_secondary: "የስራ አመራር ምክር",
    hero_partner_link: "ከጎልደን ቫሊ ጋር ይስሩ",
    kpi_est: "የተመሰረተበት",
    kpi_ventures: "ተያያዥ ድርጅቶች",
    kpi_team: "ዋና ቡድን",
    kpi_target: "የዓለም ገበያ ግብ",
    vision_label: "ራዕያችን",
    mission_label: "ተልዕኳችን",
    network_heading: "የተሳሰሩ ሀሳቦች እና የጋራ እድገት",
    chart_heading: "የኢኮሲስተም እድገት እና የምርት መጠን መረጃ",
    ecosystem_heading: "በስድስት ዘርፎች የተሳሰሩ አስር ድርጅቶች",
    academy_heading: "የቢዝነስ ምክር እና ተግባራዊ የአመራር ስልጠና",
    roadmap_heading: "የእድገት ፍኖተ ካርታ፡ 2023 - 2030",
    media_heading: "ሚዲያ፣ የህዝብ ውይይት እና ጆርናል",
    contact_heading: "ከጎልደን ቫሊ ጋር ይገንቡ"
  }
};

let currentLang = "en";
const langToggle = document.getElementById("langToggle");
if (langToggle) {
  langToggle.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "am" : "en";
    langToggle.textContent = currentLang === "en" ? "አማ" : "EN";
    document.documentElement.lang = currentLang === "en" ? "en" : "am";
    const dict = I18N[currentLang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });
    const activeNav = navLinks.find((l) => l.classList.contains("is-active"));
    if (activeNav) requestAnimationFrame(() => moveSliderTo(activeNav));
  });
}

// 5. Hero 5-Slide Interactive Highlight Carousel (Upgraded from goldenvalleyplc.com)
const HERO_SLIDES = [
  {
    tag: "Our vision",
    title: "Building Ethiopia's Silicon Valley",
    desc: "A connected home for enterprise, knowledge, and innovation.",
    img: "assets/hero-mobile-gullit.jpg"
  },
  {
    tag: "Our home",
    title: "Rooted in Addis Ababa & Hawassa",
    desc: "An Ethiopian ecosystem built locally with a global outlook.",
    img: "assets/assembly-bole.jpg"
  },
  {
    tag: "Agro & nutrition",
    title: "Connecting farms to urban markets",
    desc: "Supporting inclusive food value chains from outgrowers to retail.",
    img: "assets/model-c-trailer.jpg"
  },
  {
    tag: "Advisory & education",
    title: "Growing business leadership",
    desc: "Practical MBO, OKR, coding, and executive strategy programs.",
    img: "assets/model-a-pushcart.jpg"
  },
  {
    tag: "Enterprise & trade",
    title: "Mobile Gullit CKD fleet rollout",
    desc: "2,500-unit Phase 1 pilot scaling local assembly in Bole.",
    img: "assets/model-b-vending-cycle.jpg"
  }
];

let slideIdx = 0;
let slidePaused = prefersReduced;
const slideTag = document.getElementById("slideTag");
const slideTitle = document.getElementById("slideTitle");
const slideDesc = document.getElementById("slideDesc");
const slideCounter = document.getElementById("slideCounter");
const slideImage = document.getElementById("slideImage");
const heroProgressFill = document.getElementById("heroProgressFill");

function renderSlide(index) {
  slideIdx = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
  const s = HERO_SLIDES[slideIdx];
  if (!slideTitle) return;
  slideTag.textContent = s.tag;
  slideTitle.textContent = s.title;
  slideDesc.textContent = s.desc;
  slideCounter.textContent = `0${slideIdx + 1} / 0${HERO_SLIDES.length}`;
  slideImage.src = s.img;
  if (heroProgressFill) heroProgressFill.style.width = `${((slideIdx + 1) / HERO_SLIDES.length) * 100}%`;
}

renderSlide(0);
let slideTimer = setInterval(() => {
  if (!slidePaused) renderSlide(slideIdx + 1);
}, 5200);

document.getElementById("slidePrev")?.addEventListener("click", () => renderSlide(slideIdx - 1));
document.getElementById("slideNext")?.addEventListener("click", () => renderSlide(slideIdx + 1));
document.getElementById("slidePause")?.addEventListener("click", (e) => {
  slidePaused = !slidePaused;
  e.currentTarget.setAttribute("aria-label", slidePaused ? "Play highlight rotation" : "Pause highlight rotation");
});

// 6. Hero parallax drift + Scroll-scrubbed Manifesto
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

const manifestoEl = document.getElementById("manifestoText");
if (manifestoEl) {
  const words = manifestoEl.textContent.trim().split(/\s+/);
  manifestoEl.innerHTML = words.map((w) => `<span class="manifesto-word">${w}</span>`).join(" ");
  const wordSpans = Array.from(manifestoEl.querySelectorAll(".manifesto-word"));

  function updateManifesto() {
    if (prefersReduced) {
      wordSpans.forEach((s) => (s.style.color = "#f4f6f4"));
      return;
    }
    const rect = manifestoEl.getBoundingClientRect();
    const vh = window.innerHeight;
    const raw = (vh * 0.86 - rect.top) / (vh * 0.62 + rect.height * 0.45);
    const p = Math.max(0, Math.min(1, raw));
    const head = p * (wordSpans.length + 3);
    wordSpans.forEach((span, idx) => {
      const t = Math.max(0, Math.min(1, (head - idx) / 3));
      span.style.color = `rgb(${Math.round(76 + 168 * t)}, ${Math.round(94 + 152 * t)}, ${Math.round(85 + 159 * t)})`;
    });
  }
  updateManifesto();
  window.addEventListener("scroll", updateManifesto, { passive: true });
}

// 7. Counters
function animateCounter(el, target, suffix = "", raw = false, duration = 1150) {
  if (prefersReduced) {
    el.textContent = raw ? `${target}${suffix}` : `${target.toLocaleString()}${suffix}`;
    return;
  }
  const start = performance.now();
  function tick(now) {
    const p = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    const val = Math.round(target * eased);
    el.textContent = raw ? `${val}${suffix}` : `${val.toLocaleString()}${suffix}`;
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

document.querySelectorAll("[data-count]").forEach((el) => {
  animateCounter(el, Number(el.dataset.count), el.dataset.suffix || "", el.dataset.raw === "true");
});

const trustPanel = document.getElementById("trustPanel");
if (trustPanel) {
  let ran = false;
  const io = new IntersectionObserver(
    (entries) => {
      if (ran) return;
      if (entries.some((e) => e.isIntersecting)) {
        ran = true;
        trustPanel.querySelectorAll("[data-trust-count]").forEach((el) => {
          animateCounter(el, Number(el.dataset.trustCount), el.dataset.suffix || "");
        });
        io.disconnect();
      }
    },
    { threshold: 0.25 }
  );
  io.observe(trustPanel);
}

// 8. ALL 10 VENTURES DATA (Exact inventory from goldenvalleyplc.com/ecosystem)
const VENTURES = [
  {
    id: "fromi",
    name: "Fromi Sacco",
    category: "Finance",
    badge: "19 Financial Products",
    summary: "Member-owned savings and credit cooperative providing tailored accounts and enterprise loans for households, women entrepreneurs, agri-business, and mobile vending fleets.",
    products: [
      "SME Savings", "Commercial Savings", "Agri-Business", "Etege Women Entrepreneurs",
      "Shariah / Interest-Free", "Gulit Mart Savings & Loan", "Tricycle & Vehicle Loan",
      "Green Energy Finance", "Golden Village Smart Housing", "Emergency Credit",
      "Study @ GV SBT", "Awdamet & Asset Loans"
    ],
    url: "https://fromisacco.com/"
  },
  {
    id: "ethiopian-garden",
    name: "Ethiopian Garden Share Company",
    category: "Agro & Nutrition",
    badge: "Outgrower Network",
    summary: "Integrated agro-processing enterprise linking smallholder outgrowers in Hawassa and the Rift Valley with mixed farming, aquaculture, fortified foods, and urban markets.",
    products: [
      "Smallholder Outgrower Networks", "Mixed Farming & Aquaculture",
      "Fortified Foods", "Hygienic Food Processing", "Urban & Regional Distribution"
    ]
  },
  {
    id: "belcha",
    name: "Belcha Coffee",
    category: "Agro & Nutrition",
    badge: "Coffee Value Chain",
    summary: "Specialty Ethiopian coffee brand bridging highland producers directly with domestic hospitality and global consumer markets.",
    products: ["Roasted Ethiopian Coffee", "Origin Sourcing", "Consumer & B2B Retail Packs"]
  },
  {
    id: "gulit-mart",
    name: "Gulit Mart (Mobile Gullit)",
    category: "Commerce & Logistics",
    badge: "Flagship CKD Fleet",
    summary: "Community micro-retail network deploying locally assembled flat-pack push-carts, 6-speed vending cycles, and detachable trailers for youth street commerce.",
    products: [
      "Model A Flat-Pack Push-Cart", "Model B 6-Speed Vending Cycle",
      "Model C 2-Wheel Vending Trailer", "Bole CKD Assembly Hub", "Micro-Distribution"
    ]
  },
  {
    id: "adulis",
    name: "Adulis Gebeya",
    category: "Commerce & Logistics",
    badge: "Digital Commerce",
    summary: "Digital marketplace connecting Ethiopian merchants, ecosystem producers, and local retailers with modern commerce infrastructure.",
    products: ["Digital Marketplace", "Merchant Onboarding", "Ecosystem B2B Trade"]
  },
  {
    id: "velocity",
    name: "Velocity Distribution & Logistics",
    category: "Commerce & Logistics",
    badge: "Supply Chain",
    summary: "Integrated logistics and distribution backbone coordinating Djibouti–Modjo import flows and last-mile fulfillment across Golden Valley ventures.",
    products: ["Inter-Venture Fulfillment", "Last-Mile Distribution", "Supply Chain Coordination"]
  },
  {
    id: "business-360",
    name: "Business 360 Consulting Firm",
    category: "Advisory & Education",
    badge: "Executive Advisory",
    summary: "Corporate strategy and organizational execution firm delivering MBO/OKR management systems and the flagship 'Get Ahead of the Competition' executive masterclass.",
    products: [
      "Strategic Advisory", "MBO & OKR Systems", "3-Day Executive Masterclass",
      "5-Year Purpose Blueprint", "90-Day Cash-Flow Tracker"
    ]
  },
  {
    id: "gv-school",
    name: "GV School of Business & Technology",
    category: "Advisory & Education",
    badge: "Tech & Leadership",
    summary: "Applied business and technology academy building Ethiopia's next generation of software engineers, robotics builders, and enterprise managers.",
    products: ["Coding Bootcamps", "Robotics Labs", "Hardware Architecture", "Leadership Education", "E-Learning"]
  },
  {
    id: "kallel-tv",
    name: "Kallel TV",
    category: "Media & Civic",
    badge: "Business Media",
    summary: "Ethiopian entrepreneurship and leadership media platform broadcasting practical business tips, startup ideas, marketing playbooks, and executive talks.",
    products: ["Business Tips", "Marketing Strategies", "Startup Ideas", "Motivational Talks", "Leadership Skills"],
    url: "https://kallelmedia.com/"
  },
  {
    id: "yewenze-lij",
    name: "Yewenze Lij Socio-Economic Forum",
    category: "Media & Civic",
    badge: "Civic Dialogue",
    summary: "Public intellectual and business community convening Oxford-style economic debates, policy panels, the African Economic Club, and executive breakfast clubs.",
    products: ["Oxford-Style Debates", "Economic Panel Discussions", "African Economic Club", "Executive Breakfast Clubs"],
    url: "https://app.tasklence.com/"
  }
];

// 9. REBUILT 6-SECTOR NETWORK DIAGRAM CONTROLLER (Zero blank-panel bugs!)
const SECTORS = {
  finance: {
    num: "01",
    title: "Capital that enables growth",
    desc: "Fromi Sacco connects member savings and credit with households and growing enterprises across 12 savings products and 7 tailored loan lines.",
    ventures: ["fromi"],
    category: "Finance",
    synergy: "Finances Gulit Mart mobile vending tricycles, Ethiopian Garden outgrowers, and Study @ GV SBT tuition accounts."
  },
  agriculture: {
    num: "02",
    title: "From farms to food markets",
    desc: "Ethiopian Garden Share Company and Belcha Coffee unite smallholder outgrowers, integrated aquaculture, processing, and branded retail.",
    ventures: ["ethiopian-garden", "belcha"],
    category: "Agro & Nutrition",
    synergy: "Supplies hygienically packaged fortified foods and Ethiopian coffee directly into Gulit Mart and Adulis Gebeya."
  },
  commerce: {
    num: "03",
    title: "Markets that connect people",
    desc: "Adulis Gebeya and Gulit Mart bridge digital marketplaces with standardized street-level micro-retail across Addis Ababa.",
    ventures: ["adulis", "gulit-mart"],
    category: "Commerce & Logistics",
    synergy: "Creates urban retail demand for Ethiopian Garden harvests while giving youth accessible storefront ownership."
  },
  logistics: {
    num: "04",
    title: "Moving value across the network",
    desc: "Velocity Distribution & Logistics coordinates bulk CKD container inflows through Djibouti and Modjo alongside local urban distribution.",
    ventures: ["velocity"],
    category: "Commerce & Logistics",
    synergy: "Moves raw CKD kits to the Bole assembly floor and delivers finished food and retail goods across city zones."
  },
  education: {
    num: "05",
    title: "Knowledge for the next generation",
    desc: "Business 360 Consulting Firm and GV School of Business & Technology build MBO/OKR management rigor, coding, and hardware engineering talent.",
    ventures: ["business-360", "gv-school"],
    category: "Advisory & Education",
    synergy: "Trains founders, cooperative leaders, and technical assembly teams scaling Golden Valley ventures."
  },
  media: {
    num: "06",
    title: "Ideas that reach communities",
    desc: "Kallel TV and the Yewenze Lij Socio-Economic Forum expand entrepreneurial mindset, Oxford-style economic debate, and business literacy.",
    ventures: ["kallel-tv", "yewenze-lij"],
    category: "Media & Civic",
    synergy: "Drives national awareness, recruits new youth entrepreneurs, and builds public trust across all 10 ventures."
  }
};

const sectorOrder = Object.keys(SECTORS);
let activeSector = "finance";
let netPaused = prefersReduced;

const sectorCounter = document.getElementById("sectorCounter");
const sectorTitle = document.getElementById("sectorTitle");
const sectorDesc = document.getElementById("sectorDesc");
const sectorSynergy = document.getElementById("sectorSynergy");
const sectorVentureChips = document.getElementById("sectorVentureChips");
const networkToggleBtn = document.getElementById("networkToggleBtn");
const sectorExploreBtn = document.getElementById("sectorExploreBtn");

function selectSector(key) {
  const s = SECTORS[key];
  if (!s) return;
  activeSector = key;

  document.querySelectorAll(".net-node").forEach((n) => n.classList.toggle("is-active", n.dataset.sector === key));
  document.querySelectorAll(".spoke-path").forEach((p) => p.classList.toggle("is-active", p.id === `spoke-${key}`));
  document.querySelectorAll(".sector-pill").forEach((b) => b.classList.toggle("is-active", b.dataset.sector === key));

  sectorCounter.textContent = `Sector ${s.num} / 06`;
  sectorTitle.textContent = s.title;
  sectorDesc.textContent = s.desc;
  sectorSynergy.textContent = s.synergy;

  sectorVentureChips.innerHTML = "";
  s.ventures.forEach((vid) => {
    const v = VENTURES.find((item) => item.id === vid);
    if (!v) return;
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "sector-venture-chip";
    chip.textContent = v.name;
    chip.addEventListener("click", () => openVentureModal(v));
    sectorVentureChips.appendChild(chip);
  });

  if (sectorExploreBtn) {
    sectorExploreBtn.onclick = () => filterVentures(s.category);
  }
}

document.querySelectorAll(".net-node, .sector-pill").forEach((el) => {
  el.addEventListener("click", () => selectSector(el.dataset.sector));
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      selectSector(el.dataset.sector);
    }
  });
});

if (networkToggleBtn) {
  networkToggleBtn.textContent = netPaused ? "Play cycle" : "Pause cycle";
  networkToggleBtn.addEventListener("click", () => {
    netPaused = !netPaused;
    networkToggleBtn.textContent = netPaused ? "Play cycle" : "Pause cycle";
  });
}

selectSector("finance");
setInterval(() => {
  if (netPaused) return;
  const next = sectorOrder[(sectorOrder.indexOf(activeSector) + 1) % sectorOrder.length];
  selectSector(next);
}, 4600);

// 10. REAL INTERACTIVE STATISTICAL CHART (2 Modes: 2023-2030 Trajectory & Mobile Gullit CKD Scale)
const TRAJECTORY_DATA = [
  {
    year: "2023",
    ventures: 2,
    sectors: 2,
    valueLabel: "2 Ventures",
    title: "2023 Founding in Addis Ababa",
    desc: "Establishment of the Golden Valley Holdings vision, laying the groundwork for connected Ethiopian enterprise and technology.",
    m1Label: "Active sectors",
    m1Val: "2 of 6",
    m2Label: "Focus",
    m2Val: "Ecosystem design"
  },
  {
    year: "2024",
    ventures: 5,
    sectors: 4,
    valueLabel: "5 Ventures",
    title: "2024 Core Product Architecture",
    desc: "Launch of Fromi Sacco savings/credit architecture, Business 360 curricula, Kallel TV media, and brand ecosystem identity.",
    m1Label: "Active sectors",
    m1Val: "4 of 6",
    m2Label: "Milestone",
    m2Val: "19 SACCO products"
  },
  {
    year: "2025",
    ventures: 8,
    sectors: 6,
    valueLabel: "8 Ventures",
    title: "2025 Multi-Sector Rollout",
    desc: "All six sectors active across finance, agro-industry, commerce, logistics, education, and civic media with strategic alliances.",
    m1Label: "Active sectors",
    m1Val: "6 of 6",
    m2Label: "Footprint",
    m2Val: "Addis & Hawassa"
  },
  {
    year: "2026",
    ventures: 10,
    sectors: 6,
    valueLabel: "10 Ventures",
    title: "2026 Bole CKD Assembly Pilot",
    desc: "Ten connected ventures operating together alongside the 2,500-unit Mobile Gullit Phase 1 turnkey CKD pilot assembly program.",
    m1Label: "Pilot fleet",
    m1Val: "2,500 CKD units",
    m2Label: "Core team",
    m2Val: "15+ specialists"
  },
  {
    year: "2027",
    ventures: 12,
    sectors: 6,
    valueLabel: "120K Units/Yr",
    title: "2027 Industrial Scale & Agro-Processing",
    desc: "Planned Phase 2 industrial recognition: 120,000/yr recurring CKD assembly capacity and expanded Ethiopian Garden agro-processing.",
    m1Label: "CKD target",
    m1Val: "120,000 / yr",
    m2Label: "Compliance",
    m2Val: "ISO-9001 / 4210"
  },
  {
    year: "2030",
    ventures: 15,
    sectors: 6,
    valueLabel: "East Africa+",
    title: "2030 Regional & Global Market Entry",
    desc: "Targeted regional expansion across East Africa and the Middle East with export-ready Ethiopian brands and up to 500k/yr mobility capacity.",
    m1Label: "Mobility horizon",
    m1Val: "Up to 500K / yr",
    m2Label: "Markets",
    m2Val: "East Africa & MENA"
  }
];

const FLEET_CHART_DATA = [
  {
    sku: "Model A",
    short: "Push-Cart Store",
    pilot: 1000,
    annual: 40000,
    hq: "500+ kits / 40ft HQ",
    valueLabel: "40,000 / yr",
    title: "Model A: Flat-Pack Push-Cart Store",
    desc: "Zero-pedal modular steel display push-cart with Oxford canopy (uses buyer's 20-inch rear wheel stock) for fixed street markets.",
    m1Label: "Phase 1 pilot",
    m1Val: "1,000 units",
    m2Label: "40ft HQ density",
    m2Val: "500+ kits"
  },
  {
    sku: "Model B",
    short: "6-Speed Cycle",
    pilot: 1000,
    annual: 50000,
    hq: "350-450 kits / 40ft HQ",
    valueLabel: "50,000 / yr",
    title: "Model B: 6-Speed Event & Vending Cycle",
    desc: "Heavy-duty 26-inch 6-speed highland cargo cycle (36T x 14-34T, 80-120 kg load) with bolt-on rear display rack, fold-out counter, and canopy.",
    m1Label: "Phase 1 pilot",
    m1Val: "1,000 units",
    m2Label: "40ft HQ density",
    m2Val: "350-450 kits"
  },
  {
    sku: "Model C",
    short: "2-Wheel Trailer",
    pilot: 500,
    annual: 30000,
    hq: "450-550 kits / 40ft HQ",
    valueLabel: "30,000 / yr",
    title: "Model C: Detachable 2-Wheel Trailer",
    desc: "Universal tow-hitch vending trailer with dual 20-inch heavy wheelsets, lockable lower steel storage box, 3-tier shelves, and scalloped canopy.",
    m1Label: "Phase 1 pilot",
    m1Val: "500 units",
    m2Label: "40ft HQ density",
    m2Val: "450-550 kits"
  }
];

const chartContainer = document.getElementById("chartContainer");
const chartSubtitle = document.getElementById("chartSubtitle");
const inspKicker = document.getElementById("inspKicker");
const inspValue = document.getElementById("inspValue");
const inspTitle = document.getElementById("inspTitle");
const inspDesc = document.getElementById("inspDesc");
const inspMetrics = document.getElementById("inspMetrics");

function updateInspector(item, kicker) {
  inspKicker.textContent = kicker;
  inspValue.textContent = item.valueLabel;
  inspTitle.textContent = item.title;
  inspDesc.textContent = item.desc;
  inspMetrics.innerHTML = `
    <div><dt>${item.m1Label}</dt><dd>${item.m1Val}</dd></div>
    <div><dt>${item.m2Label}</dt><dd>${item.m2Val}</dd></div>
  `;
}

function renderTrajectoryChart(activeIdx = 3) {
  const W = 680;
  const H = 300;
  const pad = { top: 28, right: 32, bottom: 42, left: 48 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;
  const maxVal = 16;

  const pts = TRAJECTORY_DATA.map((d, i) => ({
    x: pad.left + (i / (TRAJECTORY_DATA.length - 1)) * plotW,
    y: pad.top + plotH - (d.ventures / maxVal) * plotH,
    data: d,
    idx: i
  }));

  const linePath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const areaPath = `${linePath} L${pts[pts.length - 1].x.toFixed(1)},${(pad.top + plotH).toFixed(1)} L${pts[0].x.toFixed(1)},${(pad.top + plotH).toFixed(1)} Z`;

  const gridLines = [0, 4, 8, 12, 16]
    .map((v) => {
      const y = pad.top + plotH - (v / maxVal) * plotH;
      return `
        <line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="rgba(244,246,244,0.1)" />
        <text x="${pad.left - 10}" y="${y + 4}" text-anchor="end" fill="#96A89F" font-size="11" font-family="Inter Tight, sans-serif">${v}</text>
      `;
    })
    .join("");

  const nodesSvg = pts
    .map((p) => {
      const active = p.idx === activeIdx;
      return `
        <g class="chart-point-hit" data-pidx="${p.idx}" tabindex="0" role="button" aria-label="${p.data.title}">
          ${active ? `<line x1="${p.x}" y1="${pad.top}" x2="${p.x}" y2="${pad.top + plotH}" stroke="rgba(223,174,64,0.4)" stroke-dasharray="3 4" />` : ""}
          <circle cx="${p.x}" cy="${p.y}" r="${active ? 11 : 7}" fill="${active ? "rgba(223,174,64,0.22)" : "transparent"}" />
          <circle cx="${p.x}" cy="${p.y}" r="${active ? 6 : 4.5}" fill="${active ? "#DFAE40" : "#0F3D28"}" stroke="${active ? "#FFFFFF" : "#DFAE40"}" stroke-width="2" />
          <text x="${p.x}" y="${pad.top + plotH + 24}" text-anchor="middle" fill="${active ? "#DFAE40" : "#C5D4CC"}" font-size="12" font-weight="${active ? "700" : "500"}" font-family="Archivo, sans-serif">${p.data.year}</text>
          <rect x="${p.x - 28}" y="${pad.top}" width="56" height="${plotH + 30}" fill="transparent" />
        </g>
      `;
    })
    .join("");

  chartContainer.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Golden Valley ecosystem growth trajectory from 2023 to 2030">
      <defs>
        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#C99728" stop-opacity="0.38" />
          <stop offset="100%" stop-color="#0F3D28" stop-opacity="0.02" />
        </linearGradient>
      </defs>
      ${gridLines}
      <text x="${pad.left}" y="14" fill="#96A89F" font-size="11" font-family="Inter Tight, sans-serif">Connected ventures &amp; institutional scale trajectory (target plan)</text>
      <path d="${areaPath}" fill="url(#areaGrad)" />
      <path d="${linePath}" fill="none" stroke="#DFAE40" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      ${nodesSvg}
    </svg>
  `;

  chartSubtitle.textContent = "Interactive ecosystem milestone trajectory from 2023 founding to 2030 regional market entry (hover or click any year).";
  updateInspector(TRAJECTORY_DATA[activeIdx], `Milestone ${TRAJECTORY_DATA[activeIdx].year}`);

  chartContainer.querySelectorAll(".chart-point-hit").forEach((g) => {
    const idx = Number(g.dataset.pidx);
    g.addEventListener("mouseenter", () => renderTrajectoryChart(idx));
    g.addEventListener("click", () => renderTrajectoryChart(idx));
  });
}

function renderFleetChart(activeIdx = 1) {
  const W = 680;
  const H = 300;
  const pad = { top: 32, right: 28, bottom: 48, left: 56 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;
  const maxVal = 55000;

  const gridLines = [0, 15000, 30000, 45000, 55000]
    .map((v) => {
      const y = pad.top + plotH - (v / maxVal) * plotH;
      return `
        <line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="rgba(244,246,244,0.1)" />
        <text x="${pad.left - 10}" y="${y + 4}" text-anchor="end" fill="#96A89F" font-size="11" font-family="Inter Tight, sans-serif">${v === 0 ? "0" : `${v / 1000}k`}</text>
      `;
    })
    .join("");

  const groupW = plotW / FLEET_CHART_DATA.length;
  const barsSvg = FLEET_CHART_DATA.map((d, i) => {
    const active = i === activeIdx;
    const cx = pad.left + groupW * i + groupW / 2;
    const annualH = (d.annual / maxVal) * plotH;
    const pilotH = Math.max(12, (d.pilot / maxVal) * plotH * 6); // scaled visibility indicator with exact label
    const yAnnual = pad.top + plotH - annualH;
    const yPilot = pad.top + plotH - pilotH;
    return `
      <g class="chart-point-hit" data-fidx="${i}" tabindex="0" role="button" aria-label="${d.title}">
        <rect x="${cx - 46}" y="${yPilot}" width="36" height="${pilotH}" rx="4" fill="#195B3C" stroke="${active ? "#FFFFFF" : "rgba(244,246,244,0.25)"}" stroke-width="1.2" />
        <text x="${cx - 28}" y="${yPilot - 6}" text-anchor="middle" fill="#B8D4C4" font-size="10.5" font-family="Inter Tight, sans-serif">${d.pilot.toLocaleString()}</text>
        <rect x="${cx - 2}" y="${yAnnual}" width="48" height="${annualH}" rx="4" fill="${active ? "#DFAE40" : "#C99728"}" opacity="${active ? "1" : "0.75"}" stroke="${active ? "#FFFFFF" : "none"}" stroke-width="1.5" />
        <text x="${cx + 22}" y="${yAnnual - 8}" text-anchor="middle" fill="${active ? "#FFFFFF" : "#DFAE40"}" font-size="12" font-weight="700" font-family="Archivo, sans-serif">${d.annual / 1000}K/yr</text>
        <text x="${cx}" y="${pad.top + plotH + 22}" text-anchor="middle" fill="${active ? "#DFAE40" : "#F4F6F4"}" font-size="12.5" font-weight="700" font-family="Archivo, sans-serif">${d.sku}</text>
        <text x="${cx}" y="${pad.top + plotH + 37}" text-anchor="middle" fill="#96A89F" font-size="11" font-family="Inter Tight, sans-serif">${d.short}</text>
      </g>
    `;
  }).join("");

  chartContainer.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Mobile Gullit Phase 1 pilot vs Phase 2 annual CKD volume">
      ${gridLines}
      <g transform="translate(${pad.left}, 12)">
        <rect width="10" height="10" rx="2" fill="#195B3C" /><text x="16" y="9" fill="#B8D4C4" font-size="11" font-family="Inter Tight, sans-serif">Phase 1 Pilot (2,500 total)</text>
        <rect x="175" width="10" height="10" rx="2" fill="#DFAE40" /><text x="191" y="9" fill="#DFAE40" font-size="11" font-family="Inter Tight, sans-serif">Phase 2 Annual Target (120,000/yr total)</text>
      </g>
      ${barsSvg}
    </svg>
  `;

  chartSubtitle.textContent = "Official Mobile Gullit CKD rollout volumes comparing Phase 1 pilot orders (2,500 units) against Phase 2 annual targets (120,000/yr).";
  updateInspector(FLEET_CHART_DATA[activeIdx], `${FLEET_CHART_DATA[activeIdx].sku} Telemetry`);

  chartContainer.querySelectorAll(".chart-point-hit").forEach((g) => {
    const idx = Number(g.dataset.fidx);
    g.addEventListener("mouseenter", () => renderFleetChart(idx));
    g.addEventListener("click", () => renderFleetChart(idx));
  });
}

document.querySelectorAll(".chart-mode-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".chart-mode-btn").forEach((b) => {
      const act = b === btn;
      b.classList.toggle("is-active", act);
      b.setAttribute("aria-selected", String(act));
    });
    if (btn.dataset.chart === "trajectory") renderTrajectoryChart(3);
    else renderFleetChart(1);
  });
});

renderTrajectoryChart(3);

// 11. RENDER ALL 10 VENTURES + CATEGORY FILTER + MODAL
const venturesGrid = document.getElementById("venturesGrid");
const ventureModal = document.getElementById("ventureModal");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalProducts = document.getElementById("modalProducts");
const modalExternalBtn = document.getElementById("modalExternalBtn");
const modalClose = document.getElementById("modalClose");
const modalInquireBtn = document.getElementById("modalInquireBtn");

function openVentureModal(v) {
  modalCategory.textContent = v.category;
  modalTitle.textContent = v.name;
  modalDesc.textContent = v.summary;
  modalProducts.innerHTML = v.products.map((p) => `<li>${p}</li>`).join("");
  if (v.url) {
    modalExternalBtn.href = v.url;
    modalExternalBtn.hidden = false;
  } else {
    modalExternalBtn.hidden = true;
  }
  ventureModal.hidden = false;
  modalClose.focus();
}

function closeVentureModal() {
  ventureModal.hidden = true;
}

modalClose?.addEventListener("click", closeVentureModal);
modalInquireBtn?.addEventListener("click", closeVentureModal);
ventureModal?.addEventListener("click", (e) => {
  if (e.target === ventureModal) closeVentureModal();
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && ventureModal && !ventureModal.hidden) closeVentureModal();
});

function renderVentures(category = "All") {
  const list = category === "All" ? VENTURES : VENTURES.filter((v) => v.category === category);
  venturesGrid.innerHTML = "";
  list.forEach((v) => {
    const card = document.createElement("article");
    card.className = "eco-card";
    card.innerHTML = `
      <div>
        <div class="eco-card-top">
          <span class="eco-cat">${v.category}</span>
          <span class="eco-badge">${v.badge}</span>
        </div>
        <h3>${v.name}</h3>
        <p>${v.summary}</p>
      </div>
      <div class="eco-card-actions">
        <button type="button" class="eco-btn">
          <span>Inspect venture</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>
        </button>
        ${v.url ? `<a href="${v.url}" target="_blank" rel="noopener noreferrer" class="ext-link">Website</a>` : ""}
      </div>
    `;
    card.querySelector(".eco-btn").addEventListener("click", () => openVentureModal(v));
    venturesGrid.appendChild(card);
  });
}

function filterVentures(cat) {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    const act = btn.dataset.cat === cat;
    btn.classList.toggle("is-active", act);
    btn.setAttribute("aria-selected", String(act));
  });
  renderVentures(cat);
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => filterVentures(btn.dataset.cat));
});
renderVentures("All");

// 12. Ethiopian Garden Inclusive Model Spotlight Tabs
const SPOTLIGHT_COPY = {
  suppliers:
    "Smallholder outgrowers across Hawassa and the Rift Valley supply horticulture, grains, pulses, oilseeds, and integrated aquaculture through structured farming networks.",
  workforce:
    "Youth and women-led micro-distribution channels, supported by Fromi Sacco and Gulit Mart fleets, connect rural harvests directly with high-footfall urban demand.",
  consumers:
    "Affordable, hygienically packaged fortified foods and Ethiopian coffee connect local nutrition needs with growing urban and regional markets."
};
const spotCopy = document.getElementById("spotCopy");
document.querySelectorAll(".spot-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".spot-tab").forEach((b) => {
      const act = b === btn;
      b.classList.toggle("is-active", act);
      b.setAttribute("aria-selected", String(act));
    });
    if (spotCopy) spotCopy.textContent = SPOTLIGHT_COPY[btn.dataset.spot];
  });
});

// 13. Mobile Gullit 3-Model Fleet Explorer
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

document.querySelectorAll(".fleet-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const m = FLEET_MODELS[tab.dataset.model];
    if (!m) return;
    document.querySelectorAll(".fleet-tab").forEach((t) => {
      const act = t === tab;
      t.classList.toggle("is-active", act);
      t.setAttribute("aria-selected", String(act));
    });
    document.getElementById("fleetImg").src = m.img;
    document.getElementById("fleetImg").alt = m.alt;
    document.getElementById("fleetTitle").textContent = m.title;
    document.getElementById("fleetBadge").textContent = m.badge;
    document.getElementById("fleetDesc").textContent = m.desc;
    document.getElementById("specVol").textContent = m.vol;
    document.getElementById("specDrive").textContent = m.drive;
    document.getElementById("specLoad").textContent = m.load;
    document.getElementById("specHq").textContent = m.hq;
  });
});

// 14. Consulting & Academy 7 Modules (00 - 06)
const ACADEMY_MODULES = [
  ["00", "Mindset Architecture", "Breaking limiting habits and building founder-grade ownership discipline."],
  ["01", "Economics for Leaders", "Macro trends, inflation resilience, and Ethiopian market positioning."],
  ["02", "Core Management", "Operational structure, team delegation, and accountability cadence."],
  ["03", "MBO & OKRs", "Translating annual company vision into measurable departmental scorecards."],
  ["04", "Business Architecture", "Designing scalable value chains, unit economics, and competitive moats."],
  ["05", "Strategic Marketing", "Brand trust, channel distribution, and customer retention playbooks."],
  ["06", "Financial Mastery", "90-day cash-flow control, working capital discipline, and capital readiness."]
];

const modulesList = document.getElementById("modulesList");
if (modulesList) {
  modulesList.innerHTML = ACADEMY_MODULES.map(
    ([num, title, desc]) => `
      <div class="module-item">
        <span class="module-num">${num}</span>
        <div><strong>${title}</strong><span>${desc}</span></div>
      </div>
    `
  ).join("");
}

// 15. Interactive Growth Roadmap (2023 - 2030)
const ROADMAP = {
  "2023": {
    year: "2023",
    title: "Founding of Golden Valley Holdings",
    desc: "Establishment of the Golden Valley business and technology ecosystem in Addis Ababa, uniting enterprise, finance, and innovation under one shared platform.",
    badge: "Completed"
  },
  "2024": {
    year: "2024",
    title: "Product architecture & institutional design",
    desc: "Built core venture services, Fromi Sacco's 19 savings and credit products, Business 360 executive curricula, and unified brand identity.",
    badge: "Completed"
  },
  "2025": {
    year: "2025-26",
    title: "Market expansion & multi-sector integration",
    desc: "Full market rollout across all 10 ventures, strategic institutional alliances, and launch of the 2,500-unit Mobile Gullit Phase 1 CKD assembly pilot in Bole, Addis Ababa.",
    badge: "Active Phase"
  },
  "2027": {
    year: "2027",
    title: "Industrial recognition & Phase 2 expansion",
    desc: "Planned agro-processing scale through Ethiopian Garden, 120,000/yr recurring CKD local assembly capacity, and ISO institutional benchmarking.",
    badge: "Upcoming"
  },
  "2030": {
    year: "2030",
    title: "Global market entry across East Africa & MENA",
    desc: "Targeted regional expansion across East Africa and the Middle East with export-ready Ethiopian brands and international market participation.",
    badge: "2030 Horizon"
  }
};

document.querySelectorAll(".road-step").forEach((btn) => {
  btn.addEventListener("click", () => {
    const r = ROADMAP[btn.dataset.year];
    if (!r) return;
    document.querySelectorAll(".road-step").forEach((b) => {
      const act = b === btn;
      b.classList.toggle("is-active", act);
      b.setAttribute("aria-selected", String(act));
    });
    document.getElementById("roadYear").textContent = r.year;
    document.getElementById("roadTitle").textContent = r.title;
    document.getElementById("roadDesc").textContent = r.desc;
    document.getElementById("roadBadge").textContent = r.badge;
  });
});

// 16. Kallel TV Interactive Topic Pills
const KALLEL_TOPICS = {
  tips: "Practical operating frameworks helping Ethiopian founders transition from day-to-day trading into structured, scalable enterprises.",
  marketing: "Real-world customer acquisition, brand trust, and local market distribution strategies built for Ethiopian consumers.",
  startups: "Actionable venture concepts linking agriculture, mobile retail, logistics, and digital commerce to underserved local demand.",
  talks: "Candid conversations with Andualem Kidane and guest founders on economic self-reliance, resilience, and long-term thinking.",
  leadership: "Executive decision-making, team alignment, and MBO/OKR management tools for growing organizations."
};

const kallelTopicCopy = document.getElementById("kallelTopicCopy");
document.querySelectorAll(".topic-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".topic-pill").forEach((b) => b.classList.toggle("is-active", b === btn));
    if (kallelTopicCopy) kallelTopicCopy.textContent = KALLEL_TOPICS[btn.dataset.topic];
  });
});

// 17. Contact Form (WhatsApp + Email + Clipboard)
const inquiryForm = document.getElementById("inquiryForm");
const emailBtn = document.getElementById("emailBtn");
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
    `Area of interest: ${division}`,
    notes ? `Details: ${notes}` : null
  ]
    .filter(Boolean)
    .join("\n");
}

inquiryForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  window.open(`https://wa.me/251929398040?text=${encodeURIComponent(formatInquiry())}`, "_blank", "noopener,noreferrer");
  formStatus.textContent = "Opened WhatsApp inquiry to +251 929 398 040.";
});

emailBtn?.addEventListener("click", () => {
  const division = document.getElementById("inqDivision").value;
  const subject = encodeURIComponent(`Golden Valley Inquiry — ${division}`);
  const body = encodeURIComponent(formatInquiry());
  window.location.href = `mailto:contact@goldenvalleyplc.com?subject=${subject}&body=${body}`;
  formStatus.textContent = "Opened email draft to contact@goldenvalleyplc.com.";
});

copySummaryBtn?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(formatInquiry());
    formStatus.textContent = "Inquiry summary copied to clipboard.";
  } catch {
    formStatus.textContent = "Clipboard access unavailable. Use WhatsApp or Prepare email.";
  }
});
