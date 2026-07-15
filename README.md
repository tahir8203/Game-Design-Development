# Game Design and Development Course Website

## Ready-to-use single file

Open **`Game Design and Development - Complete Course.html`**. It contains the original homepage design, instructor portrait and information, Lectures 1–15, all styles, scripts, diagrams, animations, code, and search in one self-contained HTML file.

No installation, internet connection, local server, or supporting folder is required for this file.

## Editable project source

Open **`index.html`** to use the normal multi-file source version. It includes:

- The restored original homepage for Muhammad Tahir Mehmood.
- **Before Midterm Lectures:** Lectures 1–9.
- **After Midterm Lectures:** Lectures 10–15.
- Course search, lecture cards, direct navigation, and responsive layouts.
- Complete local diagrams and interactive classroom demonstrations.

The supporting source files are `portal.css`, `portal.js`, `course.css`, `course.js`, `lecture-data.js`, the lecture HTML pages, and the local `assets` folder.

## Rebuild the single file

After editing the source website, run:

```text
node tests/build-single.js
```

Then run `node tests/validate.js` to check lecture content and local references.
