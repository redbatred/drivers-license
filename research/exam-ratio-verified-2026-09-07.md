# Official simulator ratio and coverage correction

Checked 7 September 2026. This supersedes the completeness and dashboard-exclusion conclusions in the earlier audit.

## Verified evidence

- The [official Category B simulator](https://lejedrejtimi.dpshtrr.al/test-category/2) states 40 questions, 40 minutes and a maximum of 4 errors.
- Pages 102 and 103 (one-based PDF pages) of `research/official.pdf`, the January 2026 DPSHTRR questionnaire, contain the explicit test structure. The previous research missed these pages.
- The structure has 25 groups, not the app's 10 broad learning topics: two statements per group 1-15, one per group 16-25.
- Twenty read-only requests to the [public random simulator](https://lejedrejtimi.dpshtrr.al/simulim/test/2) yielded 800 question appearances and 664 distinct official question IDs. All 20 runs matched the 25-group counts below. No authentication, personal information, or test submission was used.
- Counts use the question ID in each public form field, not normalized-text matching. Identical statement text can refer to different figures and different answers.

## Verified broad allocation

| Group | Subject | Official IDs | Questions |
| --- | --- | --- | --- |
| 1 | Danger signs | 1-293 | 2 |
| 2 | Prohibition signs | 294-476 | 2 |
| 3 | Mandatory signs | 477-572 | 2 |
| 4 | Priority signs | 573-656 | 2 |
| 5 | Horizontal markings and obstacles | 657-968 | 2 |
| 6 | Traffic lights and police signals | 969-1088 | 2 |
| 7 | Speed, traffic and level crossings | 1089-1173 | 2 |
| 8 | Safety distance and road/weather conditions | 1174-1245 | 2 |
| 9 | Circulation and manoeuvres | 1246-1473 | 2 |
| 10 | Junction priority examples | 1474-1860 | 2 |
| 11 | Overtaking | 1861-1973 | 2 |
| 12 | Motorways, loads, towing and other rules | 1974-2060 | 2 |
| 13 | Equipment, restraints and helmets | 2061-2124 | 2 |
| 14 | Accident prevention and conduct | 2125-2145 | 2 |
| 15 | Alcohol, drugs, reaction and fatigue | 2195-2221 | 2 |
| 16 | Road/vehicle definitions and vulnerable users | 2246-2435 | 1 |
| 17 | Information signs | 2436-2837 | 1 |
| 18 | Supplementary and temporary signs | 2838-2937 | 1 |
| 19 | Supplementary panels | 2938-3073 | 1 |
| 20 | Stopping, parking and moving off | 3074-3209 | 1 |
| 21 | Lights, acoustic devices and dashboard symbols | 3210-3322 | 1 |
| 22 | Licence and vehicle documents, sanctions | 3323-3444 | 1 |
| 23 | Liability and insurance | 3445-3477 | 1 |
| 24 | Consumption and environment | 3478-3523 | 1 |
| 25 | Vehicle components and maintenance | 3524-3665 | 1 |

The PDF subdivides many two-question groups into one-per-subrange rows. The public simulator does not consistently follow those narrower splits: e.g. slot 1 sometimes has an ID above 157. Do not claim that its fine-grained selection is identical to the PDF, or that the testing-office software was inspected.

## Important coverage gap

The local JSON contains 1-2699, and the statement section of the available 124-page PDF stops at 2699 before its structure table. But that same table specifies ranges through 3665. The simulator actively draws those later IDs: 171 of the 800 sampled appearances were above 2699. Sample 1 includes ID 3222 with image 699, a dashboard symbol.

Therefore, the previous audit established only coverage of the extracted statement section, NOT completeness for the actual official simulator. The claim that dashboard symbols cannot appear is contradicted by direct evidence.

The alternate composed-Unicode PDF URL indexed with question 3665 returns 404; the decomposed-Unicode URL serves the 124-page version. The current questionnaire-list webpage returned a verification interstitial. No unverified answer keys have been added to production.

## Application status

- Learning rounds: 10 questions with explanations, reflection, summary and same-round mistake retries.
- Local simulator: 40 questions, 40-minute automatic submission, pass at 36 correct, no explanations before submission. Question selection remains an approximation over the imported bank.
- Visible notices explain missing coverage and link to the official simulator. Dashboard wording no longer claims exclusion from the official exam.
- Full replica remains incomplete: obtain and verify statements, official answers and figures for 2700-3665; then implement the verified group allocation. Do not fill absent groups with unrelated questions and call that exact.

Reproducible read-only sampling script: `research/sample-official-simulator.mjs`. Evidence IDs and image paths: `research/official-simulator-samples.json`.
