import type { SectionDefinition } from "./hospital-seed";

/** Creative Industry Discovery Assessment - converted from A2000_Creative-Industry-Discovery-Assessment_Printable. */
export const CREATIVE_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Management",
    description: "Business model, services, markets and scale.",
    questions: [
      {
        key: "cr_q1_company_name",
        label: "Company name",
        type: "text",
        placeholder: "Full registered name of the company",
        required: true
      },
      {
        key: "cr_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "cr_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "cr_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "cr_q1_locations",
        label: "Operational locations",
        type: "text",
        placeholder: "e.g., Head office in Chennai; branches in Bengaluru and Pune"
      },
      {
        key: "cr_q1_type_creative_business",
        label: "Type of creative business",
        type: "checkbox",
        options: [
          "Graphic design / Branding",
          "Animation / Motion graphics",
          "Photography / Videography",
          "Content production",
          "Visual effects / 3D",
          "Illustration / Digital art",
          "Multidisciplinary studio",
          "Other"
        ]
      },
      {
        key: "cr_q1_engagement_models",
        label: "Engagement models",
        type: "checkbox",
        options: [
          "Fixed-fee projects",
          "Retainers",
          "Hourly / Daily billing",
          "Licensing / Royalties",
          "Production contracts",
          "Freelance assignments",
          "Other"
        ]
      },
      {
        key: "cr_q1_main_markets",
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
        key: "cr_q1_number_employees",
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
        key: "cr_q1_annual_turnover",
        label: "Annual turnover",
        type: "radio",
        options: [
          "Under ₹10 Cr",
          "₹10–50 Cr",
          "Above ₹50–250 Cr",
          "Above ₹250–1000 Cr",
          "Over ₹1000 Cr",
          "Prefer not to disclose"
        ]
      },
      {
        key: "cr_q1_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Active projects",
            options: [
              "Under 10",
              "10–50",
              "51–200",
              "Over 200",
              "Not sure"
            ]
          },
          {
            label: "Creative staff (including regular freelancers)",
            options: [
              "Under 10",
              "10–50",
              "51–200",
              "Over 200",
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
        key: "cr_q2_rank_top_three_areas",
        label: "Rank your top three areas to improve",
        type: "rank",
        gridRows: [
          "Client briefing / Concept development",
          "Creative design / Production",
          "Asset management / IP",
          "Project planning / Resource allocation",
          "Quality / Revisions / Approvals",
          "Business development",
          "Client service",
          "Finance",
          "HR / Administration",
          "Reporting / Analytics"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority.",
        required: true
      },
      {
        key: "cr_q2_single_biggest_problem_want",
        label: "What is the single biggest problem you want solved?",
        type: "textarea",
        required: true
      },
      {
        key: "cr_q2_approximate_annual_cost_this",
        label: "Approximate annual cost of this problem",
        type: "radio",
        options: [
          "Under ₹10 lakh",
          "₹10–50 lakh",
          "Above ₹50 lakh–2 Cr",
          "Over ₹2 Cr",
          "Not sure"
        ]
      },
      {
        key: "cr_q2_main_business_goals_next",
        label: "Main business goals for the next 1–3 years",
        type: "checkbox",
        options: [
          "Grow revenue",
          "Improve margins",
          "Faster delivery",
          "Reduce rework",
          "Increase creative capacity",
          "Improve client retention",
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
    defaultDepartment: "IT / Creative Technology",
    description: "Systems, connectivity and how work is recorded.",
    questions: [
      {
        key: "cr_q3_systems_currently_use",
        label: "Systems currently in use (mention product names if known)",
        type: "checkbox",
        options: [
          "Design / Editing software",
          "3D / Animation tools",
          "Digital asset management",
          "Project management",
          "CRM",
          "ERP / Accounting",
          "Excel / Paper",
          "Other"
        ]
      },
      {
        key: "cr_q3_departments_connected",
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
        key: "cr_q3_house_it_team",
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
        key: "cr_q3_work_recorded",
        label: "How is work recorded?",
        type: "rating_grid",
        gridColumns: [
          "Paper",
          "Excel",
          "Software",
          "Mixed"
        ],
        gridRows: [
          "Briefs / Concepts",
          "Production",
          "Assets / Rights",
          "Projects / Resources",
          "Reviews / Approvals",
          "Sales / Clients",
          "Finance / HR"
        ],
        helpText: "Select one per row. Skip rows that do not apply."
      },
      {
        key: "cr_q3_using_ai_automation_tools",
        label: "Are you using any AI or automation tools? Mention tools and purpose .",
        type: "textarea"
      }
    ]
  },
  {
    number: 4,
    key: "client_briefing_concept_development",
    title: "4. Client Briefing & Concept Development",
    defaultDepartment: "Creative Directors",
    description: "Brief quality, research and concept preparation.",
    questions: [
      {
        key: "cr_q4_current_activities_methods",
        label: "Current activities / methods",
        type: "checkbox",
        options: [
          "Client interviews",
          "Brief preparation",
          "Reference research",
          "Mood boards",
          "Storyboards",
          "Concept pitches",
          "Style exploration",
          "Other"
        ]
      },
      {
        key: "cr_q4_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Incomplete briefs",
          "Unclear expectations",
          "Reference search",
          "Concept preparation time",
          "Changing requirements",
          "Estimating effort",
          "Repeated concept work",
          "Other"
        ]
      },
      {
        key: "cr_q4_briefs_references_concepts_client",
        label: "How are briefs, references, concepts and client requirements recorded and retrieved?",
        type: "textarea"
      },
      {
        key: "cr_q4_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Time from brief to first concept",
            options: [
              "Under 1 day",
              "1–3 days",
              "4–7 days",
              "Over 7 days",
              "Not sure"
            ]
          },
          {
            label: "Projects requiring brief clarification after work starts",
            options: [
              "Under 10%",
              "10–25%",
              "Over 25%",
              "Not sure"
            ]
          },
          {
            label: "Staff hours per week on reference research",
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
    number: 5,
    key: "creative_design_content_production",
    title: "5. Creative Design & Content Production",
    defaultDepartment: "Creative / Production Team",
    description: "Creative output, repetitive production tasks and turnaround.",
    questions: [
      {
        key: "cr_q5_current_activities_methods",
        label: "Current activities / methods",
        type: "checkbox",
        options: [
          "Graphic design",
          "Illustration",
          "Photo editing",
          "Video editing",
          "Animation / Motion graphics",
          "3D / VFX",
          "Content adaptation",
          "Other"
        ]
      },
      {
        key: "cr_q5_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Repetitive editing",
          "Resizing / Format adaptation",
          "Rendering delays",
          "Manual transcription / Captions",
          "Inconsistent output",
          "Production bottlenecks",
          "File compatibility",
          "Other"
        ]
      },
      {
        key: "cr_q5_creative_tasks_source_files",
        label: "How are creative tasks, source files, production stages and output formats managed?",
        type: "textarea"
      },
      {
        key: "cr_q5_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Creative deliverables completed per month",
            options: [
              "Under 50",
              "50–200",
              "201–1000",
              "Over 1000",
              "Not sure"
            ]
          },
          {
            label: "Staff hours per week on repetitive editing / adaptation",
            options: [
              "Under 20",
              "20–60",
              "Over 60",
              "Not sure"
            ]
          },
          {
            label: "Deliverables missing planned production deadlines",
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
    key: "digital_asset_management_intellectual_property",
    title: "6. Digital Asset Management & Intellectual Property",
    defaultDepartment: "Asset Management",
    description: "Asset storage, retrieval, reuse and rights tracking.",
    questions: [
      {
        key: "cr_q6_current_activities_methods",
        label: "Current activities / methods",
        type: "checkbox",
        options: [
          "Local drives",
          "Shared network storage",
          "Cloud folders",
          "Digital asset management system",
          "Project folders",
          "Stock asset libraries",
          "Physical archives",
          "Other"
        ]
      },
      {
        key: "cr_q6_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Finding assets",
          "Duplicate files",
          "Version confusion",
          "Missing metadata",
          "Licence tracking",
          "Usage rights / Consent",
          "Storage costs",
          "Other"
        ]
      },
      {
        key: "cr_q6_source_files_metadata_licences",
        label: "How are source files, metadata, licences, usage permissions and asset versions maintained?",
        type: "textarea"
      },
      {
        key: "cr_q6_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Average time to locate an existing asset",
            options: [
              "Under 5 min",
              "5–15 min",
              "Over 15 min",
              "Not sure"
            ]
          },
          {
            label: "Staff hours per week searching / organising assets",
            options: [
              "Under 10",
              "10–30",
              "Over 30",
              "Not sure"
            ]
          },
          {
            label: "Projects recreating assets because originals cannot be found",
            options: [
              "Under 5%",
              "5–15%",
              "Over 15%",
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
    key: "project_planning_resource_management",
    title: "7. Project Planning & Resource Management",
    defaultDepartment: "Project Managers",
    description: "Scheduling, capacity, freelancers and project effort.",
    questions: [
      {
        key: "cr_q7_current_activities_methods",
        label: "Current activities / methods",
        type: "checkbox",
        options: [
          "Project scheduling",
          "Task allocation",
          "Skills matching",
          "Timesheets",
          "Freelancer coordination",
          "Capacity planning",
          "Budget tracking",
          "Other"
        ]
      },
      {
        key: "cr_q7_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Overbooking",
          "Idle capacity",
          "Unrealistic estimates",
          "Missed deadlines",
          "Freelancer availability",
          "Untracked effort",
          "Scope changes",
          "Other"
        ]
      },
      {
        key: "cr_q7_schedules_staff_availability_project",
        label: "How are schedules, staff availability, project budgets and actual hours tracked?",
        type: "textarea"
      },
      {
        key: "cr_q7_approximate_performance_indicators",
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
            label: "Projects exceeding estimated effort",
            options: [
              "Under 10%",
              "10–25%",
              "Over 25%",
              "Not sure"
            ]
          },
          {
            label: "Staff hours per week on scheduling / reporting",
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
    key: "quality_control_revisions_approvals",
    title: "8. Quality Control, Revisions & Approvals",
    defaultDepartment: "Creative Leads",
    description: "Review workflows, brand consistency and approval delays.",
    questions: [
      {
        key: "cr_q8_current_activities_methods",
        label: "Current activities / methods",
        type: "checkbox",
        options: [
          "Internal creative review",
          "Brand guideline checks",
          "Technical format checks",
          "Proofreading",
          "Client review",
          "Rights clearance",
          "Final delivery checks",
          "Other"
        ]
      },
      {
        key: "cr_q8_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Inconsistent branding",
          "Version confusion",
          "Repeated revisions",
          "Scattered feedback",
          "Approval delays",
          "Technical errors",
          "Unrecorded sign-offs",
          "Other"
        ]
      },
      {
        key: "cr_q8_feedback_revisions_quality_checks",
        label: "How are feedback, revisions, quality checks and final approvals documented?",
        type: "textarea"
      },
      {
        key: "cr_q8_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Average revision rounds per deliverable",
            options: [
              "0–1",
              "2–3",
              "4 or more",
              "Not sure"
            ]
          },
          {
            label: "Average client approval turnaround",
            options: [
              "Under 1 day",
              "1–3 days",
              "Over 3 days",
              "Not sure"
            ]
          },
          {
            label: "Deliverables requiring major rework",
            options: [
              "Under 5%",
              "5–15%",
              "Over 15%",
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
    key: "business_development_client_relationships",
    title: "9. Business Development & Client Relationships",
    defaultDepartment: "Sales / Client Relations",
    description: "Lead conversion, proposals, communication and retention.",
    questions: [
      {
        key: "cr_q9_current_activities_methods",
        label: "Current activities / methods",
        type: "checkbox",
        options: [
          "Referrals",
          "Existing clients",
          "Portfolio / Website",
          "Social media",
          "Agency partnerships",
          "Marketplaces",
          "Direct outreach",
          "Other"
        ]
      },
      {
        key: "cr_q9_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Proposal preparation",
          "Pricing / Quotation",
          "Lead follow-up",
          "Portfolio updates",
          "Tracking client requests",
          "Client retention",
          "Feedback collection",
          "Other"
        ]
      },
      {
        key: "cr_q9_leads_proposals_client_communications",
        label: "How are leads, proposals, client communications, feedback and repeat business tracked?",
        type: "textarea"
      },
      {
        key: "cr_q9_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Average proposal preparation time",
            options: [
              "Under 1 day",
              "1–3 days",
              "Over 3 days",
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
          },
          {
            label: "Typical initial client response time",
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
    description: "Project profitability, workforce and paperwork.",
    questions: [
      {
        key: "cr_q10_major_finance_challenges",
        label: "Major finance challenges",
        type: "checkbox",
        options: [
          "Project costing",
          "Margin tracking",
          "Invoicing",
          "Freelancer payments",
          "Collections",
          "Cash flow",
          "Tax / Reporting",
          "Other"
        ]
      },
      {
        key: "cr_q10_major_hr_challenges",
        label: "Major HR challenges",
        type: "checkbox",
        options: [
          "Recruitment",
          "Skills tracking",
          "Workload allocation",
          "Training",
          "Retention",
          "Payroll",
          "Employee records",
          "Other"
        ]
      },
      {
        key: "cr_q10_major_administrative_challenges",
        label: "Major administrative challenges",
        type: "checkbox",
        options: [
          "Contracts / NDAs",
          "Licence renewals",
          "Approvals",
          "Vendor records",
          "Timesheets",
          "Document management",
          "Management reports",
          "Other"
        ]
      },
      {
        key: "cr_q10_repetitive_activities_consume_most",
        label: "Which repetitive activities consume the most employee time?",
        type: "textarea"
      },
      {
        key: "cr_q10_approximate_performance_indicators",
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
        key: "cr_q11_years_digital_historical_business",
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
        key: "cr_q11_historical_effort_revenue_costs",
        label: "Can historical effort, revenue and costs be viewed by project?",
        type: "radio",
        options: [
          "Yes, project level",
          "Partially",
          "Aggregate only",
          "Not sure"
        ]
      },
      {
        key: "cr_q11_available_data_assets",
        label: "Available data or assets",
        type: "checkbox",
        options: [
          "Client briefs / Brand guidelines",
          "Source files / Finished assets",
          "Asset metadata / Licences",
          "Project plans / Timesheets",
          "Feedback / Approval records",
          "Proposals / Client communications",
          "Invoices / Cost records",
          "Other"
        ]
      },
      {
        key: "cr_q11_complete_reliable_data_top",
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
        key: "cr_q11_business_data_stored_cloud",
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
        key: "cr_q11_client_contracts_asset_licences",
        label: "Do client contracts or asset licences restrict AI use, training or sharing?",
        type: "radio",
        options: [
          "Yes",
          "No",
          "Depends on client / Licence",
          "Not sure"
        ]
      },
      {
        key: "cr_q11_preferred_approach",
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
        key: "cr_q11_indicative_first_year_budget",
        label: "Indicative first-year budget",
        type: "radio",
        options: [
          "Under ₹5 lakh",
          "₹5–25 lakh",
          "Above ₹25 lakh–1 Cr",
          "Over ₹1 Cr",
          "To be decided"
        ]
      },
      {
        key: "cr_q11_expected_timeline",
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
        key: "cr_q11_concerns_about_ai_adoption",
        label: "Concerns about AI adoption",
        type: "checkbox",
        options: [
          "Cost / ROI",
          "Client confidentiality",
          "Copyright / Consent",
          "Brand consistency / Accuracy",
          "Creative control / Human review",
          "Staff adoption",
          "Integration / Data quality",
          "Other"
        ]
      },
      {
        key: "cr_q11_would_evaluate_approve_ai",
        label: "Who would evaluate or approve an AI initiative? (name / role)",
        type: "textarea",
        required: true
      },
      {
        key: "cr_q11_measurable_result_should_improve",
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
        key: "cr_q12_other_important_business_information",
        label: "Any other important business information or challenges?",
        type: "textarea"
      },
      {
        key: "cr_q12_open_follow_up_discovery",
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
        key: "cr_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is accurate to the best of my knowledge and may be used by A2000 to prepare the AI Enablement discovery assessment.",
        required: true
      }
    ]
  }
];
