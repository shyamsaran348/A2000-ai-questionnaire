import type { SectionDefinition } from "./hospital-seed";

/** Consulting Discovery Assessment - converted from A2000_Consulting-Discovery-Assessment_Printable. */
export const CONSULTING_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Management",
    description: "Business model, services, markets and scale.",
    questions: [
      {
        key: "cs_q1_company_name",
        label: "Company name",
        type: "text",
        placeholder: "Full registered name of the company",
        required: true
      },
      {
        key: "cs_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "cs_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "cs_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "cs_q1_locations",
        label: "Operational locations",
        type: "text",
        placeholder: "e.g., Head office in Chennai; branches in Bengaluru and Pune"
      },
      {
        key: "cs_q1_type_consulting_business",
        label: "Type of consulting business",
        type: "checkbox",
        options: [
          "Management / Strategy",
          "IT / Digital transformation",
          "HR / Organisation",
          "Operations / Process",
          "Financial / Business advisory",
          "Risk / Compliance",
          "Specialised industry consulting",
          "Other"
        ]
      },
      {
        key: "cs_q1_engagement_models",
        label: "Engagement models",
        type: "checkbox",
        options: [
          "Fixed-fee projects",
          "Time and materials",
          "Retainers",
          "Staff augmentation",
          "Training / Workshops",
          "Outcome-based fees",
          "Other"
        ]
      },
      {
        key: "cs_q1_main_markets",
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
        key: "cs_q1_number_employees",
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
        key: "cs_q1_annual_turnover",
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
        key: "cs_q1_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Active client engagements",
            options: [
              "Under 10",
              "10–50",
              "51–200",
              "Over 200",
              "Not sure"
            ]
          },
          {
            label: "Billable consultants",
            options: [
              "Under 20",
              "20–100",
              "101–500",
              "Over 500",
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
        key: "cs_q2_rank_top_three_areas",
        label: "Rank your top three areas to improve",
        type: "rank",
        gridRows: [
          "Lead generation / Proposals",
          "Research / Analysis",
          "Knowledge management",
          "Project delivery",
          "Resource allocation / Utilisation",
          "Quality / Risk",
          "Client service",
          "Finance / Billing",
          "HR / Administration",
          "Reporting / Analytics"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority.",
        required: true
      },
      {
        key: "cs_q2_single_biggest_problem_want",
        label: "What is the single biggest problem you want solved?",
        type: "textarea",
        required: true
      },
      {
        key: "cs_q2_approximate_annual_cost_this",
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
        key: "cs_q2_main_business_goals_next",
        label: "Main business goals for the next 1–3 years",
        type: "checkbox",
        options: [
          "Grow revenue",
          "Improve margins",
          "Increase billable utilisation",
          "Faster project delivery",
          "Improve client retention",
          "Scale without proportional hiring",
          "Improve service quality",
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
    defaultDepartment: "IT / Systems",
    description: "Systems, connectivity and how work is recorded.",
    questions: [
      {
        key: "cs_q3_systems_currently_use",
        label: "Systems currently in use (mention product names if known)",
        type: "checkbox",
        options: [
          "CRM",
          "Project management / PSA",
          "ERP / Accounting",
          "Time tracking / Resource planning",
          "Knowledge base / Document management",
          "BI / Analytics",
          "Excel / Paper",
          "Other"
        ]
      },
      {
        key: "cs_q3_departments_connected",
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
        key: "cs_q3_house_it_team",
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
        key: "cs_q3_work_recorded",
        label: "How is work recorded?",
        type: "rating_grid",
        gridColumns: [
          "Paper",
          "Excel",
          "Software",
          "Mixed"
        ],
        gridRows: [
          "Sales / Proposals",
          "Research / Knowledge",
          "Project delivery",
          "Resource planning",
          "Quality / Risk",
          "Client service",
          "Finance / HR"
        ],
        helpText: "Select one per row. Skip rows that do not apply."
      },
      {
        key: "cs_q3_using_ai_automation_tools",
        label: "Are you using any AI or automation tools? Mention tools and purpose .",
        type: "textarea"
      }
    ]
  },
  {
    number: 4,
    key: "business_development_proposal_management",
    title: "4. Business Development & Proposal Management",
    defaultDepartment: "Business Development",
    description: "Lead generation, bidding and conversion.",
    questions: [
      {
        key: "cs_q4_lead_sources",
        label: "Lead sources",
        type: "checkbox",
        options: [
          "Referrals",
          "Existing clients",
          "Website / Inbound",
          "Outbound sales",
          "Partner networks",
          "Tender portals",
          "Events",
          "Other"
        ]
      },
      {
        key: "cs_q4_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Lead qualification",
          "Finding relevant opportunities",
          "Proposal drafting",
          "Effort estimation",
          "Pricing",
          "Approval delays",
          "Low conversion",
          "Other"
        ]
      },
      {
        key: "cs_q4_leads_rfps_proposals_follow",
        label: "How are leads, RFPs, proposals and follow-ups managed?",
        type: "textarea"
      },
      {
        key: "cs_q4_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Proposals submitted per month",
            options: [
              "Under 10",
              "10–30",
              "31–100",
              "Over 100",
              "Not sure"
            ]
          },
          {
            label: "Average proposal preparation time",
            options: [
              "Under 1 day",
              "1–3 days",
              "4–7 days",
              "Over 7 days",
              "Not sure"
            ]
          },
          {
            label: "Proposal win rate",
            options: [
              "Under 20%",
              "20–50%",
              "Over 50%",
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
    key: "research_analysis_knowledge_management",
    title: "5. Research, Analysis & Knowledge Management",
    defaultDepartment: "Research / Consulting Team",
    description: "Research effort, reusable knowledge and analytical workflows.",
    questions: [
      {
        key: "cs_q5_activities_performed",
        label: "Activities performed",
        type: "checkbox",
        options: [
          "Market research",
          "Competitive benchmarking",
          "Client data analysis",
          "Surveys / Interviews",
          "Financial modelling",
          "Report preparation",
          "Knowledge reuse",
          "Other"
        ]
      },
      {
        key: "cs_q5_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Finding reliable sources",
          "Manual data cleaning",
          "Duplicate research",
          "Finding past deliverables",
          "Inconsistent analysis",
          "Knowledge silos",
          "Report preparation",
          "Other"
        ]
      },
      {
        key: "cs_q5_research_sources_methodologies_templates",
        label: "How are research sources, methodologies, templates and previous deliverables stored and retrieved?",
        type: "textarea"
      },
      {
        key: "cs_q5_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Staff hours per week spent searching or compiling information",
            options: [
              "Under 20",
              "20–60",
              "Over 60",
              "Not sure"
            ]
          },
          {
            label: "Typical time to prepare a research report",
            options: [
              "Under 2 days",
              "2–5 days",
              "6–10 days",
              "Over 10 days",
              "Not sure"
            ]
          },
          {
            label: "Projects repeating previously completed research",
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
    number: 6,
    key: "consulting_engagements_project_delivery",
    title: "6. Consulting Engagements & Project Delivery",
    defaultDepartment: "Project Managers / Consultants",
    description: "Delivery workflows, milestones and scope control.",
    questions: [
      {
        key: "cs_q6_activities_performed",
        label: "Activities performed",
        type: "checkbox",
        options: [
          "Client discovery",
          "Assessment / Diagnosis",
          "Solution design",
          "Implementation support",
          "Workshops",
          "Deliverable preparation",
          "Progress reporting",
          "Other"
        ]
      },
      {
        key: "cs_q6_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Scope changes",
          "Missed milestones",
          "Manual reporting",
          "Deliverable rework",
          "Dependency tracking",
          "Budget overruns",
          "Inconsistent documentation",
          "Other"
        ]
      },
      {
        key: "cs_q6_project_scope_tasks_milestones",
        label: "How are project scope, tasks, milestones, deliverables and change requests tracked?",
        type: "textarea"
      },
      {
        key: "cs_q6_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Projects delivered late",
            options: [
              "Under 10%",
              "10–25%",
              "Over 25%",
              "Not sure"
            ]
          },
          {
            label: "Projects exceeding planned effort",
            options: [
              "Under 10%",
              "10–25%",
              "Over 25%",
              "Not sure"
            ]
          },
          {
            label: "Staff hours per week on project reporting",
            options: [
              "Under 10",
              "10–30",
              "Over 30",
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
    key: "resource_planning_consultant_utilisation",
    title: "7. Resource Planning & Consultant Utilisation",
    defaultDepartment: "Operations / Resource Management",
    description: "Staffing, capacity and billable effort.",
    questions: [
      {
        key: "cs_q7_resource_planning_methods",
        label: "Resource planning methods",
        type: "checkbox",
        options: [
          "Skills matrix",
          "Resource planning software",
          "Project manager allocation",
          "Excel / Sheets",
          "Timesheets",
          "Manual scheduling",
          "External contractors",
          "Other"
        ]
      },
      {
        key: "cs_q7_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Skills matching",
          "Overbooking",
          "Idle capacity",
          "Forecasting demand",
          "Timesheet accuracy",
          "Staff availability",
          "Tracking billable effort",
          "Other"
        ]
      },
      {
        key: "cs_q7_consultant_skills_availability_allocation",
        label: "How are consultant skills, availability, allocation and billable hours tracked?",
        type: "textarea"
      },
      {
        key: "cs_q7_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Billable utilisation (billable hours / available working hours)",
            options: [
              "Under 50%",
              "50–70%",
              "Over 70%",
              "Not sure"
            ]
          },
          {
            label: "Time to staff a new engagement",
            options: [
              "Under 2 days",
              "2–5 days",
              "6–10 days",
              "Over 10 days",
              "Not sure"
            ]
          },
          {
            label: "Staff hours per week on allocation / timesheet follow-up",
            options: [
              "Under 10",
              "10–30",
              "Over 30",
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
    key: "quality_assurance_risk_management",
    title: "8. Quality Assurance & Risk Management",
    defaultDepartment: "Quality / Compliance",
    description: "Deliverable reviews, confidentiality and engagement risk.",
    questions: [
      {
        key: "cs_q8_quality_risk_practices",
        label: "Quality and risk practices",
        type: "checkbox",
        options: [
          "Peer review",
          "Partner approval",
          "Standard templates",
          "Source verification",
          "Conflict checks",
          "Client acceptance",
          "Information security reviews",
          "Other"
        ]
      },
      {
        key: "cs_q8_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Inconsistent deliverables",
          "Incorrect data / citations",
          "Review bottlenecks",
          "Conflicts of interest",
          "Confidentiality risks",
          "Contract compliance",
          "Version control",
          "Other"
        ]
      },
      {
        key: "cs_q8_reviews_approvals_risk_registers",
        label: "How are reviews, approvals, risk registers and corrective actions documented?",
        type: "textarea"
      },
      {
        key: "cs_q8_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Deliverables requiring major rework",
            options: [
              "Under 5%",
              "5–15%",
              "Over 15%",
              "Not sure"
            ]
          },
          {
            label: "Average deliverable review time",
            options: [
              "Under 1 day",
              "1–3 days",
              "Over 3 days",
              "Not sure"
            ]
          },
          {
            label: "Staff hours per week on quality / compliance checks",
            options: [
              "Under 10",
              "10–30",
              "Over 30",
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
    description: "Communication, feedback and retention.",
    questions: [
      {
        key: "cs_q9_client_interaction_channels",
        label: "Client interaction channels",
        type: "checkbox",
        options: [
          "Email",
          "Phone",
          "Video meetings",
          "Client portal",
          "Messaging apps",
          "On-site meetings",
          "CRM",
          "Other"
        ]
      },
      {
        key: "cs_q9_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Slow responses",
          "Tracking commitments",
          "Feedback collection",
          "Meeting documentation",
          "Managing escalations",
          "Renewals",
          "Client satisfaction tracking",
          "Other"
        ]
      },
      {
        key: "cs_q9_client_communications_meeting_notes",
        label: "How are client communications, meeting notes, feedback and follow-up actions managed?",
        type: "textarea"
      },
      {
        key: "cs_q9_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Client requests per month",
            options: [
              "Under 50",
              "50–200",
              "201–1000",
              "Over 1000",
              "Not sure"
            ]
          },
          {
            label: "Typical initial response time",
            options: [
              "Under 4 hours",
              "4–24 hours",
              "Over 24 hours",
              "Not sure"
            ]
          },
          {
            label: "Repeat / renewal business as share of revenue",
            options: [
              "Under 25%",
              "25–50%",
              "Over 50%",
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
    description: "Profitability, workforce management and paperwork.",
    questions: [
      {
        key: "cs_q10_major_finance_challenges",
        label: "Major finance challenges",
        type: "checkbox",
        options: [
          "Project costing",
          "Margin tracking",
          "Time-based billing",
          "Expense claims",
          "Collections",
          "Cash flow",
          "Tax / Reporting",
          "Other"
        ]
      },
      {
        key: "cs_q10_major_hr_challenges",
        label: "Major HR challenges",
        type: "checkbox",
        options: [
          "Recruitment",
          "Skills tracking",
          "Performance reviews",
          "Training",
          "Retention",
          "Payroll",
          "Employee records",
          "Other"
        ]
      },
      {
        key: "cs_q10_major_administrative_challenges",
        label: "Major administrative challenges",
        type: "checkbox",
        options: [
          "Contracts / NDAs",
          "Document management",
          "Approvals",
          "Travel administration",
          "Timesheet follow-up",
          "Compliance records",
          "Management reports",
          "Other"
        ]
      },
      {
        key: "cs_q10_repetitive_activities_consume_most",
        label: "Which repetitive activities consume the most employee time?",
        type: "textarea"
      },
      {
        key: "cs_q10_approximate_performance_indicators",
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
          },
          {
            label: "Average invoice collection time",
            options: [
              "Under 30 days",
              "30–60 days",
              "Over 60 days",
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
        key: "cs_q11_years_digital_historical_business",
        label: "Years of digital historical business data",
        type: "radio",
        options: [
          "None",
          "Under 1 year",
          "1–3 years",
          "Over 3 years",
          "Not sure"
        ]
      },
      {
        key: "cs_q11_historical_effort_revenue_costs",
        label: "Can historical effort, revenue and costs be viewed by engagement?",
        type: "radio",
        options: [
          "Yes, project level",
          "Partially",
          "Aggregate only",
          "Not sure"
        ]
      },
      {
        key: "cs_q11_available_data_assets",
        label: "Available data or assets",
        type: "checkbox",
        options: [
          "Past proposals / RFPs",
          "Research reports / Templates",
          "Project deliverables",
          "Timesheets / Skills records",
          "CRM / Client communications",
          "Project plans / Status reports",
          "Invoices / Cost records",
          "Other"
        ]
      },
      {
        key: "cs_q11_complete_reliable_data_top",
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
        key: "cs_q11_business_data_stored_cloud",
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
        key: "cs_q11_client_contracts_restrict_use",
        label: "Do client contracts restrict use of client data in AI tools or across engagements?",
        type: "radio",
        options: [
          "Yes",
          "No",
          "Depends on client / Contract",
          "Not sure"
        ]
      },
      {
        key: "cs_q11_preferred_approach",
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
        key: "cs_q11_indicative_first_year_budget",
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
        key: "cs_q11_expected_timeline",
        label: "Expected timeline",
        type: "radio",
        options: [
          "Immediately",
          "Within 3 months",
          "3–6 months",
          "6–12 months",
          "Exploring only"
        ]
      },
      {
        key: "cs_q11_concerns_about_ai_adoption",
        label: "Concerns about AI adoption",
        type: "checkbox",
        options: [
          "Cost / ROI",
          "Client confidentiality",
          "IP protection",
          "Accuracy / Source reliability",
          "Staff adoption",
          "Integration / Data quality",
          "Human review / Accountability",
          "Other"
        ]
      },
      {
        key: "cs_q11_would_evaluate_approve_ai",
        label: "Who would evaluate or approve an AI initiative? (name / role)",
        type: "textarea",
        required: true
      },
      {
        key: "cs_q11_measurable_result_should_improve",
        label: "Which measurable result should improve within six months? Give current and target values if known.",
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
        key: "cs_q12_other_important_business_information",
        label: "Any other important business information or challenges?",
        type: "textarea"
      },
      {
        key: "cs_q12_open_follow_up_discovery",
        label: "Open to a follow-up discovery meeting and a walkthrough of your top-priority process?",
        type: "radio",
        options: [
          "Yes, both",
          "Meeting only",
          "To be discussed",
          "No"
        ]
      },
      {
        key: "cs_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is accurate to the best of my knowledge and may be used by A2000 to prepare the AI Enablement discovery assessment.",
        required: true
      }
    ]
  }
];
