# Completeness Audit — DPSHTRR Theory Question Bank (Category A1/A2/B1/B)

> CORRECTION, 2026-09-07: Complete only against the PDF's truncated statement section, not the official simulator. Its structure table reaches 3665, and live tests contain questions beyond 2699, including dashboard symbols. See `exam-ratio-verified-2026-09-07.md`. Do not use this historical audit as a completeness guarantee.

**Date:** 2026-08-28
**Our bank:** `src/data/questions.json`
**Official source:** DPSHTRR PDF "Pyetësor për kontrollin e njohurive teorike të kandidatëve për lejedrejtimi të kategorive A1, A2, B1, B"

## Result: COMPLETE — 0 questions missing

| Metric | Official PDF | Our bank |
|---|---:|---:|
| Total questions | **2699** | **2699** |
| Unique normalized statements | 2542 | 2542 |
| Rows with no figure | 824 | 824 |
| Answer = Saktë (true) | 1482 | 1482 |
| Answer = Gabim (false) | 1217 | 1217 |

- **Matched (exact normalized text):** 2696 / 2699
- **Matched (high-confidence fuzzy ≥0.93):** 3 / 2699
- **Truly missing (no match in our bank):** **0**
- `audit-missing.json` = `[]` (nothing to merge)

## Source / version

- The exact URL in the task returns HTTP 404. The file is still live, but only under
  the **Unicode NFD (decomposed)** form of the filename (`Pyete%CC%88sor…` = `e` + combining
  diaeresis, not the precomposed `ë`). Working URL:
  `https://www.dpshtrr.al/sites/default/files/downloads/dokumente/Pyete%CC%88sor%20pe%CC%88r%20kontrollin%20e%20njohurive%20teorike%20te%CC%88%20kandidate%CC%88ve%20pe%CC%88r%20lejedrejtimi%20te%CC%88%20kategorive%20A1,%20A2,%20B1,%20B.pdf`
- Downloaded: 7,601,124 bytes, 124 pages (matches the ~7.6 MB / ~124 pages expectation).
- Version printed on cover page: **"(Perditësuar në muajin Janar 2026)"** — still **January 2026**.
  Not newer than expected. (PDF internal creation/mod date: 2026-02-09, macOS Quartz.)

## Method

1. Downloaded the official PDF; extracted text with PyMuPDF.
2. Parsed the 4-column table (Nr. | Pyetja | Figura | Përgjigja) using the answer token
   (`Saktë`/`Gabim`) as the row anchor; joined statements that wrap across lines.
   - Removed 167 standalone **page-number footers** (a lone integer between rows that would
     otherwise be mis-read as a question number).
   - Merged 16 **wrapped question numbers** (a Nr that the PDF laid out on its own line,
     separated from its statement).
   - **Parse integrity:** extracted Nr values form a perfect, gap-free, duplicate-free
     sequence **1…2699** — a strong signal the parse is faithful.
3. Normalized both sides before matching: strip leading number groups
   (`^\d+(\s+\d+)*\s+`), strip diacritics (ë→e, ç→c…), lowercase, drop punctuation,
   collapse whitespace.
4. Matched official → ours by normalized text (exact, then fuzzy ≥0.93 to avoid false negatives).

## Cross-validation (independent of text matching)

For the 2593 rows whose Nr aligns between the two datasets **and** whose text matches:
**figure agreement = 2593/2593 (0 mismatches)**, **answer agreement = 2593/2593 (0 mismatches)**.
Combined with the identical aggregate counts above, our bank is a faithful, complete copy
of the official Jan-2026 questionnaire.

## The 3 fuzzy (non-exact) matches — genuine, not discrepancies

In all three, the **official PDF's own text layer is truncated mid-sentence**; our bank holds
the fuller/correct text. These are the same questions, not missing ones.

| Off. Nr | Official PDF text (as extracted) | Our bank text |
|---:|---|---|
| 283 | "…uljen e avionëve. **Ndryshe…**" (trailing ellipsis in PDF) | "…uljen e avionëve." |
| 1415 | "…japim përparësi nga e majta dhe nga e" *(cut; PDF drops "djathta.")* | "…nga e majta dhe nga e **djathta.**" |
| 2057 | "…ose sinjalin e lëvizshëm të" *(cut; PDF drops "rrezikut.")* | "…sinjalin e lëvizshëm të **rrezikut.**" |

## Our-side notes (not errors)

- **Extras:** 3 rows whose normalized text isn't an exact match in the official set — these are
  exactly the 3 fuzzy pairs above (our text is the fuller version). No spurious/foreign questions.
- **Duplicate statements:** 87 normalized statements repeat (covering 244 rows) in our bank —
  but the official PDF has the **same 87 repeated statements**. These are legitimate: the same
  wording is reused across different figures. Not duplication errors.
- **Null-nr rows:** 103 of our rows have `nr: null` with stray leading numbers in the text
  (as noted in the task). These were normalized away and still matched by text; none are missing.

## Parsing caveats / uncertainty

- 0 rows failed to parse. The 1…2699 gap-free Nr sequence, plus 100% figure/answer agreement
  on 2593 cross-checked rows, plus identical aggregate counts, bound parsing uncertainty to
  effectively nil for the completeness question.
- The only text-fidelity imperfections found are **in the official PDF itself** (3 truncated
  statements), and our bank is unaffected (it carries the complete text).

## Files produced

- `research/official.pdf` — the downloaded official questionnaire (Jan 2026).
- `research/official_parsed.json` — all 2699 parsed official rows `{nr,text,figure,answer}`.
- `research/audit-missing.json` — `[]` (nothing missing).
- `research/parse_official.py`, `research/audit.py` — reproducible scripts.
