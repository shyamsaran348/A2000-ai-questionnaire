import type { SectionDefinition } from "./hospital-seed";

/** Venture Capital Industry - converted from A2000_Venture_Capital_Industry_Discovery_Questions. */
export const VENTURE_CAPITAL_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "vc_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "vc_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "vc_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "vc_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "vc_q1_organisation_type_best_describes",
        label: "Which organisation type best describes your business?",
        type: "radio",
        options: [
          "Venture capital fund",
          "Corporate venture capital team",
          "Venture studio / company builder",
          "Seed / angel investment firm",
          "Fund-of-funds / allocator",
          "Investment adviser / fund manager",
          "Portfolio support / platform team",
          "Other"
        ]
      },
      {
        key: "vc_q1_investment_stages_focus",
        label: "Which investment stages do you focus on?",
        type: "checkbox",
        options: [
          "Pre-seed",
          "Seed",
          "Series A",
          "Series B",
          "Growth / late stage",
          "Pre-IPO / crossover",
          "Multiple stages",
          "Other"
        ]
      },
      {
        key: "vc_q1_sectors_themes_within_investment",
        label: "Which sectors or themes are within your investment mandate?",
        type: "checkbox",
        options: [
          "Software / SaaS / AI",
          "Fintech / financial services",
          "Healthcare / life sciences",
          "Climate / energy / sustainability",
          "Consumer / retail / commerce",
          "Industrial / deep tech",
          "Broad / multi-sector",
          "Other"
        ]
      },
      {
        key: "vc_q1_geographies_invest",
        label: "Which geographies do you invest in?",
        type: "checkbox",
        options: [
          "Local / regional",
          "India-wide",
          "North America",
          "Europe / UK",
          "Asia-Pacific",
          "Middle East / Africa",
          "Global / multi-region",
          "Other"
        ]
      },
      {
        key: "vc_q1_scale_investment_operation",
        label: "What is the scale of your investment operation?",
        type: "checkbox",
        options: [
          "Emerging manager / first fund",
          "Single active fund",
          "2–3 active funds",
          "4–5 active funds",
          "More than 5 active funds",
          "Corporate / balance-sheet investing",
          "Other"
        ]
      },
      {
        key: "vc_q1_services_activities_part_model",
        label: "Which services or activities are part of your model?",
        type: "checkbox",
        options: [
          "Capital investment",
          "Fundraising and investor relations",
          "Venture building / incubation",
          "Portfolio operations and advisory",
          "Follow-on investment management",
          "Co-investment / syndication",
          "Secondary transactions",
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
        key: "vc_q2_top_three_priorities_next",
        label: "What are your top three priorities for the next 6–12 months?",
        type: "rank",
        gridRows: [
          "Increase qualified deal flow",
          "Improve investment selection and decision quality",
          "Reduce time from sourcing to decision",
          "Improve due diligence depth and consistency",
          "Strengthen portfolio performance and support",
          "Raise the next fund / attract LPs",
          "Improve fund operations and reporting",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "vc_q2_largest_operational_challenge",
        label: "What is your largest operational challenge?",
        type: "radio",
        options: [
          "Fragmented deal pipeline and sourcing data",
          "Manual screening and research",
          "Slow or inconsistent due diligence",
          "Investment committee preparation",
          "Portfolio reporting and early risk visibility",
          "LP communications and fundraising",
          "Compliance, fund administration or data governance",
          "Other"
        ]
      },
      {
        key: "vc_q2_estimated_monthly_financial_resource",
        label: "What is the estimated monthly financial or resource impact?",
        type: "radio",
        options: [
          "Under ₹50,000",
          "₹50,000–₹2 lakh",
          "₹2–₹5 lakh",
          "₹5–₹15 lakh",
          "More than ₹15 lakh",
          "Primarily partner / analyst time or missed opportunities",
          "Not quantified",
          "Other"
        ]
      },
      {
        key: "vc_q2_metrics_most_important_organisation",
        label: "Which metrics are most important to your organisation?",
        type: "checkbox",
        options: [
          "Qualified opportunities and conversion rates",
          "Time to investment decision",
          "Portfolio revenue / growth performance",
          "Follow-on and reserve deployment",
          "Fundraising progress and LP retention",
          "Fund performance / TVPI / DPI / IRR",
          "Exit outcomes and realised returns",
          "Other"
        ]
      },
      {
        key: "vc_q2_improvement_would_meaningful_within",
        label: "What improvement would be meaningful within six months?",
        type: "checkbox",
        options: [
          "5–10%",
          "11–20%",
          "21–30%",
          "31–40%",
          "More than 40%",
          "Better consistency / risk visibility rather than speed",
          "Not yet defined",
          "Other"
        ]
      }
    ]
  },
  {
    number: 3,
    key: "technology_data_information_governance",
    title: "3. Technology, Data & Information Governance",
    defaultDepartment: "IT / Data team",
    description: "",
    questions: [
      {
        key: "vc_q3_systems_currently_used",
        label: "Which systems are currently used?",
        type: "checkbox",
        options: [
          "Deal flow / CRM platform",
          "Portfolio monitoring platform",
          "Fund accounting / administration system",
          "Virtual data room / document management",
          "Market intelligence / research tools",
          "Compliance / investor onboarding platform",
          "Spreadsheets and shared drives",
          "Other"
        ]
      },
      {
        key: "vc_q3_where_investment_portfolio_records",
        label: "Where are investment and portfolio records stored?",
        type: "checkbox",
        options: [
          "Central investment platform",
          "CRM and portfolio database",
          "Secure data room / document repository",
          "Cloud drives and collaboration workspaces",
          "Spreadsheets and local files",
          "Email and messaging records",
          "Multiple disconnected systems",
          "Other"
        ]
      },
      {
        key: "vc_q3_systems_information_sources_connected",
        label: "How are systems and information sources connected?",
        type: "checkbox",
        options: [
          "Integrated platforms and APIs",
          "Some system integrations",
          "Scheduled imports / exports",
          "Manual spreadsheet updates",
          "Email-based handoffs",
          "Separate systems by fund / team",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "vc_q3_company_founder_investor_fund",
        label: "How are company, founder, investor and fund records standardised?",
        type: "checkbox",
        options: [
          "Unique IDs and central master records",
          "Standardised CRM fields and taxonomies",
          "Consistent entity / ownership identifiers",
          "Manual matching across sources",
          "Different formats by partner / fund",
          "Not consistently standardised",
          "Other"
        ]
      },
      {
        key: "vc_q3_reliable_complete_historical_data",
        label: "How reliable and complete is your historical data?",
        type: "radio",
        options: [
          "Complete, structured and validated",
          "Mostly complete with some gaps",
          "Inconsistent across funds / vintages",
          "Important information in unstructured documents",
          "Legacy records require consolidation",
          "Not measured",
          "Other"
        ]
      },
      {
        key: "vc_q3_information_security_access_controls",
        label: "What information security and access controls are in place?",
        type: "checkbox",
        options: [
          "Role-based access and audit logs",
          "Approved data rooms and secure sharing",
          "Encryption and retention policies",
          "Confidentiality / NDA controls",
          "Restricted deal-team and LP access",
          "Formal vendor security review",
          "Not sure",
          "Other"
        ]
      }
    ]
  },
  {
    number: 4,
    key: "deal_sourcing_network_pipeline",
    title: "4. Deal Sourcing, Network & Pipeline",
    defaultDepartment: "Procurement / Supply Chain",
    description: "",
    questions: [
      {
        key: "vc_q4_channels_generate_most_investment",
        label: "Which channels generate most investment opportunities?",
        type: "checkbox",
        options: [
          "Founder / executive referrals",
          "VC / angel co-investor network",
          "Accelerators and incubators",
          "Inbound website / pitch submissions",
          "Industry events and conferences",
          "University / research networks",
          "Outbound research and thematic sourcing",
          "Other"
        ]
      },
      {
        key: "vc_q4_sourcing_activities_require_most",
        label: "Which sourcing activities require the most manual effort?",
        type: "checkbox",
        options: [
          "Finding companies matching investment themes",
          "Researching founders and leadership teams",
          "Monitoring accelerators and startup ecosystems",
          "Tracking referrals and introductions",
          "Reviewing inbound pitch decks",
          "Identifying co-investors and syndicates",
          "Maintaining relationship history",
          "Other"
        ]
      },
      {
        key: "vc_q4_opportunities_captured_assigned",
        label: "How are opportunities captured and assigned?",
        type: "checkbox",
        options: [
          "Central CRM with defined stages",
          "Investment team deal platform",
          "Partner / analyst-owned spreadsheets",
          "Email and shared documents",
          "Messaging / informal introductions",
          "Separate systems by sector or geography",
          "Other"
        ]
      },
      {
        key: "vc_q4_identify_duplicate_opportunities_prior",
        label: "How do you identify duplicate opportunities and prior interactions?",
        type: "checkbox",
        options: [
          "Automated company matching",
          "Central company and founder records",
          "CRM search and manual review",
          "Partner / analyst knowledge",
          "Not consistently tracked",
          "Other"
        ]
      },
      {
        key: "vc_q4_sourcing_themes_investment_theses",
        label: "How are sourcing themes and investment theses translated into searches?",
        type: "checkbox",
        options: [
          "Structured sector / stage criteria",
          "Partner-defined thesis documents",
          "Market maps and investment memos",
          "Analyst research lists",
          "Ad hoc searches and referrals",
          "Not consistently documented",
          "Other"
        ]
      },
      {
        key: "vc_q4_measure_sourcing_quality",
        label: "How do you measure sourcing quality?",
        type: "checkbox",
        options: [
          "Qualified deal flow by source",
          "Referral conversion rates",
          "Thesis fit and screening pass rates",
          "Time to first meeting / decision",
          "Founder / network relationship quality",
          "Investment outcomes by source",
          "Not formally measured",
          "Other"
        ]
      }
    ]
  },
  {
    number: 5,
    key: "screening_market_research_investment_analysis",
    title: "5. Screening, Market Research & Investment Analysis",
    defaultDepartment: "Product / Specialist teams",
    description: "",
    questions: [
      {
        key: "vc_q5_information_reviewed_during_initial",
        label: "What information is reviewed during initial screening?",
        type: "checkbox",
        options: [
          "Sector and market size",
          "Product / technology and differentiation",
          "Founder and management background",
          "Traction, revenue and customer evidence",
          "Business model and unit economics",
          "Competition and market positioning",
          "Valuation and funding requirements",
          "Other"
        ]
      },
      {
        key: "vc_q5_screening_tasks_take_most",
        label: "Which screening tasks take the most time?",
        type: "checkbox",
        options: [
          "Pitch deck extraction and summarisation",
          "Market sizing and competitor research",
          "Founder / team background research",
          "Business model and unit economics review",
          "Customer / product evidence assessment",
          "Comparable company and valuation analysis",
          "Internal screening memo preparation",
          "Other"
        ]
      },
      {
        key: "vc_q5_market_size_market_dynamics",
        label: "How are market size and market dynamics assessed?",
        type: "radio",
        options: [
          "Bottom-up market models",
          "Third-party market research",
          "Customer / industry interviews",
          "Comparable company analysis",
          "Public filings and government datasets",
          "Founder-provided estimates",
          "Combination of methods",
          "Other"
        ]
      },
      {
        key: "vc_q5_assess_product_market_fit",
        label: "How do you assess product-market fit and customer traction?",
        type: "checkbox",
        options: [
          "Revenue / ARR / growth analysis",
          "Retention, churn and cohort data",
          "Customer interviews / references",
          "Usage and engagement metrics",
          "Pipeline and conversion analysis",
          "Product demonstrations / technical review",
          "Founder narrative and qualitative judgement",
          "Other"
        ]
      },
      {
        key: "vc_q5_financial_models_assumptions_reviewed",
        label: "How are financial models and assumptions reviewed?",
        type: "checkbox",
        options: [
          "Standardised investment model",
          "Analyst-built spreadsheet models",
          "Founder-provided projections",
          "Third-party financial diligence",
          "Scenario and sensitivity analysis",
          "Partner-led review",
          "Other"
        ]
      },
      {
        key: "vc_q5_investment_theses_screening_outcomes",
        label: "How are investment theses and screening outcomes documented?",
        type: "checkbox",
        options: [
          "Standardised scorecard and memo",
          "CRM fields and stage outcomes",
          "Investment team collaboration platform",
          "Partner / analyst documents",
          "Email and meeting notes",
          "Informal discussion",
          "Other"
        ]
      }
    ]
  },
  {
    number: 6,
    key: "due_diligence_risk_investment_committee",
    title: "6. Due Diligence, Risk & Investment Committee",
    defaultDepartment: "Quality, Risk & Compliance",
    description: "",
    questions: [
      {
        key: "vc_q6_due_diligence_workstreams_typically",
        label: "Which due diligence workstreams are typically performed?",
        type: "checkbox",
        options: [
          "Commercial and market diligence",
          "Financial and accounting diligence",
          "Legal, corporate and cap-table review",
          "Technology, product and cybersecurity",
          "Regulatory and compliance diligence",
          "Founder, management and reference checks",
          "ESG / impact / operational diligence",
          "Other"
        ]
      },
      {
        key: "vc_q6_diligence_tasks_create_greatest",
        label: "Which diligence tasks create the greatest workload?",
        type: "checkbox",
        options: [
          "Document collection and checklist tracking",
          "Data room review and document extraction",
          "Financial statement reconciliation",
          "Customer / supplier reference coordination",
          "Technical and cybersecurity assessment",
          "Legal issue and contract tracking",
          "Findings synthesis and risk reporting",
          "Other"
        ]
      },
      {
        key: "vc_q6_diligence_requests_responses_managed",
        label: "How are diligence requests and responses managed?",
        type: "checkbox",
        options: [
          "Virtual data room workflow",
          "Dedicated diligence project platform",
          "Standardised checklists and trackers",
          "Email and shared folders",
          "External advisers coordinate requests",
          "Spreadsheets and manual reminders",
          "Other"
        ]
      },
      {
        key: "vc_q6_material_risks_unresolved_issues",
        label: "How are material risks and unresolved issues escalated?",
        type: "checkbox",
        options: [
          "Formal risk register and thresholds",
          "Diligence lead escalation",
          "Investment partner review",
          "Legal / compliance sign-off",
          "Investment committee exception process",
          "Ad hoc discussion",
          "Other"
        ]
      },
      {
        key: "vc_q6_investment_committee_materials_prepared",
        label: "How are investment committee materials prepared?",
        type: "checkbox",
        options: [
          "Standardised IC memo template",
          "Central deal platform and data room",
          "Analyst-prepared presentation and model",
          "Partner-authored memo",
          "Manual consolidation from multiple sources",
          "External adviser input",
          "Other"
        ]
      },
      {
        key: "vc_q6_investment_decisions_conditions_recorded",
        label: "How are investment decisions and conditions recorded?",
        type: "checkbox",
        options: [
          "Formal IC minutes and approval workflow",
          "Documented voting / decision record",
          "Conditions precedent tracker",
          "Legal closing checklist",
          "CRM status and decision fields",
          "Email / meeting notes",
          "Other"
        ]
      },
      {
        key: "vc_q6_controls_required_ai_supported",
        label: "Which controls are required for AI-supported diligence and analysis?",
        type: "checkbox",
        options: [
          "Source citations and traceable evidence",
          "Human validation of extracted facts",
          "Conflict-of-interest and confidentiality checks",
          "No unsupported investment recommendations",
          "Restricted access to deal-room material",
          "Audit trail and version control",
          "Partner / IC retains decision authority",
          "Other"
        ]
      }
    ]
  },
  {
    number: 7,
    key: "portfolio_monitoring_value_creation",
    title: "7. Portfolio Monitoring & Value Creation",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "vc_q7_often_portfolio_companies_provide",
        label: "How often do portfolio companies provide updates?",
        type: "radio",
        options: [
          "Monthly",
          "Quarterly",
          "Semi-annually",
          "Annually",
          "Event-driven / exception-based",
          "Varies by company / investment",
          "Other"
        ]
      },
      {
        key: "vc_q7_portfolio_indicators_monitor",
        label: "Which portfolio indicators do you monitor?",
        type: "checkbox",
        options: [
          "Revenue / ARR and growth",
          "Cash runway and burn rate",
          "Gross margin and unit economics",
          "Customer acquisition and retention",
          "Hiring, leadership and organisation",
          "Product delivery and operating milestones",
          "Governance, legal and compliance matters",
          "Other"
        ]
      },
      {
        key: "vc_q7_portfolio_reports_metrics_collected",
        label: "How are portfolio reports and metrics collected?",
        type: "checkbox",
        options: [
          "Portfolio management platform",
          "Standardised reporting templates",
          "Accounting / finance system integrations",
          "Spreadsheets and shared workspaces",
          "Email and founder updates",
          "Manual partner / analyst follow-up",
          "Other"
        ]
      },
      {
        key: "vc_q7_portfolio_monitoring_tasks_take",
        label: "Which portfolio monitoring tasks take the most time?",
        type: "checkbox",
        options: [
          "Chasing reporting submissions",
          "Reconciling inconsistent KPI definitions",
          "Consolidating monthly / quarterly updates",
          "Identifying runway or performance changes",
          "Preparing portfolio review packs",
          "Tracking board actions and milestones",
          "Benchmarking companies and sectors",
          "Other"
        ]
      },
      {
        key: "vc_q7_identify_companies_that_may",
        label: "How do you identify companies that may need additional support?",
        type: "checkbox",
        options: [
          "KPI thresholds and dashboard alerts",
          "Partner / board member assessment",
          "Runway and cash forecast reviews",
          "Founder / management check-ins",
          "Portfolio operations team referrals",
          "Ad hoc escalation",
          "Other"
        ]
      },
      {
        key: "vc_q7_value_creation_services_provide",
        label: "Which value-creation services do you provide?",
        type: "checkbox",
        options: [
          "Go-to-market and customer introductions",
          "Hiring and leadership support",
          "Finance, strategy and operations",
          "Technology / product guidance",
          "Fundraising and investor introductions",
          "Governance and compliance support",
          "M&A / exit readiness",
          "Other"
        ]
      }
    ]
  },
  {
    number: 8,
    key: "fundraising_lp_relations_investor_reporting",
    title: "8. Fundraising, LP Relations & Investor Reporting",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "vc_q8_investor_types_most_relevant",
        label: "Which investor types are most relevant to your fund?",
        type: "checkbox",
        options: [
          "Institutional investors",
          "Family offices",
          "High-net-worth individuals",
          "Corporate / strategic investors",
          "Pension / insurance institutions",
          "Sovereign / public investment entities",
          "Fund-of-funds / other fund managers",
          "Other"
        ]
      },
      {
        key: "vc_q8_fundraising_activities_require_most",
        label: "Which fundraising activities require the most effort?",
        type: "checkbox",
        options: [
          "LP prospect research and qualification",
          "Fund strategy and track-record materials",
          "Data room preparation and maintenance",
          "Investor meeting coordination and follow-up",
          "Due diligence questionnaire responses",
          "Subscription and onboarding workflow",
          "Fundraising pipeline and conversion reporting",
          "Other"
        ]
      },
      {
        key: "vc_q8_lp_relationships_communications_managed",
        label: "How are LP relationships and communications managed?",
        type: "checkbox",
        options: [
          "Investor relations CRM",
          "Fund administration platform",
          "Dedicated investor portal",
          "Email and shared documents",
          "Partner / IR-owned spreadsheets",
          "Third-party administrator",
          "Other"
        ]
      },
      {
        key: "vc_q8_investor_reports_prepared_regularly",
        label: "Which investor reports are prepared regularly?",
        type: "checkbox",
        options: [
          "Capital account statements",
          "Capital calls and distribution notices",
          "Quarterly / annual fund reports",
          "Portfolio company updates",
          "Valuation and performance reporting",
          "ESG / impact reporting",
          "Regulatory / tax reporting",
          "Other"
        ]
      },
      {
        key: "vc_q8_lp_requests_reporting_obligations",
        label: "How are LP requests and reporting obligations tracked?",
        type: "checkbox",
        options: [
          "Investor portal and request workflow",
          "CRM tasks and service-level tracking",
          "Fund administrator workflow",
          "Shared mailbox and ticketing",
          "Spreadsheets and manual reminders",
          "Partner / IR coordination",
          "Other"
        ]
      },
      {
        key: "vc_q8_lp_data_communication_safeguards",
        label: "Which LP data and communication safeguards apply?",
        type: "checkbox",
        options: [
          "Role-based access by investor / fund",
          "Confidentiality and secure delivery",
          "Verified recipient and distribution lists",
          "Document version and approval controls",
          "Personal data and retention policies",
          "Regulatory disclosure review",
          "Other"
        ]
      }
    ]
  },
  {
    number: 9,
    key: "exits_follow_investments_ecosystem_relationships",
    title: "9. Exits, Follow-on Investments & Ecosystem Relationships",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "vc_q9_exit_liquidity_pathways_relevant",
        label: "Which exit and liquidity pathways are relevant?",
        type: "checkbox",
        options: [
          "Strategic acquisition / trade sale",
          "Secondary share sale",
          "IPO / public listing",
          "Founder / company buyback",
          "Merger or consolidation",
          "Structured liquidity / continuation vehicle",
          "Not yet applicable",
          "Other"
        ]
      },
      {
        key: "vc_q9_exit_readiness_activities_most",
        label: "Which exit-readiness activities are most time-consuming?",
        type: "checkbox",
        options: [
          "Company performance and valuation analysis",
          "Buyer / strategic acquirer mapping",
          "Data room and document preparation",
          "Financial / legal readiness tracking",
          "Management presentation preparation",
          "Adviser and stakeholder coordination",
          "Exit scenario and timing analysis",
          "Other"
        ]
      },
      {
        key: "vc_q9_follow_investment_reserve_decisions",
        label: "How are follow-on investment and reserve decisions managed?",
        type: "checkbox",
        options: [
          "Fund reserve model and policy",
          "Portfolio company performance review",
          "Investment committee approval workflow",
          "Pro-rata / ownership tracking",
          "Syndicate and co-investor coordination",
          "Spreadsheet and partner judgement",
          "Other"
        ]
      },
      {
        key: "vc_q9_co_investors_advisers_ecosystem",
        label: "How are co-investors, advisers and ecosystem partners managed?",
        type: "checkbox",
        options: [
          "Central relationship CRM",
          "Deal-specific syndicate records",
          "Partner / analyst contact lists",
          "Email and messaging history",
          "Event / network management tools",
          "Not centrally tracked",
          "Other"
        ]
      },
      {
        key: "vc_q9_ecosystem_intelligence_would_most",
        label: "Which ecosystem intelligence would be most useful?",
        type: "checkbox",
        options: [
          "Sector and competitor developments",
          "Funding rounds and valuation benchmarks",
          "Founder and executive movements",
          "M&A and exit activity",
          "Regulatory / policy developments",
          "Emerging technology and research",
          "LP and co-investor activity",
          "Other"
        ]
      }
    ]
  },
  {
    number: 10,
    key: "finance_fund_operations_compliance_administration",
    title: "10. Finance, Fund Operations, Compliance & Administration",
    defaultDepartment: "Finance, HR & Administration",
    description: "",
    questions: [
      {
        key: "vc_q10_fund_operations_handled_internally",
        label: "Which fund operations are handled internally or externally?",
        type: "checkbox",
        options: [
          "Fund accounting and NAV",
          "Capital calls and distributions",
          "Investor onboarding and KYC / AML",
          "Tax and regulatory filings",
          "Management company finance and payroll",
          "Audit and valuation support",
          "Third-party fund administrator",
          "Other"
        ]
      },
      {
        key: "vc_q10_finance_fund_administration_tasks",
        label: "Which finance and fund administration tasks are most manual?",
        type: "checkbox",
        options: [
          "Capital account and cash reconciliation",
          "Expense allocation and approvals",
          "Capital call / distribution preparation",
          "Management fee and carry calculations",
          "Fund performance and valuation reporting",
          "Audit evidence collection",
          "Management company budgeting",
          "Other"
        ]
      },
      {
        key: "vc_q10_compliance_regulatory_workflows_apply",
        label: "Which compliance and regulatory workflows apply?",
        type: "checkbox",
        options: [
          "Fund formation and governing documents",
          "Investment adviser / manager obligations",
          "KYC / AML and sanctions screening",
          "Conflicts of interest and personal trading",
          "Valuation and financial reporting policies",
          "Data privacy and cybersecurity obligations",
          "Jurisdiction-specific reporting",
          "Other"
        ]
      },
      {
        key: "vc_q10_conflicts_approvals_restricted_information",
        label: "How are conflicts, approvals and restricted information managed?",
        type: "checkbox",
        options: [
          "Formal conflict register and review",
          "Restricted lists / information barriers",
          "Pre-trade / transaction approval workflow",
          "Insider information handling procedures",
          "Documented access permissions",
          "Manual policy and compliance checks",
          "Other"
        ]
      },
      {
        key: "vc_q10_internal_workforce_administrative_processes",
        label: "Which internal workforce and administrative processes need attention?",
        type: "checkbox",
        options: [
          "Recruiting and onboarding",
          "Analyst research and knowledge management",
          "Meeting scheduling and notes",
          "Expense and travel approvals",
          "Contract and document management",
          "Task / project tracking",
          "Internal policy and training records",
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
        key: "vc_q11_current_level_ai_automation",
        label: "What is your current level of AI and automation adoption?",
        type: "radio",
        options: [
          "Mostly manual workflows",
          "Basic rule-based automation",
          "Automation in selected functions",
          "Analytics and reporting automation",
          "AI pilots using approved information",
          "AI integrated into governed workflows",
          "Other"
        ]
      },
      {
        key: "vc_q11_workflows_should_prioritised_initial",
        label: "Which workflows should be prioritised for an initial project?",
        type: "checkbox",
        options: [
          "Deal sourcing and pipeline research",
          "Pitch deck screening and market research",
          "Due diligence document workflows",
          "Investment committee memo preparation",
          "Portfolio monitoring and reporting",
          "LP relations and investor reporting",
          "Fund operations, compliance and administration",
          "Other"
        ]
      },
      {
        key: "vc_q11_ai_operating_model_acceptable",
        label: "What AI operating model is acceptable?",
        type: "checkbox",
        options: [
          "Internal assistant using approved sources",
          "Private environment for confidential information",
          "Human-reviewed research and document extraction",
          "Workflow automation with approval checkpoints",
          "Pilot using public / historical / synthetic data first",
          "Different controls by fund and information sensitivity",
          "Not yet decided",
          "Other"
        ]
      },
      {
        key: "vc_q11_safeguards_essential",
        label: "Which safeguards are essential?",
        type: "checkbox",
        options: [
          "Confidentiality and information barriers",
          "No unauthorised use of material non-public information",
          "Source traceability and human fact-checking",
          "Data residency / retention and vendor controls",
          "Conflict-of-interest and compliance review",
          "Audit trails and permission management",
          "No autonomous investment or transaction decisions",
          "Other"
        ]
      },
      {
        key: "vc_q11_preferred_implementation_timeframe",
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
        key: "vc_q11_budget_range_has_been",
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
        key: "vc_q11_will_sponsor_evaluate_approve",
        label: "Who will sponsor, evaluate and approve an AI / automation initiative?",
        type: "checkbox",
        options: [
          "Managing partner / investment committee",
          "COO / fund operations leadership",
          "Investment partners / principals",
          "Portfolio operations leadership",
          "Finance / fund administration",
          "Legal / compliance / data protection",
          "IT / cybersecurity",
          "Other"
        ]
      },
      {
        key: "vc_q11_measurable_result_would_like",
        label: "What measurable result would you like within six months?",
        type: "checkbox",
        options: [
          "More qualified deal flow",
          "Faster screening / diligence turnaround",
          "Reduced analyst and partner administration",
          "More timely portfolio risk visibility",
          "Improved LP reporting quality and timeliness",
          "Lower fund operating cost",
          "Stronger compliance and audit readiness",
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
        key: "vc_q12_restrictions_dependencies_must_considered",
        label: "Which restrictions or dependencies must be considered?",
        type: "checkbox",
        options: [
          "Fund documents and investment mandate",
          "Regulatory and licensing obligations",
          "Confidentiality / NDA and data room terms",
          "Material non-public information controls",
          "LP reporting and disclosure requirements",
          "Data privacy and cross-border transfer rules",
          "Conflicts, valuation and audit policies",
          "Other"
        ]
      },
      {
        key: "vc_q12_workflow_should_examined_first",
        label: "Which workflow should be examined first in a detailed process review?",
        type: "checkbox",
        options: [
          "Sourcing thesis-to-qualified deal pipeline",
          "Pitch deck receipt-to-screening memo",
          "Diligence request-to-evidence and risk register",
          "IC approval-to-closing checklist",
          "Portfolio KPI submission-to-risk dashboard",
          "LP request-to-approved response",
          "Fund transaction-to-reconciliation and reporting",
          "Other"
        ]
      },
      {
        key: "vc_q12_please_describe_important_workflow",
        label: "Please describe any important workflow, approval rule, regulatory constraint or exception not covered above. Do not include confidential deal details or material non-public information.",
        type: "textarea"
      },
      {
        key: "vc_q12_should_validate_process_ownership",
        label: "Who should validate process ownership, data permissions, compliance safeguards and approval controls?",
        type: "textarea"
      },
      {
        key: "vc_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is an authorised, high-level description of our organisation's processes and does not disclose material non-public information or restricted confidential content.",
        required: true
      }
    ]
  }
];
