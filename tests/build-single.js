"use strict";

const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const dataUrl = (file, type) => `data:${type};base64,${fs.readFileSync(path.join(root, file)).toString("base64")}`;

const diagramFiles = Array.from({ length: 9 }, (_, index) => `assets/diagrams/lecture-${index + 1}-${[
  "lifecycle", "transform", "camera", "collision", "lighting", "terrain", "assets", "integration", "animation"
][index]}.svg`);

let embeddedLectureData = read("lecture-data.js");
for (const diagram of diagramFiles) {
  embeddedLectureData = embeddedLectureData.replaceAll(diagram.replace(/\\/g, "/"), dataUrl(diagram, "image/svg+xml"));
}

const courseCss = read("course.css");
const courseJs = read("course.js");
function makeBeforeLecture(number) {
  return read(`lecture${number}.html`)
    .replace('<link rel="stylesheet" href="course.css">', `<style>${courseCss}</style>`)
    .replace('<link rel="stylesheet" href="course-navigation.css">', "")
    .replace('<script src="lecture-data.js"></script>', `<script>${embeddedLectureData}<\/script>`)
    .replace('<script src="course-navigation.js"></script>', "")
    .replace('<script src="course.js"></script>', `<script>${courseJs}<\/script>`);
}

function makeLecture10() {
  return read("Lecture 10.html")
    .replace('<link rel="stylesheet" href="styles.css">', `<style>${read("styles.css")}</style>`)
    .replace('<link rel="stylesheet" href="course.css">', `<style>${courseCss}</style>`)
    .replace('<link rel="stylesheet" href="course-navigation.css">', "")
    .replace('<script src="script.js"></script>', `<script>${read("script.js")}<\/script>`)
    .replace('<script src="course-navigation.js"></script>', "")
    .replace('<script src="course.js"></script>', `<script>${courseJs}<\/script>`);
}

function stripCourseNavigation(html) {
  return html
    .replace('<link rel="stylesheet" href="course-navigation.css">', "")
    .replace('<script src="course-navigation.js"></script>', "");
}

const files = [
  ...Array.from({ length: 9 }, (_, index) => `lecture${index + 1}.html`),
  "Lecture 10.html",
  "Lecture 11 Game_Physics.html",
  "Lecture 12 Game_Optimization_Simple.html",
  "Lecture 13 Game_Music_and_Mood.html",
  "Lecture 14 Building_Humanoids_3D_Games.html",
  "Lecture 15 Game_Publishing_and_Monetization.html"
];
const documents = {};
files.forEach((file, index) => {
  const html = index < 9
    ? makeBeforeLecture(index + 1)
    : index === 9
      ? makeLecture10()
      : stripCourseNavigation(read(file));
  documents[file] = Buffer.from(html, "utf8").toString("base64");
});

const viewerCss = `
  [hidden] { display: none !important; }
  .lecture-view { min-height: calc(100vh - var(--header-h)); background: #eef2f8; }
  .viewer-bar { min-height: 58px; padding: 8px 18px; display: flex; align-items: center; gap: 9px; color: #fff; background: #111b30; border-top: 1px solid rgba(255,255,255,.08); }
  .viewer-title { min-width: 0; margin-right: auto; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 850; }
  .viewer-button { min-height: 38px; padding: 7px 12px; border: 1px solid rgba(255,255,255,.22); border-radius: 8px; color: #fff; background: rgba(255,255,255,.08); cursor: pointer; font-weight: 750; }
  .viewer-button:hover:not(:disabled) { border-color: var(--cyan); background: rgba(41,211,226,.16); }
  .viewer-button:disabled { opacity: .38; cursor: not-allowed; }
  .viewer-frame { display: block; width: 100%; height: calc(100vh - var(--header-h) - 58px); border: 0; background: #fff; }
  @media (max-width:680px) { .viewer-bar { flex-wrap: wrap; } .viewer-title { order: -1; flex-basis: 100%; } .viewer-frame { height: calc(100vh - var(--header-h) - 98px); } }
`;

const viewerMarkup = `
    <section class="lecture-view" id="lecture-view" hidden aria-label="Lecture viewer">
      <div class="viewer-bar">
        <button class="viewer-button" id="viewer-home" type="button">← Course Home</button>
        <strong class="viewer-title" id="viewer-title">Lecture</strong>
        <button class="viewer-button" id="viewer-prev" type="button">← Previous</button>
        <button class="viewer-button" id="viewer-next" type="button">Next →</button>
      </div>
      <iframe class="viewer-frame" id="viewer-frame" title="Course lecture"></iframe>
    </section>`;

const standaloneJs = `
(function () {
  "use strict";
  const documents = ${JSON.stringify(documents)};
  const order = ${JSON.stringify(files)};
  const home = document.getElementById("home");
  const viewer = document.getElementById("lecture-view");
  const frame = document.getElementById("viewer-frame");
  const title = document.getElementById("viewer-title");
  const previous = document.getElementById("viewer-prev");
  const next = document.getElementById("viewer-next");
  let current = -1;

  function decode(encoded) {
    const bytes = Uint8Array.from(atob(encoded), character => character.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  }
  function normalize(value) {
    try { return decodeURIComponent(value.split("#")[0].split("?")[0]); }
    catch (error) { return value; }
  }
  function openLecture(file) {
    const normalized = normalize(file);
    if (!documents[normalized]) return;
    current = order.indexOf(normalized);
    home.hidden = true;
    viewer.hidden = false;
    document.body.classList.add("viewing-lecture");
    title.textContent = "Lecture " + (current + 1) + " of 15";
    previous.disabled = current === 0;
    next.disabled = current === order.length - 1;
    frame.title = "Lecture " + (current + 1);
    frame.srcdoc = decode(documents[normalized]);
    window.scrollTo({ top: 0, behavior: "auto" });
  }
  function showHome(target) {
    frame.srcdoc = "";
    viewer.hidden = true;
    home.hidden = false;
    document.body.classList.remove("viewing-lecture");
    current = -1;
    requestAnimationFrame(() => {
      const section = target ? document.querySelector(target) : home;
      if (section) section.scrollIntoView({ block: "start" });
    });
  }
  window.openCourseLecture = number => openLecture(order[number - 1]);
  window.showCourseHome = target => showHome(target || "#home");
  document.addEventListener("click", event => {
    const link = event.target.closest("a[href]");
    if (!link) return;
    const file = normalize(link.getAttribute("href"));
    if (documents[file]) {
      event.preventDefault();
      openLecture(file);
    } else if (!viewer.hidden && link.hash) {
      event.preventDefault();
      showHome(link.hash);
    }
  });
  document.getElementById("viewer-home").addEventListener("click", () => showHome("#home"));
  previous.addEventListener("click", () => { if (current > 0) openLecture(order[current - 1]); });
  next.addEventListener("click", () => { if (current < order.length - 1) openLecture(order[current + 1]); });
  document.addEventListener("keydown", event => { if (event.key === "Escape" && !viewer.hidden) showHome("#home"); });
  frame.addEventListener("load", () => {
    const lectureDocument = frame.contentDocument;
    if (!lectureDocument) return;
    lectureDocument.addEventListener("click", event => {
      const link = event.target.closest("a[href]");
      if (!link) return;
      const raw = link.getAttribute("href");
      const file = normalize(raw);
      if (documents[file]) {
        event.preventDefault();
        openLecture(file);
      } else if (file === "index.html" || raw.startsWith("index.html#")) {
        event.preventDefault();
        showHome(link.hash || "#home");
      }
    });
  });
})();`;

let output = read("index.html")
  .replace('<link rel="stylesheet" href="portal.css">', `<style>${read("portal.css")}\n${viewerCss}</style>`)
  .replace('src="assets/profile/muhammad-tahir-mehmood.png"', `src="${dataUrl("assets/profile/muhammad-tahir-mehmood.png", "image/png")}"`)
  .replace("  </main>", `${viewerMarkup}\n  </main>`)
  .replace('  <script src="lecture-data.js"></script>', `  <script>${embeddedLectureData}<\/script>`)
  .replace('  <script src="portal.js"></script>', `  <script>${read("portal.js")}<\/script>\n  <script>${standaloneJs}<\/script>`);

const destination = path.join(root, "Game Design and Development - Complete Course.html");
fs.writeFileSync(destination, output, "utf8");
console.log(`Built ${path.basename(destination)} (${(fs.statSync(destination).size / 1024 / 1024).toFixed(2)} MB).`);
