(function () {
  "use strict";

  const pages = [
    [1, "Introduction to Game Development", "lecture1.html"],
    [2, "3D Systems and Transformations", "lecture2.html"],
    [3, "Vectors, Scenes and Cameras", "lecture3.html"],
    [4, "Collision and First Game", "lecture4.html"],
    [5, "Lighting and Visual Effects", "lecture5.html"],
    [6, "Terrains and World Creation", "lecture6.html"],
    [7, "Acquiring and Importing Assets", "lecture7.html"],
    [8, "Asset Integration", "lecture8.html"],
    [9, "3D Animation", "lecture9.html"],
    [10, "FPS Prototype", "Lecture 10.html"],
    [11, "Game Physics", "Lecture 11 Game_Physics.html"],
    [12, "Game Optimization", "Lecture 12 Game_Optimization_Simple.html"],
    [13, "Game Music and Mood", "Lecture 13 Game_Music_and_Mood.html"],
    [14, "Building Humanoids", "Lecture 14 Building_Humanoids_3D_Games.html"],
    [15, "Publishing and Monetization", "Lecture 15 Game_Publishing_and_Monetization.html"]
  ];
  const current = Number(document.body.dataset.lecture || document.body.dataset.courseLecture);
  if (!Number.isInteger(current) || current < 1 || current > 15) return;

  const inBundle = window.parent !== window && typeof window.parent.openCourseLecture === "function";
  const destination = page => inBundle ? "#" : page[2];
  const openAttribute = page => inBundle ? ` data-course-open="${page[0]}"` : "";
  const menu = (items, label) => items.map(page =>
    `<a href="${destination(page)}"${openAttribute(page)}${page[0] === current ? ' aria-current="page"' : ""} title="${page[1]}">Lecture ${page[0]}</a>`
  ).join("");
  const previous = pages[current - 2];
  const next = pages[current];
  const step = (page, direction, label) => page
    ? `<a class="course-shell__step" href="${destination(page)}"${openAttribute(page)} aria-label="${label}: Lecture ${page[0]}" title="${label}: Lecture ${page[0]}">${direction}</a>`
    : `<span class="course-shell__step" aria-disabled="true">${direction}</span>`;

  const shell = document.createElement("header");
  shell.className = "course-shell";
  shell.innerHTML = `<div class="course-shell__inner">
    <a class="course-shell__brand" href="index.html" aria-label="Course home"><span class="course-shell__mark">+</span><span>Game Design &amp; Development</span></a>
    <button class="course-shell__toggle" type="button" aria-expanded="false">Course Menu</button>
    <nav class="course-shell__nav" aria-label="Complete course navigation">
      <a class="course-shell__link" href="index.html">Home</a>
      <details class="course-shell__group${current <= 9 ? " current" : ""}"><summary>Before Midterm <span>1–9</span></summary><div class="course-shell__menu">${menu(pages.slice(0, 9), "Before Midterm")}</div></details>
      <details class="course-shell__group course-shell__group--after${current >= 10 ? " current" : ""}"><summary>After Midterm <span>10–15</span></summary><div class="course-shell__menu">${menu(pages.slice(9), "After Midterm")}</div></details>
      <a class="course-shell__link" href="index.html#course-search">Search</a>
      <div class="course-shell__position">${step(previous, "←", "Previous")}<span class="course-shell__count">Lecture ${current} of 15</span>${step(next, "→", "Next")}</div>
    </nav>
  </div>`;
  document.body.classList.add("course-shell-enabled");
  document.documentElement.classList.add("course-shell-enabled-root");
  document.body.prepend(shell);

  const toggle = shell.querySelector(".course-shell__toggle");
  const groups = [...shell.querySelectorAll("details")];
  toggle.addEventListener("click", () => {
    const open = shell.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  groups.forEach(group => group.addEventListener("toggle", () => {
    if (group.open) groups.forEach(other => { if (other !== group) other.open = false; });
  }));
  document.addEventListener("click", event => {
    if (!shell.contains(event.target)) groups.forEach(group => { group.open = false; });
    const bundledLink = event.target.closest("[data-course-open]");
    if (bundledLink) {
      event.preventDefault();
      window.parent.openCourseLecture(Number(bundledLink.dataset.courseOpen));
    }
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      groups.forEach(group => { group.open = false; });
      shell.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  if (current >= 11) {
    const pager = document.createElement("nav");
    pager.className = "course-shell-pager";
    pager.setAttribute("aria-label", "Lecture paging");
    pager.innerHTML = `${previous ? `<a href="${destination(previous)}"${openAttribute(previous)}>← Lecture ${previous[0]}</a>` : "<span></span>"}<a class="course-shell-pager__home" href="index.html#after-midterm">All Lectures</a>${next ? `<a href="${destination(next)}"${openAttribute(next)}>Lecture ${next[0]} →</a>` : "<span></span>"}`;
    document.body.append(pager);
  }
})();
