# Industry document importer

Converts A2000 discovery-assessment documents (the printable `.pdf` or the `.docx` versions) into
questionnaire files in `src/lib/data/<id>-seed.ts`. This is how the 12 industries added in
November 2026 were brought in. It runs once per new document; the app does not use these scripts.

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

What the converter understands: sections, "Typically answered by", select-one / select-all /
choose-up-to-two lists (with "Other"), "rank your top three", "how is work recorded" grids,
1-5 rating grids, per-row performance indicators, and free-text questions. The combined
"name, contact person" and "email, phone, locations" questions in Section 1 are split into
separate fields because the dashboard and emails need them individually.

Always read `check.py` output and skim `show.py` output before generating: a new document layout
may need a small parser change.
