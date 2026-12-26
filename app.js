const MODELS = {
  modelA: {
    code: "Model A",
    title: "Flat-Pack Push-Cart Store",
    tag: "Canopy included, uses local 20-inch rear wheels",
    image: "assets/model-a-pushcart.jpg",
    alt: "Model A Flat-Pack Push-Cart Store studio view",
    desc: "Zero-pedal modular retail push-cart engineered for fixed market corners, busy transit stops, and pedestrian squares. Ships flat-packed in high-density export bundles and pairs with Golden Valley's existing 20-inch rear wheel stock.",
    volume: "1,000 pilot / 40,000 per year",
    drive: "Zero-pedal rear push handlebar, heavy-duty front swivel caster",
    load: "CO2/MAG welded steel display panels, fold-out chain-supported counters",
    container: "500+ complete flat-pack kits per 40ft HQ",
    fit: "Fixed street markets, university gates, transit hubs, and pedestrian corridors"
  },
  modelB: {
    code: "Model B",
    title: "6-Speed Event & Vending Cycle",
    tag: "Rack and canopy included",
    image: "assets/model-b-vending-cycle.jpg",
    alt: "Model B 6-Speed Event and Vending Cycle studio view",
    desc: "Heavy-duty 26-inch cargo chassis built for Addis Ababa's steep gradients, paired with a pre-drilled bolt-on rear tubular steel retail display rack, multi-tier shelving, side pegboard, fold-out counter, and branded weatherproof canopy.",
    volume: "1,000 pilot / 50,000 per year",
    drive: "36T x 14-34T 6-speed indexed, sealed cartridge BB, V-brakes",
    load: "36H rims, 14G galvanized spokes, 80-120 kg retail load",
    container: "350-450 complete turnkey kits per 40ft HQ",
    fit: "Roaming corridor vending, events, neighborhood delivery, and mobile kiosks"
  },
  modelC: {
    code: "Model C",
    title: "Detachable 2-Wheel Vending Trailer",
    tag: "Universal bicycle hitch and canopy",
    image: "assets/model-c-trailer.jpg",
    alt: "Model C Detachable 2-Wheel Vending Trailer studio view",
    desc: "Heavy-duty towable retail trailer that couples to any standard utility bicycle via a universal steel tow hitch. Features a lockable lower steel storage compartment, three-tier retail shelving, fold-out service counters, and a scalloped Oxford canopy.",
    volume: "500 pilot / 30,000 per year",
    drive: "Universal bicycle tow hitch (trailer unit only, no front bike)",
    load: "2 x 20-inch heavy-duty wheelsets (36H rims, 14G spokes), lockable storage box",
    container: "450-550 nested trailer kits per 40ft HQ",
    fit: "Existing bicycle owners upgrading to full mobile retail storefronts"
  }
};

const tabs = document.querySelectorAll(".model-tab");
const panel = document.getElementById("panel-fleet");
const modelImage = document.getElementById("modelImage");
const modelTitle = document.getElementById("modelTitle");
const modelTag = document.getElementById("modelTag");
const modelDesc = document.getElementById("modelDesc");
const specVolume = document.getElementById("specVolume");
const specDrive = document.getElementById("specDrive");
const specLoad = document.getElementById("specLoad");
const specContainer = document.getElementById("specContainer");
const specFit = document.getElementById("specFit");
const modelInquiryBtn = document.getElementById("modelInquiryBtn");

function selectModel(key) {
  const m = MODELS[key];
  if (!m) return;

  tabs.forEach((tab) => {
    const active = tab.dataset.model === key;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
    if (active) {
      panel.setAttribute("aria-labelledby", tab.id);
    }
  });

  modelImage.src = m.image;
  modelImage.alt = m.alt;
  modelTitle.textContent = m.title;
  modelTag.textContent = m.tag;
  modelDesc.textContent = m.desc;
  specVolume.textContent = m.volume;
  specDrive.textContent = m.drive;
  specLoad.textContent = m.load;
  specContainer.textContent = m.container;
  specFit.textContent = m.fit;
  modelInquiryBtn.textContent = `Inquire about ${m.code}`;
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => selectModel(tab.dataset.model));
});

// Mobile navigation toggle
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");

if (menuToggle && mobileNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    mobileNav.hidden = isOpen;
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    });
  });
}

// Honest WhatsApp & clipboard inquiry handler
const inquiryForm = document.getElementById("inquiryForm");
const copyBtn = document.getElementById("copyBtn");
const formStatus = document.getElementById("formStatus");

function buildInquiryMessage() {
  const name = document.getElementById("inqName").value.trim() || "Prospective Partner";
  const org = document.getElementById("inqOrg").value.trim();
  const topic = document.getElementById("inqTopic").value;
  const notes = document.getElementById("inqNotes").value.trim();

  const lines = [
    `Hello Golden Valley Holdings,`,
    `Name: ${name}`,
    org ? `Organization: ${org}` : null,
    `Inquiry: ${topic}`,
    notes ? `Details: ${notes}` : null
  ].filter(Boolean);

  return lines.join("\n");
}

if (inquiryForm) {
  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = buildInquiryMessage();
    const waUrl = `https://wa.me/251929398040?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    formStatus.textContent = "Opened WhatsApp inquiry for +251 929 398 040.";
  });
}

if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    const message = buildInquiryMessage();
    try {
      await navigator.clipboard.writeText(message);
      formStatus.textContent = "Inquiry summary copied to clipboard.";
    } catch {
      formStatus.textContent = "Could not access clipboard automatically. Use Open WhatsApp message instead.";
    }
  });
}
