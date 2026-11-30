/**
 * Layout check for the printable PDFs of every industry (no output files are written).
 * Run: npx tsx --tsconfig tsconfig.json scripts/check-printable-pdfs.ts   - should end with "TOTAL issues: 0".
 */
import { jsPDF } from "jspdf";
import { INDUSTRIES } from "@/lib/data/industries";
import { generateBlankQuestionnairePdf } from "@/lib/services/blank-pdf";

type T = { p: number; x0: number; x1: number; y0: number; y1: number; s: string; size: number; color: string };
type R = { p: number; x0: number; x1: number; y0: number; y1: number; fill: string };
let texts: T[] = [], rects: R[] = [], shapes: { p: number; y: number; kind: string }[] = [];
let phase = "body";
(jsPDF as any).API.events.push(["initialized", function (this: any) {
  const doc = this;
  const page = () => doc.getCurrentPageInfo().pageNumber;
  const oText = doc.text.bind(doc), oRect = doc.rect.bind(doc), oLine = doc.line.bind(doc), oCircle = doc.circle.bind(doc), oSetPage = doc.setPage.bind(doc);
  doc.setPage = (...a: any[]) => { phase = "chrome"; return oSetPage(...a); };
  doc.text = (s: any, x: number, y: number, opt?: any) => {
    const arr = Array.isArray(s) ? s : [s];
    const size = doc.getFontSize();
    const mm = size * 0.3528;
    arr.forEach((line: string, i: number) => {
      const w = doc.getTextWidth(line);
      let x0 = x;
      if (opt?.align === "right") x0 = x - w; else if (opt?.align === "center") x0 = x - w / 2;
      const yy = y + i * mm * 1.15;
      if (phase === "body") texts.push({ p: page(), x0, x1: x0 + w, y0: yy - mm * 0.72, y1: yy + mm * 0.21, s: line, size, color: doc.getTextColor() });
    });
    return oText(s, x, y, opt);
  };
  doc.rect = (x: number, y: number, w: number, h: number, st?: string) => {
    if (phase === "body" && st === "F") rects.push({ p: page(), x0: x, x1: x + w, y0: y, y1: y + h, fill: doc.getFillColor() });
    return oRect(x, y, w, h, st);
  };
  doc.line = (x1: number, y1: number, x2: number, y2: number, st?: any) => { if (phase === "body") shapes.push({ p: page(), y: Math.max(y1, y2), kind: "line" }); return oLine(x1, y1, x2, y2, st); };
  doc.circle = (x: number, y: number, r: number, st?: any) => { if (phase === "body") shapes.push({ p: page(), y: y + r, kind: "circle" }); return oCircle(x, y, r, st); };
}]);

const PAGE_W = 210, M = 18, TOP_LIMIT = 19.5, BOTTOM_LIMIT = 297 - 14;
const light = (c: string) => { const h = c.replace("#", ""); if (h.length < 6) return false; const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); return r * 0.3 + g * 0.59 + b * 0.11 > 200; };
const dark = (c: string) => { const h = c.replace("#", ""); if (h.length < 6) return false; const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); return r * 0.3 + g * 0.59 + b * 0.11 < 110; };
let grand = 0;
for (const ind of INDUSTRIES) {
  texts = []; rects = []; shapes = []; phase = "body";
  const { doc } = generateBlankQuestionnairePdf({ industryTitle: ind.assessmentTitle, caseCode: ind.caseCode, sections: ind.sections, preparedFor: "Sample Organisation Pvt Ltd" });
  const issues: string[] = [];
  for (const t of texts) {
    if (t.x1 > PAGE_W - M + 0.6) issues.push(`p${t.p} past right margin by ${(t.x1 - PAGE_W + M).toFixed(1)}mm: "${t.s.slice(0, 60)}"`);
    if (t.y1 > BOTTOM_LIMIT) issues.push(`p${t.p} into footer (y=${t.y1.toFixed(1)}): "${t.s.slice(0, 60)}"`);
    if (t.p > 1 && t.y0 < TOP_LIMIT) issues.push(`p${t.p} into header (y=${t.y0.toFixed(1)}): "${t.s.slice(0, 60)}"`);
    for (const r of rects) if (r.p === t.p && dark(r.fill) && !light(t.color) && t.x0 < r.x1 && t.x1 > r.x0 && t.y0 < r.y1 - 0.3 && t.y1 > r.y0 + 0.3)
      issues.push(`p${t.p} dark text on dark banner: "${t.s.slice(0, 60)}"`);
  }
  for (const s of shapes) if (s.y > BOTTOM_LIMIT) issues.push(`p${s.p} ${s.kind} into footer (y=${s.y.toFixed(1)})`);
  const byPage = new Map<number, T[]>();
  texts.forEach((t) => byPage.set(t.p, [...(byPage.get(t.p) ?? []), t]));
  for (const list of byPage.values())
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
      const a = list[i], b = list[j];
      const ox = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), oy = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0);
      if (ox > 0.4 && oy > 0.4) issues.push(`p${a.p} text overlap: "${a.s.slice(0, 40)}" / "${b.s.slice(0, 40)}"`);
    }
  grand += issues.length;
  console.log(`${ind.id.padEnd(34)} pages ${String(doc.getNumberOfPages()).padStart(3)}  issues ${issues.length}`);
  [...new Set(issues)].slice(0, 6).forEach((i) => console.log("     " + i));
}
console.log("TOTAL issues:", grand);
