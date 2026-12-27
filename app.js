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

// 5. Hero 5-Slide Interactive Highlight Carousel (Using Official goldenvalleyplc.com photography)
const HERO_SLIDES = [
  {
    tag: "Our vision",
    title: "Building Ethiopia's Silicon Valley",
    desc: "A connected home for enterprise, knowledge, and innovation.",
    img: "assets/official/addis-sunset.webp"
  },
  {
    tag: "Our home",
    title: "Rooted in Addis Ababa",
    desc: "An Ethiopian ecosystem built locally with a global outlook.",
    img: "assets/official/addis-skyline.webp"
  },
  {
    tag: "Agro & nutrition",
    title: "Connecting farms to markets",
    desc: "Supporting inclusive food value chains from production to distribution.",
    img: "assets/official/agriculture.webp"
  },
  {
    tag: "Advisory & education",
    title: "Growing business leadership",
    desc: "Practical strategy and learning for the next generation of enterprises.",
    img: "assets/official/business-meeting.webp"
  },
  {
    tag: "Enterprise & trade",
    title: "Creating value across sectors",
    desc: "Connecting producers, coffee growers, and retailers across our ventures.",
    img: "assets/official/coffee-harvest.webp"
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

// 8. ALL 10 VENTURES DATA (With Official Logos & Editorial Photography from goldenvalleyplc.com)
const VENTURES = [
  {
    id: "fromi",
    name: "Fromi Sacco",
    category: "Finance",
    badge: "19 Financial Products",
    logo: "assets/official/fromilogo.png",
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
    image: "assets/official/farm-work.webp",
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
    image: "assets/official/coffee-harvest.webp",
    summary: "Specialty Ethiopian coffee brand bridging highland producers directly with domestic hospitality and global consumer markets.",
    products: ["Roasted Ethiopian Coffee", "Origin Sourcing", "Consumer & B2B Retail Packs"]
  },
  {
    id: "gulit-mart",
    name: "Gulit Mart",
    category: "Commerce & Logistics",
    badge: "Community Retail",
    image: "assets/official/farm-work.webp",
    summary: "Community retail and micro-distribution network linking local Ethiopian producers, retailers, and urban neighborhoods.",
    products: [
      "Community Retail Channels", "Micro-Distribution Networks", "Local Merchant Access"
    ]
  },
  {
    id: "adulis",
    name: "Adulis Gebeya",
    category: "Commerce & Logistics",
    badge: "Digital Commerce",
    image: "assets/official/addis-skyline.webp",
    summary: "Digital marketplace connecting Ethiopian merchants, ecosystem producers, and local retailers with modern commerce infrastructure.",
    products: ["Digital Marketplace", "Merchant Onboarding", "Ecosystem B2B Trade"]
  },
  {
    id: "velocity",
    name: "Velocity Distribution & Logistics",
    category: "Commerce & Logistics",
    badge: "Supply Chain",
    image: "assets/official/addis-sunset.webp",
    summary: "Integrated logistics and distribution backbone coordinating supply-chain flows and product delivery across Golden Valley ventures.",
    products: ["Inter-Venture Fulfillment", "Last-Mile Distribution", "Supply Chain Coordination"]
  },
  {
    id: "business-360",
    name: "Business 360 Consulting Firm",
    category: "Advisory & Education",
    badge: "Executive Advisory",
    image: "assets/official/business-meeting.webp",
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
    image: "assets/official/business-team.webp",
    summary: "Applied business and technology academy building Ethiopia's next generation of software engineers, robotics builders, and enterprise managers.",
    products: ["Coding Bootcamps", "Robotics Labs", "Hardware Architecture", "Leadership Education", "E-Learning"]
  },
  {
    id: "kallel-tv",
    name: "Kallel TV",
    category: "Media & Civic",
    badge: "Business Media",
    image: "assets/official/addis-sunset.webp",
    summary: "Ethiopian entrepreneurship and leadership media platform broadcasting practical business tips, startup ideas, marketing playbooks, and executive talks.",
    products: ["Business Tips", "Marketing Strategies", "Startup Ideas", "Motivational Talks", "Leadership Skills"],
    url: "https://kallelmedia.com/"
  },
  {
    id: "yewenze-lij",
    name: "Yewenze Lij Socio-Economic Forum",
    category: "Media & Civic",
    badge: "Civic Dialogue",
    logo: "assets/official/yewenzelijlogo.png",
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
    synergy: "Finances Gulit Mart micro-retailers, Ethiopian Garden outgrowers, and Study @ GV SBT tuition accounts."
  },
  agriculture: {
    num: "02",
    title: "From farms to food markets",
    desc: "Ethiopian Garden Share Company and Belcha Coffee unite smallholder outgrowers, integrated farming, processing, and branded retail.",
    ventures: ["ethiopian-garden", "belcha"],
    category: "Agro & Nutrition",
    synergy: "Supplies hygienically packaged fortified foods and Ethiopian coffee directly into Gulit Mart and Adulis Gebeya."
  },
  commerce: {
    num: "03",
    title: "Markets that connect people",
    desc: "Adulis Gebeya and Gulit Mart help link businesses, local retailers, and Ethiopian communities across digital and neighborhood commerce.",
    ventures: ["adulis", "gulit-mart"],
    category: "Commerce & Logistics",
    synergy: "Creates urban retail demand for Ethiopian Garden harvests while expanding merchant access."
  },
  logistics: {
    num: "04",
    title: "Moving value across the network",
    desc: "Velocity Distribution & Logistics supports the movement of products between Golden Valley ventures and their customers.",
    ventures: ["velocity"],
    category: "Commerce & Logistics",
    synergy: "Coordinates supply chain fulfillment connecting rural production and urban distribution points."
  },
  education: {
    num: "05",
    title: "Knowledge for the next generation",
    desc: "Business 360 Consulting Firm and GV School of Business & Technology build MBO/OKR management rigor, coding, and hardware engineering talent.",
    ventures: ["business-360", "gv-school"],
    category: "Advisory & Education",
    synergy: "Trains founders, cooperative leaders, and technical teams scaling Ethiopian enterprises."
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

// 10. REAL INTERACTIVE STATISTICAL CHART (2 Modes: 2023-2030 Trajectory & Ecosystem by Sector)
const TRAJECTORY_DATA = [
  {
    year: "2023",
    ventures: 2,
    valueLabel: "Founding",
    title: "2023 Founding in Addis Ababa",
    desc: "Establishment of the Golden Valley business and technology ecosystem, laying the foundation for connected Ethiopian enterprise.",
    m1Label: "Active sectors",
    m1Val: "2 of 6",
    m2Label: "Focus",
    m2Val: "Ecosystem design"
  },
  {
    year: "2024",
    ventures: 5,
    valueLabel: "5 Ventures",
    title: "2024 Product Development",
    desc: "Core services, Fromi Sacco product architecture (12 savings + 7 loans), Business 360 curricula, and unified brand identity.",
    m1Label: "Active sectors",
    m1Val: "4 of 6",
    m2Label: "Financial suite",
    m2Val: "19 SACCO products"
  },
  {
    year: "2025",
    ventures: 10,
    valueLabel: "10 Ventures",
    title: "2025 Market Expansion",
    desc: "Market rollout across all 10 ventures, strategic alliances, and multi-sector integration spanning finance, agro, commerce, logistics, education, and media.",
    m1Label: "Active sectors",
    m1Val: "6 of 6",
    m2Label: "Core team",
    m2Val: "15+ specialists"
  },
  {
    year: "2027",
    ventures: 12,
    valueLabel: "Phase 2 Scale",
    title: "2027 Industrial Recognition",
    desc: "Planned agro-processing scale through Ethiopian Garden, phase two expansion across commercial ventures, and institutional benchmarking.",
    m1Label: "Priority",
    m1Val: "Agro-processing",
    m2Label: "Benchmark",
    m2Val: "Institutional scale"
  },
  {
    year: "2030",
    ventures: 15,
    valueLabel: "Global Entry",
    title: "2030 Global Market Entry",
    desc: "Targeted regional scale across East Africa and the Middle East with export-ready Ethiopian brands and international market participation.",
    m1Label: "Regions",
    m1Val: "East Africa & MENA",
    m2Label: "Ambition",
    m2Val: "Global participation"
  }
];

const SECTOR_CHART_DATA = [
  {
    label: "Commerce & Logistics",
    short: "Commerce",
    ventures: 3,
    offerings: 9,
    valueLabel: "3 Ventures",
    title: "Commerce & Logistics (3 Ventures)",
    desc: "Adulis Gebeya digital marketplace, Gulit Mart community retail, and Velocity Distribution & Logistics moving goods across the network.",
    m1Label: "Ventures",
    m1Val: "Adulis, Gulit, Velocity",
    m2Label: "Role",
    m2Val: "Market & delivery"
  },
  {
    label: "Agro & Nutrition",
    short: "Agro",
    ventures: 2,
    offerings: 8,
    valueLabel: "2 Ventures",
    title: "Agro & Nutrition (2 Ventures)",
    desc: "Ethiopian Garden Share Company outgrower networks, mixed farming, fortified foods, and Belcha Coffee connecting farms to consumers.",
    m1Label: "Ventures",
    m1Val: "Ethiopian Garden, Belcha",
    m2Label: "Model",
    m2Val: "Farm to market"
  },
  {
    label: "Advisory & Education",
    short: "Education",
    ventures: 2,
    offerings: 12,
    valueLabel: "2 Ventures",
    title: "Advisory & Education (2 Ventures)",
    desc: "Business 360 Consulting Firm (MBO/OKR advisory & 7-module masterclass) and GV School of Business & Technology (coding, robotics, leadership).",
    m1Label: "Masterclass",
    m1Val: "7 modules / 24 hrs",
    m2Label: "Deliverables",
    m2Val: "4 executive tools"
  },
  {
    label: "Media & Civic",
    short: "Media",
    ventures: 2,
    offerings: 9,
    valueLabel: "2 Ventures",
    title: "Media & Civic (2 Ventures)",
    desc: "Kallel TV business media (5 content pillars) and Yewenze Lij Socio-Economic Forum (Oxford-style debates, panels, African Economic Club).",
    m1Label: "Ventures",
    m1Val: "Kallel TV, Yewenze Lij",
    m2Label: "Reach",
    m2Val: "Public dialogue"
  },
  {
    label: "Finance",
    short: "Finance",
    ventures: 1,
    offerings: 19,
    valueLabel: "19 Products",
    title: "Finance — Fromi Sacco (19 Products)",
    desc: "Member-owned cooperative offering 12 specialized savings accounts and 7 credit lines fueling households, SMEs, and Golden Valley ventures.",
    m1Label: "Savings lines",
    m1Val: "12 products",
    m2Label: "Loan lines",
    m2Val: "7 credit products"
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

function renderSectorChart(activeIdx = 0) {
  const W = 680;
  const H = 300;
  const pad = { top: 34, right: 28, bottom: 48, left: 48 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;
  const maxVal = 20;

  const gridLines = [0, 5, 10, 15, 20]
    .map((v) => {
      const y = pad.top + plotH - (v / maxVal) * plotH;
      return `
        <line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="rgba(244,246,244,0.1)" />
        <text x="${pad.left - 10}" y="${y + 4}" text-anchor="end" fill="#96A89F" font-size="11" font-family="Inter Tight, sans-serif">${v}</text>
      `;
    })
    .join("");

  const groupW = plotW / SECTOR_CHART_DATA.length;
  const barsSvg = SECTOR_CHART_DATA.map((d, i) => {
    const active = i === activeIdx;
    const cx = pad.left + groupW * i + groupW / 2;
    const offH = (d.offerings / maxVal) * plotH;
    const venH = (d.ventures / maxVal) * plotH * 3.5;
    const yOff = pad.top + plotH - offH;
    const yVen = pad.top + plotH - venH;
    return `
      <g class="chart-point-hit" data-sidx="${i}" tabindex="0" role="button" aria-label="${d.title}">
        <rect x="${cx - 34}" y="${yVen}" width="26" height="${venH}" rx="4" fill="#195B3C" stroke="${active ? "#FFFFFF" : "rgba(244,246,244,0.25)"}" stroke-width="1.2" />
        <text x="${cx - 21}" y="${yVen - 6}" text-anchor="middle" fill="#B8D4C4" font-size="10.5" font-family="Inter Tight, sans-serif">${d.ventures}v</text>
        <rect x="${cx - 2}" y="${yOff}" width="34" height="${offH}" rx="4" fill="${active ? "#DFAE40" : "#C99728"}" opacity="${active ? "1" : "0.75"}" stroke="${active ? "#FFFFFF" : "none"}" stroke-width="1.5" />
        <text x="${cx + 15}" y="${yOff - 7}" text-anchor="middle" fill="${active ? "#FFFFFF" : "#DFAE40"}" font-size="11.5" font-weight="700" font-family="Archivo, sans-serif">${d.offerings}</text>
        <text x="${cx}" y="${pad.top + plotH + 24}" text-anchor="middle" fill="${active ? "#DFAE40" : "#F4F6F4"}" font-size="12" font-weight="700" font-family="Archivo, sans-serif">${d.short}</text>
      </g>
    `;
  }).join("");

  chartContainer.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Golden Valley ventures and product lines by sector">
      ${gridLines}
      <g transform="translate(${pad.left}, 12)">
        <rect width="10" height="10" rx="2" fill="#195B3C" /><text x="16" y="9" fill="#B8D4C4" font-size="11" font-family="Inter Tight, sans-serif">Connected Ventures (10 total)</text>
        <rect x="195" width="10" height="10" rx="2" fill="#DFAE40" /><text x="211" y="9" fill="#DFAE40" font-size="11" font-family="Inter Tight, sans-serif">Active Product / Program Lines</text>
      </g>
      ${barsSvg}
    </svg>
  `;

  chartSubtitle.textContent = "Breakdown of Golden Valley's 10 connected ventures and product lines across every operating category (hover or click any bar).";
  updateInspector(SECTOR_CHART_DATA[activeIdx], `${SECTOR_CHART_DATA[activeIdx].label}`);

  chartContainer.querySelectorAll(".chart-point-hit").forEach((g) => {
    const idx = Number(g.dataset.sidx);
    g.addEventListener("mouseenter", () => renderSectorChart(idx));
    g.addEventListener("click", () => renderSectorChart(idx));
  });
}

document.querySelectorAll(".chart-mode-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".chart-mode-btn").forEach((b) => {
      const act = b === btn;
      b.classList.toggle("is-active", act);
      b.setAttribute("aria-selected", String(act));
    });
    if (btn.dataset.chart === "trajectory") renderTrajectoryChart(2);
    else renderSectorChart(4);
  });
});

renderTrajectoryChart(2);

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
    const mediaHtml = v.logo
      ? `<div class="eco-logo-pill"><img src="${v.logo}" alt="${v.name} logo" loading="lazy" /></div>`
      : v.image
        ? `<img class="eco-thumb" src="${v.image}" alt="${v.name}" loading="lazy" />`
        : "";
    card.innerHTML = `
      <div>
        ${mediaHtml}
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

// 12. Ethiopian Garden Inclusive Model Spotlight Tabs (Swaps official photos too)
const SPOTLIGHT_DATA = {
  suppliers: {
    copy: "Smallholder outgrowers across Hawassa and the Rift Valley supply horticulture, grains, pulses, oilseeds, and integrated aquaculture through structured farming networks.",
    img: "assets/official/agriculture.webp"
  },
  workforce: {
    copy: "Youth and women-led micro-distribution channels, supported by Fromi Sacco and Gulit Mart fleets, connect rural harvests directly with high-footfall urban demand.",
    img: "assets/official/farm-work.webp"
  },
  consumers: {
    copy: "Affordable, hygienically packaged fortified foods and Ethiopian coffee connect local nutrition needs with growing urban and regional markets.",
    img: "assets/official/coffee-harvest.webp"
  }
};
const spotCopy = document.getElementById("spotCopy");
const spotImage = document.getElementById("spotImage");
document.querySelectorAll(".spot-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".spot-tab").forEach((b) => {
      const act = b === btn;
      b.classList.toggle("is-active", act);
      b.setAttribute("aria-selected", String(act));
    });
    const item = SPOTLIGHT_DATA[btn.dataset.spot];
    if (spotCopy && item) spotCopy.textContent = item.copy;
    if (spotImage && item) spotImage.src = item.img;
  });
});

// 13. Consulting & Academy 7 Modules (00 - 06)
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
    title: "Product development & institutional design",
    desc: "Core services, Fromi Sacco's 19 savings and credit products, Business 360 executive curricula, and unified brand identity.",
    badge: "Completed"
  },
  "2025": {
    year: "2025",
    title: "Market expansion & multi-sector integration",
    desc: "Market rollout across all 10 ventures, strategic institutional alliances, and deep integration across finance, agriculture, commerce, logistics, education, and media.",
    badge: "Active Phase"
  },
  "2027": {
    year: "2027",
    title: "Industrial recognition & Phase 2 expansion",
    desc: "Planned agro-processing scale through Ethiopian Garden, phase two expansion across ventures, and institutional benchmarking.",
    badge: "Upcoming"
  },
  "2030": {
    year: "2030",
    title: "Global market entry across East Africa & MENA",
    desc: "Targeted regional scale across East Africa and the Middle East with export-ready Ethiopian brands and international market participation.",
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
