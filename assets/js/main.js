const byId = (id) => document.getElementById(id);

function createList(items, target) {
  target.innerHTML = items.map((item) => `<li>${item}</li>`).join("");
}

function renderExperience(items, target) {
  target.innerHTML = items
    .map(
      (item) => `
      <article class="role">
        <h3>${item.role} - ${item.company}</h3>
        <p>${item.period}</p>
        <ul>${item.achievements.map((a) => `<li>${a}</li>`).join("")}</ul>
      </article>
    `
    )
    .join("");
}

function renderLinks(items, target) {
  target.innerHTML = items
    .map((item) => `<a href="${item.url}" target="_blank" rel="noreferrer">${item.label}</a>`)
    .join("");
}

function renderChips(items, target) {
  target.innerHTML = items.map((item) => `<span class="chip">${item}</span>`).join("");
}

async function loadProfile() {
  const response = await fetch("data/profile.json");
  if (!response.ok) {
    throw new Error("No se pudo cargar data/profile.json");
  }
  return response.json();
}

function applyTheme() {
  const saved = localStorage.getItem("cv-theme");
  if (saved === "dark") {
    document.body.classList.add("dark");
  }
}

function setupThemeToggle() {
  byId("themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const current = document.body.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("cv-theme", current);
  });
}

async function init() {
  applyTheme();
  setupThemeToggle();

  try {
    const profile = await loadProfile();

    byId("headline").textContent = profile.headline;
    byId("name").textContent = profile.name;
    byId("title").textContent = profile.title;
    byId("summary").textContent = profile.summary;
    byId("boardReady").textContent = profile.board_ready_statement;

    renderChips(profile.focus_areas, byId("focusAreas"));
    renderLinks(profile.links, byId("links"));
    createList(profile.impact_metrics, byId("impactMetrics"));
    createList(profile.leadership, byId("leadership"));
    createList(profile.strategy_governance, byId("strategy"));
    createList(profile.tech_depth, byId("techDepth"));
    renderExperience(profile.experience, byId("experience"));
  } catch (error) {
    byId("summary").textContent =
      "Error cargando el perfil. Ejecuta un servidor local y revisa data/profile.json.";
    console.error(error);
  }
}

init();

