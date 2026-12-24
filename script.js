/* ============================================================
   Portfolio interactions + project data
   ============================================================ */

const LANG_COLORS = {
  Java: "#f89820",
  HTML: "#e34c26",
  "C#": "#178600",
  R: "#198ce7",
  "C++": "#f34b7d",
  Other: "#8b949e",
};

/* ------------------------------------------------------------
   Repository data (pulled from github.com/SaiPrudhviG)
   ------------------------------------------------------------ */
const projects = [
  {
    name: "fat-a-fotUserCap",
    desc: "Customer-facing Android app for the FAT-A-FOT food ordering ecosystem — browse restaurants, place orders and follow them through.",
    lang: "Java",
    year: 2019,
    stars: 1,
    tags: ["Android", "Food Tech", "SQLite"],
    url: "https://github.com/SaiPrudhviG/fat-a-fotUserCap",
  },
  {
    name: "fat-a-fot-shopkeeperCapstone",
    desc: "Shopkeeper console for FAT-A-FOT — manage menu items, pricing and incoming orders from one Android app.",
    lang: "Java",
    year: 2019,
    stars: 0,
    tags: ["Android", "Admin", "Food Tech"],
    url: "https://github.com/SaiPrudhviG/fat-a-fot-shopkeeperCapstone",
  },
  {
    name: "fat-a-fot-deliveryboy",
    desc: "Delivery partner app for FAT-A-FOT — receives assigned orders and updates delivery status on the go.",
    lang: "Java",
    year: 2019,
    stars: 0,
    tags: ["Android", "Logistics", "Food Tech"],
    url: "https://github.com/SaiPrudhviG/fat-a-fot-deliveryboy",
  },
  {
    name: "Food-Ordering-Management-System",
    desc: "Windows desktop restaurant system built in C#/.NET — menu management, order capture and billing in a single app.",
    lang: "C#",
    year: 2019,
    stars: 0,
    tags: [".NET", "WinForms", "Desktop"],
    url: "https://github.com/SaiPrudhviG/Food-Ordering-Management-System",
  },
  {
    name: "WhatsAppDataAnalyser",
    desc: "Parses exported WhatsApp chats and plots message counts per month — a compact data-visualisation study written in R.",
    lang: "R",
    year: 2021,
    stars: 0,
    tags: ["Data viz", "ggplot2", "Parsing"],
    url: "https://github.com/SaiPrudhviG/WhatsAppDataAnalyser",
  },
  {
    name: "BankingManagementSystem",
    desc: "Two-role banking portal with separate manager and customer logins, account operations and transaction flows.",
    lang: "HTML",
    year: 2019,
    stars: 1,
    tags: ["Web", "Auth", "Java"],
    url: "https://github.com/SaiPrudhviG/BankingManagementSystem",
  },
  {
    name: "BluetoothServicesDemo",
    desc: "Android demo using Bluetooth system services — toggle the adapter on/off and list paired devices.",
    lang: "Java",
    year: 2019,
    stars: 1,
    tags: ["Android", "Bluetooth API"],
    url: "https://github.com/SaiPrudhviG/BluetoothServicesDemo",
  },
  {
    name: "CapStone_Project",
    desc: "Capstone Android application in Java — the project that grew into the FAT-A-FOT food ordering idea.",
    lang: "Java",
    year: 2019,
    stars: 0,
    tags: ["Android", "Capstone"],
    url: "https://github.com/SaiPrudhviG/CapStone_Project",
  },
  {
    name: "CapstoneAdmin",
    desc: "Admin console module supporting the FAT-A-FOT capstone — operations and management screens.",
    lang: "Other",
    year: 2019,
    stars: 0,
    tags: ["Admin", "Capstone"],
    url: "https://github.com/SaiPrudhviG/CapstoneAdmin",
  },
  {
    name: "OnlineSuperMarket",
    desc: "Window-based supermarket application developed with C#.NET — inventory and billing workflows.",
    lang: "Other",
    year: 2019,
    stars: 0,
    tags: ["C#", ".NET", "Desktop"],
    url: "https://github.com/SaiPrudhviG/OnlineSuperMarket",
  },
  {
    name: "College_Managment_System",
    desc: "College management portal where students register, log in and search for available properties.",
    lang: "HTML",
    year: 2019,
    stars: 0,
    tags: ["Web", "Auth", "CRUD"],
    url: "https://github.com/SaiPrudhviG/College_Managment_System",
  },
  {
    name: "CollegeManagement",
    desc: "Earlier take on a college management system — student records, authentication and search flows.",
    lang: "HTML",
    year: 2019,
    stars: 0,
    tags: ["Web", "Records"],
    url: "https://github.com/SaiPrudhviG/CollegeManagement",
  },
  {
    name: "OnlineTailorBooking",
    desc: "Android app for booking tailoring services online — select services, schedule and confirm orders.",
    lang: "Java",
    year: 2019,
    stars: 0,
    tags: ["Android", "Booking"],
    url: "https://github.com/SaiPrudhviG/OnlineTailorBooking",
  },
  {
    name: "GlideEx",
    desc: "Loads remote images into Android views with Glide — a focused example of async image fetching and caching.",
    lang: "Java",
    year: 2019,
    stars: 0,
    tags: ["Android", "Glide"],
    url: "https://github.com/SaiPrudhviG/GlideEx",
  },
  {
    name: "AccessingLocationInfo",
    desc: "Reads device location details on Android using location services and runtime permissions.",
    lang: "Java",
    year: 2019,
    stars: 0,
    tags: ["Android", "Location"],
    url: "https://github.com/SaiPrudhviG/AccessingLocationInfo",
  },
  {
    name: "RecyclerView",
    desc: "Adds and deletes records dynamically with RecyclerView and list adapters.",
    lang: "Java",
    year: 2019,
    stars: 0,
    tags: ["Android", "UI", "Adapters"],
    url: "https://github.com/SaiPrudhviG/RecyclerView",
  },
  {
    name: "CardView_Using_RecyclerView",
    desc: "Builds card-style list layouts with CardView inside a RecyclerView.",
    lang: "Java",
    year: 2019,
    stars: 0,
    tags: ["Android", "UI", "Material"],
    url: "https://github.com/SaiPrudhviG/CardView_Using_RecyclerView",
  },
  {
    name: "CA-3",
    desc: "Android assignment fetching images from a URL — early practice with networking and ImageView loading.",
    lang: "Java",
    year: 2019,
    stars: 0,
    tags: ["Android", "Networking"],
    url: "https://github.com/SaiPrudhviG/CA-3",
  },
  {
    name: "NotificationExample",
    desc: "Creates and displays Android notifications with channels, icons and tap actions.",
    lang: "Java",
    year: 2019,
    stars: 0,
    tags: ["Android", "Notifications"],
    url: "https://github.com/SaiPrudhviG/NotificationExample",
  },
  {
    name: "BasicFragmentExample",
    desc: "A minimal Android sample demonstrating fragments, their lifecycle and usage inside an activity.",
    lang: "Java",
    year: 2019,
    stars: 0,
    tags: ["Android", "Fragments"],
    url: "https://github.com/SaiPrudhviG/BasicFragmentExample",
  },
  {
    name: "ExampleonNavigationBar",
    desc: "Android sample exploring navigation bar patterns and screen-to-screen movement.",
    lang: "Java",
    year: 2019,
    stars: 0,
    tags: ["Android", "Navigation"],
    url: "https://github.com/SaiPrudhviG/ExampleonNavigationBar",
  },
  {
    name: "AlarmManager",
    desc: "Schedules a custom alarm after a given number of minutes using Android's AlarmManager.",
    lang: "Java",
    year: 2019,
    stars: 0,
    tags: ["Android", "AlarmManager"],
    url: "https://github.com/SaiPrudhviG/AlarmManager",
  },
  {
    name: "batteryProgressbar",
    desc: "Reflects the device's battery level in a live progress bar.",
    lang: "Java",
    year: 2019,
    stars: 0,
    tags: ["Android", "Battery", "UI"],
    url: "https://github.com/SaiPrudhviG/batteryProgressbar",
  },
  {
    name: "Resource_Sharing",
    desc: "C++ program illustrating how process execution completes when system resources are shared between processes.",
    lang: "C++",
    year: 2018,
    stars: 0,
    tags: ["C++", "OS concepts"],
    url: "https://github.com/SaiPrudhviG/Resource_Sharing",
  },
];

/* ------------------------------------------------------------
   Render project cards
   ------------------------------------------------------------ */
const grid = document.getElementById("projectsGrid");
const emptyState = document.getElementById("emptyState");

const starIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m12 2.6 2.9 5.9 6.5.95-4.7 4.6 1.1 6.5-5.8-3.05-5.8 3.05 1.1-6.5-4.7-4.6 6.5-.95L12 2.6Z"/></svg>`;
const arrowIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M7 17 17 7M9 7h8v8"/></svg>`;

function cardHTML(p) {
  const color = LANG_COLORS[p.lang] || LANG_COLORS.Other;
  const tags = p.tags.map((t) => `<span>${t}</span>`).join("");
  return `
    <article class="project-card" data-lang="${p.lang}">
      <div class="pc-top">
        <span class="pc-lang"><i style="--c:${color}"></i>${p.lang}</span>
        <span class="pc-year">${p.year}</span>
      </div>
      <h3 class="pc-title">${p.name}</h3>
      <p class="pc-desc">${p.desc}</p>
      <div class="pc-tags">${tags}</div>
      <div class="pc-foot">
        <span class="pc-stars">${starIcon}${p.stars} ${p.stars === 1 ? "star" : "stars"}</span>
        <a class="pc-link" href="${p.url}" target="_blank" rel="noopener" aria-label="Open ${p.name} on GitHub">
          Repo ${arrowIcon}
        </a>
      </div>
    </article>`;
}

grid.innerHTML = projects.map(cardHTML).join("");

/* ------------------------------------------------------------
   Filtering
   ------------------------------------------------------------ */
const chips = document.querySelectorAll(".chip");
const cards = document.querySelectorAll(".project-card");

chips.forEach((chip) =>
  chip.setAttribute("aria-pressed", chip.classList.contains("is-active") ? "true" : "false")
);

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    if (chip.classList.contains("is-active")) return;

    chips.forEach((c) => {
      c.classList.remove("is-active");
      c.setAttribute("aria-pressed", "false");
    });
    chip.classList.add("is-active");
    chip.setAttribute("aria-pressed", "true");

    const filter = chip.dataset.filter;
    let visible = 0;

    cards.forEach((card) => {
      const show = filter === "all" || card.dataset.lang === filter;
      card.classList.remove("is-new");
      card.classList.toggle("hide", !show);
      if (show) {
        visible += 1;
        // retrigger entrance animation
        void card.offsetWidth;
        card.classList.add("is-new");
      }
    });

    emptyState.hidden = visible > 0;
  });
});

/* ------------------------------------------------------------
   Scroll reveal
   ------------------------------------------------------------ */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("inview");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
);

document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${Math.min(i % 4, 3) * 70}ms`;
  revealObserver.observe(el);
});

/* ------------------------------------------------------------
   Animated counters + language bars
   ------------------------------------------------------------ */
const statsCard = document.querySelector(".stats-card");
const langBars = document.querySelector(".lang-bars");

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      document.querySelectorAll(".stat-num").forEach((el) => {
        const target = Number(el.dataset.count);
        const duration = 1400;
        const start = performance.now();

        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(target * eased);
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });

      langBars.classList.add("inview");
      statsObserver.disconnect();
    });
  },
  { threshold: 0.35 }
);

if (statsCard) statsObserver.observe(statsCard);

/* ------------------------------------------------------------
   Nav: scroll state, active link, mobile menu
   ------------------------------------------------------------ */
const navWrap = document.querySelector(".nav-wrap");
const scrollProgress = document.getElementById("scrollProgress");
const navLinks = document.getElementById("navLinks");
const menuBtn = document.getElementById("menuBtn");
const sections = [...document.querySelectorAll("section[id]")];
const links = [...document.querySelectorAll("[data-nav]")];

function onScroll() {
  const y = window.scrollY;
  navWrap.classList.toggle("scrolled", y > 20);

  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.style.width = `${docHeight > 0 ? (y / docHeight) * 100 : 0}%`;

  let current = "home";
  sections.forEach((section) => {
    if (y >= section.offsetTop - 140) current = section.id;
  });

  links.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
});

navLinks.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

document.addEventListener("click", (e) => {
  if (!navLinks.classList.contains("open")) return;
  if (!navLinks.contains(e.target) && !menuBtn.contains(e.target)) {
    navLinks.classList.remove("open");
    menuBtn.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }
});

/* ------------------------------------------------------------
   Cursor glow (pointer devices only)
   ------------------------------------------------------------ */
const glow = document.getElementById("cursorGlow");
let glowX = window.innerWidth / 2;
let glowY = window.innerHeight / 2;
let targetX = glowX;
let targetY = glowY;
let glowActive = false;

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  window.addEventListener("mousemove", (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    if (!glowActive) {
      glowActive = true;
      glowX = targetX;
      glowY = targetY;
      requestAnimationFrame(animateGlow);
    }
  });

  function animateGlow() {
    glowX += (targetX - glowX) * 0.12;
    glowY += (targetY - glowY) * 0.12;
    glow.style.transform = `translate(${glowX - 230}px, ${glowY - 230}px)`;
    requestAnimationFrame(animateGlow);
  }
}

/* ------------------------------------------------------------
   Typing effect
   ------------------------------------------------------------ */
const typedEl = document.getElementById("typed");
const phrases = ["that people use.", "that ships.", "that holds up.", "that matters."];
let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const phrase = phrases[phraseIndex];
  typedEl.textContent = phrase.slice(0, charIndex);

  let delay = deleting ? 35 : 70;

  if (!deleting && charIndex === phrase.length) {
    delay = 2100;
    deleting = true;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    delay = 350;
  } else {
    charIndex += deleting ? -1 : 1;
  }

  setTimeout(typeLoop, delay);
}

if (typedEl && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  typeLoop();
} else if (typedEl) {
  typedEl.textContent = phrases[0];
}

/* ------------------------------------------------------------
   Copy email
   ------------------------------------------------------------ */
const copyBtn = document.getElementById("copyEmail");
const copyLabel = document.getElementById("copyEmailLabel");

if (copyBtn && copyLabel) {
  let copyReset;

  const showCopied = (ok) => {
    copyLabel.textContent = ok ? "Copied!" : "Press Ctrl+C";
    copyBtn.classList.toggle("is-copied", ok);
    clearTimeout(copyReset);
    copyReset = setTimeout(() => {
      copyLabel.textContent = "Copy email";
      copyBtn.classList.remove("is-copied");
    }, 2200);
  };

  // Synchronous copy that works inside the click gesture in every browser.
  const legacyCopy = (text) => {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "0";
    ta.style.left = "-9999px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    ta.setSelectionRange(0, text.length);

    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    ta.remove();
    return ok;
  };

  copyBtn.addEventListener("click", () => {
    const email = copyBtn.dataset.email || "";

    if (legacyCopy(email)) {
      showCopied(true);
      return;
    }

    if (navigator.clipboard && window.isSecureContext) {
      let settled = false;
      const finish = (ok) => {
        if (settled) return;
        settled = true;
        showCopied(ok);
      };
      navigator.clipboard.writeText(email).then(
        () => finish(true),
        () => finish(false)
      );
      setTimeout(() => finish(false), 800);
    } else {
      showCopied(false);
    }
  });
}

/* ------------------------------------------------------------
   Reel modal
   ------------------------------------------------------------ */
const reelModal = document.getElementById("reelModal");
const reelVideo = document.getElementById("reelVideo");
const openReelBtn = document.getElementById("openReel");
const closeReelBtn = reelModal ? reelModal.querySelector(".reel-close") : null;

if (reelModal && reelVideo && openReelBtn) {
  const openReel = () => {
    reelModal.classList.add("open");
    reelModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("reel-open");
    if (closeReelBtn) closeReelBtn.focus();
    const play = reelVideo.play();
    if (play && typeof play.catch === "function") play.catch(() => {});
  };

  const closeReel = () => {
    if (!reelModal.classList.contains("open")) return;
    reelModal.classList.remove("open");
    reelModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("reel-open");
    reelVideo.pause();
    openReelBtn.focus();
  };

  openReelBtn.addEventListener("click", openReel);

  reelModal.querySelectorAll("[data-close-reel]").forEach((el) => {
    el.addEventListener("click", closeReel);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeReel();
  });
}

/* ------------------------------------------------------------
   Misc
   ------------------------------------------------------------ */
document.getElementById("year").textContent = new Date().getFullYear();
