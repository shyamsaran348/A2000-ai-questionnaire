import type { SectionDefinition } from "./hospital-seed";

/** Publishing Industry - converted from A2000_Publishing_Industry_Discovery_Questions. */
export const PUBLISHING_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "pb_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "pb_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "pb_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "pb_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "pb_q1_best_describes_publishing_organisation",
        label: "Which best describes your publishing organisation?",
        type: "radio",
        options: [
          "Book publisher",
          "Magazine or journal publisher",
          "Newspaper or news publisher",
          "Academic or professional publisher",
          "Digital-first or self-publishing platform",
          "Educational or specialist content publisher",
          "Other"
        ]
      },
      {
        key: "pb_q1_formats_publish",
        label: "Which formats do you publish?",
        type: "checkbox",
        options: [
          "Print books",
          "E-books and digital publications",
          "Audiobooks or audio editions",
          "Periodicals, magazines or newspapers",
          "Academic journals and research content",
          "Online articles, newsletters or subscriptions",
          "Other"
        ]
      },
      {
        key: "pb_q1_subject_areas_markets_primarily",
        label: "Which subject areas or markets do you primarily serve?",
        type: "checkbox",
        options: [
          "Fiction and general trade",
          "Education and academic",
          "Professional and technical",
          "Children’s and young adult",
          "News, current affairs or lifestyle",
          "Specialist or niche subjects",
          "Other"
        ]
      },
      {
        key: "pb_q1_many_active_titles_publications",
        label: "How many active titles, publications, journals or content brands do you manage?",
        type: "radio",
        options: [
          "1–25",
          "26–100",
          "101–500",
          "501–2,000",
          "More than 2,000",
          "Not sure"
        ]
      },
      {
        key: "pb_q1_approximately_many_people_work",
        label: "Approximately how many people work across editorial, production, sales and operations?",
        type: "radio",
        options: [
          "1–5",
          "6–15",
          "16–30",
          "31–75",
          "More than 75",
          "Not sure"
        ]
      },
      {
        key: "pb_q1_publishing_model_best_describes",
        label: "Which publishing model best describes your organisation?",
        type: "radio",
        options: [
          "Traditional publishing",
          "Subscription or membership",
          "Advertising-supported",
          "Academic/open-access publishing",
          "Self-publishing or author services",
          "Hybrid or multiple models",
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
        key: "pb_q2_top_three_business_priorities",
        label: "What are the top three business priorities for the next 6–12 months?",
        type: "rank",
        gridRows: [
          "Grow title sales or subscriptions",
          "Acquire and retain authors or contributors",
          "Increase readership and audience engagement",
          "Improve editorial and production efficiency",
          "Expand digital formats and distribution",
          "Reduce costs and improve margins",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "pb_q2_largest_operational_problem_affecting",
        label: "What is the largest operational problem affecting publishing performance today?",
        type: "radio",
        options: [
          "Slow editorial review and approval",
          "Content acquisition or commissioning delays",
          "Copyediting, proofreading or fact-checking workload",
          "Production and release scheduling",
          "Rights, permissions or royalty administration",
          "Distribution, discoverability or sales reporting",
          "Other"
        ]
      },
      {
        key: "pb_q2_estimated_financial_time_impact",
        label: "What is the estimated financial or time impact of this problem?",
        type: "radio",
        options: [
          "Under ₹50,000 per month",
          "₹50,000–₹2 lakh per month",
          "₹2–10 lakh per month",
          "Over ₹10 lakh per month",
          "Primarily lost time, delayed releases or reader experience",
          "Not sure"
        ]
      },
      {
        key: "pb_q2_performance_measures_most_important",
        label: "Which performance measures are most important to management?",
        type: "checkbox",
        options: [
          "Revenue per title or publication",
          "Print and digital sales",
          "Subscriptions, renewals and churn",
          "Editorial turnaround and time to publish",
          "Audience reach, engagement and retention",
          "Returns, inventory and contribution margin",
          "Other"
        ]
      },
      {
        key: "pb_q2_measurable_improvement_would_make",
        label: "What measurable improvement would make the biggest difference within six months?",
        type: "checkbox",
        options: [
          "Faster manuscript-to-publication cycle",
          "More titles or issues delivered on schedule",
          "Higher sales or subscription conversion",
          "Lower editorial and production costs",
          "Improved rights and royalty accuracy",
          "Better audience insight and retention",
          "Other"
        ]
      }
    ]
  },
  {
    number: 3,
    key: "current_technology_data",
    title: "3. Current Technology & Data",
    defaultDepartment: "IT / Data team",
    description: "",
    questions: [
      {
        key: "pb_q3_systems_currently_use",
        label: "Which systems do you currently use?",
        type: "checkbox",
        options: [
          "Editorial or manuscript management",
          "Publishing production or workflow system",
          "Rights and royalty management",
          "Content management system (CMS)",
          "E-commerce, subscription or distribution platform",
          "Accounting, CRM or inventory systems",
          "Other"
        ]
      },
      {
        key: "pb_q3_where_manuscripts_editorial_assets",
        label: "Where are manuscripts, editorial assets and publication records mainly stored?",
        type: "checkbox",
        options: [
          "Central publishing or content platform",
          "Shared cloud folders",
          "Editorial or production software",
          "Email and individual devices",
          "Spreadsheets and document repositories",
          "Across several disconnected locations",
          "Other"
        ]
      },
      {
        key: "pb_q3_connected_editorial_production_sales",
        label: "How connected are editorial, production, sales and finance systems?",
        type: "checkbox",
        options: [
          "Integrated across key functions",
          "Some key integrations",
          "Mostly separate systems",
          "Manual exports and re-entry are common",
          "Not sure"
        ]
      },
      {
        key: "pb_q3_reliable_complete_metadata_sales",
        label: "How reliable and complete are metadata, sales and rights records?",
        type: "radio",
        options: [
          "Consistent and regularly checked",
          "Generally reliable with some gaps",
          "Different systems contain conflicting information",
          "Significant missing or duplicate records",
          "Not sure"
        ]
      },
      {
        key: "pb_q3_editorial_sales_management_reports",
        label: "How are editorial, sales and management reports prepared?",
        type: "checkbox",
        options: [
          "Automatically through dashboards",
          "System reports with manual adjustments",
          "Spreadsheets and manual consolidation",
          "Prepared separately by title, imprint or team",
          "Other"
        ]
      },
      {
        key: "pb_q3_data_content_access_restrictions",
        label: "What data, content or access restrictions apply?",
        type: "checkbox",
        options: [
          "Author or contributor confidentiality",
          "Copyright, licensing and territorial restrictions",
          "Embargoed or unpublished content",
          "Reader/subscriber privacy requirements",
          "Academic, peer-review or research confidentiality",
          "Other"
        ]
      }
    ]
  },
  {
    number: 4,
    key: "content_acquisition_editorial_planning",
    title: "4. Content Acquisition & Editorial Planning",
    defaultDepartment: "Product / Specialist teams",
    description: "",
    questions: [
      {
        key: "pb_q4_source_manuscripts_articles_other",
        label: "How do you source manuscripts, articles or other content?",
        type: "checkbox",
        options: [
          "Agent or author submissions",
          "Commissioned authors and contributors",
          "In-house editorial teams",
          "Academic or professional submissions",
          "Licensed or syndicated content",
          "Reader/community submissions",
          "Other"
        ]
      },
      {
        key: "pb_q4_submissions_received_logged_acknowledged",
        label: "How are submissions received, logged and acknowledged?",
        type: "checkbox",
        options: [
          "Submission portal or editorial system",
          "Email with structured templates",
          "Email without a standard format",
          "Shared forms or spreadsheets",
          "Paper or other manual process",
          "Other"
        ]
      },
      {
        key: "pb_q4_manuscripts_proposals_assessed_prioritised",
        label: "How are manuscripts or proposals assessed and prioritised?",
        type: "checkbox",
        options: [
          "Documented editorial criteria and review stages",
          "Editorial board or peer review",
          "Commissioning editor assessment",
          "Commercial and audience analysis",
          "Informal or case-by-case process",
          "Other"
        ]
      },
      {
        key: "pb_q4_editorial_calendars_issue_plans",
        label: "How are editorial calendars, issue plans and release schedules maintained?",
        type: "checkbox",
        options: [
          "Publishing workflow or scheduling software",
          "Shared calendar or project tool",
          "Spreadsheets",
          "Email and meetings",
          "Other"
        ]
      },
      {
        key: "pb_q4_much_time_typically_spent",
        label: "How much time is typically spent reviewing and routing a new submission?",
        type: "radio",
        options: [
          "Under 30 minutes",
          "30 minutes–2 hours",
          "2–5 hours",
          "More than 5 hours",
          "Not tracked"
        ]
      },
      {
        key: "pb_q4_author_editor_reviewer_contributor",
        label: "How are author, editor, reviewer and contributor communications tracked?",
        type: "checkbox",
        options: [
          "Central relationship or workflow system",
          "Title-level project records",
          "Email folders and spreadsheets",
          "Individual staff inboxes",
          "Other"
        ]
      }
    ]
  },
  {
    number: 5,
    key: "editorial_review_editing_quality",
    title: "5. Editorial Review, Editing & Quality",
    defaultDepartment: "Quality, Risk & Compliance",
    description: "",
    questions: [
      {
        key: "pb_q5_editorial_activities_performed_house",
        label: "Which editorial activities are performed in-house?",
        type: "checkbox",
        options: [
          "Developmental or structural editing",
          "Copyediting and language editing",
          "Proofreading",
          "Fact-checking and reference checking",
          "Peer review or specialist review",
          "Style, legal or compliance review",
          "Other"
        ]
      },
      {
        key: "pb_q5_editorial_assignments_reviewer_workloads",
        label: "How are editorial assignments and reviewer workloads allocated?",
        type: "checkbox",
        options: [
          "Editorial workflow system",
          "Workload or project planning tool",
          "Spreadsheets",
          "Manual assignment by editors",
          "Other"
        ]
      },
      {
        key: "pb_q5_editorial_comments_revisions_version",
        label: "How are editorial comments, revisions and version history managed?",
        type: "checkbox",
        options: [
          "Controlled manuscript collaboration system",
          "Document review and version control",
          "Email attachments",
          "Shared documents and manual naming",
          "Other"
        ]
      },
      {
        key: "pb_q5_quality_checks_most_time",
        label: "Which quality checks are most time-consuming?",
        type: "checkbox",
        options: [
          "Grammar, spelling and style consistency",
          "References, citations and bibliography checks",
          "Facts, dates, names and figures",
          "Image captions, tables and cross-references",
          "Permissions, plagiarism or originality screening",
          "Formatting and house-style compliance",
          "Other"
        ]
      },
      {
        key: "pb_q5_factual_corrections_author_queries",
        label: "How are factual corrections, author queries and editorial changes approved?",
        type: "checkbox",
        options: [
          "Formal tracked workflow",
          "Editor approval in document system",
          "Email confirmation",
          "Informal discussion",
          "Other"
        ]
      },
      {
        key: "pb_q5_often_manuscripts_returned_substantial",
        label: "How often are manuscripts returned for substantial rework or correction?",
        type: "radio",
        options: [
          "Rarely",
          "A few times per quarter",
          "Monthly",
          "Weekly",
          "Not measured"
        ]
      }
    ]
  },
  {
    number: 6,
    key: "rights_contracts_royalties",
    title: "6. Rights, Contracts & Royalties",
    defaultDepartment: "Quality, Risk & Compliance",
    description: "",
    questions: [
      {
        key: "pb_q6_rights_acquire_manage_license",
        label: "Which rights do you acquire, manage or license?",
        type: "checkbox",
        options: [
          "Print and digital publishing rights",
          "Translation and territorial rights",
          "Audio, film or adaptation rights",
          "Serial, excerpt or anthology rights",
          "Image, illustration or other third-party rights",
          "Permissions and reprint rights",
          "Other"
        ]
      },
      {
        key: "pb_q6_author_contributor_contracts_prepared",
        label: "How are author and contributor contracts prepared and tracked?",
        type: "checkbox",
        options: [
          "Rights/contract management system",
          "Standard templates with central tracking",
          "Spreadsheets and document folders",
          "Email and manual follow-up",
          "Other"
        ]
      },
      {
        key: "pb_q6_rights_territories_formats_exclusivity",
        label: "How are rights, territories, formats, exclusivity and expiry dates recorded?",
        type: "checkbox",
        options: [
          "Structured rights database",
          "Publishing system metadata",
          "Spreadsheets",
          "Contract documents only",
          "Not consistently recorded",
          "Other"
        ]
      },
      {
        key: "pb_q6_royalty_statements_payments_calculated",
        label: "How are royalty statements and payments calculated?",
        type: "checkbox",
        options: [
          "Integrated royalty accounting system",
          "Specialist software with manual review",
          "Spreadsheets and sales exports",
          "External royalty administrator",
          "Other"
        ]
      },
      {
        key: "pb_q6_sales_returns_advances_subsidiary",
        label: "How are sales returns, advances, subsidiary rights and royalty queries reconciled?",
        type: "checkbox",
        options: [
          "Automated reconciliation and exception workflow",
          "Periodic finance and rights review",
          "Manual spreadsheet checks",
          "Ad hoc investigation",
          "Other"
        ]
      },
      {
        key: "pb_q6_identify_rights_restrictions_before",
        label: "How do you identify rights restrictions before reusing or adapting content?",
        type: "radio",
        options: [
          "Rights database checks and approval workflow",
          "Manual contract review",
          "Editorial or legal team confirmation",
          "No consistent check",
          "Other"
        ]
      }
    ]
  },
  {
    number: 7,
    key: "production_design_distribution",
    title: "7. Production, Design & Distribution",
    defaultDepartment: "Product / Specialist teams",
    description: "",
    questions: [
      {
        key: "pb_q7_production_activities_manage",
        label: "Which production activities do you manage?",
        type: "checkbox",
        options: [
          "Typesetting and page layout",
          "Cover and interior design",
          "Print procurement and manufacturing",
          "E-book conversion and validation",
          "Audiobook production",
          "Digital release and platform delivery",
          "Other"
        ]
      },
      {
        key: "pb_q7_production_specifications_schedules_supplier",
        label: "How are production specifications, schedules and supplier instructions prepared?",
        type: "checkbox",
        options: [
          "Publishing production system",
          "Standard templates and project tools",
          "Spreadsheets and email",
          "Manual documents for each title",
          "Other"
        ]
      },
      {
        key: "pb_q7_proofs_corrections_final_files",
        label: "How are proofs, corrections and final files reviewed and signed off?",
        type: "checkbox",
        options: [
          "Digital proofing and approval workflow",
          "PDF/document annotation tools",
          "Email and manual checklists",
          "Print proofs and paper sign-off",
          "Other"
        ]
      },
      {
        key: "pb_q7_isbns_edition_details_catalogue",
        label: "How are ISBNs, edition details, catalogue metadata and product descriptions created and checked?",
        type: "checkbox",
        options: [
          "Central metadata platform",
          "Publishing system with validation",
          "Spreadsheets and manual entry",
          "Entered separately into distribution channels",
          "Other"
        ]
      },
      {
        key: "pb_q7_print_quantities_reprints_inventory",
        label: "How are print quantities, reprints and inventory decisions forecast?",
        type: "checkbox",
        options: [
          "Sales history and forecasting tools",
          "Distributor or retailer demand signals",
          "Editorial/finance judgement",
          "Spreadsheets and manual estimates",
          "Other"
        ]
      },
      {
        key: "pb_q7_finished_publications_delivered_printers",
        label: "How are finished publications delivered to printers, retailers, wholesalers and digital platforms?",
        type: "checkbox",
        options: [
          "Integrated distribution platform",
          "Distributor or aggregator portals",
          "Email and file transfer",
          "Manual upload and dispatch tracking",
          "Other"
        ]
      }
    ]
  },
  {
    number: 8,
    key: "sales_marketing_audience_development",
    title: "8. Sales, Marketing & Audience Development",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "pb_q8_sales_channels_most_important",
        label: "Which sales channels are most important?",
        type: "checkbox",
        options: [
          "Bookstores and retail chains",
          "Wholesalers and distributors",
          "Direct website or e-commerce",
          "Online marketplaces",
          "Institutional, library or school sales",
          "Subscriptions and digital platforms",
          "Other"
        ]
      },
      {
        key: "pb_q8_title_metadata_descriptions_keywords",
        label: "How are title metadata, descriptions, keywords and catalogue listings optimised?",
        type: "checkbox",
        options: [
          "Metadata and catalogue management tools",
          "Sales/marketing team review",
          "Distributor recommendations",
          "Manual updates across channels",
          "Other"
        ]
      },
      {
        key: "pb_q8_plan_launches_promotions_author",
        label: "How do you plan launches, promotions and author or contributor campaigns?",
        type: "checkbox",
        options: [
          "Campaign planning platform",
          "Editorial and sales calendar",
          "Spreadsheets and meetings",
          "Ad hoc activity by title",
          "Other"
        ]
      },
      {
        key: "pb_q8_measure_campaign_performance_reader",
        label: "How do you measure campaign performance and reader engagement?",
        type: "checkbox",
        options: [
          "Integrated sales and audience dashboards",
          "Platform analytics and CRM",
          "Campaign reports and spreadsheets",
          "Retailer/distributor reports",
          "Limited or inconsistent measurement",
          "Other"
        ]
      },
      {
        key: "pb_q8_reader_segments_subscription_preferences",
        label: "How are reader segments, subscription preferences and renewal risks identified?",
        type: "checkbox",
        options: [
          "CRM or subscriber analytics",
          "Platform audience reports",
          "Surveys and reader feedback",
          "Manual lists and spreadsheets",
          "Not currently analysed",
          "Other"
        ]
      },
      {
        key: "pb_q8_reviews_reader_feedback_returns",
        label: "How are reviews, reader feedback, returns and market trends used in future publishing decisions?",
        type: "checkbox",
        options: [
          "Structured analysis and editorial review",
          "Sales and marketing reports",
          "Informal feedback from authors and retailers",
          "Ad hoc monitoring",
          "Other"
        ]
      }
    ]
  },
  {
    number: 9,
    key: "customer_author_subscriber_service",
    title: "9. Customer, Author & Subscriber Service",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "pb_q9_enquiries_generate_most_service",
        label: "Which enquiries generate the most service workload?",
        type: "checkbox",
        options: [
          "Order, delivery or availability questions",
          "Subscription, renewal or account issues",
          "Author submission and manuscript status",
          "Rights, permissions and licensing requests",
          "Royalty statements and payment queries",
          "Digital access, download or platform support",
          "Other"
        ]
      },
      {
        key: "pb_q9_enquiries_received_assigned",
        label: "How are enquiries received and assigned?",
        type: "checkbox",
        options: [
          "Customer service or ticketing platform",
          "CRM or publishing system",
          "Email and phone",
          "Social media or messaging",
          "Separate processes by channel",
          "Other"
        ]
      },
      {
        key: "pb_q9_quickly_routine_enquiries_usually",
        label: "How quickly are routine enquiries usually resolved?",
        type: "radio",
        options: [
          "Within 4 business hours",
          "Same business day",
          "1–2 business days",
          "3–5 business days",
          "More than 5 business days",
          "Not tracked"
        ]
      },
      {
        key: "pb_q9_complaints_corrections_takedown_requests",
        label: "How are complaints, corrections, takedown requests and sensitive issues escalated?",
        type: "checkbox",
        options: [
          "Defined escalation and approval workflow",
          "Manager or legal review",
          "Email and manual follow-up",
          "Handled case by case",
          "Other"
        ]
      },
      {
        key: "pb_q9_author_reviewer_subscriber_reader",
        label: "How are author, reviewer, subscriber and reader preferences maintained?",
        type: "checkbox",
        options: [
          "Central CRM or preference system",
          "Separate title or platform records",
          "Spreadsheets and email",
          "Not consistently maintained",
          "Other"
        ]
      },
      {
        key: "pb_q9_measure_author_satisfaction_subscriber",
        label: "How do you measure author satisfaction, subscriber retention and customer service quality?",
        type: "checkbox",
        options: [
          "Regular surveys and service KPIs",
          "Renewal, churn and complaint reporting",
          "Account manager or editor feedback",
          "Informal feedback",
          "Not measured consistently",
          "Other"
        ]
      }
    ]
  },
  {
    number: 10,
    key: "finance_hr_administration",
    title: "10. Finance, HR & Administration",
    defaultDepartment: "Finance, HR & Administration",
    description: "",
    questions: [
      {
        key: "pb_q10_title_level_budgets_advances",
        label: "How are title-level budgets, advances, production costs and profitability tracked?",
        type: "checkbox",
        options: [
          "Integrated publishing and finance systems",
          "Accounting software with title spreadsheets",
          "Manual cost allocation",
          "Periodic finance reporting",
          "Other"
        ]
      },
      {
        key: "pb_q10_invoices_print_costs_distributor",
        label: "How are invoices, print costs, distributor settlements and sales receipts reconciled?",
        type: "checkbox",
        options: [
          "Automated finance integration",
          "Accounting system with manual review",
          "Spreadsheets and document matching",
          "Manual process with frequent delays",
          "Other"
        ]
      },
      {
        key: "pb_q10_recurring_administrative_tasks_take",
        label: "Which recurring administrative tasks take the most staff time?",
        type: "checkbox",
        options: [
          "Contract and document preparation",
          "Invoice and payment follow-up",
          "Sales and inventory reporting",
          "Royalty and contributor administration",
          "Staff scheduling and leave",
          "Management and board reporting",
          "Other"
        ]
      },
      {
        key: "pb_q10_staff_freelance_editors_translators",
        label: "How are staff, freelance editors, translators, reviewers and production suppliers onboarded and managed?",
        type: "checkbox",
        options: [
          "Central HR/vendor system",
          "Project and contract workflow",
          "Spreadsheets and email",
          "Manual or individual records",
          "Other"
        ]
      },
      {
        key: "pb_q10_skills_editorial_capacity_freelance",
        label: "How are skills, editorial capacity, freelance availability and workload monitored?",
        type: "checkbox",
        options: [
          "Resource planning system",
          "Workload dashboards",
          "Spreadsheets and manager estimates",
          "Informal coordination",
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
        key: "pb_q11_activities_would_benefit_most",
        label: "Which activities would benefit most from reducing manual effort or improving insight?",
        type: "checkbox",
        options: [
          "Submission triage and editorial administration",
          "Editing, proofreading and metadata checks",
          "Rights, contract and royalty administration",
          "Production scheduling and file validation",
          "Sales forecasting and audience analysis",
          "Customer, author and subscriber service",
          "Other"
        ]
      },
      {
        key: "pb_q11_level_automation_would_organisation",
        label: "What level of automation would your organisation be comfortable adopting initially?",
        type: "radio",
        options: [
          "Search, summaries and document assistance",
          "Drafting or editing support with editor review",
          "Recommendations and exception alerts",
          "Automation of routine administrative workflows",
          "End-to-end automation for selected low-risk tasks",
          "Not sure"
        ]
      },
      {
        key: "pb_q11_activities_must_always_receive",
        label: "Which activities must always receive qualified human review?",
        type: "checkbox",
        options: [
          "Editorial acceptance, rejection and commissioning",
          "Peer review and academic integrity decisions",
          "Rights, contract and royalty approvals",
          "Factual, legal or sensitive content decisions",
          "Final publication and public corrections",
          "Other"
        ]
      },
      {
        key: "pb_q11_main_concerns_about_using",
        label: "What are the main concerns about using AI in publishing?",
        type: "checkbox",
        options: [
          "Copyright and ownership of inputs/outputs",
          "Author consent and contractual restrictions",
          "Accuracy, fabricated facts or citations",
          "Plagiarism and academic integrity",
          "Confidential manuscripts or embargoed content",
          "Reader privacy, reputation and brand trust",
          "Other"
        ]
      },
      {
        key: "pb_q11_implementation_budget_range_could",
        label: "What implementation budget range could be considered for an initial project?",
        type: "radio",
        options: [
          "Under ₹1 lakh",
          "₹1–5 lakh",
          "₹5–15 lakh",
          "₹15–30 lakh",
          "Above ₹30 lakh",
          "Not yet decided"
        ]
      },
      {
        key: "pb_q11_when_would_ideally_want",
        label: "When would you ideally want the first solution in operation?",
        type: "radio",
        options: [
          "Within 1 month",
          "1–3 months",
          "3–6 months",
          "6–12 months",
          "No fixed timeline"
        ]
      },
      {
        key: "pb_q11_would_approve_own_ai",
        label: "Who would approve and own an AI/automation project?",
        type: "checkbox",
        options: [
          "Publisher/CEO/Managing director",
          "Editorial director or editor-in-chief",
          "Production or operations head",
          "Digital/product/technology lead",
          "Finance, legal or rights lead",
          "Joint decision",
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
        key: "pb_q12_recurring_publishing_task_teams",
        label: "Which recurring publishing task do your teams believe should be simpler, faster or more reliable?",
        type: "textarea"
      },
      {
        key: "pb_q12_there_author_contracts_licences",
        label: "Are there author contracts, licences, editorial policies, platform requirements or customer commitments that a proposed solution must respect?",
        type: "textarea"
      },
      {
        key: "pb_q12_would_successful_six_month",
        label: "What would a successful six-month outcome look like for your organisation?",
        type: "textarea"
      },
      {
        key: "pb_q12_please_share_additional_process",
        label: "Please share any additional process details, constraints or examples that would help us understand your publishing operations.",
        type: "textarea"
      },
      {
        key: "pb_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is accurate to the best of my knowledge and that any information shared is authorised for this discovery exercise.",
        required: true
      }
    ]
  }
];
