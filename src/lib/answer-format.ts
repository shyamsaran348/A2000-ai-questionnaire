import type { QuestionDefinition } from "@/lib/data/hospital-seed";

/** Ordinal labels for ranking questions. */
export const RANK_LABELS = ["1st", "2nd", "3rd", "4th", "5th"];

export const rankCountOf = (q: QuestionDefinition) => Math.min(q.rankCount ?? 3, q.gridRows?.length ?? 3);

interface StoredLike {
  value?: unknown;
  customOther?: string | null;
}

/**
 * Human-readable text for one answer (used by the submitted PDF and the Excel export).
 * Returns "" when there is no answer. Multi-part answers are joined with newlines.
 */
export function formatAnswer(q: QuestionDefinition | undefined, stored: StoredLike | undefined | null): string {
  if (!stored) return "";
  const val = stored.value !== undefined ? stored.value : stored;
  if (val === undefined || val === null || val === "") return "";
  const other = stored.customOther?.trim();
  const withOther = (item: string) => (item === "Other" && other ? `Other: ${other}` : item);

  if (Array.isArray(val)) return val.map((v) => withOther(String(v))).join(", ");

  if (typeof val === "object") {
    const entries = Object.entries(val as Record<string, unknown>);
    if (!entries.length) return "";
    if (q?.type === "table") {
      const cols = q.tableColumns ?? [];
      return entries
        .map(([row, cells]) => {
          const c = (cells && typeof cells === "object" ? cells : {}) as Record<string, unknown>;
          const parts = cols
            .filter((col) => String(c[col.key] ?? "").trim())
            .map((col) => `${col.label}: ${String(c[col.key]).trim()}`);
          return parts.length ? `${row} - ${parts.join("; ")}` : "";
        })
        .filter(Boolean)
        .join("\n");
    }
    if (q?.type === "rank") {
      return entries
        .sort((a, b) => Number(a[1]) - Number(b[1]))
        .map(([row, rank]) => `${RANK_LABELS[Number(rank) - 1] ?? rank}: ${withOther(row)}`)
        .join("\n");
    }
    if (q?.type === "rating_grid") {
      const cols = q.gridColumns?.length ? q.gridColumns : null;
      return entries
        .map(([row, score]) => `${row}: ${cols ? cols[Number(score) - 1] ?? score : `${score}/5`}`)
        .join("\n");
    }
    return entries.map(([row, v]) => `${row}: ${v}`).join("\n");
  }

  return withOther(String(val));
}
