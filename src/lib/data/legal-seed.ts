import type { SectionDefinition } from "./hospital-seed";

/** Legal Industry - converted from A2000_Legal_Industry_Discovery_Questions. */
export const LEGAL_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "lg_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "lg_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "lg_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "lg_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "lg_q1_legal_services_best_describe",
        label: "Which legal services best describe your organisation?",
        type: "checkbox",
        options: [
          "Corporate / commercial law",
          "Litigation and dispute resolution",
          "Criminal law",
          "Family, employment or personal legal services",
          "Property, real estate or conveyancing",
          "Intellectual property / technology law",
          "Regulatory, tax or compliance advisory",
          "Other"
        ]
      },
      {
        key: "lg_q1_organisation_s_operating_model",
        label: "What is your organisation's operating model?",
        type: "radio",
        options: [
          "Full-service law firm",
          "Specialist / boutique law firm",
          "Solo practitioner / chambers",
          "Corporate in-house legal department",
          "Legal aid / non-profit organisation",
          "Legal process / managed legal services provider",
          "Mixed practice or model",
          "Other"
        ]
      },
      {
        key: "lg_q1_primary_clients_internal_stakeholders",
        label: "Who are your primary clients or internal stakeholders?",
        type: "checkbox",
        options: [
          "Individuals and families",
          "Start-ups and small businesses",
          "Mid-market companies",
          "Large domestic enterprises",
          "Multinational organisations",
          "Government / public-sector bodies",
          "Other law firms / professional advisers",
          "Other"
        ]
      },
      {
        key: "lg_q1_legal_work_typically_charged",
        label: "How is legal work typically charged or funded?",
        type: "checkbox",
        options: [
          "Hourly billing",
          "Fixed-fee matters",
          "Retainer arrangements",
          "Milestone / project fees",
          "Contingency / success-based fees where permitted",
          "Internal cost centre / allocated budget",
          "Legal aid / grant / pro bono funding",
          "Other"
        ]
      },
      {
        key: "lg_q1_large_organisation",
        label: "How large is the organisation?",
        type: "radio",
        options: [
          "1–5 legal professionals",
          "6–15",
          "16–50",
          "51–150",
          "151–500",
          "More than 500",
          "Primarily external / contract workforce",
          "Other"
        ]
      },
      {
        key: "lg_q1_many_offices_operating_locations",
        label: "How many offices or operating locations do you manage?",
        type: "radio",
        options: [
          "One office",
          "2–5 offices",
          "6–20 offices",
          "More than 20 offices",
          "Distributed / remote-first",
          "Serves clients across multiple jurisdictions",
          "Other"
        ]
      }
    ]
  },
  {
    number: 2,
    key: "business_priorities",
    title: "2. Business Priorities",
    defaultDepartment: "Leadership team",
    description: "",
    questions: [
      {
        key: "lg_q2_top_three_priorities_next",
        label: "What are your top three priorities for the next 6–12 months?",
        type: "rank",
        gridRows: [
          "Improve matter turnaround time",
          "Increase lawyer capacity for substantive work",
          "Improve client service and responsiveness",
          "Reduce document preparation and review effort",
          "Improve matter profitability and cost control",
          "Strengthen risk, compliance and quality assurance",
          "Grow clients, practice areas or geographic reach",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "lg_q2_largest_operational_challenge_affecting",
        label: "What is the largest operational challenge affecting performance?",
        type: "radio",
        options: [
          "High volume of repetitive legal administration",
          "Matter information spread across systems and files",
          "Research, drafting or review takes too long",
          "Deadline and limitation-date tracking",
          "Client intake, conflicts or onboarding delays",
          "Time recording, billing and collections",
          "Knowledge sharing and precedent management",
          "Other"
        ]
      },
      {
        key: "lg_q2_estimated_financial_resource_impact",
        label: "What is the estimated financial or resource impact?",
        type: "radio",
        options: [
          "Less than ₹50,000 per month",
          "₹50,000–₹2 lakh per month",
          "₹2–₹5 lakh per month",
          "₹5–₹15 lakh per month",
          "More than ₹15 lakh per month",
          "Primarily lawyer / staff hours or delayed matters",
          "Not yet quantified",
          "Other"
        ]
      },
      {
        key: "lg_q2_performance_indicators_most_important",
        label: "Which performance indicators are most important?",
        type: "checkbox",
        options: [
          "Matter turnaround time",
          "Billable utilisation / realisation",
          "Matter profitability and write-offs",
          "Client satisfaction and response time",
          "Deadline compliance and rework",
          "Document / research quality review outcomes",
          "New client conversion and retention",
          "Other"
        ]
      },
      {
        key: "lg_q2_measurable_improvement_would_meaningful",
        label: "What measurable improvement would be meaningful within six months?",
        type: "checkbox",
        options: [
          "5–10%",
          "11–20%",
          "21–30%",
          "31–40%",
          "More than 40%",
          "A defined client service / quality / risk target",
          "Not yet defined",
          "Other"
        ]
      }
    ]
  },
  {
    number: 3,
    key: "current_technology_data_information_governance",
    title: "3. Current Technology, Data & Information Governance",
    defaultDepartment: "IT / Data team",
    description: "",
    questions: [
      {
        key: "lg_q3_systems_currently_used",
        label: "Which systems are currently used?",
        type: "checkbox",
        options: [
          "Practice / matter management system",
          "Document management system",
          "Legal research databases",
          "Contract lifecycle management platform",
          "E-discovery / evidence review tools",
          "Time recording, billing and accounting",
          "CRM, HR or workflow platform",
          "Other"
        ]
      },
      {
        key: "lg_q3_where_matter_files_legal",
        label: "Where are matter files and legal knowledge stored?",
        type: "checkbox",
        options: [
          "Central document management repository",
          "Matter management platform",
          "Approved cloud storage",
          "Email and shared drives",
          "Local devices / individual folders",
          "Paper files and physical archives",
          "Across several disconnected sources",
          "Other"
        ]
      },
      {
        key: "lg_q3_systems_connected",
        label: "How are systems connected?",
        type: "radio",
        options: [
          "Integrated platforms with governed interfaces",
          "APIs / approved system integrations",
          "Some integrations with manual handoffs",
          "Separate systems by team / practice area",
          "Spreadsheets and manual data entry",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "lg_q3_client_matter_document_records",
        label: "How are client, matter and document records classified?",
        type: "checkbox",
        options: [
          "Formal information classification and matter-level permissions",
          "Role-based access in practice / document systems",
          "Client-specific access groups",
          "Manual folder restrictions and approvals",
          "Different approaches across teams",
          "Not formally standardised",
          "Other"
        ]
      },
      {
        key: "lg_q3_reliable_complete_matter_data",
        label: "How reliable and complete is matter data?",
        type: "radio",
        options: [
          "Standardised, validated and regularly updated",
          "Mostly complete with some gaps",
          "Different formats across practice areas",
          "Incomplete, duplicated or inconsistent",
          "Large paper / legacy backlog",
          "Not measured",
          "Other"
        ]
      },
      {
        key: "lg_q3_rules_govern_use_external",
        label: "What rules govern use of external digital or AI services?",
        type: "radio",
        options: [
          "Approved enterprise tools and documented policy",
          "Only public or anonymised information may be used",
          "Client consent / contract approval required",
          "Restricted tools / approved secure environments only",
          "No AI use currently permitted",
          "Policy is being developed",
          "Not sure",
          "Other"
        ]
      }
    ]
  },
  {
    number: 4,
    key: "client_intake_conflicts_matter_opening",
    title: "4. Client Intake, Conflicts & Matter Opening",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "lg_q4_new_client_enquiries_arrive",
        label: "How do new client enquiries arrive?",
        type: "checkbox",
        options: [
          "Website forms / online channels",
          "Email",
          "Phone calls",
          "Referrals from existing clients",
          "Professional networks / other advisers",
          "Walk-ins / office visits",
          "Panel, tender or institutional referrals",
          "Other"
        ]
      },
      {
        key: "lg_q4_intake_activities_take_most",
        label: "Which intake activities take the most time?",
        type: "checkbox",
        options: [
          "Capturing client and related-party details",
          "Understanding the issue and urgency",
          "Collecting identity / company documents",
          "Conflict-of-interest checks",
          "Scope, fee and engagement preparation",
          "Client due diligence / risk screening",
          "Matter creation and team assignment",
          "Other"
        ]
      },
      {
        key: "lg_q4_conflict_checks_performed",
        label: "How are conflict checks performed?",
        type: "radio",
        options: [
          "Dedicated conflicts management system",
          "Search across matter / client database",
          "Documented manual search by staff",
          "Partner / supervising lawyer review",
          "Separate checks by practice group",
          "Process varies by matter",
          "Other"
        ]
      },
      {
        key: "lg_q4_new_matters_categorised_assigned",
        label: "How are new matters categorised and assigned?",
        type: "checkbox",
        options: [
          "Practice / matter management workflow",
          "Specialist or subject-matter allocation",
          "Workload and availability review",
          "Partner / senior lawyer assignment",
          "Manual email / spreadsheet tracking",
          "Client or panel-specific assignment rules",
          "Other"
        ]
      },
      {
        key: "lg_q4_engagement_terms_scope_fees",
        label: "How are engagement terms, scope and fees documented?",
        type: "radio",
        options: [
          "Standard templates with approval workflow",
          "Practice management system",
          "Contract / e-signature platform",
          "Manual document drafting and email",
          "Client-specific panel / procurement terms",
          "Varies by practice area",
          "Other"
        ]
      },
      {
        key: "lg_q4_client_onboarding_due_diligence",
        label: "How are client onboarding and due diligence requirements tracked?",
        type: "radio",
        options: [
          "Client onboarding / KYC workflow",
          "Document collection portal",
          "Compliance checklist and review",
          "Manual follow-up by legal / admin staff",
          "External verification provider",
          "Varies by client and jurisdiction",
          "Other"
        ]
      }
    ]
  },
  {
    number: 5,
    key: "matter_management_deadlines_case_operations",
    title: "5. Matter Management, Deadlines & Case Operations",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "lg_q5_matter_types_create_greatest",
        label: "Which matter types create the greatest operational workload?",
        type: "checkbox",
        options: [
          "Litigation / court proceedings",
          "Arbitration / mediation",
          "Corporate transactions and advisory",
          "Contracts and commercial negotiations",
          "Regulatory investigations / filings",
          "Property / conveyancing matters",
          "Employment, family or individual client matters",
          "Other"
        ]
      },
      {
        key: "lg_q5_key_dates_deadlines_recorded",
        label: "How are key dates and deadlines recorded?",
        type: "checkbox",
        options: [
          "Matter management calendar with alerts",
          "Court / tribunal calendar integration",
          "Shared team calendars",
          "Individual lawyer calendars",
          "Spreadsheets and manual registers",
          "Email reminders / diary notes",
          "Other"
        ]
      },
      {
        key: "lg_q5_limitation_periods_filing_dates",
        label: "How are limitation periods, filing dates and hearing dates checked?",
        type: "radio",
        options: [
          "Documented multi-person verification",
          "Dedicated deadline calculation tools",
          "Matter system reminders and review",
          "Responsible lawyer maintains personal diary",
          "Manual calculation and calendar entry",
          "Process varies by matter / jurisdiction",
          "Other"
        ]
      },
      {
        key: "lg_q5_matter_progress_monitored",
        label: "How is matter progress monitored?",
        type: "checkbox",
        options: [
          "Matter dashboards and workflow stages",
          "Regular file / case review meetings",
          "Task and milestone tracking",
          "Client status updates",
          "Manual reports from fee earners",
          "Partner / supervisor oversight",
          "Other"
        ]
      },
      {
        key: "lg_q5_matter_administration_tasks_consume",
        label: "Which matter administration tasks consume the most time?",
        type: "checkbox",
        options: [
          "Chronology and case summary preparation",
          "Document collection and indexing",
          "Court / authority filing preparation",
          "Hearing bundle and evidence organisation",
          "Correspondence and status updates",
          "Task, deadline and follow-up tracking",
          "Closing, archiving and retention steps",
          "Other"
        ]
      },
      {
        key: "lg_q5_urgent_matters_missed_deadlines",
        label: "How are urgent matters, missed deadlines or escalations handled?",
        type: "radio",
        options: [
          "Formal escalation and incident process",
          "Supervising lawyer / partner review",
          "Central diary / risk team notification",
          "Manual phone / email escalation",
          "Client-specific escalation rules",
          "No consistent process",
          "Other"
        ]
      }
    ]
  },
  {
    number: 6,
    key: "legal_research_analysis_knowledge_management",
    title: "6. Legal Research, Analysis & Knowledge Management",
    defaultDepartment: "Product / Specialist teams",
    description: "",
    questions: [
      {
        key: "lg_q6_sources_used_legal_research",
        label: "Which sources are used for legal research?",
        type: "checkbox",
        options: [
          "Licensed legal research databases",
          "Legislation / court / regulator websites",
          "Internal precedents and knowledge banks",
          "Law reports, journals and publications",
          "External counsel / specialist opinions",
          "Client-provided materials",
          "Other"
        ]
      },
      {
        key: "lg_q6_research_activities_require_most",
        label: "Which research activities require the most time?",
        type: "checkbox",
        options: [
          "Finding relevant legislation and regulations",
          "Locating and comparing judgments / authorities",
          "Tracking amendments and legal developments",
          "Research across multiple jurisdictions",
          "Reviewing long factual / legal records",
          "Preparing research notes and advice",
          "Verifying citations and source status",
          "Other"
        ]
      },
      {
        key: "lg_q6_research_findings_validated_before",
        label: "How are research findings validated before advice is issued?",
        type: "checkbox",
        options: [
          "Primary-source verification by lawyer",
          "Second-person / partner review",
          "Practice-area specialist review",
          "Citation and authority checking tools",
          "Client / jurisdiction-specific review protocol",
          "Informal individual review",
          "Other"
        ]
      },
      {
        key: "lg_q6_precedents_clauses_internal_know",
        label: "How are precedents, clauses and internal know-how maintained?",
        type: "checkbox",
        options: [
          "Central knowledge management system",
          "Approved template / clause library",
          "Matter document repository",
          "Practice-group shared folders",
          "Individual lawyer collections",
          "Email and informal knowledge sharing",
          "Other"
        ]
      },
      {
        key: "lg_q6_legal_updates_communicated_relevant",
        label: "How are legal updates communicated to relevant teams?",
        type: "radio",
        options: [
          "Legal update / knowledge platform",
          "Automated regulatory / case-law alerts",
          "Practice group briefings",
          "Email newsletters and bulletins",
          "Manual monitoring by designated lawyers",
          "No consistent process",
          "Other"
        ]
      },
      {
        key: "lg_q6_prevents_effective_reuse_internal",
        label: "What prevents effective reuse of internal legal knowledge?",
        type: "checkbox",
        options: [
          "Poor tagging / searchability",
          "Duplicate or outdated precedents",
          "Confidentiality / matter access restrictions",
          "Unclear ownership or approval status",
          "Different formats and storage locations",
          "Limited time to document knowledge",
          "Other"
        ]
      }
    ]
  },
  {
    number: 7,
    key: "drafting_contracts_document_review",
    title: "7. Drafting, Contracts & Document Review",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "lg_q7_documents_prepared_most_frequently",
        label: "Which documents are prepared most frequently?",
        type: "checkbox",
        options: [
          "Contracts and commercial agreements",
          "Legal opinions / advisory memoranda",
          "Pleadings, petitions and submissions",
          "Notices, letters and correspondence",
          "Board / corporate secretarial documents",
          "Policies, procedures and compliance documents",
          "Due diligence / transaction reports",
          "Other"
        ]
      },
      {
        key: "lg_q7_drafting_tasks_take_most",
        label: "Which drafting tasks take the most time?",
        type: "checkbox",
        options: [
          "Preparing first drafts from instructions",
          "Adapting approved precedents",
          "Comparing versions and amendments",
          "Checking defined terms and cross-references",
          "Extracting obligations, dates and parties",
          "Formatting, bundling and proofreading",
          "Incorporating comments and approvals",
          "Other"
        ]
      },
      {
        key: "lg_q7_contracts_reviewed_negotiated",
        label: "How are contracts reviewed and negotiated?",
        type: "checkbox",
        options: [
          "Contract lifecycle management workflow",
          "Clause playbooks and review checklists",
          "Redline / comparison software",
          "Manual lawyer review",
          "Business owner and legal joint review",
          "External counsel / specialist review",
          "Other"
        ]
      },
      {
        key: "lg_q7_contract_obligations_renewal_dates",
        label: "How are contract obligations and renewal dates tracked after signing?",
        type: "radio",
        options: [
          "Contract repository with obligation tracking",
          "Automated alerts and workflow",
          "Matter / project management system",
          "Spreadsheet register",
          "Calendar reminders by responsible staff",
          "No central tracking",
          "Other"
        ]
      },
      {
        key: "lg_q7_document_versions_approvals_controlled",
        label: "How are document versions and approvals controlled?",
        type: "checkbox",
        options: [
          "Document management version control",
          "Formal drafting / review workflow",
          "E-signature and approval platform",
          "Email circulation and manual naming",
          "Matter-specific procedures",
          "Other"
        ]
      },
      {
        key: "lg_q7_document_quality_checks_repeated",
        label: "Which document quality checks are repeated manually?",
        type: "checkbox",
        options: [
          "Names, dates, amounts and defined terms",
          "Clause consistency and missing provisions",
          "Cross-references and schedules",
          "Formatting and citation checks",
          "Version comparison and change summaries",
          "Signature / execution completeness",
          "Other"
        ]
      }
    ]
  },
  {
    number: 8,
    key: "evidence_discovery_hearings_regulatory_filings",
    title: "8. Evidence, Discovery, Hearings & Regulatory Filings",
    defaultDepartment: "Quality, Risk & Compliance",
    description: "",
    questions: [
      {
        key: "lg_q8_evidence_record_formats_commonly",
        label: "What evidence or record formats are commonly handled?",
        type: "checkbox",
        options: [
          "Emails and electronic documents",
          "Scanned paper records / PDFs",
          "Spreadsheets and structured data",
          "Images, audio or video",
          "Messaging / collaboration records",
          "Financial / transaction records",
          "Physical exhibits and certified records",
          "Other"
        ]
      },
      {
        key: "lg_q8_evidence_discovery_materials_collected",
        label: "How are evidence and discovery materials collected and reviewed?",
        type: "radio",
        options: [
          "E-discovery / review platform",
          "Client or custodian collection process",
          "External forensic / discovery provider",
          "Manual review by legal teams",
          "Document production and indexing tools",
          "Varies by matter",
          "Other"
        ]
      },
      {
        key: "lg_q8_evidence_handling_tasks_most",
        label: "Which evidence handling tasks are most time-consuming?",
        type: "checkbox",
        options: [
          "Document classification and deduplication",
          "Relevance and issue coding",
          "Chronology and timeline preparation",
          "Privilege / confidentiality review",
          "Redaction and production checks",
          "Exhibit and hearing bundle preparation",
          "Disclosure / filing index preparation",
          "Other"
        ]
      },
      {
        key: "lg_q8_privilege_confidentiality_redaction_decisions",
        label: "How are privilege, confidentiality and redaction decisions made?",
        type: "radio",
        options: [
          "Lawyer-led review with documented protocol",
          "Dedicated review teams and escalation",
          "Approved review platform with human validation",
          "Matter-specific privilege logs",
          "Manual checks and second review",
          "Varies by jurisdiction / matter",
          "Other"
        ]
      },
      {
        key: "lg_q8_court_tribunal_regulator_filings",
        label: "How are court, tribunal and regulator filings prepared and tracked?",
        type: "checkbox",
        options: [
          "Dedicated filing / case management tools",
          "Court / regulator portals",
          "Standard templates and checklists",
          "Central filing / litigation support team",
          "Manual calendar and document tracking",
          "External filing provider",
          "Other"
        ]
      },
      {
        key: "lg_q8_hearing_trial_regulatory_preparation",
        label: "How are hearing, trial or regulatory preparation materials coordinated?",
        type: "checkbox",
        options: [
          "Matter workspace and task plan",
          "Hearing / filing checklist and bundle process",
          "Shared calendars and document repository",
          "Dedicated litigation support team",
          "Manual coordination by matter lawyers",
          "Other"
        ]
      }
    ]
  },
  {
    number: 9,
    key: "client_service_billing_practice_development",
    title: "9. Client Service, Billing & Practice Development",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "lg_q9_clients_kept_informed_about",
        label: "How are clients kept informed about matter progress?",
        type: "checkbox",
        options: [
          "Client portal / matter dashboard",
          "Scheduled written status reports",
          "Email and phone updates",
          "Regular review meetings",
          "Automated milestone notifications",
          "Updates on request",
          "Other"
        ]
      },
      {
        key: "lg_q9_client_service_activities_create",
        label: "Which client service activities create the most repetitive work?",
        type: "checkbox",
        options: [
          "Routine status enquiries",
          "Document and information requests",
          "Appointment / consultation scheduling",
          "Explaining process steps and next actions",
          "Collecting instructions and approvals",
          "Billing queries and payment follow-up",
          "Client feedback and complaint handling",
          "Other"
        ]
      },
      {
        key: "lg_q9_lawyer_time_recorded",
        label: "How is lawyer time recorded?",
        type: "checkbox",
        options: [
          "Integrated time capture in practice system",
          "Timer / activity tracking software",
          "Daily manual timesheets",
          "Weekly / monthly time entry",
          "Matter-specific spreadsheets",
          "Not applicable / fixed-fee model",
          "Other"
        ]
      },
      {
        key: "lg_q9_billing_collection_tasks_require",
        label: "Which billing and collection tasks require the most effort?",
        type: "checkbox",
        options: [
          "Time-entry review and narrative correction",
          "Fee estimate and budget tracking",
          "Invoice preparation and approval",
          "Disbursement / expense reconciliation",
          "Client billing queries",
          "Overdue invoice follow-up",
          "Matter profitability and write-off analysis",
          "Other"
        ]
      },
      {
        key: "lg_q9_client_relationships_new_opportunities",
        label: "How are client relationships and new opportunities managed?",
        type: "checkbox",
        options: [
          "CRM / business development platform",
          "Referral and panel tracking",
          "Proposal / tender management",
          "Partner-managed relationship records",
          "Events, seminars and publications",
          "Spreadsheets and individual contacts",
          "Other"
        ]
      },
      {
        key: "lg_q9_client_feedback_service_quality",
        label: "How is client feedback and service quality measured?",
        type: "checkbox",
        options: [
          "Client satisfaction surveys",
          "Matter closure reviews",
          "Complaint / issue register",
          "Client retention and repeat instructions",
          "Panel / procurement scorecards",
          "Informal feedback",
          "Not measured consistently",
          "Other"
        ]
      }
    ]
  },
  {
    number: 10,
    key: "finance_hr_risk_administration",
    title: "10. Finance, HR, Risk & Administration",
    defaultDepartment: "Finance, HR & Administration",
    description: "",
    questions: [
      {
        key: "lg_q10_finance_activities_require_most",
        label: "Which finance activities require the most manual effort?",
        type: "checkbox",
        options: [
          "Matter-level cost and profitability reporting",
          "Trust / client account reconciliation where applicable",
          "Invoice, receipt and payment processing",
          "Budget and cash-flow forecasting",
          "Partner / practice group performance reporting",
          "Tax, statutory and regulatory reporting",
          "Other"
        ]
      },
      {
        key: "lg_q10_matter_budgets_financial_performance",
        label: "How are matter budgets and financial performance monitored?",
        type: "checkbox",
        options: [
          "Practice management / accounting dashboards",
          "Matter budget and fee estimate controls",
          "Periodic partner review",
          "Spreadsheet-based reporting",
          "Client-specific budget reports",
          "Not reviewed consistently",
          "Other"
        ]
      },
      {
        key: "lg_q10_hr_workforce_activities_most",
        label: "Which HR and workforce activities are most time-consuming?",
        type: "checkbox",
        options: [
          "Lawyer / staff workload allocation",
          "Recruitment and onboarding",
          "Professional qualification / continuing education tracking",
          "Leave and attendance administration",
          "Contractor / external counsel management",
          "Performance and development reviews",
          "Other"
        ]
      },
      {
        key: "lg_q10_professional_conduct_risk_compliance",
        label: "How are professional conduct, risk and compliance matters managed?",
        type: "checkbox",
        options: [
          "Dedicated risk / compliance function",
          "Documented policies and review procedures",
          "Matter opening / closing checklists",
          "Training and compliance monitoring",
          "Incident / complaint register",
          "External specialist support",
          "Other"
        ]
      },
      {
        key: "lg_q10_administrative_documents_processed_frequently",
        label: "Which administrative documents are processed frequently?",
        type: "checkbox",
        options: [
          "Client engagement and conflict records",
          "Contracts, NDAs and vendor agreements",
          "Court / regulator forms and filing records",
          "Invoices, expenses and payment records",
          "HR, training and qualification documents",
          "Policies, audit and compliance evidence",
          "Other"
        ]
      }
    ]
  },
  {
    number: 11,
    key: "ai_readiness_expectations",
    title: "11. AI Readiness & Expectations",
    defaultDepartment: "Leadership & IT",
    description: "",
    questions: [
      {
        key: "lg_q11_current_level_ai_automation",
        label: "What is your current level of AI and automation adoption?",
        type: "radio",
        options: [
          "Mostly manual workflows",
          "Basic rule-based automation",
          "Document / workflow automation in selected teams",
          "Analytics and reporting automation",
          "AI pilots using approved data",
          "AI integrated into approved enterprise processes",
          "Other"
        ]
      },
      {
        key: "lg_q11_workflows_would_most_valuable",
        label: "Which workflows would be most valuable to improve first?",
        type: "checkbox",
        options: [
          "Client intake, conflicts and matter opening",
          "Matter administration, deadlines and status reporting",
          "Legal research and knowledge retrieval",
          "Contract drafting, comparison and obligation extraction",
          "Evidence indexing, chronology and document review support",
          "Billing, time capture and financial administration",
          "Client communications and routine service requests",
          "Other"
        ]
      },
      {
        key: "lg_q11_ai_operating_model_acceptable",
        label: "Which AI operating model is acceptable?",
        type: "checkbox",
        options: [
          "Lawyer assistance with source verification and review",
          "Drafting support requiring responsible lawyer approval",
          "Automation for low-risk administrative tasks",
          "Private / approved environment for confidential data",
          "Pilot using public, synthetic or properly anonymised data",
          "Different rules by matter / client / data classification",
          "Not yet decided",
          "Other"
        ]
      },
      {
        key: "lg_q11_safeguards_essential",
        label: "What safeguards are essential?",
        type: "checkbox",
        options: [
          "Legal privilege and client confidentiality protection",
          "Approved hosting, access controls and audit logs",
          "Source citations and verifiable legal authorities",
          "Human review of all substantive legal outputs",
          "Conflict checks and client consent where required",
          "Bias, accuracy and jurisdiction testing",
          "Clear retention, deletion and data-use rules",
          "Other"
        ]
      },
      {
        key: "lg_q11_preferred_implementation_timeframe",
        label: "What is your preferred implementation timeframe?",
        type: "radio",
        options: [
          "Within 1 month",
          "1–3 months",
          "3–6 months",
          "6–12 months",
          "More than 12 months",
          "Exploration only / not decided",
          "Other"
        ]
      },
      {
        key: "lg_q11_budget_range_has_been",
        label: "What budget range has been considered for an initial project?",
        type: "radio",
        options: [
          "Under ₹1 lakh",
          "₹1–3 lakh",
          "₹3–5 lakh",
          "₹5–10 lakh",
          "₹10–25 lakh",
          "More than ₹25 lakh",
          "Not yet decided",
          "Other"
        ]
      },
      {
        key: "lg_q11_will_sponsor_evaluate_approve",
        label: "Who will sponsor, evaluate and approve an AI / automation initiative?",
        type: "checkbox",
        options: [
          "Managing partner / firm leadership",
          "General counsel / head of legal",
          "Practice group / matter leaders",
          "Knowledge management / legal operations",
          "IT / information security / data protection",
          "Finance / procurement",
          "Risk, ethics or professional responsibility lead",
          "Other"
        ]
      },
      {
        key: "lg_q11_measurable_result_would_like",
        label: "What measurable result would you like to achieve within six months?",
        type: "checkbox",
        options: [
          "Reduced routine matter administration time",
          "Faster first drafts / document review cycles",
          "Improved deadline and task visibility",
          "Faster client response times",
          "Better time capture and billing accuracy",
          "Improved knowledge reuse and research traceability",
          "Other"
        ]
      }
    ]
  },
  {
    number: 12,
    key: "additional_notes_sign_off",
    title: "12. Additional Notes & Sign-Off",
    defaultDepartment: "Leadership team",
    description: "",
    questions: [
      {
        key: "lg_q12_restrictions_dependencies_must_considered",
        label: "Which restrictions or dependencies must be considered before process assessment?",
        type: "checkbox",
        options: [
          "Legal professional privilege / work-product protection",
          "Client confidentiality and engagement terms",
          "Personal data and data protection requirements",
          "Court / regulator confidentiality or sealing orders",
          "Cross-border transfer and data residency rules",
          "Retention, litigation hold and deletion obligations",
          "Professional conduct and independence requirements",
          "Other"
        ]
      },
      {
        key: "lg_q12_workflow_should_examined_first",
        label: "Which workflow should be examined first in a detailed process review?",
        type: "checkbox",
        options: [
          "Enquiry-to-conflict-check-to-matter opening",
          "Matter instruction-to-deadline and task management",
          "Research request-to-verified legal memorandum",
          "Contract request-to-review and approval",
          "Evidence receipt-to-indexed review set",
          "Matter time entry-to-client invoice",
          "Client update request-to-approved response",
          "Other"
        ]
      },
      {
        key: "lg_q12_please_describe_important_workflow",
        label: "Please describe any important workflow, exception, jurisdictional issue or client requirement not covered above. Do not include privileged or confidential matter details.",
        type: "textarea"
      },
      {
        key: "lg_q12_should_validate_workflow_confidentiality",
        label: "Who should validate the workflow, confidentiality requirements and professional responsibility controls?",
        type: "textarea"
      },
      {
        key: "lg_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is an authorised, high-level description of our organisation's processes and does not disclose privileged or confidential matter information.",
        required: true
      }
    ]
  }
];
