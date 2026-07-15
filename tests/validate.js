"use strict";

const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");
global.window = {};
require(path.join(root, "lecture-data.js"));

const lectures = window.COURSE_LECTURES;
const errors = [];
const check = (condition, message) => { if (!condition) errors.push(message); };

check(lectures.length === 9, "Expected nine before-midterm lectures.");
check(lectures.map(item => item.id).join(",") === "1,2,3,4,5,6,7,8,9", "Lecture IDs/order must be 1–9.");

const voidTags = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
function checkFragment(html, label) {
  const stack = [];
  for (const match of html.matchAll(/<\/?([a-zA-Z][\w-]*)\b[^>]*>/g)) {
    const tag = match[1].toLowerCase();
    if (voidTags.has(tag) || match[0].endsWith("/>")) continue;
    if (match[0].startsWith("</")) {
      const expected = stack.pop();
      check(expected === tag, `${label}: expected </${expected}> but found </${tag}>.`);
    } else {
      stack.push(tag);
    }
  }
  check(stack.length === 0, `${label}: unclosed tags ${stack.join(", ")}.`);
}

for (const lecture of lectures) {
  check(Boolean(lecture.title && lecture.subtitle && lecture.summary), `Lecture ${lecture.id}: missing title/summary.`);
  check(lecture.objectives.length >= 5, `Lecture ${lecture.id}: too few learning outcomes.`);
  check(lecture.sections.length >= 4, `Lecture ${lecture.id}: too few teaching sections.`);
  check(lecture.codes.length >= 1, `Lecture ${lecture.id}: missing complete Unity code.`);
  check(lecture.takeaways.length >= 6 && lecture.review.length >= 6, `Lecture ${lecture.id}: incomplete summary/review.`);
  check(Boolean(lecture.activity && lecture.demo), `Lecture ${lecture.id}: missing activity or demonstration.`);
  check(fs.existsSync(path.join(root, lecture.image)), `Lecture ${lecture.id}: missing diagram ${lecture.image}.`);
  lecture.sections.forEach(section => checkFragment(section.html, `Lecture ${lecture.id} / ${section.title}`));
  lecture.codes.forEach(code => {
    const className = code.name.replace(/\.cs$/i, "");
    check(code.code.includes(`class ${className}`), `${code.name}: class name does not match file name.`);
    check((code.code.match(/{/g) || []).length === (code.code.match(/}/g) || []).length, `${code.name}: unbalanced C# braces.`);
    check(Boolean(code.setup && code.inspector && code.test && code.errors), `${code.name}: missing setup/testing guidance.`);
  });
}

const htmlFiles = [
  "index.html",
  ...Array.from({ length: 9 }, (_, i) => `lecture${i + 1}.html`),
  "Lecture 10.html",
  "Lecture 11 Game_Physics.html",
  "Lecture 12 Game_Optimization_Simple.html",
  "Lecture 13 Game_Music_and_Mood.html",
  "Lecture 14 Building_Humanoids_3D_Games.html",
  "Lecture 15 Game_Publishing_and_Monetization.html"
];
for (const file of htmlFiles) {
  const full = path.join(root, file);
  check(fs.existsSync(full), `Missing page: ${file}.`);
  if (!fs.existsSync(full)) continue;
  const html = fs.readFileSync(full, "utf8");
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const ref = decodeURIComponent(match[1].split(/[?#]/)[0]);
    if (!ref || /^(?:https?:|mailto:|javascript:|data:|blob:)/.test(ref)) continue;
    check(fs.existsSync(path.resolve(path.dirname(full), ref)), `${file}: broken local reference ${ref}.`);
  }
}

// The archival single-file copy contains the original Lecture 10 before course navigation was added.
// Verify that every visible main-content text chunk and the original CSS/JS remain preserved.
const archivalLecture10 = fs.readFileSync(path.join(root, "Lecture 10 - Single File.html"), "utf8");
const currentLecture10 = fs.readFileSync(path.join(root, "Lecture 10.html"), "utf8");
const originalMain = (archivalLecture10.match(/<main>[\s\S]*?<\/main>/i) || [""])[0];
const currentMain = (currentLecture10.match(/<main>[\s\S]*?<\/main>/i) || [""])[0];
const originalTextChunks = originalMain.split(/<[^>]+>/).map(text => text.replace(/\s+/g, " ").trim()).filter(text => text.length > 2);
const normalizedCurrentMain = currentMain.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
for (const chunk of originalTextChunks) check(normalizedCurrentMain.includes(chunk), `Lecture 10 original content missing: ${chunk.slice(0, 70)}.`);
const archivedCss = (archivalLecture10.match(/<style>\s*([\s\S]*?)\s*<\/style>/i) || ["", ""])[1].trim();
const archivedJs = (archivalLecture10.match(/<script>\s*([\s\S]*?)\s*<\/script>/i) || ["", ""])[1].trim();
check(archivedCss === fs.readFileSync(path.join(root, "styles.css"), "utf8").trim(), "Original Lecture 10 CSS changed unexpectedly.");
check(archivedJs === fs.readFileSync(path.join(root, "script.js"), "utf8").trim(), "Original Lecture 10 JavaScript changed unexpectedly.");

const portal = fs.readFileSync(path.join(root, "index.html"), "utf8");
for (const identityText of [
  "Muhammad Tahir Mehmood",
  "MPhil Computer Science",
  "Principal, Government Elementary School",
  "Punjab College Okara",
  "University of Okara"
]) check(portal.includes(identityText), `Homepage identity detail missing: ${identityText}.`);
check(portal.includes("assets/profile/muhammad-tahir-mehmood.png"), "Homepage portrait is missing.");
check(portal.includes("before-midterm") && portal.includes("after-midterm"), "Homepage lecture navigation groups are missing.");
for (const anchor of ["#home", "#before-midterm", "#after-midterm", "#course-search"]) {
  check(portal.includes(`href="${anchor}"`), `Homepage navigation target missing: ${anchor}.`);
}

const navigationSource = fs.readFileSync(path.join(root, "course-navigation.js"), "utf8");
const navigationFiles = [...navigationSource.matchAll(/\[\d+,\s*"[^"]+",\s*"([^"]+\.html)"\]/g)].map(match => match[1]);
const expectedLectureFiles = htmlFiles.slice(1);
check(navigationFiles.length === 15, "Shared navigation must define all 15 lectures exactly once.");
check(navigationFiles.join("|") === expectedLectureFiles.join("|"), "Shared navigation lecture order or filenames are incorrect.");
check(!navigationSource.includes("#before\"") && !navigationSource.includes("#after\"") && !navigationSource.includes("#search\""), "Legacy homepage anchors remain in shared navigation.");

for (let number = 1; number <= 9; number += 1) {
  const lecturePage = fs.readFileSync(path.join(root, `lecture${number}.html`), "utf8");
  check(lecturePage.includes('href="course-navigation.css"'), `Lecture ${number}: shared navigation CSS is missing.`);
  check(lecturePage.includes('src="course-navigation.js"'), `Lecture ${number}: shared navigation JavaScript is missing.`);
  check(lecturePage.includes(`Lecture ${number} of 15`), `Lecture ${number}: incorrect course position.`);
}
for (let number = 10; number <= 15; number += 1) {
  const filename = expectedLectureFiles[number - 1];
  const lecturePage = fs.readFileSync(path.join(root, filename), "utf8");
  check(lecturePage.includes('href="course-navigation.css"'), `Lecture ${number}: shared navigation CSS is missing.`);
  check(lecturePage.includes('src="course-navigation.js"'), `Lecture ${number}: shared navigation JavaScript is missing.`);
}
check(currentLecture10.includes('href="lecture9.html"') && currentLecture10.includes('href="Lecture 11 Game_Physics.html"'), "Lecture 10 previous/next navigation is incorrect.");
check(currentLecture10.includes('href="index.html#after-midterm"'), "Lecture 10 back-to-library target is incorrect.");

const searchableSource = fs.readFileSync(path.join(root, "lecture-data.js"), "utf8").toLowerCase();
const requiredTerms = [
  "game design document", "quality assurance", "post-release support", "delta time", "fixedupdate", "variable time step",
  "arcades", "home consoles", "virtual reality", "augmented reality", "sprite sheet", "pixels per unit", "screen coordinates",
  "left-handed", "right-handed", "unity hub", "project window", "scene view", "game view", "hierarchy", "inspector", "console",
  "rigidbody", "physics material", "gameplay physics", "scene graph", "object space", "view space", "transform.translate",
  "euler angles", "quaternion", "gimbal lock", "negative scale", "pivot", "transformation order", "dot product", "cross product",
  "pathfinding", "surface normals", "persistent objects", "orthographic", "field of view", "near / far clip", "over-the-shoulder",
  "endless runner", "racing", "object collision", "box collider", "sphere collider", "capsule collider", "mesh collider",
  "oncollisionenter", "oncollisionstay", "oncollisionexit", "ontriggerenter", "layer collision", "continuous detection",
  "occlusion culling", "level of detail", "particle lifetime", "emission rate", "windows executable", "application bundle",
  "directional", "point", "spot", "area", "global illumination", "light probes", "reflection probes", "lightmaps",
  "velocity over lifetime", "color over lifetime", "size over lifetime", "rotation over lifetime", "sub-emitters", "renderer",
  "refraction", "normal maps", "waterfalls", "rain", "snow", "explosion", "lightning", "heightmap", "raising terrain",
  "lowering terrain", "smoothing terrain", "flatten", "terrain layers", "mask maps", "detail painting", "scale variation",
  "forest", "desert", "mountain", "village", "island", "asset store", "commercial-use", "attribution", "royalty-free",
  "public domain", "redistribution", "package manager", "model import settings", "texture import settings", "audio import settings",
  "shader compatibility", "polygon count", "texture compression", "audio compression", "mesh compression", "draw calls", "batching",
  "root bone", "humanoid rig", "generic rig", "animator controller", "animation states", "transition duration", "avatar creation",
  "root motion", "animation retargeting", "blend tree", "forward kinematics", "inverse kinematics", "animation event"
];
for (const term of requiredTerms) check(searchableSource.includes(term), `Required topic phrase not found: ${term}.`);

for (const banned of ["content will be added later", "insert image here", "add code here", "animation coming soon"]) {
  check(!searchableSource.includes(banned), `Placeholder content found: ${banned}.`);
}

const standalonePath = path.join(root, "Game Design and Development - Complete Course.html");
check(fs.existsSync(standalonePath), "Missing self-contained complete-course HTML file.");
if (fs.existsSync(standalonePath)) {
  const standalone = fs.readFileSync(standalonePath, "utf8");
  check(standalone.startsWith("<!DOCTYPE html>"), "Standalone course is not a complete HTML document.");
  check(standalone.includes('src="data:image/png;base64,'), "Standalone course portrait is not embedded.");
  check(!standalone.includes('<link rel="stylesheet"'), "Standalone course still references an external stylesheet.");
  check(!standalone.includes("<script src="), "Standalone course still references an external script.");
  check(standalone.includes("const documents =") && standalone.includes("Lecture 15 Game_Publishing_and_Monetization.html"), "Standalone course does not contain all lecture documents.");
}

if (errors.length) {
  console.error(`VALIDATION FAILED (${errors.length})`);
  errors.forEach(error => console.error(`- ${error}`));
  process.exit(1);
}

const sectionCount = lectures.reduce((sum, lecture) => sum + lecture.sections.length, 0);
const codeCount = lectures.reduce((sum, lecture) => sum + lecture.codes.length, 0);
console.log(`VALIDATION PASSED: ${lectures.length} lectures, ${sectionCount} teaching sections, ${codeCount} complete Unity scripts, ${htmlFiles.length} linked pages.`);
