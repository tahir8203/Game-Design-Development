# Game Development Course Website — Change Log

## 15 July 2026

- Restored the original course portal homepage design, portrait, instructor card, qualifications, affiliations, dark header, hero, learning journey, lecture cards, and footer.
- Expanded the original navigation into **Before Midterm Lectures (1–9)** and **After Midterm Lectures (10–15)** without changing the existing post-midterm lecture content.
- Restored the original Lectures 11–15 as independent, unchanged local HTML pages.
- Added `Game Design and Development - Complete Course.html`, a self-contained 15-lecture deliverable with all CSS, JavaScript, diagrams, portrait data, and lecture documents embedded.
- Added `index.html` as the course home with separate **Before Midterm Lectures** and **After Midterm Lectures** sections.
- Added complete pages for Lectures 1–9 using a shared renderer and a consistent lecture template.
- Preserved every original Lecture 10 section, example, quiz, canvas activity, and FPS mini-lab; only course navigation and lecture paging were added around it.
- Added shared responsive styles in `course.css`, extending the original color, typography, button, card, shadow, spacing, and breakpoint system in `styles.css`.
- Added `lecture-data.js` with classroom-ready definitions, explanations, terminology, examples, Unity workflows, common mistakes, comparisons, summaries, review questions, and practical activities.
- Added complete Unity C# examples with purpose, attachment steps, Inspector configuration, testing instructions, and error solutions.
- Added `course.js` for reusable page rendering, navigation, course search, code copy controls, scroll-to-top behavior, and nine educational canvas demonstrations.
- Added nine self-contained SVG diagrams under `assets/diagrams/`; the course has no external image or library dependency.
- Added previous/next/back controls and current-lecture indicators to every lecture.
- Added keyboard-accessible controls, accessible labels, reduced-motion support, responsive tables/canvases, mobile navigation, and overflow protection.

## Main entry point

Open `index.html` in a modern browser. All paths are relative, so the course works locally without a server.
