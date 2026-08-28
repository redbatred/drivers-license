# Teoria — Autoshkolla Shqip (Kategoria B)

Aplikacion për të mësuar teorinë dhe për t'u përgatitur për provimin teorik të lejes së
drejtimit në Shqipëri, kategoria B. Sinjalet, rregullat, truket për t'i mbajtur mend dhe
testet me pyetjet zyrtare.

## Çfarë përmban

- **Mëso** — teoria e ndarë në 10 temat zyrtare të provimit.
- **Sinjalet** — të gjitha sinjalet me kuptimin e tyre, plus mësim me karta.
- **Truket** — mënyra të thjeshta për t'i mbajtur mend numrat dhe rregullat.
- **Teste** — kuize sipas temës dhe simulim provimi (40 pyetje, 40 minuta, deri 4 gabime).
- **Progresi** — ndjekja e ecurisë, rezultatet e provimeve dhe saktësia sipas temës.

## Teknologjia

Vite, React, TypeScript, Tailwind CSS, Framer Motion, Zustand.

## Si ta nisësh

```bash
npm install
npm run dev
```

Ndërtimi për prodhim: `npm run build`, pastaj `npm run preview`.

## Të dhënat dhe saktësia

Përmbajtja bazohet në Kodin Rrugor (Ligji nr. 8378, i ndryshuar) dhe materialet e DPSHTRR.
Banka e pyetjeve (`src/data/questions.json`) është nxjerrë nga pyetësori zyrtar i DPSHTRR
(përditësuar Janar 2026). Disa fakte të pasigurta janë shënuar në aplikacion me shënime
verifikimi.

Imazhet e sinjaleve në `public/signs/` vijnë nga Wikimedia Commons (Public Domain dhe
CC BY-SA); atribuimi për skedarët CC BY-SA ndodhet te `public/signs/credits.json`.

> **Kujdes për publikim:** figurat në `public/figures/` dhe teksti i pyetjeve i përkasin
> DPSHTRR. Për përdorim personal e studimi janë në rregull. Para një publikimi publik,
> zëvendëso figurat me versionet e lira (public domain) dhe riformulo tekstet zyrtare.
