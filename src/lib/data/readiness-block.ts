import type { QuestionDefinition, SectionDefinition } from "./hospital-seed";

/**
 * Standard AI-readiness questions asked in every industry questionnaire.
 *
 * They cover the playbook topics that do not depend on the industry (AI Enablement Playbook,
 * Section 07 "Current AI", "People" and "Security & Governance", and the People, AI Adoption,
 * Governance and Culture dimensions of the Section 08 readiness assessment).
 *
 * The block is appended to the end of each industry's "AI Readiness" section, so existing question
 * numbers and saved answers are unaffected. A question is skipped when the industry already asks
 * the same thing (`skipIf` is tested against that industry's question labels). All are optional.
 * Keys are the same in every industry; answers are stored per customer, so this is safe.
 */
const BLOCK: { q: QuestionDefinition; skipIf?: RegExp }[] = [
  {
    q: {
      key: "air_ai_tool_types",
      label: "Which kinds of AI tools are staff using today?",
      type: "checkbox",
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
      options: ["Under 10 hours", "10–40 hours", "41–100 hours", "101–250 hours", "More than 250 hours", "Not sure"],
    },
    skipIf: /hours?.{0,30}(week|month|spent)|how much (staff )?time|time.{0,20}spent|per week/i,
  },
  {
    q: {
      key: "air_previous_ai_initiatives",
      label: "What AI or automation initiatives have been tried before, and what happened?",
      type: "textarea",
      helpText: 'Include anything that was trialled and stopped, and why. Write "None" if nothing has been tried.',
    },
  },
  {
    q: {
      key: "air_data_never_leave",
      label: "Which data must never leave your organisation under any circumstances?",
      type: "textarea",
      helpText:
        "For example customer personal data, pricing, designs or formulas. Describe the type of data only - please do not include the data itself.",
    },
  },
];

/** Returns new sections with the standard block appended to the AI Readiness section. */
export function withReadinessBlock(sections: SectionDefinition[]): SectionDefinition[] {
  const target = sections.findIndex((s) => /AI Readiness/i.test(s.title));
  if (target < 0) throw new Error("No AI Readiness section found");
  const labels = sections.flatMap((s) => s.questions.map((q) => q.label));
  const keys = new Set(sections.flatMap((s) => s.questions.map((q) => q.key)));
  const extra = BLOCK.filter(({ q, skipIf }) => !keys.has(q.key) && !(skipIf && labels.some((l) => skipIf.test(l)))).map(
    ({ q }) => q
  );
  return sections.map((s, i) => (i === target ? { ...s, questions: [...s.questions, ...extra] } : s));
}
