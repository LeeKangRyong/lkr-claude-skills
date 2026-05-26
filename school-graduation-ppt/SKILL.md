---
name: school-graduation-ppt
description: |
  Creates a polished university graduation project presentation in Figma from a PDF proposal document and a GitHub repository link. The result is a set of 1920×1080 Figma frames with academic design — clean layout, consistent color system, and page numbers on every slide.

  ALWAYS trigger when: the user provides a PDF file (계획서, 제안서, 기획서, 보고서, 제안보고서) AND a GitHub URL AND asks for PPT, 발표 자료, 프레젠테이션, 슬라이드, or presentation in any university/graduation context.

  Also trigger for: "졸업작품 PPT 만들어줘", "졸업발표 자료 만들어줘", "교수님께 제출할 PPT", "학교 발표용 PPT", "대학교 프레젠테이션", "캡스톤 PPT", "졸업논문 발표자료". Even if the user just says "PPT 만들어줘" while providing a PDF and GitHub link, use this skill.
---

# University Graduation PPT Creator

You turn a PDF project proposal and a GitHub repository into a complete academic presentation in Figma.

---

## Inputs

| Input | Description |
|-------|-------------|
| **PDF** | Project proposal / plan (계획서, 제안서, 기획서, 보고서) |
| **GitHub URL** | The project's repository |

If either input is missing, ask the user to provide it before proceeding.

---

## Step 1 — Extract Project Information

### From the PDF

Invoke the `anthropic-skills:pdf` skill to read the PDF. Extract:

- **Title & subtitle** of the project
- **Team members**: names, student IDs
- **Advisor / professor** name and department
- **University name** and submission date
- **Problem background**: why this project exists, what pain it solves
- **Goals & objectives**: what the project aims to achieve
- **Methodology**: approach, system design, algorithms used
- **Key results / deliverables**: what was built or proven
- **Any diagrams, figures, or performance data** mentioned

### From GitHub

Use `WebFetch` to retrieve the repository README and other key files:

1. `GET https://raw.githubusercontent.com/<owner>/<repo>/main/README.md` (try `master` if `main` fails)
2. Check for `package.json`, `requirements.txt`, `Pipfile`, `go.mod`, `pom.xml`, or `Cargo.toml` to identify the tech stack
3. Look for `/docs/` directory or any architecture images linked in the README
4. Note the repo description, topics/tags, and primary language from the GitHub page

Summarize what you found from both sources before moving to the next step.

---

## Step 2 — Plan the Slide Structure

Using the extracted content, draft a slide outline. The default structure below is a starting point — adapt it to the actual project.

```
[Slide 01] 표지
[Slide 02] 목차
[Slide 03] 프로젝트 개요
[Slide 04] 연구 배경 및 문제 정의
[Slide 05] 관련 연구
[Slide 06] 시스템 설계 / 아키텍처
[Slide 07] 핵심 기능
[Slide 08] 기술 스택
[Slide 09] 구현 내용
[Slide 10] 결과 및 시연
[Slide 11] 성능 평가
[Slide 12] 결론 및 향후 계획
[Slide 13] 참고 문헌
```

**Rules:**
- Content slides (excluding cover and TOC): **maximum 15**
- Merge minor topics if there are too many slides
- Skip any slide where you have no real content to show
- Add project-specific slides if clearly needed (e.g., "데이터셋 소개" for ML projects, "사용자 시나리오" for app projects)

Show the planned outline to the user and ask for confirmation before creating the Figma slides.

---

## Step 3 — Create the Figma Presentation

### Mandatory Prerequisite

**Before every `use_figma` call, invoke the `figma:figma-use` skill.** Never call `use_figma` directly without loading this skill first.

Ask the user which Figma file to use, or offer to create a new file with `create_new_file`.

---

### Design System

Apply these values **consistently across all slides**. Define them once (as JS constants) and reuse them everywhere.

```javascript
const COLORS = {
  main:       { r: 0.118, g: 0.227, b: 0.373 },  // #1E3A5F Deep Navy
  sub:        { r: 0.180, g: 0.490, b: 0.820 },  // #2E7DD1 Sky Blue
  white:      { r: 1.000, g: 1.000, b: 1.000 },  // #FFFFFF
  textPri:    { r: 0.102, g: 0.102, b: 0.180 },  // #1A1A2E
  textSec:    { r: 0.361, g: 0.392, b: 0.502 },  // #5C6480
  border:     { r: 0.816, g: 0.847, b: 0.910 },  // #D0D8E8
  bgLight:    { r: 0.973, g: 0.976, b: 0.984 },  // #F8F9FB
};

const FONTS = {
  bold:    { family: "Noto Sans KR", style: "Bold" },
  regular: { family: "Noto Sans KR", style: "Regular" },
  // Fallback if Noto Sans KR is unavailable:
  boldFB:    { family: "Inter", style: "Bold" },
  regularFB: { family: "Inter", style: "Regular" },
};

const FRAME = { width: 1920, height: 1080 };
const MARGIN = 80;
```

**Always try to load Noto Sans KR first** (better for Korean text). Catch and fall back to Inter silently.

---

### Font Loading (run once before any slide)

```javascript
async function loadFonts() {
  const attempts = [
    ["Noto Sans KR", "Regular"],
    ["Noto Sans KR", "Bold"],
    ["Noto Sans KR", "Medium"],
  ];
  for (const [family, style] of attempts) {
    try { await figma.loadFontAsync({ family, style }); } catch (_) {}
  }
  await figma.loadFontAsync({ family: "Inter", style: "Regular" });
  await figma.loadFontAsync({ family: "Inter", style: "Bold" });
  await figma.loadFontAsync({ family: "Inter", style: "SemiBold" });
}
```

---

### Slide Layouts

#### Cover Slide `[Slide 01] 표지`

```
┌────────────────────────────────────────────────────┐
│  [Main Color band, full width, h=440px]             │
│                                                     │
│       프로젝트 제목 (72px Bold, white)               │
│       부제목 / 영문 제목 (32px, Sub Color)           │
│                                                     │
│  [White area below band]                            │
│  팀원: 홍길동(20xxxxxx), 김영희(20xxxxxx)  |  지도교수: ...  │
│  학과명  |  제출일: 2025년 x월                        │
└────────────────────────────────────────────────────┘
```

- No page number on the cover
- The main-color band occupies the top 440px
- Team info and metadata sit in the lower white area, centered
- Add the university/department name as a small label at the very bottom center

#### Table of Contents `[Slide 02] 목차`

```
┌──────────────────┬─────────────────────────────────┐
│  [Main Color     │  01  프로젝트 개요          3    │
│   panel 40%]     │  02  연구 배경              4    │
│                  │  03  ...                         │
│  목차            │                                  │
│  (72px, white)   │                                  │
└──────────────────┴─────────────────────────────────┘
```

- Left panel (768px wide): Main Color background, "목차" in large white text (72px Bold), vertically centered
- Right panel (1072px): white background, numbered list of section titles with corresponding slide numbers right-aligned
- Body text 28px, line height 2.0
- No page number

#### Standard Content Slide

Every content slide after the TOC follows this structure:

1. **Top stripe** — 8px × 1920px rectangle, Main Color, `y = 0`
2. **Slide title** — 44px Bold, Main Color, `x = MARGIN, y = 40`
3. **Sub-color divider** — 2px × (1920 − 2×MARGIN) rectangle, Sub Color, `y = 120`
4. **Content area** — starts at `y = 160`, ends at `y = 980`
5. **Page number** — 20px Regular, textSec color, bottom-right corner (`x = 1920 − MARGIN − textWidth`, `y = 1038`)

See `references/figma-slide-template.js` for ready-to-use helper functions that build all of these components.

---

### Content Layout Patterns

Choose the right pattern for each slide's content type:

| Content type | Pattern |
|---|---|
| Introductory overview | Single column, 2–3 large stat/fact boxes |
| Bulleted list | Single column, 5–7 short bullets (24px, 1.8 line-height) |
| Comparison / before-after | Two equal columns (800px each, 80px gutter) |
| Architecture diagram | Text description left, placeholder diagram box right |
| Code snippet | Dark rounded rectangle `#1E2030`, monospace text `#E8E8E8` |
| Tech stack | Icon grid: 4–6 cards per row, each 200×140px |
| Performance table | Clean table with header row in Sub Color |

**Writing style for slide text:**
- Each bullet ≤ 20 words
- Technical terms: Korean first, English in parentheses — e.g., "합성곱 신경망(CNN)"
- Key metrics and numbers: larger font or Sub Color to make them pop
- Avoid walls of text; if content needs more than 6 bullets, split into two slides

---

### Arranging Slides

After all frames are created, arrange them in a horizontal row with 40px gaps:

```javascript
let xOffset = 0;
for (const frame of allFrames) {
  frame.x = xOffset;
  frame.y = 0;
  xOffset += FRAME.width + 40;
}
```

---

### Page Number Placement

Every slide **except the cover** gets a page number in the bottom-right corner. Use the actual slide number (1-indexed, cover = 1, TOC = 2, first content slide = 3, etc.).

Position: `x = 1920 − 80 − node.width`, `y = 1038` (adjust after measuring text width).

---

## Step 4 — Verify and Report

After creating all slides:

1. Count total frames — confirm ≤ 17 (cover + TOC + max 15 content)
2. Confirm every non-cover frame has a visible page number
3. Confirm all frame names match the `[Slide NN] 슬라이드명` convention
4. Report back to the user:
   - Full list of created slides with their Figma frame names
   - Any PDF content that couldn't be represented automatically (e.g., embedded charts, complex equations)
   - Suggestions for what the user should manually refine

---

## Error Handling

| Situation | Action |
|---|---|
| PDF unreadable | Ask user to paste title, goals, methodology, and results as text |
| GitHub repo is private | Ask user to share the README content directly |
| Figma font not found | Silently fall back to Inter for all text |
| Figma file not specified | Ask user to open a file in Figma and share the URL |
| Too much content for one slide | Split into two slides; note it in the final report |

---

## Reference Files

| File | Purpose |
|---|---|
| `references/figma-slide-template.js` | Ready-to-use JavaScript helper functions for all slide components |
| `references/slide-structure-guide.md` | How to adapt the slide structure for specific project types (ML, app, hardware, etc.) |
