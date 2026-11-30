import type { SectionDefinition } from "./hospital-seed";

/** Architecture Discovery Assessment - converted from A2000_Architecture-Discovery-Assessment_Printable. */
export const ARCHITECTURE_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Management",
    description: "Business model, project types, markets and scale.",
    questions: [
      {
        key: "ar_q1_company_name",
        label: "Company name",
        type: "text",
        placeholder: "Full registered name of the company",
        required: true
      },
      {
        key: "ar_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "ar_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "ar_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "ar_q1_locations",
        label: "Operational locations",
        type: "text",
        placeholder: "e.g., Head office in Chennai; branches in Bengaluru and Pune"
      },
      {
        key: "ar_q1_type_business",
        label: "Type of business",
        type: "checkbox",
        options: [
          "Architectural practice",
          "Interior design",
          "Landscape architecture",
          "Urban planning",
          "BIM / Design consultancy",
          "Multidisciplinary practice",
          "Design-build practice",
          "Other"
        ]
      },
      {
        key: "ar_q1_project_categories",
        label: "Project categories",
        type: "checkbox",
        options: [
          "Residential",
          "Commercial / Offices",
          "Institutional",
          "Hospitality",
          "Industrial",
          "Mixed-use / Urban development",
          "Public infrastructure",
          "Other"
        ]
      },
      {
        key: "ar_q1_main_markets",
        label: "Main markets",
        type: "radio",
        options: [
          "Domestic only",
          "Mostly domestic",
          "Mostly international",
          "International only"
        ]
      },
      {
        key: "ar_q1_number_employees",
        label: "Number of employees",
        type: "radio",
        options: [
          "Under 50",
          "50–200",
          "201–500",
          "501–1000",
          "Over 1000"
        ]
      },
      {
        key: "ar_q1_annual_turnover",
        label: "Annual turnover",
        type: "radio",
        options: [
          "Under ₹10 Cr",
          "₹10–50 Cr",
          "Over ₹50–250 Cr",
          "Over ₹250–1000 Cr",
          "Over ₹1000 Cr",
          "Prefer not to disclose"
        ]
      },
      {
        key: "ar_q1_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Active projects",
            options: [
              "1–5",
              "6–20",
              "21–50",
              "Over 50",
              "Not sure"
            ]
          },
          {
            label: "New projects per year",
            options: [
              "Under 10",
              "10–30",
              "31–100",
              "Over 100",
              "Not sure"
            ]
          },
          {
            label: "Offices",
            options: [
              "1",
              "2–5",
              "Over 5",
              "Not sure"
            ]
          }
        ],
        helpText: "Approximate figures are fine. Select one per row and skip any that do not apply."
      }
    ]
  },
  {
    number: 2,
    key: "business_priorities",
    title: "2. Business Priorities",
    defaultDepartment: "Executive Leadership",
    description: "Identify the most valuable improvement opportunities.",
    questions: [
      {
        key: "ar_q2_rank_top_three_areas",
        label: "Rank your top three areas to improve",
        type: "rank",
        gridRows: [
          "Client briefs / Feasibility",
          "Design / Visualisation",
          "Technical documentation",
          "Regulatory compliance",
          "Project planning / Coordination",
          "Business development / Proposals",
          "Client service",
          "Finance",
          "HR / Administration",
          "Reporting / Analytics"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority.",
        required: true
      },
      {
        key: "ar_q2_single_biggest_problem_want",
        label: "What is the single biggest problem you want solved?",
        type: "textarea",
        required: true
      },
      {
        key: "ar_q2_approximate_annual_cost_this",
        label: "Approximate annual cost of this problem",
        type: "radio",
        options: [
          "Under ₹10 lakh",
          "₹10–50 lakh",
          "Over ₹50 lakh–2 Cr",
          "Over ₹2 Cr",
          "Not sure"
        ]
      },
      {
        key: "ar_q2_main_business_goals_next",
        label: "Main business goals for the next 1–3 years",
        type: "checkbox",
        options: [
          "Grow revenue",
          "Improve project margins",
          "Reduce design turnaround",
          "Reduce rework",
          "Win more projects",
          "Expand markets",
          "Reduce manual work",
          "Other"
        ],
        maxSelect: 2,
        helpText: "Choose up to two."
      }
    ]
  },
  {
    number: 3,
    key: "current_technology_data",
    title: "3. Current Technology & Data",
    defaultDepartment: "IT / BIM Systems",
    description: "Systems, connectivity and how work is recorded.",
    questions: [
      {
        key: "ar_q3_systems_currently_use",
        label: "Systems currently in use (mention product names if known)",
        type: "checkbox",
        options: [
          "CAD / BIM (AutoCAD, Revit)",
          "3D modelling / Rendering",
          "Project management",
          "Document management / CDE",
          "ERP / Accounting",
          "CRM",
          "Excel / Paper",
          "Other"
        ]
      },
      {
        key: "ar_q3_departments_connected",
        label: "How are departments connected?",
        type: "radio",
        options: [
          "Integrated system",
          "Partially integrated",
          "Separate systems",
          "Manual transfer",
          "Not sure"
        ]
      },
      {
        key: "ar_q3_house_it_team",
        label: "In-house IT team",
        type: "radio",
        options: [
          "None / Outsourced",
          "1–3 people",
          "4–10 people",
          "Over 10"
        ]
      },
      {
        key: "ar_q3_work_recorded_each_area",
        label: "How is work recorded in each area?",
        type: "rating_grid",
        gridColumns: [
          "Paper",
          "Excel",
          "Software",
          "Mixed"
        ],
        gridRows: [
          "Client briefs",
          "Design / BIM",
          "Approvals",
          "Project coordination",
          "Sales / Proposals",
          "Client service",
          "Finance / HR"
        ],
        helpText: "Select one per row. Skip rows that do not apply."
      },
      {
        key: "ar_q3_using_ai_automation_tools",
        label: "Are you using any AI or automation tools? Mention tools and purpose .",
        type: "textarea"
      }
    ]
  },
  {
    number: 4,
    key: "client_requirements_project_feasibility",
    title: "4. Client Requirements & Project Feasibility",
    defaultDepartment: "Architects / Project Leads",
    description: "Brief development, site information and feasibility studies.",
    questions: [
      {
        key: "ar_q4_activities_performed",
        label: "Activities performed",
        type: "checkbox",
        options: [
          "Client brief preparation",
          "Site surveys",
          "Space programming",
          "Site / Context analysis",
          "Feasibility studies",
          "Budget estimation",
          "Preliminary regulatory review",
          "Other"
        ]
      },
      {
        key: "ar_q4_sources_project_information",
        label: "Sources of project information",
        type: "checkbox",
        options: [
          "Client documents",
          "Site photographs",
          "Survey drawings",
          "GIS / Maps",
          "Existing BIM / CAD files",
          "Site visits",
          "Consultant reports",
          "Other"
        ]
      },
      {
        key: "ar_q4_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Incomplete briefs",
          "Changing requirements",
          "Manual information extraction",
          "Site data availability",
          "Feasibility turnaround",
          "Cost estimation",
          "Repeated clarification",
          "Other"
        ]
      },
      {
        key: "ar_q4_client_briefs_site_data",
        label: "How are client briefs, site data and feasibility findings recorded and reviewed?",
        type: "textarea"
      },
      {
        key: "ar_q4_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Days to prepare initial feasibility / brief",
            options: [
              "Under 3",
              "3–7",
              "8–14",
              "Over 14",
              "Not sure"
            ]
          },
          {
            label: "Projects requiring major brief revisions",
            options: [
              "Under 10%",
              "10–25%",
              "Over 25%",
              "Not sure"
            ]
          }
        ],
        helpText: "Approximate figures are fine. Select one per row and skip any that do not apply."
      }
    ]
  },
  {
    number: 5,
    key: "architectural_design_development",
    title: "5. Architectural Design & Development",
    defaultDepartment: "Design Team",
    description: "Concept design, modelling, visualisation and revisions.",
    questions: [
      {
        key: "ar_q5_activities_performed",
        label: "Activities performed",
        type: "checkbox",
        options: [
          "Concept design",
          "Space planning",
          "2D drafting",
          "3D modelling / BIM",
          "Rendering / Visualisation",
          "Design alternatives",
          "Sustainability analysis",
          "Other"
        ]
      },
      {
        key: "ar_q5_level_design_automation",
        label: "Level of design automation",
        type: "radio",
        options: [
          "Mostly manual",
          "CAD assisted",
          "BIM-based",
          "Parametric / Automated workflows",
          "Mixed",
          "Not sure"
        ]
      },
      {
        key: "ar_q5_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Concept development time",
          "Repetitive drafting",
          "Design revisions",
          "Rendering turnaround",
          "Design consistency",
          "Coordination errors",
          "Design resource availability",
          "Other"
        ]
      },
      {
        key: "ar_q5_design_files_versions_specifications",
        label: "How are design files, versions, specifications and revisions managed?",
        type: "textarea"
      },
      {
        key: "ar_q5_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Days from brief to first concept",
            options: [
              "Under 7",
              "7–14",
              "15–30",
              "Over 30",
              "Not sure"
            ]
          },
          {
            label: "Major revision rounds per project",
            options: [
              "0–2",
              "3–5",
              "Over 5",
              "Not sure"
            ]
          },
          {
            label: "Staff hours per week on repetitive drafting / modelling",
            options: [
              "Under 20",
              "20–60",
              "Over 60",
              "Not sure"
            ]
          }
        ],
        helpText: "Approximate figures are fine. Select one per row and skip any that do not apply."
      }
    ]
  },
  {
    number: 6,
    key: "technical_documentation_regulatory_compliance",
    title: "6. Technical Documentation & Regulatory Compliance",
    defaultDepartment: "Technical / Compliance Team",
    description: "Drawings, specifications, quality checks and approvals.",
    questions: [
      {
        key: "ar_q6_documentation_activities",
        label: "Documentation activities",
        type: "checkbox",
        options: [
          "Working drawings",
          "BIM documentation",
          "Schedules / Specifications",
          "Quantity take-offs",
          "Permit submissions",
          "Design quality checks",
          "Revision control",
          "Other"
        ]
      },
      {
        key: "ar_q6_applicable_requirements",
        label: "Applicable requirements",
        type: "checkbox",
        options: [
          "Local building regulations",
          "Planning / Zoning rules",
          "Fire and life safety",
          "Accessibility",
          "Environmental / Green building",
          "Client / BIM standards",
          "None / Not sure",
          "Other"
        ]
      },
      {
        key: "ar_q6_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Drawing inconsistencies",
          "Manual compliance checks",
          "Missing documentation",
          "Approval delays",
          "Version errors",
          "Coordination discrepancies",
          "Rework",
          "Other"
        ]
      },
      {
        key: "ar_q6_drawings_compliance_checks_submissions",
        label: "How are drawings, compliance checks, submissions and approval records maintained?",
        type: "textarea"
      },
      {
        key: "ar_q6_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Projects requiring drawing rework after issue",
            options: [
              "Under 10%",
              "10–25%",
              "Over 25%",
              "Not sure"
            ]
          },
          {
            label: "Staff hours per week on document preparation / checks",
            options: [
              "Under 20",
              "20–60",
              "Over 60",
              "Not sure"
            ]
          }
        ],
        helpText: "Approximate figures are fine. Select one per row and skip any that do not apply."
      }
    ]
  },
  {
    number: 7,
    key: "project_planning_coordination",
    title: "7. Project Planning & Coordination",
    defaultDepartment: "Project Management",
    description: "Schedules, consultant coordination and design delivery.",
    questions: [
      {
        key: "ar_q7_activities_performed",
        label: "Activities performed",
        type: "checkbox",
        options: [
          "Project scheduling",
          "Resource allocation",
          "Consultant coordination",
          "BIM clash coordination",
          "Design deliverable tracking",
          "Site observation / RFIs",
          "Progress reporting",
          "Other"
        ]
      },
      {
        key: "ar_q7_coordination_methods",
        label: "Coordination methods",
        type: "checkbox",
        options: [
          "Email / Meetings",
          "Spreadsheets",
          "Project management software",
          "Common data environment",
          "BIM coordination tools",
          "Manual records",
          "Other"
        ]
      },
      {
        key: "ar_q7_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Missed milestones",
          "Consultant delays",
          "Design clashes",
          "Resource conflicts",
          "Untracked changes",
          "Manual progress reporting",
          "Fee / Scope overruns",
          "Other"
        ]
      },
      {
        key: "ar_q7_project_schedules_consultant_inputs",
        label: "How are project schedules, consultant inputs, RFIs and deliverables tracked?",
        type: "textarea"
      },
      {
        key: "ar_q7_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Design milestones delivered late",
            options: [
              "Under 10%",
              "10–25%",
              "Over 25%",
              "Not sure"
            ]
          },
          {
            label: "Staff hours per week on coordination / reporting",
            options: [
              "Under 20",
              "20–60",
              "Over 60",
              "Not sure"
            ]
          }
        ],
        helpText: "Approximate figures are fine. Select one per row and skip any that do not apply."
      }
    ]
  },
  {
    number: 8,
    key: "business_development_proposals_marketing",
    title: "8. Business Development, Proposals & Marketing",
    defaultDepartment: "Business Development",
    description: "Lead generation, tenders, fee proposals and portfolio management.",
    questions: [
      {
        key: "ar_q8_client_acquisition_channels",
        label: "Client acquisition channels",
        type: "checkbox",
        options: [
          "Referrals",
          "Direct enquiries",
          "Tenders / Competitions",
          "Website / Social media",
          "Developer partnerships",
          "Professional networks",
          "Repeat clients",
          "Other"
        ]
      },
      {
        key: "ar_q8_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Lead qualification",
          "Proposal preparation",
          "Fee estimation",
          "Tender documentation",
          "Portfolio updates",
          "Tracking opportunities",
          "Win rate / Competition",
          "Other"
        ]
      },
      {
        key: "ar_q8_leads_proposals_fee_estimates",
        label: "How are leads, proposals, fee estimates and marketing materials managed?",
        type: "textarea"
      },
      {
        key: "ar_q8_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Proposals submitted per month",
            options: [
              "Under 5",
              "5–15",
              "16–30",
              "Over 30",
              "Not sure"
            ]
          },
          {
            label: "Days to prepare a typical proposal",
            options: [
              "Under 3",
              "3–7",
              "Over 7",
              "Not sure"
            ]
          },
          {
            label: "Proposal win rate",
            options: [
              "Under 10%",
              "10–25%",
              "Over 25%",
              "Not sure"
            ]
          }
        ],
        helpText: "Approximate figures are fine. Select one per row and skip any that do not apply."
      }
    ]
  },
  {
    number: 9,
    key: "client_service_relationships",
    title: "9. Client Service & Relationships",
    defaultDepartment: "Client Relations",
    description: "Client communication, feedback and approvals.",
    questions: [
      {
        key: "ar_q9_client_interaction_channels",
        label: "Client interaction channels",
        type: "checkbox",
        options: [
          "Email",
          "Phone",
          "WhatsApp",
          "Online meetings",
          "In-person meetings",
          "Client portal",
          "Project platform",
          "Other"
        ]
      },
      {
        key: "ar_q9_common_requests_challenges",
        label: "Common requests / challenges",
        type: "checkbox",
        options: [
          "Design updates",
          "Revision requests",
          "Approval follow-ups",
          "Project status",
          "Fee / Billing enquiries",
          "Document requests",
          "Complaints / Feedback",
          "Other"
        ]
      },
      {
        key: "ar_q9_client_communications_feedback_approvals",
        label: "How are client communications, feedback, approvals and requests recorded?",
        type: "textarea"
      },
      {
        key: "ar_q9_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Client requests per month",
            options: [
              "Under 50",
              "50–200",
              "Over 200",
              "Not sure"
            ]
          },
          {
            label: "Typical response time",
            options: [
              "Under 4 hours",
              "4–24 hours",
              "Over 24 hours",
              "Not sure"
            ]
          }
        ],
        helpText: "Approximate figures are fine. Select one per row and skip any that do not apply."
      }
    ]
  },
  {
    number: 10,
    key: "finance_hr_administration",
    title: "10. Finance, HR & Administration",
    defaultDepartment: "Finance & Administration",
    description: "Project profitability, workforce and repetitive paperwork.",
    questions: [
      {
        key: "ar_q10_major_finance_challenges",
        label: "Major finance challenges",
        type: "checkbox",
        options: [
          "Invoicing",
          "Project fee estimation",
          "Project profitability",
          "Consultant payments",
          "Collections",
          "Cash flow",
          "Tax / Reporting",
          "Other"
        ]
      },
      {
        key: "ar_q10_major_hr_challenges",
        label: "Major HR challenges",
        type: "checkbox",
        options: [
          "Recruitment",
          "Attendance / Timesheets",
          "Payroll",
          "Project staff allocation",
          "Utilisation tracking",
          "Training",
          "Employee records",
          "Other"
        ]
      },
      {
        key: "ar_q10_major_administrative_challenges",
        label: "Major administrative challenges",
        type: "checkbox",
        options: [
          "Document management",
          "Contracts",
          "Tender paperwork",
          "Approvals",
          "Compliance records",
          "Software licences",
          "Reports",
          "Other"
        ]
      },
      {
        key: "ar_q10_repetitive_activities_consume_most",
        label: "Which repetitive activities consume the most employee time?",
        type: "textarea"
      },
      {
        key: "ar_q10_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Staff hours per week on manual entry / reports",
            options: [
              "Under 20",
              "20–60",
              "Over 60",
              "Not sure"
            ]
          },
          {
            label: "Days to close monthly accounts / MIS",
            options: [
              "Under 5",
              "5–10",
              "Over 10",
              "Not sure"
            ]
          }
        ],
        helpText: "Approximate figures are fine. Select one per row and skip any that do not apply."
      }
    ]
  },
  {
    number: 11,
    key: "ai_readiness_expectations",
    title: "11. AI Readiness & Expectations",
    defaultDepartment: "Strategy & Technology",
    description: "Data availability, constraints, budget and measurable outcomes.",
    questions: [
      {
        key: "ar_q11_years_digital_historical_business",
        label: "Years of digital historical business data",
        type: "radio",
        options: [
          "Under 1 year",
          "1–3 years",
          "Over 3 years",
          "Not sure"
        ]
      },
      {
        key: "ar_q11_historical_project_effort_fees",
        label: "Can historical project effort, fees and revisions be viewed by project and design stage?",
        type: "radio",
        options: [
          "Yes, project and stage level",
          "Project level only",
          "Aggregate totals only",
          "Not sure / Not applicable"
        ]
      },
      {
        key: "ar_q11_available_data_assets",
        label: "Available data or assets",
        type: "checkbox",
        options: [
          "CAD / BIM models",
          "Drawings / Specifications",
          "Site photos / Survey data",
          "Client briefs / Emails",
          "Project schedules / Timesheets",
          "Approval / Revision records",
          "Fee proposals / Invoices",
          "Other"
        ]
      },
      {
        key: "ar_q11_complete_reliable_data_top",
        label: "How complete and reliable is data for your top three areas?",
        type: "radio",
        options: [
          "Mostly complete and reliable",
          "Some missing / inconsistent records",
          "Mostly manual / incomplete",
          "Not sure"
        ]
      },
      {
        key: "ar_q11_business_data_stored_cloud",
        label: "Can business data be stored on the cloud?",
        type: "radio",
        options: [
          "Yes",
          "No, on-premise only",
          "Needs approval",
          "Not sure"
        ]
      },
      {
        key: "ar_q11_clients_contracts_restrict_sharing",
        label: "Do clients or contracts restrict sharing designs or data?",
        type: "radio",
        options: [
          "Yes",
          "No",
          "Not sure / Not applicable"
        ]
      },
      {
        key: "ar_q11_preferred_approach",
        label: "Preferred approach",
        type: "checkbox",
        options: [
          "Ready-made AI tools",
          "AI added to existing systems",
          "Custom solution",
          "Workflow automation",
          "Staff training",
          "Open to recommendations",
          "Other"
        ]
      },
      {
        key: "ar_q11_indicative_first_year_budget",
        label: "Indicative first-year budget",
        type: "radio",
        options: [
          "Under ₹5 lakh",
          "₹5–25 lakh",
          "Over ₹25 lakh–1 Cr",
          "Over ₹1 Cr",
          "To be decided"
        ]
      },
      {
        key: "ar_q11_expected_timeline",
        label: "Expected timeline",
        type: "radio",
        options: [
          "Immediately",
          "Within 3 months",
          "Over 3–6 months",
          "Over 6–12 months",
          "Exploring only"
        ]
      },
      {
        key: "ar_q11_concerns_about_ai_adoption",
        label: "Concerns about AI adoption",
        type: "checkbox",
        options: [
          "Cost / ROI",
          "Data privacy",
          "Design / IP protection",
          "Staff adoption",
          "Integration",
          "Data quality",
          "Accuracy / Professional liability",
          "Other"
        ]
      },
      {
        key: "ar_q11_would_evaluate_approve_ai",
        label: "Who would evaluate or approve an AI initiative? (name / role)",
        type: "textarea",
        required: true
      },
      {
        key: "ar_q11_measurable_result_should_improve",
        label: "Which measurable result should improve within six months? Give current and target values if known (e.g. drafting time, rework, proposal turnaround).",
        type: "textarea",
        required: true
      }
    ]
  },
  {
    number: 12,
    key: "additional_notes_sign_off",
    title: "12. Additional Notes & Sign-Off",
    defaultDepartment: "Executive Leadership",
    description: "Follow-up discovery and confirmation.",
    questions: [
      {
        key: "ar_q12_other_important_business_information",
        label: "Any other important business information or challenges?",
        type: "textarea"
      },
      {
        key: "ar_q12_open_follow_up_discovery",
        label: "Open to a follow-up discovery meeting and walkthrough of your top-priority process?",
        type: "radio",
        options: [
          "Yes, both",
          "Meeting only",
          "To be discussed",
          "No"
        ]
      },
      {
        key: "ar_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is accurate to the best of my knowledge and may be used by A2000 to prepare the AI Enablement discovery assessment.",
        required: true
      }
    ]
  }
];
