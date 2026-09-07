# Albanian Category-B Theory Exam — Structure & Dashboard-Symbol Question Audit

> CORRECTION, 2026-09-07: The exact 25-group allocation IS in PDF pages 102-103, and the official simulator DOES contain dashboard symbols and question IDs beyond our imported 2699. See `exam-ratio-verified-2026-09-07.md`. The contrary conclusions below are superseded historical research.

**Compiled:** 2026-09-03 · Focus: **Kategoria B**, official authority **DPSHTRR**
(Drejtoria e Përgjithshme e Shërbimeve të Transportit Rrugor).
Current official question bank verified = **Pyetësor, "Perditësuar në muajin Janar 2026", 2699 questions**
(same file audited in `research/audit-report.md`; our `src/data/questions.json` is a faithful copy).

> **Confidence flags:** `[HIGH]` = confirmed on an official DPSHTRR page/PDF or by direct
> analysis of the official question bank. `[MED]` = consistent across reputable secondary
> sources but not seen verbatim in a primary DPSHTRR regulation. `[LOW/UNVERIFIED]` = plausible
> but not documented; do not rely on without checking.

---

## CLAIM 1 — Exam composition: STRATIFIED, not a flat random draw

### Headline numbers `[HIGH]`
| Item | Value | Source |
|---|---|---|
| Questions | **40**, independent true/false (*Saktë / Gabim*) | official simulator page `test-category/2` |
| Time | **40 minutes** | official simulator page |
| Max errors to pass | **4** (5+ = fail; i.e. ≥36/40) | official simulator page + DPSHTRR category-B page |
| Delivery | Computerised, on-screen, Albanian | DPSHTRR |
| Fee | 1,000 Lekë | official simulator page |

> **Discrepancy to be aware of:** the reform news article on businessmag.al says "40 questions,
> **3 errors**." The **official DPSHTRR simulator page states 4 errors** and is authoritative for the
> current exam. Go with **4**. (The "3" likely reflects an interim reform draft.) `[HIGH for 4]`

### Is it stratified (fixed number per theme)? — YES `[HIGH on the rule]`
The exam is **assembled thematically to cover all themes**, NOT drawn uniformly at random from the
2699-question pool. The official composition rule (from the Ministry regulation published in the
*Fletorja Zyrtare* / Official Gazette, the "revised theory test") is quoted repeatedly, verbatim:

> **"40 pyetje të pavarura, dy pyetje për çdo temë të rëndësishme dhe një pyetje për çdo temë tjetër,
> që bien në mënyrë rastësore."**
> (*40 independent questions — two questions for each important theme and one for each other theme,
> falling at random.*)

So: every theme is represented; "important" themes contribute **2** questions each and the remaining
themes **1** each; within each theme the specific questions are random. This is the Italian-derived
"scheda covering all argomenti" model, adapted to 40 true/false items. It is **NOT** a flat random 40.

### The official themes (temat) `[HIGH — from the DPSHTRR theory manual]`
Source: **"Programi i Përgatitjes Teorike për Lejet e Drejtimit të kategorive A1, A2, A, B1, B dhe BE"**
(DPSHTRR, Tiranë 2022) — table of contents (PËRMBAJTJA). Ten major themes:

1. **Tema 1 — Parime të përgjithshme** (general principles; vulnerable users, road/vehicle definitions, speed limits)
2. **Tema 2 — Sinjalet Rrugore** (road signs: vertical/danger/prohibition/obligation/priority, horizontal, light signals & traffic police, information signs, worksite signs, supplementary panels)
3. **Tema 3 — Rreziku në trafik dhe rregullat e qarkullimit të mjeteve** (danger in traffic; basic manoeuvres; correct road behaviour)
4. **Tema 4 — Sjellja në rrugë dhe rregullat e përparësisë në kryqëzime** (position on carriageway; priority/right-of-way at intersections — worked examples)
5. **Tema 5 — Rregulla të tjera në qarkullim** (occupying the carriageway & signalling a stopped vehicle; carrying passengers/goods; panels on vehicles; towing broken-down vehicles)
6. **Tema 6 — Distanca e sigurisë dhe faktorët e tjerë të rrezikut** (safety/braking distance; bad weather; vehicle size; blind spots)
7. **Tema 7 — Faktorët që ndikojnë në sigurinë gjatë drejtimit** (alcohol, drugs, distraction, fatigue, aggression, seatbelt & passive safety, **first aid**)
8. **Tema 8 — Kufizimi i konsumit të karburantit dhe respektimi i mjedisit** (fuel economy; air & noise pollution)
9. **Tema 9 — Sistemet e pajimit dhe elementët përbërës të mjetit** (vehicle systems & components: chassis, engine, transmission, steering, brakes, suspension, wheels/tyres, **electrical/electronic systems** — including the *llambat spiune* / dashboard telltales, see Claim 2)
10. **Tema 10 — Dokumentet shoqëruese të mjetit dhe detyrimet ligjore** (licence, vehicle documents, technical inspection, police checks, administrative sanctions, insurance)

### Exact per-theme integer breakdown — NOT publicly published `[LOW/UNVERIFIED]`
No official document was found that lists exactly how many of the 40 map to each named theme, or
which themes are flagged "important" (2) vs "other" (1). "2 per important + 1 per other" cannot be
built from only the 10 major themes (that maxes at 20), so the exam engine almost certainly weights a
**finer list of sub-themes/arguments** (the 1.1/1.2, 2.1–2.6, 10.1–10.9 … subsections). The precise
internal weighting is not documented on any source I could reach. **Bottom line for the app:** a
faithful practice test should be **stratified to touch every theme each run** (heavier on Sinjalet,
priority/kryqëzime, and circulation rules; at least one from environment, vehicle, documents, first
aid), rather than sampling 40 uniformly at random. Treat any specific integer split as an estimate.

---

## CLAIM 2 — Dashboard / in-car warning-light ("spia") picture questions

### Does the CURRENT official exam test them? — NO `[HIGH]`
Direct analysis of the official Jan-2026 bank (2699 questions, `research/official_parsed.json`):

- **Zero** questions contain `spia`, `spiun(e)`, `sinjalizues`, `kruskot`, `bateri`, `instrument`,
  `llamb…`, `komandim/komanda`, or `ftohj` (cooling).
- Only **3 incidental text-only mentions** of "kroskot" (dashboard), none of them a telltale-symbol
  picture question:
  - nr 2098 — airbag can be frontal (in steering wheel and dashboard) or side (text only)
  - nr 2200 / 2202 — a tired driver should NOT dim the dashboard lights (both answer *Gabim*; text only)
- **Figure numbering confirms removal:** the current bank uses figures **1–670** (signs & road scenes)
  plus **900–915** (supplementary panels). The legacy dashboard-symbol series (**figures ~695–725**)
  is **entirely absent** from the current bank.

Conclusion: the current DPSHTRR B exam does **not** test dashboard warning-light/telltale symbols
with picture questions. The **topic is in the syllabus** — the DPSHTRR theory manual (Tema 9) has a
section **"LLAMBAT SPIUNE DHE SIMBOLET E KOMANDAVE"** ("*Ka simbole universale që përdoren tek të
gjitha automjetet për të identifikuar llambat spiune dhe komandat e ndryshme…*") — but it is study
material, not tested via the current questionnaire's picture questions.

### Then why do Albanian test sites show 2–3 such picture questions? — LEGACY / older bank `[HIGH]`
The sites that show them are running the **older, Italian-derived question set** (and often the old
scoring format), not the revised DPSHTRR bank:

- **autoshkollashqiptare.com** uses the **old format: "13 questions / 40 sub-items, pass ≥33/40"**
  (not the current 40-independent / 4-errors format) and includes dashboard items, e.g. Test 17 Q5,
  **figure 714**:
  > *"Simboli në fig. 714: … c) kur llamba treguese në kroskot mbi të cilin është vendosur është e
  > ndezur, tregon se mund të përdorim dritat verbuese ose joverbuese."*
- **patenta-abcd.al** (Autoshkolla Brozi) publishes the full dashboard-symbol series **figures ~695–725**
  as theory material, e.g.:
  > *"Simboli i fig. 705 është i lidhur me një llampë spiune me ngjyrë të kuqe dhe tregon që bateria
  > është në fazën e ngarkimit ose jo."*
- Various apps/YouTube "Test 1" sets (AutoShkolla Online — Albania/Kosovo/Macedonia) reuse the same
  legacy pool, which is why the dashboard questions "almost always" appear there.

Context of the reform: DPSHTRR **revised** the class-B test ("Testi Teorik i rishikuar"), cutting
confusing items (reports: ~1,199 removed from a ~4,864 pool). The published current bank is 2,699 and,
per the figure/term analysis above, dropped the dashboard-symbol picture questions.

### Bottom line for exam prep
- To mirror the **current official exam**: dashboard-symbol picture questions are **not required and
  not present** — omitting them keeps the bank faithful. `[HIGH]`
- For **completeness/robustness** (in case a candidate meets an older machine, and because the *manual*
  does cover llambat spiune in Tema 9): you *may* add a small, clearly-labelled optional "extra / older
  syllabus" set of dashboard-symbol items — but do **not** fold them into the "official 2699" bank or
  into a stratified mock of the current exam.

---

## Confidence summary
- Exam is stratified/thematic (all themes covered; 2 per important theme, 1 per other, random): **HIGH**
- 40 q / 40 min / **4** errors: **HIGH** (one secondary source says 3; official says 4)
- Exact integer questions-per-theme mapping: **LOW / not publicly documented**
- Current official exam has **no** dashboard-symbol picture questions: **HIGH**
- Legacy/other Albanian sites do show them, from the older Italian-derived bank: **HIGH**

## Sources
- DPSHTRR official simulator, category A1/A2/B1/B (40 q / 40 min / 4 errors / fee): https://lejedrejtimi.dpshtrr.al/test-category/2
- DPSHTRR — Informacion për Autoshkollat: https://www.dpshtrr.al/leje-drejtimi/informacion-autoshkollat
- DPSHTRR — Materiale Udhëzuese: https://www.dpshtrr.al/leje-drejtimi/materiale-udhezuese
- DPSHTRR — "Testi Teorik i rishikuar (Klasi B)" (revised test): https://www.dpshtrr.al/video/testi-teorik-i-rishikuar-klasi-b-0
- DPSHTRR theory manual "Programi i Përgatitjes Teorike…" (theme list; Tema 9 llambat spiune): https://www.dpshtrr.al/te-reja/botime/programi-i-pergatitjes-teorike-lejet-e-drejtimit-te-kategorive-a1-a2-b1-dhe-b · PDF: https://siguriarrugore.dpshtrr.al/wp-content/uploads/2023/03/Programi-i-Pergatitjes-Teorike-per-Leje-Drejtimet-e-Kategorive-A-A1-A2-B-B1-BE.pdf
- Composition rule ("40 pyetje të pavarura, dy pyetje për çdo temë të rëndësishme…"): https://www.libohovaonline.com/rregullat-e-reja-per-te-marre-patenten/
- Reform (question-pool cut; error count): https://businessmag.al/patenta-shkurtohet-numri-i-pyetjeve-per-testin-teorik/
- Legacy site with dashboard picture question (old 13-q/33-pt format, fig 714): https://autoshkollashqiptare.com/shqiperi/test-17.php
- Legacy dashboard-symbol study series (fig ~695–725, "llampë spiune"): https://patenta-abcd.al/perdorimi-i-dritave/
- Official questionnaire PDF (Jan 2026, 2699 q) — parsed: `research/official.pdf`, `research/official_parsed.json`; audit: `research/audit-report.md`
