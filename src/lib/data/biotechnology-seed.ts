import type { SectionDefinition } from "./hospital-seed";

/** Biotechnology Discovery Assessment - converted from A2000_Biotechnology-Discovery-Assessment_Printable. */
export const BIOTECHNOLOGY_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Management",
    description: "Business model, products, markets and scale.",
    questions: [
      {
        key: "bt_q1_company_name",
        label: "Company name",
        type: "text",
        placeholder: "Full registered name of the company",
        required: true
      },
      {
        key: "bt_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "bt_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "bt_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "bt_q1_locations",
        label: "Operational locations",
        type: "text",
        placeholder: "e.g., Head office in Chennai; branches in Bengaluru and Pune"
      },
      {
        key: "bt_q1_type_business",
        label: "Type of business",
        type: "checkbox",
        options: [
          "Biopharmaceuticals",
          "Diagnostics / Genomics",
          "Agricultural biotechnology",
          "Industrial biotechnology",
          "Research / CRO",
          "Contract manufacturing / CDMO",
          "Biotech tools / Reagents",
          "Other"
        ]
      },
      {
        key: "bt_q1_primary_activities",
        label: "Primary activities",
        type: "checkbox",
        options: [
          "Research",
          "Product development",
          "Testing services",
          "Manufacturing",
          "Clinical development",
          "Commercialisation",
          "Other"
        ]
      },
      {
        key: "bt_q1_main_markets",
        label: "Main markets",
        type: "radio",
        options: [
          "Domestic only",
          "Mostly domestic",
          "Mostly export",
          "Export only"
        ]
      },
      {
        key: "bt_q1_number_employees",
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
        key: "bt_q1_annual_turnover",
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
        key: "bt_q1_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Active R&D projects",
            options: [
              "None",
              "1–5",
              "6–20",
              "Over 20",
              "Not sure"
            ]
          },
          {
            label: "Laboratory / production sites",
            options: [
              "1",
              "2–5",
              "Over 5",
              "Not sure"
            ]
          },
          {
            label: "Commercial products / services",
            options: [
              "None",
              "1–10",
              "11–50",
              "Over 50",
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
        key: "bt_q2_rank_top_three_areas",
        label: "Rank your top three areas to improve",
        type: "rank",
        gridRows: [
          "R&D / Discovery",
          "Laboratory testing",
          "Manufacturing",
          "Quality / Compliance",
          "Supply chain",
          "Sales / Customer service",
          "Finance / HR",
          "Reporting / Analytics"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority.",
        required: true
      },
      {
        key: "bt_q2_single_biggest_problem_want",
        label: "What is the single biggest problem you want solved?",
        type: "textarea",
        required: true
      },
      {
        key: "bt_q2_approximate_annual_cost_this",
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
        key: "bt_q2_main_goals_next_1",
        label: "Main goals for the next 1–3 years",
        type: "checkbox",
        options: [
          "Faster R&D",
          "Improve yield",
          "Reduce operating costs",
          "Improve quality",
          "Accelerate commercialisation",
          "Expand capacity",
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
    defaultDepartment: "IT / Informatics",
    description: "Systems, connectivity and record management.",
    questions: [
      {
        key: "bt_q3_systems_currently_use",
        label: "Systems currently in use (mention product names if known)",
        type: "checkbox",
        options: [
          "ERP / Accounting",
          "LIMS",
          "ELN / Research records",
          "MES / SCADA",
          "QMS / Regulatory systems",
          "Bioinformatics platforms",
          "Excel / Paper",
          "Other"
        ]
      },
      {
        key: "bt_q3_departments_connected",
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
        key: "bt_q3_house_it_team",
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
        key: "bt_q3_work_recorded_each_area",
        label: "How is work recorded in each area?",
        type: "rating_grid",
        gridColumns: [
          "Paper",
          "Excel",
          "Software",
          "Mixed"
        ],
        gridRows: [
          "R&D",
          "Laboratory",
          "Manufacturing",
          "Quality",
          "Inventory",
          "Sales",
          "Finance / HR"
        ],
        helpText: "Select one per row. Skip rows that do not apply."
      },
      {
        key: "bt_q3_using_ai_automation_tools",
        label: "Are you using any AI or automation tools? Mention tools and purpose .",
        type: "textarea"
      }
    ]
  },
  {
    number: 4,
    key: "research_development",
    title: "4. Research & Development",
    defaultDepartment: "R&D Team",
    description: "Research workflows, information access and development efficiency.",
    questions: [
      {
        key: "bt_q4_research_activities",
        label: "Research activities",
        type: "checkbox",
        options: [
          "Literature / Patent review",
          "Computational analysis",
          "Assay development",
          "Product development",
          "Experimental studies",
          "Clinical research coordination",
          "Technology transfer",
          "Other"
        ]
      },
      {
        key: "bt_q4_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Literature review effort",
          "Fragmented research data",
          "Repeated experiments",
          "Slow analysis",
          "Project delays",
          "Knowledge sharing",
          "Documentation",
          "Other"
        ]
      },
      {
        key: "bt_q4_research_projects_experimental_results",
        label: "How are research projects, experimental results and milestones recorded?",
        type: "textarea"
      },
      {
        key: "bt_q4_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Active research projects",
            options: [
              "1–5",
              "6–20",
              "Over 20",
              "Not sure"
            ]
          },
          {
            label: "Staff hours per week on literature review / manual analysis",
            options: [
              "Under 10",
              "10–40",
              "Over 40",
              "Not sure"
            ]
          },
          {
            label: "Projects missing planned milestones",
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
    key: "laboratory_operations_testing",
    title: "5. Laboratory Operations & Testing",
    defaultDepartment: "Laboratory Management",
    description: "Sample tracking, testing efficiency and reporting.",
    questions: [
      {
        key: "bt_q5_laboratory_activities",
        label: "Laboratory activities",
        type: "checkbox",
        options: [
          "Sample registration",
          "Analytical testing",
          "Molecular testing",
          "Microbiology testing",
          "Instrument operation",
          "Result review",
          "Report generation",
          "Other"
        ]
      },
      {
        key: "bt_q5_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Sample tracking",
          "Testing backlog",
          "Repeat tests",
          "Instrument downtime",
          "Manual data entry",
          "Result reporting",
          "Data consistency",
          "Other"
        ]
      },
      {
        key: "bt_q5_samples_instrument_results_test",
        label: "How are samples, instrument results and test reports tracked?",
        type: "textarea"
      },
      {
        key: "bt_q5_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Samples tested per month",
            options: [
              "Under 100",
              "100–1000",
              "Over 1000",
              "Not sure"
            ]
          },
          {
            label: "Typical test turnaround (days; specify test type if known)",
            options: [
              "Under 2",
              "2–7",
              "Over 7",
              "Not sure"
            ]
          },
          {
            label: "Tests repeated due to operational errors",
            options: [
              "Under 2%",
              "2–5%",
              "Over 5%",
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
    key: "bioprocessing_manufacturing",
    title: "6. Bioprocessing & Manufacturing",
    defaultDepartment: "Production Team",
    description: "Production visibility, yield and operational efficiency.",
    questions: [
      {
        key: "bt_q6_activities_performed",
        label: "Activities performed",
        type: "checkbox",
        options: [
          "Upstream processing",
          "Downstream processing",
          "Formulation / Filling",
          "Packaging",
          "Production planning",
          "Equipment maintenance",
          "Batch documentation",
          "Other"
        ]
      },
      {
        key: "bt_q6_level_automation",
        label: "Level of automation",
        type: "checkbox",
        options: [
          "Mostly manual",
          "Partially automated",
          "Highly automated",
          "Mixed",
          "Not sure"
        ]
      },
      {
        key: "bt_q6_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Yield variation",
          "Batch delays",
          "Equipment downtime",
          "Process deviations",
          "Capacity planning",
          "Manual batch records",
          "Material wastage",
          "Other"
        ]
      },
      {
        key: "bt_q6_batch_progress_equipment_performance",
        label: "How are batch progress, equipment performance and production records monitored?",
        type: "textarea"
      },
      {
        key: "bt_q6_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Batches per month",
            options: [
              "Under 10",
              "10–50",
              "Over 50",
              "Not sure"
            ]
          },
          {
            label: "Batches delayed against plan",
            options: [
              "Under 5%",
              "5–15%",
              "Over 15%",
              "Not sure"
            ]
          },
          {
            label: "Unplanned equipment downtime per month (hours)",
            options: [
              "Under 10",
              "10–40",
              "Over 40",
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
    key: "quality_assurance_regulatory_compliance",
    title: "7. Quality Assurance & Regulatory Compliance",
    defaultDepartment: "Quality / Regulatory Affairs",
    description: "Quality records, audits and regulatory documentation.",
    questions: [
      {
        key: "bt_q7_applicable_requirements",
        label: "Applicable requirements",
        type: "checkbox",
        options: [
          "GMP",
          "GLP",
          "GCP",
          "ISO standards",
          "CDSCO / Local regulators",
          "US FDA / EMA requirements",
          "Biosafety requirements",
          "Other"
        ]
      },
      {
        key: "bt_q7_quality_activities",
        label: "Quality activities",
        type: "checkbox",
        options: [
          "Batch review",
          "Deviation / CAPA",
          "Change control",
          "Audit management",
          "Document control",
          "Validation",
          "Regulatory submissions",
          "Other"
        ]
      },
      {
        key: "bt_q7_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Manual review",
          "Incomplete records",
          "Audit preparation",
          "Deviation closure",
          "Traceability",
          "Document version control",
          "Submission delays",
          "Other"
        ]
      },
      {
        key: "bt_q7_quality_records_deviations_regulatory",
        label: "How are quality records, deviations and regulatory documents maintained?",
        type: "textarea"
      },
      {
        key: "bt_q7_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Deviations per month",
            options: [
              "None",
              "1–10",
              "Over 10",
              "Not sure"
            ]
          },
          {
            label: "Average deviation closure time (days)",
            options: [
              "Under 15",
              "15–30",
              "Over 30",
              "Not sure"
            ]
          },
          {
            label: "Staff hours per month on audit / compliance documentation",
            options: [
              "Under 20",
              "20–80",
              "Over 80",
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
    key: "procurement_inventory_supply_chain",
    title: "8. Procurement, Inventory & Supply Chain",
    defaultDepartment: "Procurement / Operations",
    description: "Supplier reliability, stock visibility and storage.",
    questions: [
      {
        key: "bt_q8_materials_procured",
        label: "Materials procured",
        type: "checkbox",
        options: [
          "Reagents / Chemicals",
          "Culture media",
          "Consumables",
          "Equipment / Spares",
          "Reference standards",
          "Packaging",
          "Contract services",
          "Other"
        ]
      },
      {
        key: "bt_q8_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Supplier delays",
          "Stockouts",
          "Expiry / Wastage",
          "Cold-chain monitoring",
          "Lot traceability",
          "Cost fluctuations",
          "Inventory reconciliation",
          "Other"
        ]
      },
      {
        key: "bt_q8_purchases_lot_numbers_expiry",
        label: "How are purchases, lot numbers, expiry dates and storage conditions tracked?",
        type: "textarea"
      },
      {
        key: "bt_q8_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Purchase orders per month",
            options: [
              "Under 50",
              "50–200",
              "Over 200",
              "Not sure"
            ]
          },
          {
            label: "Supplier deliveries arriving late",
            options: [
              "Under 10%",
              "10–25%",
              "Over 25%",
              "Not sure"
            ]
          },
          {
            label: "Inventory value written off due to expiry annually",
            options: [
              "Under 2%",
              "2–5%",
              "Over 5%",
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
    key: "business_development_customer_relationships",
    title: "9. Business Development & Customer Relationships",
    defaultDepartment: "Sales / Client Relations",
    description: "Commercial opportunities, proposals and service effort.",
    questions: [
      {
        key: "bt_q9_customer_segments",
        label: "Customer segments",
        type: "checkbox",
        options: [
          "Pharma / Biotech firms",
          "Hospitals / Labs",
          "Research institutions",
          "Agriculture businesses",
          "Industrial clients",
          "Distributors",
          "Government agencies",
          "Other"
        ]
      },
      {
        key: "bt_q9_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Lead generation",
          "Proposal preparation",
          "Demand forecasting",
          "Pricing / Contracts",
          "Technical enquiries",
          "Order tracking",
          "Customer retention",
          "Other"
        ]
      },
      {
        key: "bt_q9_leads_quotations_orders_customer",
        label: "How are leads, quotations, orders and customer enquiries managed?",
        type: "textarea"
      },
      {
        key: "bt_q9_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Proposals / quotations per month",
            options: [
              "Under 10",
              "10–50",
              "Over 50",
              "Not sure"
            ]
          },
          {
            label: "Typical proposal preparation time (days)",
            options: [
              "Under 2",
              "2–7",
              "Over 7",
              "Not sure"
            ]
          },
          {
            label: "Customer enquiries per month",
            options: [
              "Under 50",
              "50–200",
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
    number: 10,
    key: "finance_hr_administration",
    title: "10. Finance, HR & Administration",
    defaultDepartment: "Finance & Administration",
    description: "Costing, workforce management and repetitive paperwork.",
    questions: [
      {
        key: "bt_q10_major_finance_challenges",
        label: "Major finance challenges",
        type: "checkbox",
        options: [
          "Project costing",
          "R&D expenditure",
          "Invoicing",
          "Grant tracking",
          "Collections",
          "Cash flow",
          "Tax / Reporting",
          "Other"
        ]
      },
      {
        key: "bt_q10_major_hr_challenges",
        label: "Major HR challenges",
        type: "checkbox",
        options: [
          "Specialist recruitment",
          "Training records",
          "Attendance",
          "Payroll",
          "Resource allocation",
          "Skills tracking",
          "Employee records",
          "Other"
        ]
      },
      {
        key: "bt_q10_major_administrative_challenges",
        label: "Major administrative challenges",
        type: "checkbox",
        options: [
          "Contracts",
          "Approvals",
          "Document management",
          "Equipment records",
          "Grant paperwork",
          "Reports",
          "Vendor records",
          "Other"
        ]
      },
      {
        key: "bt_q10_repetitive_activities_consume_most",
        label: "Which repetitive activities consume the most employee time?",
        type: "textarea"
      },
      {
        key: "bt_q10_approximate_performance_indicators",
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
        key: "bt_q11_years_digital_historical_business",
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
        key: "bt_q11_records_linked_project_sample",
        label: "Can records be linked by project, sample or batch ID?",
        type: "radio",
        options: [
          "Yes, consistently",
          "Partially",
          "No",
          "Not sure / Not applicable"
        ]
      },
      {
        key: "bt_q11_available_data_assets",
        label: "Available data or assets",
        type: "checkbox",
        options: [
          "Research / ELN records",
          "Instrument / LIMS data",
          "Batch / Equipment records",
          "Quality / Audit records",
          "Genomic / Omics data",
          "Inventory / ERP data",
          "Commercial documents",
          "Other"
        ]
      },
      {
        key: "bt_q11_complete_reliable_data_top",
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
        key: "bt_q11_business_data_stored_cloud",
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
        key: "bt_q11_there_restrictions_sharing_research",
        label: "Are there restrictions on sharing research, clinical or proprietary data?",
        type: "radio",
        options: [
          "Yes",
          "No",
          "Not sure / Not applicable"
        ]
      },
      {
        key: "bt_q11_preferred_approach",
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
        key: "bt_q11_indicative_first_year_budget",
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
        key: "bt_q11_expected_timeline",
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
        key: "bt_q11_concerns_about_ai_adoption",
        label: "Concerns about AI adoption",
        type: "checkbox",
        options: [
          "Cost / ROI",
          "Data privacy / IP",
          "Accuracy / Reproducibility",
          "Validation / Regulatory acceptance",
          "Integration / Data quality",
          "Staff adoption",
          "Human oversight / Auditability",
          "Other"
        ]
      },
      {
        key: "bt_q11_would_evaluate_approve_ai",
        label: "Who would evaluate or approve an AI initiative? (name / role)",
        type: "textarea",
        required: true
      },
      {
        key: "bt_q11_measurable_result_should_improve",
        label: "Which measurable result should improve within six months? (give current and target values if known)",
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
        key: "bt_q12_other_important_business_information",
        label: "Any other important business information or challenges?",
        type: "textarea"
      },
      {
        key: "bt_q12_open_follow_up_discovery",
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
        key: "bt_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is accurate to the best of my knowledge and may be used by A2000 to prepare the AI Enablement discovery assessment.",
        required: true
      }
    ]
  }
];
