/* Solar System Explorer for Kids — Vanilla JavaScript */
/* Pure ES6+, zero dependencies, works directly from file:// or static hosting */

(function () {
  "use strict";

  /* ========================================================================
     SHARED ASTRONOMICAL DATASET (NASA planetary fact sheet rounded for kids)
     ======================================================================== */
  const WORLDS = [
    {
      id: "mercury",
      index: "01",
      name: "Mercury",
      category: "rocky",
      categoryLabel: "Inner Rocky",
      distanceAU: 0.39,
      distanceMKm: 57.9,
      diameterKm: 4879,
      gravityRatio: 0.38,
      gravityMs2: 3.7,
      yearDays: 88,
      yearLabel: "88 Earth days",
      dayLabel: "59 Earth days",
      moons: 0,
      tempLabel: "-180°C to 430°C",
      color: "#8e8a81",
      image: "images/mercury.jpg",
      globeClass: "globe-mercury",
      shortBlurb: "The smallest planet and the closest runner around the Sun.",
      fieldNote:
        "Mercury zips around the Sun faster than any other planet. Because it has almost no atmosphere to hold heat like a blanket, its sunny side is scorching hot while its night side freezes.",
      comparison: "About 18 Mercurys could fit inside one Earth.",
      kidWeightNote: "You feel light and bouncy on Mercury — almost like carrying two-fifths of your Earth weight.",
      atmosphere: [
        { name: "Oxygen (trace)", pct: 42, color: "#4f8ec9" },
        { name: "Sodium", pct: 29, color: "#d49a3a" },
        { name: "Hydrogen", pct: 22, color: "#9eb0c9" },
        { name: "Helium", pct: 7, color: "#c9cfd8" }
      ],
      inOrrery: true,
      inAtlas: true
    },
    {
      id: "venus",
      index: "02",
      name: "Venus",
      category: "rocky",
      categoryLabel: "Inner Rocky",
      distanceAU: 0.72,
      distanceMKm: 108.2,
      diameterKm: 12104,
      gravityRatio: 0.91,
      gravityMs2: 8.87,
      yearDays: 225,
      yearLabel: "225 Earth days",
      dayLabel: "243 Earth days (backwards)",
      moons: 0,
      tempLabel: "465°C average",
      color: "#c9a165",
      image: "images/venus.jpg",
      globeClass: "globe-venus",
      shortBlurb: "Earth's near-twin in size, wrapped in thick golden heat-trapping clouds.",
      fieldNote:
        "Even though Mercury sits closer to the Sun, Venus is the hottest planet in the Solar System! Its thick carbon dioxide clouds trap sunlight, and it spins backwards compared to most planets.",
      comparison: "Nearly the same size as Earth — about 95% of Earth's width.",
      kidWeightNote: "Venus pulls on you almost as strongly as Earth, just a tiny bit lighter.",
      atmosphere: [
        { name: "Carbon Dioxide", pct: 96, color: "#c9a165" },
        { name: "Nitrogen", pct: 4, color: "#5e86b8" }
      ],
      inOrrery: true,
      inAtlas: true
    },
    {
      id: "earth",
      index: "03",
      name: "Earth",
      category: "rocky",
      categoryLabel: "Inner Rocky",
      distanceAU: 1.0,
      distanceMKm: 149.6,
      diameterKm: 12742,
      gravityRatio: 1.0,
      gravityMs2: 9.81,
      yearDays: 365,
      yearLabel: "365 days",
      dayLabel: "24 hours",
      moons: 1,
      tempLabel: "15°C average",
      color: "#2b6fb3",
      image: "images/earth.jpg",
      globeClass: "globe-earth",
      shortBlurb: "Our blue home world with liquid oceans, breathable air, and life.",
      fieldNote:
        "Earth travels in the 'Goldilocks Zone' — not too hot, not too cold — so water stays liquid on the surface. One Astronomical Unit (1 AU) equals the average distance from Earth to the Sun.",
      comparison: "Earth is our home ruler for comparing every other planet.",
      kidWeightNote: "This is your normal home weight — our 1.00× reference point!",
      atmosphere: [
        { name: "Nitrogen", pct: 78, color: "#2b6fb3" },
        { name: "Oxygen", pct: 21, color: "#4da373" },
        { name: "Argon & CO2", pct: 1, color: "#9eb0c9" }
      ],
      inOrrery: true,
      inAtlas: true
    },
    {
      id: "mars",
      index: "04",
      name: "Mars",
      category: "rocky",
      categoryLabel: "Inner Rocky",
      distanceAU: 1.52,
      distanceMKm: 227.9,
      diameterKm: 6779,
      gravityRatio: 0.38,
      gravityMs2: 3.71,
      yearDays: 687,
      yearLabel: "687 Earth days",
      dayLabel: "24.6 hours",
      moons: 2,
      tempLabel: "-65°C average",
      color: "#ba4d32",
      image: "images/mars-surface.jpg",
      globeClass: "globe-mars",
      shortBlurb: "The rusty Red Planet with giant volcanoes, deep canyons, and icy poles.",
      fieldNote:
        "Iron dust gives Mars its reddish glow. Mars holds Olympus Mons — the tallest volcano in the Solar System — nearly three times taller than Mount Everest.",
      comparison: "About half as wide as Earth, with a day almost the same length as ours.",
      kidWeightNote: "A jump on Mars carries you more than twice as high as on Earth!",
      atmosphere: [
        { name: "Carbon Dioxide", pct: 95, color: "#ba4d32" },
        { name: "Nitrogen", pct: 3, color: "#5e86b8" },
        { name: "Argon", pct: 2, color: "#9eb0c9" }
      ],
      inOrrery: true,
      inAtlas: true
    },
    {
      id: "jupiter",
      index: "05",
      name: "Jupiter",
      category: "gas",
      categoryLabel: "Gas Giant",
      distanceAU: 5.2,
      distanceMKm: 778.5,
      diameterKm: 139820,
      gravityRatio: 2.53,
      gravityMs2: 24.79,
      yearDays: 4333,
      yearLabel: "11.9 Earth years",
      dayLabel: "9.9 hours",
      moons: 95,
      tempLabel: "-110°C clouds",
      color: "#b57d46",
      image: "images/jupiter.jpg",
      globeClass: "globe-jupiter",
      shortBlurb: "The king of planets — a striped giant with the famous Great Red Spot storm.",
      fieldNote:
        "Jupiter is the biggest and fastest-spinning planet! It has no solid ground to stand on, and its giant swirling storm — the Great Red Spot — is wider than planet Earth.",
      comparison: "More than 1,300 Earths could fit inside Jupiter.",
      kidWeightNote: "Whoa — Jupiter's strong pull makes your weight more than two and a half times heavier!",
      atmosphere: [
        { name: "Hydrogen", pct: 90, color: "#c99b63" },
        { name: "Helium", pct: 10, color: "#e0c79c" }
      ],
      inOrrery: true,
      inAtlas: true
    },
    {
      id: "saturn",
      index: "06",
      name: "Saturn",
      category: "gas",
      categoryLabel: "Gas Giant",
      distanceAU: 9.58,
      distanceMKm: 1433.5,
      diameterKm: 116460,
      gravityRatio: 1.07,
      gravityMs2: 10.44,
      yearDays: 10759,
      yearLabel: "29.5 Earth years",
      dayLabel: "10.7 hours",
      moons: 146,
      tempLabel: "-140°C clouds",
      color: "#c7ad6c",
      image: "images/saturn-rings.jpg",
      globeClass: "globe-saturn",
      shortBlurb: "Famous for dazzling wide rings built from billions of sparkling ice chunks.",
      fieldNote:
        "Saturn's rings stretch out far wider than the planet itself, yet in many places they are thinner than a tall school building! Saturn is also so light for its size that it is less dense than water.",
      comparison: "About 764 Earths could fit inside Saturn.",
      kidWeightNote: "Even though Saturn is enormous, its light cloud body gives you nearly the same weight as on Earth.",
      atmosphere: [
        { name: "Hydrogen", pct: 96, color: "#c7ad6c" },
        { name: "Helium", pct: 4, color: "#e5d5a7" }
      ],
      inOrrery: true,
      inAtlas: true
    },
    {
      id: "uranus",
      index: "07",
      name: "Uranus",
      category: "ice",
      categoryLabel: "Ice Giant",
      distanceAU: 19.2,
      distanceMKm: 2872.5,
      diameterKm: 50724,
      gravityRatio: 0.89,
      gravityMs2: 8.69,
      yearDays: 30687,
      yearLabel: "84 Earth years",
      dayLabel: "17.2 hours",
      moons: 28,
      tempLabel: "-195°C clouds",
      color: "#4e9aa8",
      image: "images/uranus.jpg",
      globeClass: "globe-uranus",
      shortBlurb: "A pale blue-green ice giant that rolls around the Sun tipped onto its side.",
      fieldNote:
        "Methane gas high in Uranus's sky absorbs red sunlight and reflects soft blue-green light. Its axis is tilted 98 degrees, so each pole spends decades in sunlight and then decades in darkness.",
      comparison: "About 63 Earths could fit inside Uranus.",
      kidWeightNote: "Even though Uranus is huge, you would actually weigh slightly less than on Earth!",
      atmosphere: [
        { name: "Hydrogen", pct: 83, color: "#4e9aa8" },
        { name: "Helium", pct: 15, color: "#8fc6cf" },
        { name: "Methane", pct: 2, color: "#2d6f7c" }
      ],
      inOrrery: true,
      inAtlas: true
    },
    {
      id: "neptune",
      index: "08",
      name: "Neptune",
      category: "ice",
      categoryLabel: "Ice Giant",
      distanceAU: 30.05,
      distanceMKm: 4495.1,
      diameterKm: 49244,
      gravityRatio: 1.14,
      gravityMs2: 11.15,
      yearDays: 60190,
      yearLabel: "165 Earth years",
      dayLabel: "16.1 hours",
      moons: 16,
      tempLabel: "-200°C clouds",
      color: "#2b4c9b",
      image: "images/neptune.jpg",
      globeClass: "globe-neptune",
      shortBlurb: "The farthest major planet, swept by the fastest winds in the Solar System.",
      fieldNote:
        "Neptune is 30 times farther from the Sun than Earth! It was the first planet discovered using math before anyone spotted it through a telescope, and its howling winds roar past 2,000 km/h.",
      comparison: "About 58 Earths could fit inside Neptune.",
      kidWeightNote: "On Neptune you would feel slightly heavier — like wearing a sturdy school backpack.",
      atmosphere: [
        { name: "Hydrogen", pct: 80, color: "#2b4c9b" },
        { name: "Helium", pct: 19, color: "#6889d6" },
        { name: "Methane", pct: 1, color: "#1c3168" }
      ],
      inOrrery: true,
      inAtlas: true
    },
    /* Reference worlds for the Weight Calculator */
    {
      id: "moon",
      index: "—",
      name: "Earth's Moon",
      category: "reference",
      categoryLabel: "Natural Satellite",
      distanceAU: 1.0,
      distanceMKm: 0.384,
      diameterKm: 3474,
      gravityRatio: 0.165,
      gravityMs2: 1.62,
      yearDays: 27,
      yearLabel: "27.3 Earth days (orbit)",
      dayLabel: "27.3 Earth days",
      moons: 0,
      tempLabel: "-173°C to 127°C",
      color: "#8e99a8",
      globeClass: "globe-moon",
      shortBlurb: "Earth's cratered rocky neighbor where Apollo astronauts bounced high.",
      kidWeightNote: "You would feel six times lighter on the Moon — one tiny hop lifts you way up!",
      inOrrery: false,
      inAtlas: false
    },
    {
      id: "sun",
      index: "★",
      name: "The Sun",
      category: "reference",
      categoryLabel: "G-Type Star",
      distanceAU: 0,
      distanceMKm: 0,
      diameterKm: 1392700,
      gravityRatio: 27.9,
      gravityMs2: 274.0,
      yearDays: 0,
      yearLabel: "Center of Solar System",
      dayLabel: "25–35 Earth days",
      moons: 0,
      tempLabel: "5,500°C surface",
      color: "#df9a26",
      globeClass: "globe-sun",
      shortBlurb: "Our shining star holding 99.8% of the Solar System's entire mass.",
      kidWeightNote: "If you could somehow stand on the Sun's glowing surface, gravity would feel nearly 28× stronger than Earth!",
      inOrrery: false,
      inAtlas: false
    }
  ];

  const ATLAS_PLANETS = WORLDS.filter((w) => w.inAtlas);

  /* Friendly number helpers */
  function formatWeight(num) {
    if (num >= 100) return num.toFixed(1);
    return num.toFixed(num < 10 ? 2 : 1);
  }

  function formatNumber(n) {
    return n.toLocaleString("en-US");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  /* ========================================================================
     1. MOBILE NAVIGATION DRAWER (ALL PAGES)
     ======================================================================== */
  function initNavigation() {
    const toggle = document.querySelector("[data-nav-toggle]");
    const nav = document.querySelector("[data-site-nav]");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "Close" : "Menu";
    });
  }

  /* ========================================================================
     2. HOME PAGE: SLOW ORBITAL CSS RINGS & QUICK GRAVITY TEASER
     ======================================================================== */
  function initOrrery() {
    const stage = document.getElementById("orrery-stage");
    if (!stage) return;

    const pauseBtn = document.getElementById("orrery-pause-btn");
    const speedBtns = document.querySelectorAll("[data-orbit-speed]");
    const chips = document.querySelectorAll("[data-select-planet]");
    const planetButtons = stage.querySelectorAll("[data-planet-id]");
    const rings = stage.querySelectorAll(".orbit-ring");

    const titleEl = document.getElementById("orrery-readout-title");
    const metaEl = document.getElementById("orrery-readout-meta");
    const linkEl = document.getElementById("orrery-readout-link");

    let isPaused = false;

    function selectWorld(id) {
      const world = WORLDS.find((w) => w.id === id);
      if (!world) return;

      rings.forEach((ring) => {
        ring.classList.toggle("is-selected", ring.getAttribute("data-ring") === id);
      });

      chips.forEach((chip) => {
        chip.classList.toggle("is-active", chip.getAttribute("data-select-planet") === id);
      });

      if (titleEl) titleEl.textContent = world.name;
      if (metaEl) {
        if (world.id === "sun") {
          metaEl.textContent = "Star · 1,392,700 km wide · 99.8% of system mass";
        } else {
          metaEl.textContent = `${world.distanceAU} AU from Sun · ${world.yearLabel} orbit · ${world.gravityRatio}× Earth gravity`;
        }
      }
      if (linkEl) {
        if (world.id === "sun") {
          linkEl.href = "calculator.html?planet=sun";
          linkEl.textContent = "Weigh on the Sun";
        } else {
          linkEl.href = `planets.html#${world.id}`;
          linkEl.textContent = `Inspect ${world.name}`;
        }
      }
    }

    if (pauseBtn) {
      pauseBtn.addEventListener("click", () => {
        isPaused = !isPaused;
        stage.classList.toggle("is-paused", isPaused);
        pauseBtn.textContent = isPaused ? "Resume Orbits" : "Pause Orbits";
        pauseBtn.setAttribute("aria-pressed", String(isPaused));
      });
    }

    speedBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const scale = btn.getAttribute("data-orbit-speed") || "1";
        document.documentElement.style.setProperty("--orbit-scale", scale);
        speedBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      });
    });

    planetButtons.forEach((btn) => {
      const id = btn.getAttribute("data-planet-id");
      btn.addEventListener("click", () => selectWorld(id));
      btn.addEventListener("mouseenter", () => selectWorld(id));
      btn.addEventListener("focus", () => selectWorld(id));
    });

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        selectWorld(chip.getAttribute("data-select-planet"));
      });
    });

    selectWorld("earth");
  }

  function initHomeTeaser() {
    const input = document.getElementById("teaser-weight");
    const grid = document.getElementById("teaser-grid");
    if (!input || !grid) return;

    const presets = document.querySelectorAll("[data-teaser-preset]");
    const targets = ["moon", "mars", "jupiter"];

    function updateTeaser() {
      let kg = parseFloat(input.value);
      if (Number.isNaN(kg) || kg < 0) kg = 0;
      if (kg > 1000) kg = 1000;

      grid.innerHTML = targets
        .map((id) => {
          const w = WORLDS.find((item) => item.id === id);
          const result = kg * w.gravityRatio;
          return `
            <div class="teaser-card">
              <div class="teaser-card-label">${escapeHtml(w.name)} · ${w.gravityRatio}× gravity</div>
              <div class="teaser-card-value">${formatWeight(result)} kg</div>
              <div class="teaser-card-note">${escapeHtml(w.shortBlurb)}</div>
            </div>
          `;
        })
        .join("");
    }

    presets.forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-teaser-preset");
        input.value = val;
        presets.forEach((b) => b.classList.toggle("is-active", b === btn));
        updateTeaser();
      });
    });

    input.addEventListener("input", () => {
      presets.forEach((b) => b.classList.remove("is-active"));
      updateTeaser();
    });

    updateTeaser();
  }

  /* ========================================================================
     3. PLANETS PAGE: FILTER, SORT, SCALE CHART & INSPECTION MODAL
     ======================================================================== */
  function initPlanetsPage() {
    const grid = document.getElementById("planets-grid");
    if (!grid) return;

    const filterBtns = document.querySelectorAll("[data-filter]");
    const sortSelect = document.getElementById("planet-sort");
    const scaleBtns = document.querySelectorAll("[data-scale-mode]");
    const scaleContainer = document.getElementById("scale-rows");
    const countEl = document.getElementById("planet-count");

    const modalBackdrop = document.getElementById("planet-modal");
    const modalClose = document.getElementById("modal-close");
    const modalTitle = document.getElementById("modal-title");
    const modalBody = document.getElementById("modal-body");
    const modalCalcLink = document.getElementById("modal-calc-link");

    let activeFilter = "all";
    let activeSort = "distance";
    let scaleMode = "diameter";
    let lastFocusedBtn = null;

    function getFilteredPlanets() {
      const filtered = ATLAS_PLANETS.filter((p) => {
        if (activeFilter === "all") return true;
        return p.category === activeFilter;
      });

      const sorted = filtered.slice();
      switch (activeSort) {
        case "size":
          sorted.sort((a, b) => b.diameterKm - a.diameterKm);
          break;
        case "year":
          sorted.sort((a, b) => a.yearDays - b.yearDays);
          break;
        case "gravity":
          sorted.sort((a, b) => b.gravityRatio - a.gravityRatio);
          break;
        default:
          sorted.sort((a, b) => a.distanceAU - b.distanceAU);
      }
      return sorted;
    }

    function renderScale() {
      if (!scaleContainer) return;
      const list = ATLAS_PLANETS.slice();
      const maxVal =
        scaleMode === "diameter"
          ? Math.max(...list.map((p) => p.diameterKm))
          : Math.max(...list.map((p) => p.distanceAU));

      scaleContainer.innerHTML = list
        .map((p) => {
          const val = scaleMode === "diameter" ? p.diameterKm : p.distanceAU;
          const pct = Math.max(2, (val / maxVal) * 100);
          const label =
            scaleMode === "diameter"
              ? `${formatNumber(p.diameterKm)} km`
              : `${p.distanceAU} AU (${formatNumber(p.distanceMKm)}M km)`;
          return `
            <div class="scale-row">
              <span class="scale-name">${escapeHtml(p.name)}</span>
              <div class="scale-track" aria-hidden="true">
                <div class="scale-fill" style="width: ${pct.toFixed(1)}%; background-color: ${p.color};"></div>
              </div>
              <span class="scale-value">${label}</span>
            </div>
          `;
        })
        .join("");
    }

    function renderCards() {
      const list = getFilteredPlanets();
      if (countEl) {
        countEl.textContent = `Showing ${list.length} of ${ATLAS_PLANETS.length} planets`;
      }

      grid.innerHTML = list
        .map((p) => {
          return `
            <article class="planet-card" id="${p.id}">
              <div class="planet-stage">
                <img class="planet-photo" src="${p.image}" alt="Realistic telescope photograph of planet ${escapeHtml(p.name)}" referrerpolicy="no-referrer" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
                <div class="globe ${p.globeClass}" style="display:none;" aria-hidden="true"></div>
              </div>
              <div class="planet-body">
                <div class="planet-meta">${p.index} · ${escapeHtml(p.categoryLabel)}</div>
                <h3>${escapeHtml(p.name)}</h3>
                <p class="planet-blurb">${escapeHtml(p.shortBlurb)}</p>
                <div class="planet-specs">
                  <div>
                    <span class="planet-spec-label">Diameter</span>
                    <span class="planet-spec-value">${formatNumber(p.diameterKm)} km</span>
                  </div>
                  <div>
                    <span class="planet-spec-label">Distance</span>
                    <span class="planet-spec-value">${p.distanceAU} AU</span>
                  </div>
                  <div>
                    <span class="planet-spec-label">Year</span>
                    <span class="planet-spec-value">${escapeHtml(p.yearLabel)}</span>
                  </div>
                  <div>
                    <span class="planet-spec-label">Gravity</span>
                    <span class="planet-spec-value">${p.gravityRatio}× Earth</span>
                  </div>
                </div>
                <div class="planet-card-actions">
                  <button type="button" class="btn btn-primary" data-inspect="${p.id}">
                    Open Dossier
                  </button>
                  <a href="calculator.html?planet=${p.id}" class="btn btn-secondary">
                    Weigh Here
                  </a>
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      grid.querySelectorAll("[data-inspect]").forEach((btn) => {
        btn.addEventListener("click", () => {
          lastFocusedBtn = btn;
          openModal(btn.getAttribute("data-inspect"));
        });
      });
    }

    function openModal(id) {
      const p = ATLAS_PLANETS.find((item) => item.id === id);
      if (!p || !modalBackdrop) return;

      modalTitle.textContent = `${p.index}. ${p.name} — Field Dossier`;

      const atmoBars = p.atmosphere
        .map(
          (g) =>
            `<div style="width:${g.pct}%; background-color:${g.color};" title="${escapeHtml(g.name)}: ${g.pct}%"></div>`
        )
        .join("");

      const atmoLegend = p.atmosphere
        .map(
          (g) =>
            `<span class="atmo-item"><span class="atmo-swatch" style="background-color:${g.color};"></span>${escapeHtml(g.name)} (${g.pct}%)</span>`
        )
        .join("");

      modalBody.innerHTML = `
        <div class="modal-planet-hero">
          <img src="${p.image}" alt="Realistic telescope view of planet ${escapeHtml(p.name)}" referrerpolicy="no-referrer" />
        </div>
        <p style="margin-top:0; font-size:1rem; color: var(--ink-primary);">${escapeHtml(p.fieldNote)}</p>
        <div class="modal-grid">
          <div class="modal-stat">
            <span class="planet-spec-label">Day Length</span>
            <span class="planet-spec-value">${escapeHtml(p.dayLabel)}</span>
          </div>
          <div class="modal-stat">
            <span class="planet-spec-label">Known Moons</span>
            <span class="planet-spec-value">${p.moons}</span>
          </div>
          <div class="modal-stat">
            <span class="planet-spec-label">Temperature</span>
            <span class="planet-spec-value">${escapeHtml(p.tempLabel)}</span>
          </div>
          <div class="modal-stat">
            <span class="planet-spec-label">Distance</span>
            <span class="planet-spec-value">${formatNumber(p.distanceMKm)}M km</span>
          </div>
          <div class="modal-stat">
            <span class="planet-spec-label">Surface Gravity</span>
            <span class="planet-spec-value">${p.gravityMs2} m/s²</span>
          </div>
          <div class="modal-stat">
            <span class="planet-spec-label">Earth Comparison</span>
            <span class="planet-spec-value">${p.gravityRatio}× weight</span>
          </div>
        </div>
        <h3 style="margin-bottom:0.35rem;">Atmosphere Composition</h3>
        <div class="atmo-bar" aria-label="Atmosphere breakdown">${atmoBars}</div>
        <div class="atmo-legend">${atmoLegend}</div>
        <div style="margin-top:1.25rem; padding-top:1rem; border-top:1px solid var(--border-hairline); font-size:0.94rem; color: var(--ink-secondary);">
          <strong>Size Perspective:</strong> ${escapeHtml(p.comparison)}
        </div>
      `;

      modalCalcLink.href = `calculator.html?planet=${p.id}`;
      modalCalcLink.textContent = `Calculate Weight on ${p.name}`;

      modalBackdrop.classList.add("is-open");
      modalClose.focus();
    }

    function closeModal() {
      if (!modalBackdrop) return;
      modalBackdrop.classList.remove("is-open");
      if (lastFocusedBtn) lastFocusedBtn.focus();
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.getAttribute("data-filter");
        filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        renderCards();
      });
    });

    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        activeSort = sortSelect.value;
        renderCards();
      });
    }

    scaleBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        scaleMode = btn.getAttribute("data-scale-mode");
        scaleBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        renderScale();
      });
    });

    if (modalClose) modalClose.addEventListener("click", closeModal);
    if (modalBackdrop) {
      modalBackdrop.addEventListener("click", (e) => {
        if (e.target === modalBackdrop) closeModal();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modalBackdrop.classList.contains("is-open")) {
          closeModal();
        }
      });
    }

    renderScale();
    renderCards();

    /* Automatically open dossier if linked with #planet-id from orrery */
    const hashId = window.location.hash.replace("#", "").toLowerCase();
    if (hashId && ATLAS_PLANETS.some((p) => p.id === hashId)) {
      const target = document.getElementById(hashId);
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "center" }), 120);
      }
    }
  }

  /* ========================================================================
     4. CALCULATOR PAGE: WEIGHT-ON-PLANETS & BALANCE SCALE SANDBOX
     ======================================================================== */
  function initCalculatorPage() {
    const tableBody = document.getElementById("calc-table-body");
    if (!tableBody) return;

    const weightInput = document.getElementById("calc-weight-input");
    const weightSlider = document.getElementById("calc-weight-slider");
    const sliderReadout = document.getElementById("calc-slider-readout");
    const worldSelect = document.getElementById("calc-world-select");
    const unitBtns = document.querySelectorAll("[data-unit]");
    const presetBtns = document.querySelectorAll("[data-calc-preset]");
    const resetBtn = document.getElementById("calc-reset-btn");
    const printBtn = document.getElementById("calc-print-btn");
    const sortSelect = document.getElementById("calc-table-sort");

    const earthValEl = document.getElementById("readout-earth");
    const targetLabelEl = document.getElementById("readout-target-label");
    const targetValEl = document.getElementById("readout-target");
    const targetSubEl = document.getElementById("readout-target-sub");
    const ratioValEl = document.getElementById("readout-ratio");
    const beamEl = document.getElementById("balance-beam");
    const leftPanText = document.getElementById("pan-left-text");
    const rightPanText = document.getElementById("pan-right-text");
    const rightPanTitle = document.getElementById("pan-right-title");
    const storyEl = document.getElementById("balance-story");
    const jumpLabelEl = document.getElementById("jump-label");
    const jumpFillEl = document.getElementById("jump-meter-fill");
    const jumpNumberEl = document.getElementById("jump-number");

    let unit = "kg";
    let weightKg = 38; // friendly default for a Class 6 student
    let selectedId = "mars";
    let tableSort = "distance";

    /* Honour ?planet=<id> query parameter from Planets or Orrery links */
    const params = new URLSearchParams(window.location.search);
    const paramPlanet = params.get("planet");
    if (paramPlanet && WORLDS.some((w) => w.id === paramPlanet)) {
      selectedId = paramPlanet;
    }

    function kgToDisplay(kg) {
      return unit === "kg" ? kg : kg * 2.20462;
    }

    function displayToKg(val) {
      return unit === "kg" ? val : val / 2.20462;
    }

    function syncInputs() {
      const disp = kgToDisplay(weightKg);
      const rounded = Math.round(disp * 10) / 10;
      weightInput.value = String(rounded);
      const maxDisp = unit === "kg" ? 150 : 330;
      weightSlider.max = String(maxDisp);
      weightSlider.value = String(Math.min(maxDisp, rounded));
      sliderReadout.textContent = `${rounded} ${unit}`;
      worldSelect.value = selectedId;

      const ticks = document.getElementById("calc-range-ticks");
      if (ticks) {
        ticks.innerHTML =
          unit === "kg"
            ? "<span>1 kg</span><span>50 kg</span><span>100 kg</span><span>150 kg</span>"
            : "<span>2 lb</span><span>110 lb</span><span>220 lb</span><span>330 lb</span>";
      }
    }

    function updateBalanceAndJump() {
      const world = WORLDS.find((w) => w.id === selectedId) || WORLDS[3];
      const earthDisp = kgToDisplay(weightKg);
      const targetDisp = earthDisp * world.gravityRatio;

      earthValEl.textContent = `${formatWeight(earthDisp)} ${unit}`;
      targetLabelEl.textContent = `Weight on ${world.name}`;
      targetValEl.textContent = `${formatWeight(targetDisp)} ${unit}`;
      targetSubEl.textContent = `${world.gravityMs2} m/s² surface pull`;
      ratioValEl.textContent = `${world.gravityRatio}×`;

      /* Smooth balance beam angle: negative tilts left (Earth heavier), positive tilts right */
      const tilt = Math.max(-14, Math.min(14, (world.gravityRatio - 1) * 9));
      if (beamEl) {
        beamEl.style.transform = `rotate(${tilt.toFixed(1)}deg)`;
      }
      if (leftPanText) leftPanText.textContent = `${formatWeight(earthDisp)} ${unit}`;
      if (rightPanText) rightPanText.textContent = `${formatWeight(targetDisp)} ${unit}`;
      if (rightPanTitle) rightPanTitle.textContent = world.name;

      if (storyEl) {
        storyEl.innerHTML = `<strong>Observatory Note for ${escapeHtml(world.name)}:</strong> ${escapeHtml(world.kidWeightNote)} Remember — your mass stays the same (${formatWeight(weightKg)} kg), only gravity changes your weight!`;
      }

      /* Jump height bonus (benchmark: 40 cm vertical jump on Earth) */
      const earthJumpCm = 40;
      const worldJumpCm = earthJumpCm / world.gravityRatio;
      const jumpMeters = worldJumpCm / 100;
      const fillPct = Math.min(100, Math.max(4, (worldJumpCm / 250) * 100));

      if (jumpLabelEl) {
        jumpLabelEl.textContent =
          world.id === "sun"
            ? "A 40 cm Earth jump on the Sun would barely lift you off the ground."
            : `If you can jump 40 cm (0.40 m) on Earth, you could leap roughly ${jumpMeters.toFixed(2)} m on ${world.name}!`;
      }
      if (jumpFillEl) jumpFillEl.style.width = `${fillPct.toFixed(1)}%`;
      if (jumpNumberEl) {
        jumpNumberEl.textContent =
          worldJumpCm >= 100 ? `${jumpMeters.toFixed(2)} m` : `${worldJumpCm.toFixed(1)} cm`;
      }
    }

    function renderTable() {
      const list = WORLDS.slice();
      if (tableSort === "heaviest") {
        list.sort((a, b) => b.gravityRatio - a.gravityRatio);
      } else if (tableSort === "lightest") {
        list.sort((a, b) => a.gravityRatio - b.gravityRatio);
      }

      /* Bar scale capped relative to Jupiter so all 8 planets show clear readable differences; Sun fills 100% */
      tableBody.innerHTML = list
        .map((w) => {
          const val = kgToDisplay(weightKg) * w.gravityRatio;
          const jumpCm = 40 / w.gravityRatio;
          const jumpStr = jumpCm >= 100 ? `${(jumpCm / 100).toFixed(2)} m` : `${jumpCm.toFixed(1)} cm`;
          const barPct =
            w.id === "sun" ? 100 : Math.min(92, Math.max(5, (w.gravityRatio / 2.6) * 88));
          const isSel = w.id === selectedId ? "is-selected" : "";

          return `
            <tr class="${isSel}" data-row-world="${w.id}" tabindex="0">
              <td>
                <div class="world-cell">
                  <span class="world-swatch" style="background-color:${w.color};"></span>
                  <span>${escapeHtml(w.name)}</span>
                </div>
              </td>
              <td>${escapeHtml(w.categoryLabel)}</td>
              <td class="num-col">${w.gravityRatio}×</td>
              <td class="bar-cell">
                <div class="table-bar-track" aria-hidden="true">
                  <div class="table-bar-fill" style="width:${barPct.toFixed(1)}%; background-color:${w.color};"></div>
                </div>
              </td>
              <td class="num-col"><strong>${formatWeight(val)} ${unit}</strong></td>
              <td class="num-col">${jumpStr}</td>
            </tr>
          `;
        })
        .join("");

      tableBody.querySelectorAll("[data-row-world]").forEach((row) => {
        const pick = () => {
          selectedId = row.getAttribute("data-row-world");
          worldSelect.value = selectedId;
          updateAll();
        };
        row.addEventListener("click", pick);
        row.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            pick();
          }
        });
      });
    }

    function updateAll() {
      updateBalanceAndJump();
      renderTable();
    }

    weightInput.addEventListener("input", () => {
      const val = parseFloat(weightInput.value);
      if (Number.isNaN(val) || val < 0.1) return;
      weightKg = Math.min(1000, displayToKg(val));
      const maxDisp = unit === "kg" ? 150 : 330;
      weightSlider.value = String(Math.min(maxDisp, val));
      sliderReadout.textContent = `${Math.round(val * 10) / 10} ${unit}`;
      presetBtns.forEach((b) => b.classList.remove("is-active"));
      updateAll();
    });

    weightSlider.addEventListener("input", () => {
      const val = parseFloat(weightSlider.value);
      weightKg = displayToKg(val);
      weightInput.value = String(Math.round(val * 10) / 10);
      sliderReadout.textContent = `${Math.round(val * 10) / 10} ${unit}`;
      presetBtns.forEach((b) => b.classList.remove("is-active"));
      updateAll();
    });

    worldSelect.addEventListener("change", () => {
      selectedId = worldSelect.value;
      updateAll();
    });

    unitBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        unit = btn.getAttribute("data-unit");
        unitBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        syncInputs();
        updateAll();
      });
    });

    presetBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        weightKg = parseFloat(btn.getAttribute("data-calc-preset"));
        presetBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        syncInputs();
        updateAll();
      });
    });

    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        tableSort = sortSelect.value;
        renderTable();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        unit = "kg";
        weightKg = 38;
        selectedId = "mars";
        tableSort = "distance";
        if (sortSelect) sortSelect.value = "distance";
        unitBtns.forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-unit") === "kg"));
        presetBtns.forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-calc-preset") === "38"));
        syncInputs();
        updateAll();
      });
    }

    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }

    syncInputs();
    updateAll();
  }

  /* ========================================================================
     5. ABOUT PAGE: KIDS OBSERVATORY SELF-CHECK QUIZ
     ======================================================================== */
  function initQuiz() {
    const container = document.getElementById("quiz-panel");
    if (!container) return;

    const QUESTIONS = [
      {
        q: "Which planet is the hottest in our Solar System because of its thick heat-trapping clouds?",
        options: ["Mercury", "Venus", "Mars", "Jupiter"],
        answer: 1,
        explanation: "Venus traps sunlight under dense carbon dioxide clouds, keeping it around 465°C — hotter than Mercury!"
      },
      {
        q: "If you jump 40 cm on Earth, where could you jump the highest?",
        options: ["Jupiter", "Earth's Moon", "Neptune", "Saturn"],
        answer: 1,
        explanation: "The Moon has only 0.165× Earth's gravity, so a normal 40 cm hop lifts you over 2.4 meters high."
      },
      {
        q: "What is 1 AU (Astronomical Unit)?",
        options: [
          "The width of Jupiter",
          "The average distance from Earth to the Sun",
          "One spin of Earth",
          "The age of the Solar System"
        ],
        answer: 1,
        explanation: "1 AU equals about 149.6 million km — the ruler astronomers use for distances between planets."
      },
      {
        q: "Which giant planet rolls around the Sun tipped onto its side?",
        options: ["Saturn", "Jupiter", "Uranus", "Mercury"],
        answer: 2,
        explanation: "Uranus has a dramatic 98° tilt, giving it decades-long summers and winters at each pole."
      },
      {
        q: "Which stays the same everywhere you travel in the universe?",
        options: ["Your weight", "Your jump height", "Your mass", "The length of a year"],
        answer: 2,
        explanation: "Mass is the amount of matter inside you — it stays constant! Weight changes because gravity changes."
      }
    ];

    let index = 0;
    let score = 0;
    let answered = false;

    function renderQuestion() {
      if (index >= QUESTIONS.length) {
        container.innerHTML = `
          <div class="quiz-progress">Quiz Complete · ${QUESTIONS.length} Questions</div>
          <p class="quiz-question">You scored ${score} out of ${QUESTIONS.length}!</p>
          <p style="margin:0 0 1.25rem; color: var(--ink-secondary);">
            ${score === QUESTIONS.length ? "Outstanding observatory work — you know your planets inside and out!" : "Great exploration! Revisit the Planets Atlas or Weight Calculator and try again to beat your score."}
          </p>
          <div class="quiz-footer">
            <button type="button" class="btn btn-primary" id="quiz-restart">Try Quiz Again</button>
            <a href="planets.html" class="btn btn-secondary">Review Planets Atlas</a>
          </div>
        `;
        document.getElementById("quiz-restart").addEventListener("click", () => {
          index = 0;
          score = 0;
          answered = false;
          renderQuestion();
        });
        return;
      }

      const item = QUESTIONS[index];
      container.innerHTML = `
        <div class="quiz-progress">Question ${index + 1} of ${QUESTIONS.length} · Current score: ${score}</div>
        <p class="quiz-question">${escapeHtml(item.q)}</p>
        <div class="quiz-options">
          ${item.options
            .map(
              (opt, i) =>
                `<button type="button" class="quiz-option" data-opt="${i}">${escapeHtml(opt)}</button>`
            )
            .join("")}
        </div>
        <div id="quiz-feedback-slot"></div>
        <div class="quiz-footer">
          <span class="muted" style="font-size:0.84rem;">Pick one answer to see the observatory note.</span>
          <button type="button" class="btn btn-primary" id="quiz-next" disabled>
            ${index === QUESTIONS.length - 1 ? "See Score" : "Next Question"}
          </button>
        </div>
      `;

      const optionBtns = container.querySelectorAll("[data-opt]");
      const feedbackSlot = document.getElementById("quiz-feedback-slot");
      const nextBtn = document.getElementById("quiz-next");

      optionBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          if (answered) return;
          answered = true;
          const choice = parseInt(btn.getAttribute("data-opt"), 10);
          const correct = choice === item.answer;
          if (correct) score += 1;

          optionBtns.forEach((b, i) => {
            b.disabled = true;
            if (i === item.answer) b.classList.add("is-correct");
            else if (i === choice && !correct) b.classList.add("is-wrong");
          });

          feedbackSlot.innerHTML = `
            <div class="quiz-feedback ${correct ? "is-correct" : "is-wrong"}">
              <strong>${correct ? "Correct!" : "Not quite —"}</strong> ${escapeHtml(item.explanation)}
            </div>
          `;
          nextBtn.disabled = false;
        });
      });

      nextBtn.addEventListener("click", () => {
        index += 1;
        answered = false;
        renderQuestion();
      });
    }

    renderQuestion();
  }

  /* Boot all modules safely */
  document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initOrrery();
    initHomeTeaser();
    initPlanetsPage();
    initCalculatorPage();
    initQuiz();
  });
})();
