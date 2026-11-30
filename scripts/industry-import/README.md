# Industry document importer

Converts A2000 discovery-assessment documents (the printable `.pdf` or the `.docx` versions) into
questionnaire files in `src/lib/data/<id>-seed.ts`. This is how the 12 industries added in
November 2026 and the 32 added in December 2026 were brought in. It runs once per new document; the app does not use these scripts.

Requirements: Python 3 and Ghostscript (`brew install ghostscript`).

```bash
W=/tmp/industry-import; mkdir -p $W/txt $W/json
python3 -I scripts/industry-import/parse.py ~/Downloads/industrys $W/txt $W/json   # documents -> JSON
python3 -I scripts/industry-import/check.py $W/json                                 # flags anything odd
python3 -I scripts/industry-import/show.py  $W/json/<file>.json                     # read one back
python3 -I scripts/industry-import/gen.py   $W/json src/lib/data                     # JSON -> seed files
```

Then, for each new industry:

1. Add a row to `IND` in `gen.py` before generating (file prefix, route id, constant, key prefix).
2. Add its id to `INDUSTRY_IDS` in `src/lib/validation.ts`.
3. Add its entry (name, icon, case code, standalone keys) to `INDUSTRIES` in `src/lib/data/industries.ts`.
4. Create `src/app/<id>/page.tsx` (copy any existing industry page and change the id).
5. Run `npx tsc --noEmit` and `npm run build`, then check the form, the submitted PDF and the printable PDF.
   `npx tsx --tsconfig tsconfig.json scripts/check-printable-pdfs.ts` builds every printable PDF and reports
   overlapping text, text past the margins or into the header/footer, and text drawn over the section banners.

What the converter understands: sections, "Typically answered by", select-one / select-all /
choose-up-to-two lists (with "Other"), "rank your top three", "how is work recorded" grids,
1-5 rating grids, per-row performance indicators, and free-text questions. The combined
"name, contact person" and "email, phone, locations" questions in Section 1 are split into
separate fields because the dashboard and emails need them individually.

Two document layouts are understood, and the right one is picked automatically:

- **Sectioned** ("Section 1 – Company Profile", questions numbered 1.1, 1.2 …, "Typically answered by").
- **Continuous** ("AI REQUIREMENT GATHERING QUESTIONNAIRE", questions numbered 1 … 72 straight through,
  section headings numbered or not). Questions are renumbered per section (1.1, 1.2 … 2.1 …) to match the
  rest of the app. These documents rarely say "select one" or "select all", so the parser decides from the
  wording: "best describes", "how many", ranges and frequencies become choose-one; "which …" / "what are …"
  become choose-any; "top three" becomes a ranking (with "Other" allowed); "select up to three" sets a limit.
  A writing line left under a tick-list becomes a separate optional free-text question. Section 1 gets the
  standard organisation name, contact person, email and phone fields, and the last section gets the sign-off
  line with the document's declaration. "Typically answered by" is inferred from the section title.

Every industry automatically gets the standard AI-readiness questions from
`src/lib/data/standard-questions.ts` (current AI tools, official vs unofficial use, AI policy, AI skills by
role, champions, staff sentiment, repetitive hours, previous initiatives, data that must never leave).
They are appended to the industry's "AI Readiness" section, and any the document already asks are skipped.

Always read `check.py` output and skim `show.py` output before generating: a new document layout
may need a small parser change.
