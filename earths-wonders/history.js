/**
 * History Explorer Feature
 * Integrates with Wikipedia API to showcase historical discoveries and explorers.
 */

class HistoryExplorer {
  constructor() {
    this.apiUrl = "https://en.wikipedia.org/api/rest_v1/page/summary/";
    this.cache = JSON.parse(localStorage.getItem("history_cache") || "{}");
    this.dataPoints = [
      { title: "Leif_Erikson", display: "Leif Erikson", explorer: "Leif Erikson", year: 1000, context: "Reached North America" },
      { title: "Marco_Polo", display: "Marco Polo", explorer: "Marco Polo", year: 1271, context: "Silk Road Explorations" },
      { title: "Christopher_Columbus", display: "Christopher Columbus", explorer: "Christopher Columbus", year: 1492, context: "Americas Discovery" },
      { title: "Vasco_da_Gama", display: "Vasco da Gama", explorer: "Vasco da Gama", year: 1498, context: "Sea Route to India" },
      { title: "Ferdinand_Magellan", display: "Ferdinand Magellan", explorer: "Ferdinand Magellan", year: 1519, context: "First Circumnavigation" },
      { title: "James_Cook", display: "James Cook", explorer: "Captain Cook", year: 1770, context: "Reaching Australia" },
      { title: "David_Livingstone", display: "David Livingstone", explorer: "David Livingstone", year: 1855, context: "Victoria Falls" },
      { title: "Roald_Amundsen", display: "Roald Amundsen", explorer: "Roald Amundsen", year: 1911, context: "Reached South Pole" },
      { title: "Edmund_Hillary", display: "Edmund Hillary", explorer: "Edmund Hillary", year: 1953, context: "Summited Everest" }
    ];

    this.filters = {
      search: "",
      year: 1000
    };

    this.init();
  }

  init() {
    this.setupEventListeners();
    this.loadInitialData();
    this.renderMap();
  }

  setupEventListeners() {
    const searchInput = document.getElementById("history-search");
    const timeline = document.getElementById("history-timeline");
    const yearDisplay = document.getElementById("timeline-year");

    searchInput?.addEventListener("input", (e) => {
      this.filters.search = e.target.value.toLowerCase();
      this.renderResults();
    });

    timeline?.addEventListener("input", (e) => {
      const year = parseInt(e.target.value);
      this.filters.year = year;
      if (yearDisplay) yearDisplay.textContent = `${year} - 2026`;
      this.renderResults();
    });
  }

  async loadInitialData() {
    this.renderResults();
    
    // Predetch and cache summaries
    for (const point of this.dataPoints) {
      this.fetchWikipediaSummary(point.title);
    }
  }

  async fetchWikipediaSummary(title) {
    if (this.cache[title]) return this.cache[title];

    try {
      const response = await fetch(`${this.apiUrl}${title}`);
      const data = await response.json();
      
      const summary = {
        title: data.title,
        extract: data.extract,
        thumbnail: data.originalimage?.source || data.thumbnail?.source,
        content_urls: data.content_urls?.desktop?.page
      };

      this.cache[title] = summary;
      localStorage.setItem("history_cache", JSON.stringify(this.cache));
      this.renderResults(); // Re-render once data arrives
      return summary;
    } catch (err) {
      console.error("Error fetching Wikipedia data:", err);
      return null;
    }
  }

  renderResults() {
    const container = document.getElementById("history-results");
    if (!container) return;

    const filtered = this.dataPoints.filter(p => {
      const matchesSearch = p.explorer.toLowerCase().includes(this.filters.search) || 
                            p.context.toLowerCase().includes(this.filters.search);
      const matchesYear = p.year >= this.filters.year;
      return matchesSearch && matchesYear;
    });

    if (filtered.length === 0) {
      container.innerHTML = `<div class="no-results glass"><p>No historical records found for this period or search.</p></div>`;
      return;
    }

    container.innerHTML = filtered.map(p => {
      const wiki = this.cache[p.title];
      if (!wiki) return `<div class="loading-shimmer history-card-shimmer"></div>`;

      // Limit summary to ~100 words
      const summary = wiki.extract.split(' ').slice(0, 100).join(' ') + '...';

      return `
        <article class="history-card scroll-reveal">
          <div class="history-card-image">
            <img src="${wiki.thumbnail || 'https://images.unsplash.com/photo-1444491741275-3747c03c996a?auto=format&fit=crop&q=80&w=1600'}" alt="${wiki.title}">
            <span class="history-card-badge">${p.year}</span>
          </div>
          <div class="history-card-content">
            <span class="history-explorer-name">${p.explorer}</span>
            <h3>${p.display}</h3>
            <p class="history-summary">${summary}</p>
            <a href="${wiki.content_urls}" target="_blank" class="history-card-link">
              Read on Wikipedia <i class="fas fa-external-link-alt"></i>
            </a>
          </div>
        </article>
      `;
    }).join("");
  }

  renderMap() {
    const mapContainer = document.getElementById("discovery-map");
    if (!mapContainer) return;

    // Simple Interactive SVG Map with markers
    mapContainer.innerHTML = `
      <svg viewBox="0 0 1000 500" class="discovery-svg">
        <path class="land" d="M150,150 L250,150 L250,250 L150,250 Z" /> <!-- Simple continent placeholders -->
        <g id="map-markers">
          ${this.dataPoints.map(p => {
            // Pseudo-coordinates for markers
            let x = 500, y = 250;
            if (p.title === "Leif_Erikson") { x = 250; y = 150; }
            if (p.title.includes("Columbus")) { x = 300; y = 220; }
            if (p.title.includes("Cook")) { x = 850; y = 380; }
            if (p.title.includes("Livingstone")) { x = 520; y = 320; }
            if (p.title.includes("Hillary")) { x = 750; y = 220; }
            
            return `
              <circle cx="${x}" cy="${y}" r="6" class="marker" data-title="${p.title}">
                <title>${p.explorer} - ${p.context}</title>
              </circle>
            `;
          }).join("")}
        </g>
      </svg>
    `;

    mapContainer.querySelectorAll(".marker").forEach(m => {
      m.addEventListener("click", () => {
        const title = m.getAttribute("data-title");
        this.filters.search = title.replace(/_/g, " ");
        const searchInput = document.getElementById("history-search");
        if (searchInput) searchInput.value = this.filters.search;
        this.renderResults();
        document.getElementById("history-results")?.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }
}

// Initialize when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  window.historyExplorer = new HistoryExplorer();
});
