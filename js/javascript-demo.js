const stackCatalogue = [
  { name: "HTML5 & Semantic DOM", layer: "Frontend", role: "Accessible document structure and native form constraints." },
  { name: "CSS3 Grid & Flexbox", layer: "Frontend", role: "Responsive two-dimensional and one-dimensional layouts." },
  { name: "ES6+ JavaScript & Fetch", layer: "Frontend", role: "Client-side interactivity, event handling, and REST API calls." },
  { name: "Node.js & Express REST API", layer: "Backend", role: "Server-side routing, middleware, and business logic execution." },
  { name: "Authentication & JWT", layer: "Backend", role: "Stateless session verification and role-based access control." },
  { name: "PostgreSQL / Relational SQL", layer: "Database", role: "ACID-compliant relational storage with indexed queries." }
];

const searchInput = document.getElementById("tech-search");
const layerFilter = document.getElementById("layer-filter");
const resultsGrid = document.getElementById("tech-results");
const fetchBtn = document.getElementById("simulate-fetch-btn");
const statusEl = document.getElementById("api-status");

function renderCatalogue() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedLayer = layerFilter.value;
  const filtered = stackCatalogue.filter((item) => {
    const matchesLayer = selectedLayer === "ALL" || item.layer === selectedLayer;
    const matchesText =
      item.name.toLowerCase().includes(query) ||
      item.role.toLowerCase().includes(query);
    return matchesLayer && matchesText;
  });

  resultsGrid.replaceChildren();
  if (!filtered.length) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "empty-results";
    emptyMessage.textContent = "No matching technologies found.";
    resultsGrid.appendChild(emptyMessage);
    return;
  }

  filtered.forEach((item) => {
    const article = document.createElement("article");
    article.className = "tech-card";

    const badge = document.createElement("span");
    badge.className = "badge-pill";
    badge.textContent = item.layer;

    const title = document.createElement("h3");
    title.textContent = item.name;

    const description = document.createElement("p");
    description.textContent = item.role;

    article.append(badge, title, description);
    resultsGrid.appendChild(article);
  });
}

searchInput.addEventListener("input", renderCatalogue);
layerFilter.addEventListener("change", renderCatalogue);

fetchBtn.addEventListener("click", async () => {
  fetchBtn.disabled = true;
  statusEl.textContent = "Status: Fetching fresh data from simulated /api/stack endpoint...";
  try {
    await new Promise((resolve) => setTimeout(resolve, 550));
    renderCatalogue();
    statusEl.textContent = `Status: 200 OK — Synchronised at ${new Date().toLocaleTimeString()}.`;
  } finally {
    fetchBtn.disabled = false;
  }
});

renderCatalogue();
