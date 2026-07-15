(function () {
  "use strict";

  const lectures = (window.COURSE_LECTURES || []).slice().sort((a, b) => a.id - b.id);
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const escapeHTML = value => String(value).replace(/[&<>"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[char]));
  const stripHTML = value => {
    const node = document.createElement("div");
    node.innerHTML = value || "";
    return node.textContent.replace(/\s+/g, " ").trim();
  };
  const slug = value => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  function initNavigation() {
    const toggle = $(".nav-toggle");
    const nav = $(".course-nav");
    if (nav && !$(".nav-group", nav)) {
      const beforeLink = $("a[href$='#before']", nav);
      const afterLink = $("a[href$='#after']", nav);
      if (beforeLink) {
        const group = document.createElement("details");
        group.className = `nav-group${beforeLink.getAttribute("aria-current") ? " current" : ""}`;
        group.innerHTML = `<summary>Before Midterm</summary><div class="nav-menu">${lectures.length ? lectures.map(lecture => `<a href="lecture${lecture.id}.html">Lecture ${lecture.id}<small>${lecture.title}</small></a>`).join("") : Array.from({ length: 9 }, (_, i) => `<a href="lecture${i + 1}.html">Lecture ${i + 1}</a>`).join("")}</div>`;
        beforeLink.replaceWith(group);
      }
      if (afterLink) {
        const group = document.createElement("details");
        group.className = `nav-group${afterLink.getAttribute("aria-current") ? " current" : ""}`;
        group.innerHTML = `<summary>After Midterm</summary><div class="nav-menu"><a href="Lecture 10.html">Lecture 10<small>3D First Person Shooter Prototype</small></a></div>`;
        afterLink.replaceWith(group);
      }
    }
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
      });
      nav.addEventListener("click", event => {
        if (event.target.matches("a")) {
          nav.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    }
    const scrollButton = $(".scroll-top");
    if (scrollButton) {
      const update = () => scrollButton.classList.toggle("visible", window.scrollY > 500);
      window.addEventListener("scroll", update, { passive: true });
      scrollButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
      update();
    }
  }

  function renderHome() {
    const grid = $("#beforeLectureGrid");
    if (!grid) return;
    grid.innerHTML = lectures.map(lecture => `
      <article class="lecture-card">
        <span class="lecture-number">${lecture.id}</span>
        <p class="eyebrow">Lecture ${lecture.id}</p>
        <h3>${lecture.title}</h3>
        <p>${lecture.summary}</p>
        <a class="button primary" href="lecture${lecture.id}.html">Open Lecture ${lecture.id}</a>
      </article>`).join("");
    initSearch();
  }

  function lectureSearchText(lecture) {
    return [lecture.title, lecture.subtitle, lecture.summary, lecture.objectives.join(" "),
      ...lecture.sections.flatMap(section => [section.title, section.definition, stripHTML(section.html)]),
      ...lecture.codes.flatMap(code => [code.name, code.purpose, code.code, code.setup, code.inspector, code.test, code.errors]),
      lecture.demo.title, lecture.demo.description, lecture.activity, lecture.takeaways.join(" "), lecture.review.join(" ")].join(" ").toLowerCase();
  }

  function initSearch() {
    const input = $("#courseSearch");
    const results = $("#searchResults");
    const status = $("#searchStatus");
    const clear = $("#clearSearch");
    if (!input || !results || !status) return;
    const index = lectures.map(lecture => ({ lecture, text: lectureSearchText(lecture) }));

    function search() {
      const query = input.value.trim().toLowerCase();
      results.innerHTML = "";
      if (!query) {
        status.textContent = "Enter a topic to search the course.";
        return;
      }
      const words = query.split(/\s+/).filter(Boolean);
      const matches = index.filter(item => words.every(word => item.text.includes(word)));
      status.textContent = matches.length ? `${matches.length} lecture${matches.length === 1 ? "" : "s"} found.` : "No exact match. Try a shorter term or related concept.";
      results.innerHTML = matches.map(({ lecture }) => {
        const section = lecture.sections.find(item => words.some(word => `${item.title} ${item.definition} ${stripHTML(item.html)}`.toLowerCase().includes(word)));
        const excerpt = section ? `${section.title}: ${section.definition}` : lecture.summary;
        return `<article class="search-result"><a href="lecture${lecture.id}.html${section ? `#${slug(section.title)}` : ""}">Lecture ${lecture.id}: ${lecture.title}</a><p>${excerpt}</p></article>`;
      }).join("");
    }
    input.addEventListener("input", search);
    clear?.addEventListener("click", () => { input.value = ""; search(); input.focus(); });
    const query = new URLSearchParams(location.search).get("q");
    if (query) { input.value = query; search(); }
  }

  function codeCard(code) {
    return `<article class="lecture-section" id="code-${slug(code.name)}">
      <p class="eyebrow">Complete Unity C# example</p>
      <h2>${code.name}</h2>
      <p class="lead-definition"><strong>Purpose:</strong> ${code.purpose}</p>
      <div class="code-panel"><div class="code-head"><strong>${code.name}</strong><button class="copy-code" type="button">Copy code</button></div><pre><code>${escapeHTML(code.code)}</code></pre></div>
      <div class="concept-grid">
        <div class="concept-card"><h3>Attach and configure</h3><p>${code.setup}</p></div>
        <div class="concept-card"><h3>Inspector settings</h3><p>${code.inspector}</p></div>
        <div class="concept-card"><h3>Test</h3><p>${code.test}</p></div>
        <div class="concept-card"><h3>Common errors and solutions</h3><p>${code.errors}</p></div>
      </div>
    </article>`;
  }

  function renderLecture() {
    const host = $("#lectureHost");
    if (!host) return;
    const id = Number(document.body.dataset.lecture);
    const lecture = lectures.find(item => item.id === id);
    if (!lecture) {
      host.innerHTML = `<section class="band"><h1>Lecture not found</h1><a class="button primary" href="index.html">Back to Lectures</a></section>`;
      return;
    }
    const previous = id > 1 ? `lecture${id - 1}.html` : "index.html#before";
    const next = id < 9 ? `lecture${id + 1}.html` : "Lecture 10.html";
    const sectionLinks = lecture.sections.map(section => `<a href="#${slug(section.title)}">${section.title}</a>`).join("");
    host.innerHTML = `
      <section class="lecture-hero">
        <div class="lecture-hero-copy">
          <span class="lecture-indicator">Before Midterm · Lecture ${lecture.id} of 9</span>
          <p class="kicker">Game Design and Development</p>
          <h1>${lecture.title}</h1>
          <p>${lecture.subtitle}</p>
          <div class="hero-actions"><a class="button primary" href="#learning-outcomes">Begin Lecture</a><a class="button ghost" href="index.html#before">Back to Lectures</a></div>
        </div>
        <figure class="lecture-visual"><img src="${lecture.image}" alt="${lecture.imageAlt}"><figcaption>${lecture.imageAlt}.</figcaption></figure>
      </section>
      <section class="band">
        <div class="lecture-layout">
          <aside class="lecture-toc" aria-label="Lecture contents"><h2>In this lecture</h2><a href="#learning-outcomes">Learning outcomes</a>${sectionLinks}<a href="#interactive-lab">Interactive lab</a>${lecture.codes.map(code => `<a href="#code-${slug(code.name)}">${code.name}</a>`).join("")}<a href="#summary">Summary and review</a></aside>
          <div class="lecture-content">
            <article class="lecture-section" id="learning-outcomes"><p class="eyebrow">Learning outcomes</p><h2>By the end of this lecture</h2><ul class="plain-list outcome-list">${lecture.objectives.map(item => `<li>${item}</li>`).join("")}</ul></article>
            ${lecture.sections.map(section => `<article class="lecture-section" id="${slug(section.title)}"><h2>${section.title}</h2><p class="lead-definition"><strong>Definition:</strong> ${section.definition}</p>${section.html}</article>`).join("")}
            <article class="lecture-section" id="interactive-lab"><p class="eyebrow">Interactive demonstration</p><h2>${lecture.demo.title}</h2><p>${lecture.demo.description}</p><div class="demo-panel" data-demo="${lecture.demo.type}"><h3>Learning lab controls</h3><div class="demo-stage"><canvas width="900" height="360" aria-label="${lecture.demo.title}"></canvas></div><div class="demo-controls"></div><p class="demo-readout" aria-live="polite"></p></div></article>
            ${lecture.codes.map(codeCard).join("")}
            <article class="lecture-section" id="summary"><p class="eyebrow">Lecture summary</p><h2>Key takeaways</h2><ul class="plain-list outcome-list">${lecture.takeaways.map(item => `<li>${item}</li>`).join("")}</ul><h3>Review questions</h3><ol class="number-list review-list">${lecture.review.map(item => `<li>${item}</li>`).join("")}</ol><div class="classroom-note"><h3>Practical activity</h3><p>${lecture.activity}</p></div></article>
            <nav class="pager" aria-label="Lecture navigation"><a class="button ghost" href="${previous}">← Previous Lecture</a><a class="back" href="index.html#before">Back to Lectures</a><a class="button primary next" href="${next}">Next Lecture →</a></nav>
          </div>
        </div>
      </section>`;
    document.title = `Lecture ${lecture.id}: ${lecture.title}`;
    initCopyButtons();
    initDemo($(".demo-panel"));
  }

  function initCopyButtons() {
    $$(".copy-code").forEach(button => button.addEventListener("click", async () => {
      const code = $("code", button.closest(".code-panel")).textContent;
      try {
        await navigator.clipboard.writeText(code);
        button.textContent = "Copied";
      } catch {
        const range = document.createRange();
        range.selectNodeContents($("code", button.closest(".code-panel")));
        const selection = getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        button.textContent = "Selected";
      }
      setTimeout(() => button.textContent = "Copy code", 1400);
    }));
  }

  function button(label, action, active = false) {
    return `<button type="button" data-action="${action}"${active ? ' class="active"' : ""}>${label}</button>`;
  }

  function initDemo(panel) {
    if (!panel) return;
    const canvas = $("canvas", panel);
    const ctx = canvas.getContext("2d");
    const controls = $(".demo-controls", panel);
    const readout = $(".demo-readout", panel);
    const type = panel.dataset.demo;
    const state = {
      type, running: true, speed: 1, step: 0, time: 0, mode: "default", last: performance.now(),
      x: 210, y: 170, z: 0, rx: .35, ry: .55, rz: 0, scale: 1,
      ballX: 90, ballV: 220, detection: "Discrete", intensity: 2.5, effect: "Fire",
      heights: Array.from({ length: 30 }, (_, i) => 190 + Math.sin(i * .42) * 25), terrainTool: "Raise", trees: [], rocks: [],
      camera: "Third-person", optimized: false, anim: "Idle", loop: true, particles: []
    };

    const common = `${button("Start", "start")}${button("Pause", "pause")}${button("Reset", "reset")}<label>Speed <input data-action="speed" type="range" min="0.25" max="2.5" step="0.25" value="1"></label>`;
    if (type === "lifecycle") controls.innerHTML = `${button("Life Cycle", "life", true)}${button("Game Loop", "loop")}${button("Sprite Frames", "sprite")}${button("3D Axes", "axes")}${button("Physics Bounce", "physics")}${button("Previous Step", "prev")}${button("Next Step", "next")}${common}`;
    if (type === "transform") controls.innerHTML = `${button("←", "left")}${button("→", "right")}${button("↑", "up")}${button("↓", "down")}${button("Forward", "forward")}${button("Back", "back")}${button("Rotate X", "rotX")}${button("Rotate Y", "rotY")}${button("Rotate Z", "rotZ")}${button("Scale +", "scaleUp")}${button("Scale −", "scaleDown")}${button("Combined", "combined")}${button("Reset", "reset")}`;
    if (type === "camera") controls.innerHTML = ["First-person", "Third-person", "Top-down", "Bird's-eye", "Side", "Isometric"].map(view => button(view, `view:${view}`, view === "Third-person")).join("") + `${button("Add vectors", "vectors")}${button("Reset", "reset")}`;
    if (type === "collision") controls.innerHTML = `${button("Discrete", "detect:Discrete", true)}${button("Continuous", "detect:Continuous")}${button("Previous Step", "prev")}${button("Next Step", "next")}${common}`;
    if (type === "lighting") controls.innerHTML = `${["Fire", "Smoke", "Water", "Particles"].map(name => button(name, `effect:${name}`, name === "Fire")).join("")}<label>Light intensity <input data-action="intensity" type="range" min="0" max="8" step="0.25" value="2.5"></label>${common}`;
    if (type === "terrain") controls.innerHTML = `${["Raise", "Lower", "Smooth", "Grass", "Rock texture", "Tree", "Rock"].map(name => button(name, `terrain:${name}`, name === "Raise")).join("")}${button("Reset", "reset")}`;
    if (type === "assetflow") controls.innerHTML = `${button("Previous Step", "prev")}${button("Next Step", "next")}${button("Auto", "start")}${button("Pause", "pause")}${button("Reset", "reset")}<label>Speed <input data-action="speed" type="range" min="0.25" max="2.5" step="0.25" value="1"></label>`;
    if (type === "integration") controls.innerHTML = `${button("Previous Step", "prev")}${button("Next Step", "next")}${button("Raw assets", "raw", true)}${button("Optimized", "optimized")}${common}`;
    if (type === "animation") controls.innerHTML = `${["Idle", "Walk", "Run", "Jump"].map(name => button(name, `anim:${name}`, name === "Idle")).join("")}${button("Play", "start")}${button("Pause", "pause")}${button("Reset", "reset")}<label>Animation speed <input data-action="speed" type="range" min="0.25" max="2.5" step="0.25" value="1"></label><label><input data-action="loopToggle" type="checkbox" checked> Loop</label>`;

    controls.addEventListener("click", event => {
      const control = event.target.closest("button");
      if (!control) return;
      const action = control.dataset.action;
      if (action === "start") state.running = true;
      if (action === "pause") state.running = false;
      if (action === "prev") { state.step = Math.max(0, state.step - 1); state.running = false; }
      if (action === "next") { state.step += 1; state.running = false; }
      if (action === "reset") resetDemo(state);
      if (["life", "loop", "sprite", "axes", "physics"].includes(action)) { state.mode = action; state.step = 0; state.time = 0; }
      if (["left", "right", "up", "down", "forward", "back"].includes(action)) {
        state.x += action === "left" ? -18 : action === "right" ? 18 : 0;
        state.y += action === "up" ? -18 : action === "down" ? 18 : 0;
        state.z += action === "forward" ? 18 : action === "back" ? -18 : 0;
      }
      if (action === "rotX") state.rx += .3;
      if (action === "rotY") state.ry += .3;
      if (action === "rotZ") state.rz += .3;
      if (action === "scaleUp") state.scale = Math.min(2.2, state.scale + .15);
      if (action === "scaleDown") state.scale = Math.max(.35, state.scale - .15);
      if (action === "combined") { state.x += 22; state.ry += .35; state.scale = Math.min(2.2, state.scale + .15); }
      if (action?.startsWith("view:")) state.camera = action.split(":")[1];
      if (action === "vectors") state.mode = state.mode === "vectors" ? "default" : "vectors";
      if (action?.startsWith("detect:")) state.detection = action.split(":")[1];
      if (action?.startsWith("effect:")) state.effect = action.split(":")[1];
      if (action?.startsWith("terrain:")) state.terrainTool = action.split(":")[1];
      if (action === "raw") state.optimized = false;
      if (action === "optimized") state.optimized = true;
      if (action?.startsWith("anim:")) { state.anim = action.split(":")[1]; state.time = 0; state.running = true; }
      $$("button", controls).forEach(btn => {
        const a = btn.dataset.action;
        const selected = a === action && (a.startsWith("view:") || a.startsWith("detect:") || a.startsWith("effect:") || a.startsWith("terrain:") || a.startsWith("anim:") || ["life", "loop", "sprite", "axes", "physics", "raw", "optimized"].includes(a));
        if (selected) {
          const prefix = a.includes(":") ? a.split(":")[0] + ":" : (["life", "loop", "sprite", "axes", "physics"].includes(a) ? "mode" : ["raw", "optimized"].includes(a) ? "quality" : "");
          $$("button", controls).forEach(other => {
            const oa = other.dataset.action || "";
            if ((prefix === "mode" && ["life", "loop", "sprite", "axes", "physics"].includes(oa)) || (prefix === "quality" && ["raw", "optimized"].includes(oa)) || oa.startsWith(prefix)) other.classList.remove("active");
          });
          btn.classList.add("active");
        }
      });
    });
    controls.addEventListener("input", event => {
      const action = event.target.dataset.action;
      if (action === "speed") state.speed = Number(event.target.value);
      if (action === "intensity") state.intensity = Number(event.target.value);
      if (action === "loopToggle") state.loop = event.target.checked;
    });
    if (type === "terrain") canvas.addEventListener("pointerdown", event => applyTerrain(event, canvas, state));

    function frame(now) {
      const dt = Math.min(.04, (now - state.last) / 1000) * state.speed;
      state.last = now;
      if (state.running) updateDemo(state, dt);
      drawDemo(ctx, canvas, state, readout);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function resetDemo(state) {
    state.running = true; state.step = 0; state.time = 0; state.mode = state.type === "lifecycle" ? "life" : "default";
    state.x = 210; state.y = 170; state.z = 0; state.rx = .35; state.ry = .55; state.rz = 0; state.scale = 1;
    state.ballX = 90; state.ballV = 220; state.intensity = 2.5; state.effect = "Fire"; state.camera = "Third-person";
    state.optimized = false; state.anim = "Idle"; state.particles = []; state.trees = []; state.rocks = [];
    state.heights = Array.from({ length: 30 }, (_, i) => 190 + Math.sin(i * .42) * 25);
  }

  function updateDemo(state, dt) {
    state.time += dt;
    if (["lifecycle", "assetflow", "integration"].includes(state.type)) state.step = Math.floor(state.time / 1.4);
    if (state.type === "transform") state.ry += dt * .5;
    if (state.type === "collision") {
      state.ballX += state.ballV * dt;
      if (state.ballX > 690) { state.ballX = 690; state.ballV *= -1; state.step++; }
      if (state.ballX < 70) { state.ballX = 70; state.ballV *= -1; state.step++; }
    }
    if (state.type === "lighting") {
      const count = state.effect === "Smoke" ? 2 : state.effect === "Water" ? 5 : 4;
      for (let i = 0; i < count; i++) if (Math.random() < dt * 18) state.particles.push({ x: 450, y: 270, vx: (Math.random() - .5) * (state.effect === "Water" ? 180 : 65), vy: state.effect === "Water" ? -160 - Math.random() * 80 : -40 - Math.random() * 75, life: 1 + Math.random() * 1.4, max: 2.4, size: 5 + Math.random() * 14 });
      state.particles.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; if (state.effect === "Water") p.vy += 210 * dt; p.life -= dt; p.size += (state.effect === "Smoke" ? 10 : 1) * dt; });
      state.particles = state.particles.filter(p => p.life > 0).slice(-220);
    }
    if (state.type === "animation" && state.anim === "Jump" && !state.loop && state.time > 1.3) state.running = false;
  }

  function applyTerrain(event, canvas, state) {
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width * canvas.width;
    const index = Math.max(0, Math.min(state.heights.length - 1, Math.round(x / canvas.width * (state.heights.length - 1))));
    if (state.terrainTool === "Raise" || state.terrainTool === "Lower") {
      const direction = state.terrainTool === "Raise" ? -1 : 1;
      state.heights.forEach((value, i) => { const weight = Math.max(0, 1 - Math.abs(i - index) / 4); state.heights[i] = value + direction * 22 * weight; });
    }
    if (state.terrainTool === "Smooth") {
      const copy = state.heights.slice();
      for (let i = 1; i < state.heights.length - 1; i++) if (Math.abs(i - index) < 5) state.heights[i] = (copy[i - 1] + copy[i] + copy[i + 1]) / 3;
    }
    if (state.terrainTool === "Tree") state.trees.push({ index, size: .8 + Math.random() * .5 });
    if (state.terrainTool === "Rock") state.rocks.push({ index, size: .8 + Math.random() * .6 });
    if (state.terrainTool === "Grass" || state.terrainTool === "Rock texture") state.mode = state.terrainTool;
  }

  function clear(ctx, canvas) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, "#1d2735"); gradient.addColorStop(1, "#10151d");
    ctx.fillStyle = gradient; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = "15px Arial"; ctx.textBaseline = "middle";
  }

  function drawDemo(ctx, canvas, state, readout) {
    clear(ctx, canvas);
    if (state.type === "lifecycle") drawLifecycle(ctx, canvas, state, readout);
    if (state.type === "transform") drawTransform(ctx, canvas, state, readout);
    if (state.type === "camera") drawCamera(ctx, canvas, state, readout);
    if (state.type === "collision") drawCollision(ctx, canvas, state, readout);
    if (state.type === "lighting") drawLighting(ctx, canvas, state, readout);
    if (state.type === "terrain") drawTerrain(ctx, canvas, state, readout);
    if (state.type === "assetflow") drawFlow(ctx, canvas, state, readout, ["License", "Test import", "Configure", "Prefab", "Scene test", "Build"]);
    if (state.type === "integration") drawIntegration(ctx, canvas, state, readout);
    if (state.type === "animation") drawAnimation(ctx, canvas, state, readout);
  }

  function drawLifecycle(ctx, canvas, state, readout) {
    if (state.mode === "sprite") {
      const frame = Math.floor(state.time * 8) % 6;
      ctx.fillStyle = "#263448"; ctx.fillRect(55, 55, 790, 250);
      for (let i = 0; i < 6; i++) {
        const x = 105 + i * 125;
        ctx.fillStyle = i === frame ? "#e94d2f" : "#334155"; ctx.fillRect(x - 43, 92, 86, 128);
        const stride = Math.sin(i / 6 * Math.PI * 2) * 18;
        ctx.strokeStyle = "#f3f5f8"; ctx.lineWidth = 7; ctx.lineCap = "round";
        ctx.beginPath(); ctx.arc(x, 120, 12, 0, Math.PI * 2); ctx.moveTo(x, 134); ctx.lineTo(x, 174); ctx.moveTo(x, 150); ctx.lineTo(x + stride, 172); ctx.moveTo(x, 174); ctx.lineTo(x - stride, 207); ctx.moveTo(x, 174); ctx.lineTo(x + stride, 207); ctx.stroke();
        ctx.fillStyle = "#cbd5e1"; ctx.textAlign = "center"; ctx.fillText(`Frame ${i + 1}`, x, 246);
      }
      ctx.textAlign = "left"; readout.textContent = `Sprite-sheet playback: frame ${frame + 1}/6. Frames are sampled in sequence; speed changes the apparent motion.`; return;
    }
    if (state.mode === "axes") {
      const cx = 450, cy = 210;
      ctx.fillStyle = "#263448"; ctx.fillRect(80, 45, 740, 270);
      const axes = [["X", 700, 210, "#e94d2f"], ["Y", 450, 65, "#3dd1a3"], ["Z", 275, 315, "#72a7ff"]];
      axes.forEach(([name, x, y, color]) => { ctx.strokeStyle = color; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x, y); ctx.stroke(); ctx.fillStyle = color; ctx.font = "bold 23px Arial"; ctx.fillText(name, x + 10, y); });
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(cx, cy, 12, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#cbd5e1"; ctx.font = "16px Arial"; ctx.fillText("World origin (0, 0, 0)", 465, 235); ctx.fillText("Unity: +X right, +Y up, +Z forward", 280, 28);
      readout.textContent = "3D coordinate axes: world space uses a shared origin; local axes move and rotate with an object or parent."; return;
    }
    if (state.mode === "physics") {
      const phase = state.time % 2.2;
      const gravity = 430, startY = 62, floorY = 292;
      let y = startY + .5 * gravity * phase * phase;
      if (y > floorY - 24) { const rebound = phase - Math.sqrt((2 * (floorY - 24 - startY)) / gravity); y = floorY - 24 - Math.abs(Math.sin(rebound * 4.2)) * Math.max(0, 125 - rebound * 38); }
      ctx.fillStyle = "#263448"; ctx.fillRect(70, 35, 760, 275); ctx.fillStyle = "#69778c"; ctx.fillRect(70, floorY, 760, 18);
      ctx.fillStyle = "#f1c24b"; ctx.beginPath(); ctx.arc(450, Math.min(floorY - 24, y), 24, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#e94d2f"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(505, 85); ctx.lineTo(505, 235); ctx.stroke(); ctx.fillStyle = "#e94d2f"; ctx.fillText("gravity / acceleration", 525, 160);
      readout.textContent = "Physics bounce: gravity changes velocity, the Collider reports contact, and bounciness returns part of the motion."; return;
    }
    const phases = state.mode === "loop" ? ["Input", "Update", "Physics", "Collision", "Render", "Repeat"] : ["Idea", "Concept", "Design", "Prototype", "Production", "Test & QA", "Publish", "Support"];
    const current = state.step % phases.length;
    const cx = canvas.width / 2, cy = canvas.height / 2;
    phases.forEach((phase, i) => {
      const angle = -Math.PI / 2 + i / phases.length * Math.PI * 2;
      const x = cx + Math.cos(angle) * 270, y = cy + Math.sin(angle) * 125;
      ctx.fillStyle = i === current ? "#e94d2f" : "#293548";
      ctx.strokeStyle = i === current ? "#ffb39f" : "#526176"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(x - 58, y - 23, 116, 46, 10); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.fillText(phase, x, y);
    });
    ctx.fillStyle = "#087f5b"; ctx.beginPath(); ctx.arc(cx, cy, 54, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "bold 17px Arial"; ctx.fillText(state.mode === "loop" ? "FRAME" : "GAME", cx, cy);
    ctx.textAlign = "left"; readout.textContent = `${state.mode === "loop" ? "Game loop" : "Development life cycle"} step ${current + 1}/${phases.length}: ${phases[current]}.`;
  }

  function rotatePoint(p, state) {
    let { x, y, z } = p;
    let c = Math.cos(state.rx), s = Math.sin(state.rx); [y, z] = [y * c - z * s, y * s + z * c];
    c = Math.cos(state.ry); s = Math.sin(state.ry); [x, z] = [x * c + z * s, -x * s + z * c];
    c = Math.cos(state.rz); s = Math.sin(state.rz); [x, y] = [x * c - y * s, x * s + y * c];
    return { x: state.x + x * state.scale + z * .22 + state.z * .45, y: state.y + y * state.scale - z * .18 };
  }

  function drawTransform(ctx, canvas, state, readout) {
    ctx.strokeStyle = "#334155"; ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 45) { ctx.beginPath(); ctx.moveTo(x, 300); ctx.lineTo(canvas.width / 2 + (x - canvas.width / 2) * .5, 205); ctx.stroke(); }
    const v = [-1, 1].flatMap(x => [-1, 1].flatMap(y => [-1, 1].map(z => ({ x: x * 70, y: y * 70, z: z * 70 }))));
    const edges = [[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]];
    const p = v.map(point => rotatePoint(point, state));
    ctx.strokeStyle = "#f08a73"; ctx.lineWidth = 4; edges.forEach(([a,b]) => { ctx.beginPath(); ctx.moveTo(p[a].x,p[a].y); ctx.lineTo(p[b].x,p[b].y); ctx.stroke(); });
    ctx.fillStyle = "rgba(233,77,47,.18)"; p.forEach(point => { ctx.beginPath(); ctx.arc(point.x, point.y, 6, 0, Math.PI*2); ctx.fill(); });
    ctx.fillStyle = "#cbd5e1"; ctx.fillText("X →", 40, 320); ctx.fillText("Y ↑", 40, 290); ctx.fillText("Z ↗", 100, 300);
    readout.textContent = `Position (${Math.round(state.x - 210)}, ${Math.round(170 - state.y)}, ${Math.round(state.z)}), rotation (${Math.round(state.rx*57)}°, ${Math.round(state.ry*57)}°, ${Math.round(state.rz*57)}°), scale ${state.scale.toFixed(2)}.`;
  }

  function drawCamera(ctx, canvas, state, readout) {
    const layouts = { "First-person": [450,260,1.65], "Third-person": [240,230,1], "Top-down": [450,80,.78], "Bird's-eye": [450,110,.68], "Side": [180,185,1], "Isometric": [260,115,.82] };
    const [cx, cy, scale] = layouts[state.camera];
    ctx.fillStyle = "#263448"; ctx.fillRect(90, 70, 720, 230);
    ctx.strokeStyle = "#43536a"; for (let x=120;x<800;x+=70){ctx.beginPath();ctx.moveTo(x,70);ctx.lineTo(x,300);ctx.stroke();}
    ctx.fillStyle = "#087f5b"; ctx.beginPath(); ctx.arc(600, 185, 28*scale, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = "#e94d2f"; ctx.beginPath(); ctx.moveTo(cx,cy);ctx.lineTo(cx-24,cy+38);ctx.lineTo(cx+24,cy+38);ctx.closePath();ctx.fill();
    ctx.strokeStyle = "#f1c24b"; ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(600,185);ctx.stroke();
    if (state.mode === "vectors") {
      ctx.strokeStyle="#3dd1a3";ctx.beginPath();ctx.moveTo(600,185);ctx.lineTo(700,185);ctx.stroke();ctx.fillStyle="#3dd1a3";ctx.fillText("right (1,0,0)",705,185);
      ctx.strokeStyle="#72a7ff";ctx.beginPath();ctx.moveTo(600,185);ctx.lineTo(600,95);ctx.stroke();ctx.fillStyle="#72a7ff";ctx.fillText("up (0,1,0)",610,100);
    }
    ctx.fillStyle="#fff";ctx.font="bold 20px Arial";ctx.fillText(state.camera,36,35);
    readout.textContent = `${state.camera} view: camera-to-target direction is shown in yellow. Toggle vectors to inspect reference axes.`;
  }

  function drawCollision(ctx, canvas, state, readout) {
    ctx.fillStyle="#263448";ctx.fillRect(50,80,800,220);
    ctx.fillStyle="#69778c";ctx.fillRect(715,80,30,220);
    ctx.fillStyle="#e94d2f";ctx.beginPath();ctx.arc(state.ballX,190,24,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle="#f1c24b";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(state.ballX,190);ctx.lineTo(state.ballX+Math.sign(state.ballV)*75,190);ctx.stroke();
    if (Math.abs(state.ballX-690)<12) { for(let i=0;i<12;i++){ctx.fillStyle=i%2?"#f1c24b":"#fff";ctx.fillRect(700+Math.cos(i)*25,190+Math.sin(i)*25,5,5);} }
    ctx.fillStyle="#fff";ctx.font="bold 20px Arial";ctx.fillText(`${state.detection} collision detection`,50,40);
    readout.textContent = `${state.detection}: ${state.detection === "Continuous" ? "sweeps between physics positions to reduce tunneling" : "tests at each physics position and is cheaper"}. Contact count: ${state.step}.`;
  }

  function drawLighting(ctx, canvas, state, readout) {
    const glow = ctx.createRadialGradient(450,210,10,450,210,70+state.intensity*30); glow.addColorStop(0,`rgba(255,210,110,${Math.min(1,state.intensity/4)})`); glow.addColorStop(1,"rgba(233,77,47,0)");ctx.fillStyle=glow;ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle="#364356";ctx.fillRect(0,285,canvas.width,75);
    state.particles.forEach(p=>{const alpha=Math.max(0,p.life/p.max);ctx.globalAlpha=alpha;ctx.fillStyle=state.effect==="Smoke"?"#9aa7b8":state.effect==="Water"?"#72a7ff":state.effect==="Particles"?"#f1c24b":"#ff6b35";ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();});ctx.globalAlpha=1;
    ctx.fillStyle="#fff";ctx.font="bold 20px Arial";ctx.fillText(`${state.effect} · intensity ${state.intensity.toFixed(2)}`,34,34);
    readout.textContent = `${state.effect} simulation: ${state.particles.length} active particles. Light intensity changes visibility and mood; particle count and transparency affect performance.`;
  }

  function drawTerrain(ctx, canvas, state, readout) {
    ctx.fillStyle="#b9daf1";ctx.fillRect(0,0,canvas.width,160);
    ctx.beginPath();ctx.moveTo(0,360);state.heights.forEach((h,i)=>ctx.lineTo(i/(state.heights.length-1)*canvas.width,h));ctx.lineTo(canvas.width,360);ctx.closePath();
    ctx.fillStyle=state.mode==="Rock texture"?"#7b8798":"#6fa46a";ctx.fill();
    ctx.strokeStyle="#d5b06f";ctx.lineWidth=12;ctx.beginPath();state.heights.forEach((h,i)=>{const x=i/(state.heights.length-1)*canvas.width;i?ctx.lineTo(x,h):ctx.moveTo(x,h);});ctx.stroke();
    const yAt=i=>state.heights[Math.max(0,Math.min(state.heights.length-1,i))];
    state.trees.forEach(t=>{const x=t.index/(state.heights.length-1)*canvas.width,y=yAt(t.index);ctx.fillStyle="#51422f";ctx.fillRect(x-3,y-24*t.size,6,24*t.size);ctx.fillStyle="#087f5b";ctx.beginPath();ctx.arc(x,y-31*t.size,15*t.size,0,Math.PI*2);ctx.fill();});
    state.rocks.forEach(r=>{const x=r.index/(state.heights.length-1)*canvas.width,y=yAt(r.index);ctx.fillStyle="#687588";ctx.beginPath();ctx.arc(x,y-8*r.size,12*r.size,Math.PI,0);ctx.fill();});
    ctx.fillStyle="#17202f";ctx.font="bold 17px Arial";ctx.fillText(`Tool: ${state.terrainTool} — click the terrain`,25,30);
    readout.textContent=`${state.terrainTool} selected. ${state.trees.length} trees and ${state.rocks.length} rocks placed. Use broad height changes before small surface detail.`;
  }

  function drawFlow(ctx, canvas, state, readout, phases) {
    const current=state.step%phases.length;const gap=canvas.width/(phases.length+1);
    phases.forEach((name,i)=>{const x=gap*(i+1),y=180+(i%2?35:-35);ctx.fillStyle=i<=current?(i===current?"#e94d2f":"#087f5b"):"#2b3749";ctx.beginPath();ctx.roundRect(x-55,y-30,110,60,9);ctx.fill();ctx.fillStyle="#fff";ctx.textAlign="center";ctx.fillText(name,x,y);if(i<phases.length-1){ctx.strokeStyle="#64748b";ctx.beginPath();ctx.moveTo(x+55,y);ctx.lineTo(x+gap-55,180+((i+1)%2?35:-35));ctx.stroke();}});ctx.textAlign="left";
    readout.textContent=`Step ${current+1}/${phases.length}: ${phases[current]}. Complete each gate before duplicating the asset or moving to production.`;
  }

  function drawIntegration(ctx, canvas, state, readout) {
    const phases=["Prepare","Environment","Controller","Gameplay","UI & Audio","Build"];drawFlow(ctx,canvas,state,readout,phases);
    const metrics=state.optimized?[["Draw calls",58],["Texture memory","142 MB"],["Triangles","410K"],["Frame time","13 ms"]]:[["Draw calls",186],["Texture memory","486 MB"],["Triangles","1.8M"],["Frame time","31 ms"]];
    ctx.fillStyle="rgba(15,23,42,.9)";ctx.fillRect(610,250,255,92);ctx.fillStyle="#fff";ctx.font="13px Arial";metrics.forEach((m,i)=>ctx.fillText(`${m[0]}: ${m[1]}`,625+(i%2)*125,270+Math.floor(i/2)*35));
    readout.textContent=`${state.optimized?"Optimized":"Raw imported"} comparison. Step ${(state.step%phases.length)+1}: ${phases[state.step%phases.length]}. Measure before choosing tradeoffs.`;
  }

  function drawAnimation(ctx, canvas, state, readout) {
    const t=state.time*state.speed;const cx=450;let bob=0,leg=0,arm=0,y=210;
    if(state.anim==="Idle"){bob=Math.sin(t*2)*2;arm=.15;}
    if(state.anim==="Walk"){bob=Math.abs(Math.sin(t*5))*5;leg=Math.sin(t*5)*.55;arm=-leg*.7;}
    if(state.anim==="Run"){bob=Math.abs(Math.sin(t*8))*8;leg=Math.sin(t*8)*.85;arm=-leg;}
    if(state.anim==="Jump"){const phase=state.loop?t%1.3:Math.min(t,1.3);y-=Math.sin(phase/1.3*Math.PI)*105;leg=.3;arm=-.8;}
    y+=bob;ctx.strokeStyle="#e94d2f";ctx.lineWidth=12;ctx.lineCap="round";
    ctx.beginPath();ctx.arc(cx,y-95,20,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.moveTo(cx,y-73);ctx.lineTo(cx,y-5);ctx.stroke();
    ctx.beginPath();ctx.moveTo(cx,y-58);ctx.lineTo(cx-35*Math.cos(arm),y-28+35*Math.sin(arm));ctx.moveTo(cx,y-58);ctx.lineTo(cx+35*Math.cos(arm),y-28-35*Math.sin(arm));ctx.stroke();
    ctx.beginPath();ctx.moveTo(cx,y-5);ctx.lineTo(cx-28*Math.sin(leg),y+58);ctx.moveTo(cx,y-5);ctx.lineTo(cx+28*Math.sin(leg),y+58);ctx.stroke();
    ctx.strokeStyle="#69778c";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(90,300);ctx.lineTo(810,300);ctx.stroke();
    const states=["Idle","Walk","Run","Jump"];states.forEach((name,i)=>{ctx.fillStyle=name===state.anim?"#087f5b":"#2b3749";ctx.beginPath();ctx.roundRect(90+i*180,28,130,42,8);ctx.fill();ctx.fillStyle="#fff";ctx.textAlign="center";ctx.fillText(name,155+i*180,49);});ctx.textAlign="left";
    readout.textContent=`State: ${state.anim}. Playback ${state.running?"playing":"paused"} at ${state.speed.toFixed(2)}×; loop ${state.loop?"on":"off"}. Transitions should match gameplay intent.`;
  }

  initNavigation();
  renderHome();
  renderLecture();
})();
