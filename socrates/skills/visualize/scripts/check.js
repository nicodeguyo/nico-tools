#!/usr/bin/env node
/*
 * check.js — measure a visual page before handing it over.
 *
 *   node check.js <page.html> [--views flow,process] [--out <dir>] [--width 390]
 *
 * Loads the page at phone width in light and dark, and for every view reports:
 *   FAIL  script errors on load
 *   FAIL  the page scrolls sideways
 *   FAIL  diagram text drawn smaller than 9px, or spilling outside its drawing
 *   FAIL  two labels in one drawing overlapping
 *   WARN  diagram text under 11px
 *   WARN  a drawing over budget (more than 9 class="node" or 12 class="edge")
 * and saves one full-page screenshot per view and theme to --out.
 *
 * --views names the page's #hash views; leave it out for a single-view page.
 * Exit code 1 on any FAIL. A pass means the measurements passed. It does not mean
 * the picture is good: open the screenshots and look before claiming that.
 *
 * Needs Playwright with Chromium (`require('playwright')`). If it is missing, say the
 * checks could not run instead of installing anything large without asking.
 */
const path = require("path");
const fs = require("fs");

const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith("--") && /\.(html?|svg)$/i.test(a));
const opt = (name, dflt) => { const i = args.indexOf("--" + name); return i >= 0 && args[i + 1] ? args[i + 1] : dflt; };
if (!file) { console.error("usage: node check.js <page.html> [--views a,b] [--out dir] [--width 390]"); process.exit(2); }

let chromium;
try { ({ chromium } = require("playwright")); }
catch (e) { console.error("CHECKS NOT RUN: Playwright is not available here. Report that the page was not measured."); process.exit(3); }

const views = opt("views", "").split(",").filter(Boolean);
const outDir = path.resolve(opt("out", path.join(path.dirname(file), "check")));
const width = parseInt(opt("width", "390"), 10);
const url = "file://" + path.resolve(file);
// A published page gets this reset from its host; a local file does not.
const RESET = "[hidden]{display:none!important}";

function measure() {
  const out = { overflow: document.documentElement.scrollWidth > window.innerWidth + 1, drawings: [] };
  const faded = (el) => { for (let e = el; e && e.nodeType === 1; e = e.parentNode) { if (parseFloat(getComputedStyle(e).opacity) < 0.3) return true; } return false; };
  document.querySelectorAll("svg").forEach((svg, n) => {
    const box = svg.getBoundingClientRect();
    if (box.width < 2 || box.height < 2) return;
    const d = { name: svg.getAttribute("aria-label") || "drawing " + (n + 1), nodes: svg.querySelectorAll(".node").length, edges: svg.querySelectorAll(".edge").length, tiny: [], small: [], outside: [], overlaps: [], unlabeled: !svg.getAttribute("aria-label") };
    const vb = svg.viewBox && svg.viewBox.baseVal && svg.viewBox.baseVal.width ? svg.viewBox.baseVal.width : box.width;
    const scale = box.width / vb;
    const texts = [];
    svg.querySelectorAll("text").forEach((t) => {
      const s = (t.textContent || "").trim(); if (!s || faded(t)) return;
      const r = t.getBoundingClientRect(); if (r.width < 1) return;
      const px = parseFloat(getComputedStyle(t).fontSize) * scale;
      if (px < 9) d.tiny.push(s + " (" + px.toFixed(1) + "px)"); else if (px < 11) d.small.push(s + " (" + px.toFixed(1) + "px)");
      if (r.left < box.left - 1 || r.right > box.right + 1 || r.top < box.top - 1 || r.bottom > box.bottom + 1) d.outside.push(s);
      texts.push({ s, r });
    });
    for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) {
      const a = texts[i].r, b = texts[j].r;
      const w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (w > 2 && h > 3 && w * h > 0.12 * Math.min(a.width * a.height, b.width * b.height)) d.overlaps.push('"' + texts[i].s + '" on "' + texts[j].s + '"');
    }
    out.drawings.push(d);
  });
  return out;
}

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  const fails = [], warns = [], shots = [];
  for (const theme of ["light", "dark"]) {
    for (const view of views.length ? views : [""]) {
      const page = await browser.newPage({ viewport: { width, height: 844 }, colorScheme: theme, deviceScaleFactor: 1 });
      const where = (view || "page") + " / " + theme;
      page.on("pageerror", (e) => fails.push(where + ": script error: " + e.message));
      await page.goto(url + (view ? "#" + view : ""));
      await page.addStyleTag({ content: RESET });
      await page.waitForTimeout(400);
      const m = await page.evaluate(measure);
      if (m.overflow) fails.push(where + ": the page scrolls sideways");
      if (!m.drawings.length) warns.push(where + ": no drawing found");
      for (const d of m.drawings) {
        const tag = where + ' / "' + d.name.slice(0, 48) + '"';
        d.tiny.forEach((t) => fails.push(tag + ": text too small: " + t));
        d.outside.forEach((t) => fails.push(tag + ": text outside the drawing: " + t));
        d.overlaps.forEach((t) => fails.push(tag + ": labels overlap: " + t));
        if (theme === "light") {
          if (d.small.length) warns.push(tag + ": " + d.small.length + " label(s) under 11px, e.g. " + d.small[0]);
          if (d.nodes > 9 || d.edges > 12) warns.push(tag + ": over budget (" + d.nodes + " boxes, " + d.edges + " arrows). Split into overview and detail.");
          if (d.unlabeled) warns.push(tag + ": no aria-label");
        }
      }
      const shot = path.join(outDir, (view || "page") + "-" + theme + ".png");
      await page.screenshot({ path: shot, fullPage: true }); shots.push(shot);
      await page.close();
    }
  }
  await browser.close();
  warns.forEach((w) => console.log("WARN  " + w));
  fails.forEach((f) => console.log("FAIL  " + f));
  console.log("\nScreenshots: " + outDir);
  if (fails.length) { console.log(fails.length + " check(s) failed. Fix them and run again."); process.exit(1); }
  console.log("Measurements passed" + (warns.length ? " with " + warns.length + " warning(s)" : "") + ". Now open the screenshots and look. Until you have, report: automated checks passed; not visually reviewed.");
})();
