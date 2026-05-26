/**
 * school-graduation-ppt — Figma Plugin API helper functions
 *
 * Paste the relevant helpers into a use_figma call.
 * All functions are async-safe and expect fonts to be loaded first.
 *
 * Usage order:
 *   1. await loadFonts()
 *   2. const frame = createSlideFrame("[Slide 03] 프로젝트 개요", 1920, 1080)
 *   3. addContentSlideChrome(frame, "프로젝트 개요", 3)
 *   4. addTextBlock(frame, "내용...", 80, 160, 1760, 28)
 *   5. arrangeFrames(allFrames)
 */

// ─── Design tokens ────────────────────────────────────────────────────────────

const COLORS = {
  main:    { r: 0.118, g: 0.227, b: 0.373 },  // #1E3A5F Deep Navy
  sub:     { r: 0.180, g: 0.490, b: 0.820 },  // #2E7DD1 Sky Blue
  white:   { r: 1.000, g: 1.000, b: 1.000 },
  textPri: { r: 0.102, g: 0.102, b: 0.180 },  // #1A1A2E
  textSec: { r: 0.361, g: 0.392, b: 0.502 },  // #5C6480
  border:  { r: 0.816, g: 0.847, b: 0.910 },  // #D0D8E8
  bgLight: { r: 0.973, g: 0.976, b: 0.984 },  // #F8F9FB
  codeBg:  { r: 0.118, g: 0.125, b: 0.188 },  // #1E2030 dark code bg
};

const FONT = {
  bold:    { family: "Noto Sans KR", style: "Bold" },
  regular: { family: "Noto Sans KR", style: "Regular" },
  medium:  { family: "Noto Sans KR", style: "Medium" },
};
// If Noto Sans KR failed to load, swap to fallback before calling helpers:
// FONT.bold = { family: "Inter", style: "Bold" };
// FONT.regular = { family: "Inter", style: "Regular" };

const W = 1920;
const H = 1080;
const M = 80; // margin

// ─── Font loading ─────────────────────────────────────────────────────────────

async function loadFonts() {
  const pairs = [
    ["Noto Sans KR", "Regular"],
    ["Noto Sans KR", "Bold"],
    ["Noto Sans KR", "Medium"],
    ["Inter", "Regular"],
    ["Inter", "Bold"],
    ["Inter", "SemiBold"],
  ];
  for (const [family, style] of pairs) {
    try { await figma.loadFontAsync({ family, style }); } catch (_) {}
  }
}

// ─── Core helpers ─────────────────────────────────────────────────────────────

function solid(color) {
  return [{ type: "SOLID", color }];
}

function rect(parent, x, y, w, h, color) {
  const node = figma.createRectangle();
  node.x = x; node.y = y;
  node.resize(w, h);
  node.fills = solid(color);
  node.strokes = [];
  parent.appendChild(node);
  return node;
}

function text(parent, content, x, y, font, size, color, maxWidth) {
  const node = figma.createText();
  node.fontName = font;
  node.fontSize = size;
  node.fills = solid(color);
  node.characters = content;
  if (maxWidth) {
    node.textAutoResize = "HEIGHT";
    node.resize(maxWidth, node.height);
  }
  node.x = x; node.y = y;
  parent.appendChild(node);
  return node;
}

// ─── Frame creation ───────────────────────────────────────────────────────────

function createSlideFrame(name) {
  const frame = figma.createFrame();
  frame.name = name;
  frame.resize(W, H);
  frame.fills = solid(COLORS.white);
  frame.clipsContent = true;
  return frame;
}

// ─── Chrome for standard content slides ──────────────────────────────────────

/**
 * Adds the top stripe, title, divider, and page number to a content slide.
 * Call this right after createSlideFrame for every slide except cover and TOC.
 */
function addContentSlideChrome(frame, titleText, pageNumber) {
  // 8px top accent stripe
  rect(frame, 0, 0, W, 8, COLORS.main);

  // Slide title
  text(frame, titleText, M, 40, FONT.bold, 44, COLORS.main, W - M * 2);

  // Sub-color divider
  rect(frame, M, 120, W - M * 2, 2, COLORS.sub);

  // Page number — bottom-right
  const pn = text(frame, String(pageNumber), 0, 1038, FONT.regular, 20, COLORS.textSec);
  pn.x = W - M - pn.width;
}

// ─── Cover slide ──────────────────────────────────────────────────────────────

/**
 * Builds the complete cover slide.
 * @param {string} title       - Project title (Korean)
 * @param {string} subtitle    - Subtitle or English title
 * @param {string[]} members   - e.g. ["홍길동 (20210001)", "김영희 (20210002)"]
 * @param {string} professor   - e.g. "지도교수: 박철수 교수님"
 * @param {string} department  - e.g. "컴퓨터공학과"
 * @param {string} university  - e.g. "OO대학교"
 * @param {string} date        - e.g. "2025년 6월"
 */
function createCoverSlide({ title, subtitle, members, professor, department, university, date }) {
  const frame = createSlideFrame("[Slide 01] 표지");

  // Main color band (top 440px)
  rect(frame, 0, 0, W, 440, COLORS.main);

  // Thin sub-color accent at bottom of band
  rect(frame, 0, 436, W, 4, COLORS.sub);

  // Project title — centered in band
  const titleNode = text(frame, title, 0, 160, FONT.bold, 72, COLORS.white, W - 240);
  titleNode.textAlignHorizontal = "CENTER";
  titleNode.x = 120;

  // Subtitle
  if (subtitle) {
    const subNode = text(frame, subtitle, 0, 270, FONT.regular, 32, COLORS.sub, W - 240);
    subNode.textAlignHorizontal = "CENTER";
    subNode.x = 120;
  }

  // Divider in white area
  rect(frame, M * 3, 500, W - M * 6, 1, COLORS.border);

  // Members
  const membersStr = members.join("   |   ");
  text(frame, membersStr, 0, 530, FONT.regular, 26, COLORS.textPri, W - 240).then
    ? null
    : (() => {
        const n = frame.children[frame.children.length - 1];
        n.textAlignHorizontal = "CENTER";
        n.x = 120;
      })();
  const mNode = frame.children[frame.children.length - 1];
  mNode.textAlignHorizontal = "CENTER";
  mNode.x = 120;

  // Professor
  const profNode = text(frame, professor, 0, 590, FONT.regular, 26, COLORS.textSec, W - 240);
  profNode.textAlignHorizontal = "CENTER";
  profNode.x = 120;

  // Bottom — dept, university, date
  const bottomStr = `${university}  ${department}  |  ${date}`;
  const bottomNode = text(frame, bottomStr, 0, 1020, FONT.regular, 22, COLORS.textSec, W - 240);
  bottomNode.textAlignHorizontal = "CENTER";
  bottomNode.x = 120;

  return frame;
}

// ─── Table of Contents slide ──────────────────────────────────────────────────

/**
 * @param {Array<{title: string, slideNum: number}>} items
 */
function createTOCSlide(items) {
  const frame = createSlideFrame("[Slide 02] 목차");

  // Left panel — main color
  rect(frame, 0, 0, 720, H, COLORS.main);

  // "목차" label
  text(frame, "목차", 80, H / 2 - 60, FONT.bold, 80, COLORS.white);

  // Right panel — light background
  rect(frame, 720, 0, W - 720, H, COLORS.bgLight);

  // TOC items
  let y = 100;
  items.forEach((item, idx) => {
    const numStr = String(idx + 1).padStart(2, "0");

    // Index number
    text(frame, numStr, 800, y, FONT.bold, 28, COLORS.sub);

    // Title
    text(frame, item.title, 880, y, FONT.regular, 28, COLORS.textPri, 900);

    // Slide number — right-aligned
    const snNode = text(frame, String(item.slideNum), 0, y, FONT.regular, 24, COLORS.textSec);
    snNode.x = W - M - snNode.width;

    // Dotted leader line
    rect(frame, 880, y + 38, W - M - 880 - snNode.width - 10, 1, COLORS.border);

    y += 68;
  });

  return frame;
}

// ─── Text helpers for content area ───────────────────────────────────────────

/**
 * Adds a block of body text inside the content area.
 * Returns the node so you can check node.height for layout stacking.
 */
function addTextBlock(frame, content, x, y, maxW, fontSize, color, fontStyle) {
  color = color || COLORS.textPri;
  fontStyle = fontStyle || FONT.regular;
  return text(frame, content, x, y, fontStyle, fontSize || 26, color, maxW);
}

/**
 * Adds a bulleted list. Returns the y position after the last item.
 */
function addBulletList(frame, items, x, y, maxW, fontSize) {
  fontSize = fontSize || 26;
  let currentY = y;
  items.forEach(item => {
    const bullet = text(frame, "•", x, currentY, FONT.regular, fontSize, COLORS.sub);
    const itemNode = text(frame, item, x + 28, currentY, FONT.regular, fontSize, COLORS.textPri, maxW - 28);
    currentY += itemNode.height + 18;
  });
  return currentY;
}

/**
 * Creates a two-column content layout.
 * leftContent / rightContent are plain text strings for simple use,
 * or pass null and add children manually after calling this.
 */
function addTwoColumnLayout(frame, leftTitle, leftContent, rightTitle, rightContent) {
  const colW = (W - M * 2 - 60) / 2;
  const startY = 160;

  // Left column
  if (leftTitle) {
    const lt = text(frame, leftTitle, M, startY, FONT.bold, 30, COLORS.main, colW);
    rect(frame, M, startY + lt.height + 8, colW, 2, COLORS.sub);
  }
  if (leftContent) {
    addBulletList(frame, leftContent, M, startY + 60, colW);
  }

  // Vertical divider
  rect(frame, M + colW + 28, startY, 1, H - startY - 80, COLORS.border);

  // Right column
  const rx = M + colW + 60;
  if (rightTitle) {
    const rt = text(frame, rightTitle, rx, startY, FONT.bold, 30, COLORS.main, colW);
    rect(frame, rx, startY + rt.height + 8, colW, 2, COLORS.sub);
  }
  if (rightContent) {
    addBulletList(frame, rightContent, rx, startY + 60, colW);
  }
}

/**
 * Adds a highlighted metric / stat box (for showing key numbers).
 */
function addStatBox(frame, label, value, x, y, w, h) {
  h = h || 160;
  // Box background
  rect(frame, x, y, w, h, COLORS.bgLight);
  // Left accent bar
  rect(frame, x, y, 6, h, COLORS.sub);
  // Value (large)
  text(frame, value, x + 30, y + 28, FONT.bold, 52, COLORS.main, w - 40);
  // Label
  text(frame, label, x + 30, y + h - 46, FONT.regular, 22, COLORS.textSec, w - 40);
}

/**
 * Adds a code snippet box.
 */
function addCodeBlock(frame, code, x, y, w) {
  const padding = 32;
  // Estimate height (rough: ~32px per line)
  const lines = code.split("\n").length;
  const h = lines * 32 + padding * 2;

  rect(frame, x, y, w, h, COLORS.codeBg);
  // Round corners not available without vectors — use a plain rect
  const codeNode = text(frame, code, x + padding, y + padding, { family: "Roboto Mono", style: "Regular" }, 20, { r: 0.910, g: 0.910, b: 0.910 }, w - padding * 2);
  // Fallback font if Roboto Mono unavailable
  return codeNode;
}

/**
 * Adds a simple table (header row + data rows).
 * @param {string[]} headers
 * @param {string[][]} rows
 */
function addTable(frame, headers, rows, x, y, totalWidth) {
  const colW = totalWidth / headers.length;
  const rowH = 52;

  // Header row
  rect(frame, x, y, totalWidth, rowH, COLORS.sub);
  headers.forEach((h, i) => {
    text(frame, h, x + colW * i + 16, y + 14, FONT.bold, 22, COLORS.white, colW - 32);
  });

  // Data rows
  rows.forEach((row, ri) => {
    const rowY = y + rowH * (ri + 1);
    rect(frame, x, rowY, totalWidth, rowH, ri % 2 === 0 ? COLORS.white : COLORS.bgLight);
    // Row border
    rect(frame, x, rowY + rowH - 1, totalWidth, 1, COLORS.border);
    row.forEach((cell, ci) => {
      text(frame, cell, x + colW * ci + 16, rowY + 14, FONT.regular, 22, COLORS.textPri, colW - 32);
    });
  });

  // Outer border
  const totalH = rowH * (rows.length + 1);
  const borderNode = figma.createRectangle();
  borderNode.x = x; borderNode.y = y;
  borderNode.resize(totalWidth, totalH);
  borderNode.fills = [];
  borderNode.strokes = solid(COLORS.border);
  borderNode.strokeWeight = 1;
  frame.appendChild(borderNode);
}

/**
 * Adds a placeholder box for a diagram/image with a label.
 */
function addDiagramPlaceholder(frame, label, x, y, w, h) {
  rect(frame, x, y, w, h, COLORS.bgLight);
  // Dashed border simulation — use a stroked rect
  const border = figma.createRectangle();
  border.x = x; border.y = y;
  border.resize(w, h);
  border.fills = [];
  border.strokes = solid(COLORS.border);
  border.strokeWeight = 2;
  border.dashPattern = [12, 6];
  frame.appendChild(border);

  // Centered label
  const lbl = text(frame, label, x, y + h / 2 - 18, FONT.regular, 28, COLORS.textSec, w);
  lbl.textAlignHorizontal = "CENTER";
  lbl.x = x;
}

// ─── Final layout ─────────────────────────────────────────────────────────────

/**
 * Arrange all slide frames in a horizontal row with 40px gaps.
 * Call this after all slides have been created.
 */
function arrangeFrames(frames) {
  let xOffset = 0;
  frames.forEach(f => {
    f.x = xOffset;
    f.y = 0;
    xOffset += W + 40;
  });
  // Scroll viewport to show all frames
  figma.viewport.scrollAndZoomIntoView(frames);
}
