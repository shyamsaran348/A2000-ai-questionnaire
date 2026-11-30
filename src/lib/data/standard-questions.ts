import type { PlaybookDomain, QuestionDefinition, SectionDefinition } from "./hospital-seed";

/**
 * Standard questions asked in every industry questionnaire, plus playbook-domain tagging.
 *
 * These cover what the AI Enablement Playbook (Sections 07 and 08) and the AI Opportunity Portal PRD
 * (FR1 intake: volume, handling time, existing tools/licences, data sensitivity) need regardless of
 * industry. Each block is appended to the end of a target section, so existing question numbers and
 * saved answers are unaffected. A question is skipped when the industry already asks the same thing
 * (`skipIf` is tested against that industry's question labels). All are optional. Keys are the same in
 * every industry; answers are stored per customer, so this is safe.
 */

type Item = { q: QuestionDefinition; skipIf?: RegExp };
type Block = { section: RegExp; items: Item[] };

const YES_NO = ["Yes", "No", "Not sure"];

// ---------------------------------------------------------------------------
// Group 1 - Process baseline (Business Priorities section)
// ---------------------------------------------------------------------------
const PRIORITIES: Item[] = [
  {
    q: {
      key: "bl_process_baseline",
      label: "Which processes take your team the most time? List up to three.",
      type: "table",
      domain: "C",
      helpText:
        "Estimates are fine. The volume and the time per item let us measure improvement later. Leave unused rows blank.",
      tableRows: ["Process 1", "Process 2", "Process 3"],
      tableColumns: [
        { key: "task", label: "Process or task", type: "text", placeholder: "e.g. Entering supplier invoices" },
        { key: "per_month", label: "How many per month", type: "number", placeholder: "e.g. 1200" },
        { key: "minutes_each", label: "Minutes per item", type: "number", placeholder: "e.g. 8" },
        { key: "people", label: "People involved", type: "number", placeholder: "e.g. 3" },
        { key: "system", label: "Main system used", type: "text", placeholder: "e.g. Tally and Excel" },
        { key: "corrections", label: "How often it needs correcting", type: "select", options: ["Rarely", "Sometimes", "Often", "Not sure"] },
      ],
    },
  },
];

// ---------------------------------------------------------------------------
// Group 2 - What the client already owns (Technology section)
// ---------------------------------------------------------------------------
const TECHNOLOGY: Item[] = [
  {
    q: {
      key: "est_core_software",
      label: "Which business software do you use today? Give the product name and edition.",
      type: "table",
      domain: "D",
      helpText:
        "Leave rows blank if not used. We build on what you already have before suggesting anything new.",
      tableRows: ["Accounting / ERP", "CRM / sales", "HR / payroll", "Email & documents", "Industry-specific system", "Other"],
      tableColumns: [
        { key: "product", label: "Product and edition", type: "text", placeholder: "e.g. Zoho CRM Plus" },
        { key: "users", label: "Approx. users", type: "number", placeholder: "e.g. 25" },
        { key: "ai_features", label: "Includes AI features you use or pay for?", type: "select", options: YES_NO },
        { key: "api", label: "Can it connect to other software (API)?", type: "select", options: YES_NO },
      ],
    },
  },
  {
    q: {
      key: "est_systems_support",
      label: "Who supports and maintains these systems?",
      type: "checkbox",
      domain: "D",
      options: ["Internal IT team", "The software vendor", "An outside IT partner", "Department staff themselves", "No one in particular", "Other"],
    },
    skipIf: /who (manages|supports|maintains).{0,40}(IT|systems|data)/i,
  },
  {
    q: {
      key: "est_sign_in",
      label: "How do staff sign in to company systems?",
      type: "radio",
      domain: "D",
      options: ["One company login (e.g. a Microsoft or Google account)", "A separate login for each system", "A mix of both", "Not sure"],
    },
    skipIf: /single sign|sign[- ]in to|identity provider/i,
  },
];

// ---------------------------------------------------------------------------
// AI readiness (added earlier) + Group 3 - Data constraints (AI Readiness section)
// ---------------------------------------------------------------------------
const READINESS: Item[] = [
  {
    q: {
      key: "air_ai_tool_types",
      label: "Which kinds of AI tools are staff using today?",
      type: "checkbox",
      domain: "F",
      options: [
        "General AI assistants / chatbots",
        "AI features inside software we already use",
        "Industry-specific AI software",
        "AI built or customised for us",
        "No AI tools in use yet",
        "Not sure",
        "Other",
      ],
    },
    skipIf: /using AI tools|which AI tools|\bAI tools.{0,20}(in use|used)/i,
  },
  {
    q: {
      key: "air_ai_use_managed",
      label: "How is that AI use managed?",
      type: "radio",
      domain: "F",
      options: [
        "Approved and provided by the organisation",
        "A mix of approved and personal tools",
        "Mostly personal or unapproved accounts",
        "No AI use yet",
        "Not sure",
      ],
    },
  },
  {
    q: {
      key: "air_ai_policy",
      label: "Do you have a written AI usage policy or an approved-tool list?",
      type: "radio",
      domain: "G",
      options: [
        "Yes - a written policy and an approved-tool list",
        "A written policy only",
        "Informal guidance only",
        "No, not yet",
        "Not sure",
      ],
    },
    skipIf: /rules govern AI\b|\bAI\b.{0,20}polic|approved.{0,20}tool/i,
  },
  {
    q: {
      key: "air_ai_skill_levels",
      label: "How would you rate current AI skills in each group?",
      type: "indicators",
      domain: "B",
      helpText: "Select one per row. Skip any group that does not apply.",
      indicatorRows: [
        "Leadership",
        "Managers / team leads",
        "Operational / frontline staff",
        "Back-office / administration staff",
        "IT / technical staff",
      ].map((label) => ({ label, options: ["Low", "Basic", "Confident", "Advanced"] })),
    },
  },
  {
    q: {
      key: "air_ai_champions",
      label: "Are there people who already champion AI or help colleagues use it?",
      type: "radio",
      domain: "B",
      options: [
        "Yes, in several departments",
        "Yes, one or two individuals",
        "Not yet, but people are interested",
        "No",
        "Not sure",
      ],
    },
  },
  {
    q: {
      key: "air_staff_sentiment",
      label: "How do staff generally feel about using AI at work?",
      type: "checkbox",
      domain: "B",
      options: [
        "Enthusiastic",
        "Curious but cautious",
        "Concerned about job security",
        "Concerned about accuracy or mistakes",
        "Unsure how it applies to their work",
        "Mixed across teams",
        "Not sure",
      ],
    },
  },
  {
    q: {
      key: "air_repetitive_hours_week",
      label:
        "Approximately how many staff hours per week go into repetitive manual work such as data entry, reporting, document handling and follow-ups?",
      type: "radio",
      domain: "C",
      options: ["Under 10 hours", "10–40 hours", "41–100 hours", "101–250 hours", "More than 250 hours", "Not sure"],
    },
    skipIf: /hours?.{0,30}(week|month|spent)|how much (staff )?time|time.{0,20}spent|per week/i,
  },
  {
    q: {
      key: "air_previous_ai_initiatives",
      label: "What AI or automation initiatives have been tried before, and what happened?",
      type: "textarea",
      domain: "F",
      helpText: 'Include anything that was trialled and stopped, and why. Write "None" if nothing has been tried.',
    },
  },
  {
    q: {
      key: "air_data_never_leave",
      label: "Which data must never leave your organisation under any circumstances?",
      type: "textarea",
      domain: "G",
      helpText:
        "For example customer personal data, pricing, designs or formulas. Describe the type of data only - please do not include the data itself.",
    },
  },
  {
    q: {
      key: "dat_sensitivity",
      label: "What is the most sensitive type of data an AI solution would need to use?",
      type: "radio",
      domain: "E",
      options: [
        "Public information",
        "Internal business information",
        "Confidential commercial information (pricing, designs, formulas)",
        "Personal data of customers or staff",
        "Regulated data (health, financial, government)",
        "Not sure",
      ],
    },
  },
  {
    q: {
      key: "dat_residency",
      label: "Must your data stay within a particular country?",
      type: "radio",
      domain: "G",
      options: ["Yes - within India", "Yes - another country", "Preferred, but not required", "No requirement", "Not sure"],
    },
    skipIf: /residen/i,
  },
  {
    q: {
      key: "dat_ai_processing",
      label: "Where may AI services process your business data?",
      type: "radio",
      domain: "G",
      options: [
        "Approved cloud services",
        "Cloud services, with anonymised data only",
        "Only on our own servers or private cloud",
        "Not allowed yet",
        "Not decided",
      ],
    },
    skipIf: /(AI|automation).{0,60}(permitted|allowed) to operate|where would.{0,40}(AI|automation)/i,
  },
];

const BLOCKS: Block[] = [
  { section: /Priorit/i, items: PRIORITIES },
  { section: /Technology/i, items: TECHNOLOGY },
  { section: /AI Readiness/i, items: READINESS },
];

/** Playbook domain of a section, from its title. */
function sectionDomain(title: string): PlaybookDomain {
  const t = title.toLowerCase();
  if (/profile|priorit/.test(t)) return "A";
  if (/ai readiness|expectation/.test(t)) return "F";
  if (/additional notes|sign-off/.test(t)) return "H";
  if (/technology|data/.test(t)) return "D";
  if (/security|governance|compliance|regulat|risk/.test(t)) return "G";
  return "C";
}

/** Playbook domain of a question that differs from its section's, from its wording. */
function questionDomain(q: QuestionDefinition): PlaybookDomain | undefined {
  const l = q.label.toLowerCase();
  if (/budget|measurable|success|six months|6 months|12 months|timeline|timeframe|begin|outcome/.test(l)) return "H";
  if (/privacy|confidential|regulat|residen|policy|security|approve/.test(l)) return "G";
  return undefined;
}

/** Returns new sections with the standard questions added and every question tagged with a playbook domain. */
export function withStandardQuestions(sections: SectionDefinition[]): SectionDefinition[] {
  const labels = sections.flatMap((s) => s.questions.map((q) => q.label));
  const keys = new Set(sections.flatMap((s) => s.questions.map((q) => q.key)));
  const targetFor = (re: RegExp) => {
    const i = sections.findIndex((s) => re.test(s.title));
    // Fall back to the AI Readiness section, which every industry has.
    return i >= 0 ? i : sections.findIndex((s) => /AI Readiness/i.test(s.title));
  };
  const additions = new Map<number, QuestionDefinition[]>();
  for (const block of BLOCKS) {
    const target = targetFor(block.section);
    if (target < 0) throw new Error("No section found for a standard question block");
    const extra = block.items
      .filter(({ q, skipIf }) => !keys.has(q.key) && !(skipIf && labels.some((l) => skipIf.test(l))))
      .map(({ q }) => q);
    additions.set(target, [...(additions.get(target) ?? []), ...extra]);
  }
  return sections.map((s, i) => {
    const domain = sectionDomain(s.title);
    const questions = [...s.questions, ...(additions.get(i) ?? [])].map((q) =>
      q.domain ? q : { ...q, domain: questionDomain(q) ?? domain }
    );
    return { ...s, domain, questions };
  });
}
