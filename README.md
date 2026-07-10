# OPRA Practice Hub

A polished, dependency-free OPRA exam preparation web app with five complete 120-question practice sets.

## Run locally

```bash
python3 -m http.server 4173
```

Open `http://127.0.0.1:4173/`.

## Public site

GitHub Pages publishes the static app at:

`https://mistazero07.github.io/OPRA-Practice/`

## What is included

- 5 exam sets: Foundation Review, Clinical Integration, Calculations and Pharmacokinetics, Advanced Therapeutics, Final Mock Examination.
- 600 generated, structurally validated questions.
- Each set follows the OPRA blueprint distribution:
  - Biomedical Sciences: 24
  - Medicinal Chemistry and Biopharmaceutics: 12
  - Pharmacokinetics and Pharmacodynamics: 12
  - Pharmacology and Toxicology: 18
  - Therapeutics and Patient Care: 54
- Practice Mode with immediate feedback, explanations, calculation steps, notes, bookmarks, flags, and progress.
- Exam Mode with a 150-minute timer, question navigator, flags, deferred results, and auto-submit on timeout.
- Dashboard metrics, set cards, subject practice, results breakdowns, and mistake review filters.

## Supabase

`supabase-schema.sql` contains the production tables and RLS policies for authenticated user profiles, progress, attempts, notes, flags, bookmarks, and answers.

To connect a hosted Supabase project from the browser, load `@supabase/supabase-js` before `app.js` and expose:

```js
window.OPRA_SUPABASE_URL = "https://your-project.supabase.co";
window.OPRA_SUPABASE_KEY = "your-publishable-or-anon-key";
```

The app automatically falls back to `localStorage` when Supabase credentials are not configured.
