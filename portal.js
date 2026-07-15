(function () {
  "use strict";

  const beforeLectures = (window.COURSE_LECTURES || []).map(lecture => ({
    id: lecture.id,
    title: lecture.title,
    summary: lecture.summary,
    topics: lecture.sections.slice(0, 6).map(section => section.title),
    file: `lecture${lecture.id}.html`,
    searchText: [
      lecture.title,
      lecture.subtitle,
      lecture.summary,
      ...lecture.objectives,
      ...lecture.sections.flatMap(section => [section.title, section.definition, section.html]),
      ...lecture.codes.flatMap(code => [code.name, code.purpose, code.code, code.setup, code.inspector, code.test, code.errors]),
      ...lecture.takeaways,
      ...lecture.review
    ].join(" ")
  }));

  const afterLectures = [
    { id: 10, icon: "🎯", color: "#149eab", title: "3D First Person Shooter Prototype", summary: "Design and tune a compact zombie-apartment FPS prototype from core loop to playtest.", topics: ["First-person camera & control", "Aiming, raycasts & weapons", "Zombie finite-state AI", "Apartment level flow", "Health, ammo & feedback", "Testing and iteration"], file: "Lecture 10.html" },
    { id: 11, icon: "⚛", color: "#7c3aed", title: "Introduction to Game Physics", summary: "Understand how engines create convincing movement, collisions, materials, joints, and effects.", topics: ["Velocity & acceleration", "Forces, momentum & impulse", "Collision detection", "Friction & bounciness", "Ropes, chains & hinges", "Cannon Knockdown mini-game"], file: "Lecture 11 Game_Physics.html" },
    { id: 12, icon: "⚡", color: "#128a61", title: "Game Optimization Made Simple", summary: "Find performance problems and improve speed without destroying visual quality.", topics: ["FPS & profiling", "Batching and draw calls", "Culling and Level of Detail", "Textures and overdraw", "Object pooling", "Mobile heat & efficiency"], file: "Lecture 12 Game_Optimization_Simple.html" },
    { id: 13, icon: "♫", color: "#d86f0e", title: "Game Music, Mood & Digital Audio", summary: "Use notes, rhythm, mood, file formats, and spatial sound to shape player emotion.", topics: ["Sound and music basics", "Notes, scales & beats", "Music for mood", "Audio formats for games", "Creating digital music", "2D & 3D game audio"], file: "Lecture 13 Game_Music_and_Mood.html" },
    { id: 14, icon: "🧍", color: "#d63e83", title: "Building Humanoids for 3D Games", summary: "Take a biped character from readable design through topology, materials, rigging, and optimization.", topics: ["Proportions & silhouette", "Topology and edge loops", "UVs and PBR textures", "Skeletons and skinning", "IK, FK & animation", "LOD, baking & poly budgets"], file: "Lecture 14 Building_Humanoids_3D_Games.html" },
    { id: 15, icon: "🚀", color: "#3473d8", title: "Publishing & Monetizing Games", summary: "Prepare a release, choose the right store and business model, and monetize games ethically.", topics: ["Store submission process", "Free-to-play vs premium", "In-app purchases", "Ads and subscriptions", "Battle passes and DLC", "Ethical monetization"], file: "Lecture 15 Game_Publishing_and_Monetization.html" }
  ];

  const colors = ["#149eab", "#7c3aed", "#128a61", "#d86f0e", "#d63e83", "#3473d8"];
  const icons = ["🎮", "🧭", "↗", "💥", "✨", "🏔", "📦", "🧩", "🏃"];
  beforeLectures.forEach((lecture, index) => {
    lecture.color = colors[index % colors.length];
    lecture.icon = icons[index];
  });
  afterLectures.forEach(lecture => { lecture.searchText = [lecture.title, lecture.summary, ...lecture.topics].join(" "); });
  const allLectures = [...beforeLectures, ...afterLectures];

  function escapeHtml(value) {
    return String(value).replace(/[&<>"]/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[character]);
  }

  function card(lecture) {
    return `<article class="lecture-card" style="--accent:${lecture.color}">
      <div class="card-top"><div class="card-icon" aria-hidden="true">${lecture.icon}</div><span class="card-tag">Lecture ${lecture.id}</span></div>
      <h3>${escapeHtml(lecture.title)}</h3>
      <p class="card-desc">${escapeHtml(lecture.summary)}</p>
      <ul>${lecture.topics.map(topic => `<li>${escapeHtml(topic)}</li>`).join("")}</ul>
      <a class="open-btn" href="${encodeURI(lecture.file)}">Open Lecture <span aria-hidden="true">→</span></a>
    </article>`;
  }

  document.getElementById("before-lecture-grid").innerHTML = beforeLectures.map(card).join("");
  document.getElementById("after-lecture-grid").innerHTML = afterLectures.map(card).join("");
  document.getElementById("journey-grid").innerHTML = allLectures.map(lecture =>
    `<a class="journey-step" href="${encodeURI(lecture.file)}" style="--accent:${lecture.color}"><span>Lecture ${lecture.id}</span><b>${escapeHtml(lecture.title)}</b></a>`
  ).join("");

  const input = document.getElementById("lecture-search");
  const results = document.getElementById("search-results");
  const clearButton = document.getElementById("clear-search");

  function showResults() {
    const query = input.value.trim().toLowerCase();
    if (!query) {
      results.innerHTML = '<p class="search-message">Type a word or phrase to search the complete course.</p>';
      return;
    }
    const terms = query.split(/\s+/).filter(Boolean);
    const matches = allLectures.filter(lecture => {
      const text = lecture.searchText.toLowerCase().replace(/<[^>]*>/g, " ");
      return terms.every(term => text.includes(term));
    });
    results.innerHTML = matches.length
      ? matches.map(lecture => `<a class="search-result" href="${encodeURI(lecture.file)}"><span>Lecture ${lecture.id}</span><b>${escapeHtml(lecture.title)}</b><small>${escapeHtml(lecture.summary)}</small></a>`).join("")
      : `<p class="search-message">No lecture matched “${escapeHtml(input.value.trim())}”. Try a broader topic.</p>`;
  }

  input.addEventListener("input", showResults);
  clearButton.addEventListener("click", () => { input.value = ""; showResults(); input.focus(); });
  showResults();

  const navigationLinks = [...document.querySelectorAll(".tab-btn")];
  function updateActiveNavigation(hash = location.hash) {
    const target = hash || "#home";
    const exact = navigationLinks.find(link => link.getAttribute("href") === target) || navigationLinks[0];
    navigationLinks.forEach(item => {
      const active = item === exact;
      item.classList.toggle("active", active);
      if (active) item.setAttribute("aria-current", "location");
      else item.removeAttribute("aria-current");
    });
  }
  navigationLinks.forEach(link => link.addEventListener("click", () => updateActiveNavigation(link.getAttribute("href"))));
  window.addEventListener("hashchange", () => updateActiveNavigation());
  updateActiveNavigation();

  const scrollTop = document.getElementById("scroll-top");
  window.addEventListener("scroll", () => scrollTop.classList.toggle("visible", window.scrollY > 650), { passive: true });
  scrollTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
})();
