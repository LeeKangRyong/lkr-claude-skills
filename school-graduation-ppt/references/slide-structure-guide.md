# Slide Structure Guide

Adapt the default 13-slide structure to the project type. Rules that always apply:
- Cover (`[Slide 01]`) and TOC (`[Slide 02]`) are always first
- Content slides: **maximum 15** (so total frames ≤ 17)
- Every content slide needs a page number (bottom-right)

---

## Default Structure (General SW Project)

| # | Slide name | Key content |
|---|---|---|
| 01 | 표지 | Title, team, professor, dept, date |
| 02 | 목차 | Section list |
| 03 | 프로젝트 개요 | 1-paragraph summary + 3–4 key stat boxes |
| 04 | 연구 배경 및 문제 정의 | Why this project? What problem? Supporting data |
| 05 | 관련 연구 | 2–3 existing approaches + limitation table |
| 06 | 시스템 설계 / 아키텍처 | Architecture diagram placeholder + component list |
| 07 | 핵심 기능 | Feature grid (icon + name + 1-line description) |
| 08 | 기술 스택 | Tech logos/names grouped by layer (Frontend / Backend / DB / DevOps) |
| 09 | 구현 내용 | Screenshots or code snippet + explanation |
| 10 | 결과 및 시연 | Before/after, demo flow, or key output screenshots |
| 11 | 성능 평가 | Metrics table or chart placeholder |
| 12 | 결론 및 향후 계획 | What was achieved + 3–5 future improvements |
| 13 | 참고 문헌 | Numbered references (APA/IEEE format) |

---

## Variant: Machine Learning / AI Project

Replace or add:

| Change | Reason |
|---|---|
| Add **데이터셋 소개** after 연구 배경 | Dataset source, size, class distribution |
| Add **모델 설계** after 시스템 설계 | Model architecture (layers, hyperparameters) |
| Rename 성능 평가 → **실험 및 평가** | Accuracy, F1, confusion matrix, ablation study |
| Remove 핵심 기능 (optional) | ML projects are often research-oriented; merge into 구현 내용 |

Suggested count: 14 content slides (within limit).

---

## Variant: Mobile App / Web Service

Replace or add:

| Change | Reason |
|---|---|
| Add **사용자 시나리오 / 유스케이스** after 프로젝트 개요 | Show the user journey |
| Add **UI/UX 디자인** after 핵심 기능 | Key screens walkthrough |
| Rename 성능 평가 → **사용성 평가** | User testing results, usability metrics |

---

## Variant: Hardware / Embedded System

Replace or add:

| Change | Reason |
|---|---|
| Add **하드웨어 구성** after 시스템 설계 | Circuit diagram, component list, BOM |
| Add **펌웨어 / 소프트웨어 구조** | MCU code structure, communication protocol |
| Rename 성능 평가 → **테스트 및 검증** | Unit tests, field tests, power consumption |

---

## Variant: Research / Thesis Project

Replace or add:

| Change | Reason |
|---|---|
| Rename 연구 배경 → **연구 동기 및 목표** | More formal academic framing |
| Add **연구 방법론** | Research design (qualitative/quantitative, experimental setup) |
| Add **연구 결과 분석** | Statistical analysis, charts, hypothesis testing |
| Rename 결론 → **결론 및 한계점** | Acknowledge limitations — professors appreciate this |

---

## Slide Content Depth Guidelines

| Slide | Target depth | What to avoid |
|---|---|---|
| 표지 | Minimal — just metadata | Decorative clutter |
| 목차 | Titles only | Subtitles or descriptions in TOC |
| 프로젝트 개요 | 3–5 sentences + key numbers | Full paragraphs |
| 연구 배경 | 3–5 bullets + 1 statistic | Starting with "최근 AI가 발전하면서..." (cliché) |
| 관련 연구 | Comparison table preferred | Long literature list without synthesis |
| 시스템 설계 | Diagram >> text | Text-only architecture description |
| 핵심 기능 | Feature cards (name + icon + 1 line) | Paragraph explanations |
| 기술 스택 | Visual grid with brief rationale | Listing every npm package |
| 구현 내용 | Screenshot or short code + annotation | Dumping all source code |
| 결과 및 시연 | Concrete outputs, measurable results | Vague statements like "잘 동작함" |
| 성능 평가 | Table or chart with numbers | Subjective quality claims |
| 결론 | What was achieved + future (two-column) | Rehashing the whole project |
| 참고 문헌 | Formatted list | Bullet points without full citation |

---

## Content Tone Reference

**Good (concise, informative):**
> 기존 방식 대비 처리 속도 **3.2배 향상** (CPU 기준), 메모리 사용량 **40% 절감**

**Avoid (vague, padded):**
> 본 프로젝트를 통해 기존의 방식보다 훨씬 더 빠르고 효율적인 결과를 얻을 수 있었습니다.

---

## Slide Count Quick-Reference

If you have too much content, merge in this priority order:
1. Merge 관련 연구 + 연구 배경 → "배경 및 선행 연구"
2. Merge 핵심 기능 + 구현 내용 → "구현 및 주요 기능"
3. Merge 결과 + 성능 평가 → "결과 및 성능 평가"
4. Drop 참고 문헌 slide (move citations to presenter notes)
