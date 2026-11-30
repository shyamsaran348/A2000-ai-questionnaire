import type { SectionDefinition } from "./hospital-seed";

/** Testing, Inspection & Certification Discovery Assessment - converted from A2000_TIC_Industry_Discovery_Questions. */
export const TIC_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Management",
    description: "Business model, services and operating scale.",
    questions: [
      {
        key: "tic_q1_company_name",
        label: "Company name",
        type: "text",
        placeholder: "Full registered name of the company",
        required: true
      },
      {
        key: "tic_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "tic_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "tic_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "tic_q1_locations",
        label: "Operating locations",
        type: "text",
        placeholder: "e.g., Head office in Chennai; branches in Bengaluru and Pune"
      },
      {
        key: "tic_q1_type_organisation",
        label: "Type of organisation",
        type: "checkbox",
        options: [
          "Testing laboratory",
          "Inspection agency",
          "Certification body",
          "Calibration laboratory",
          "Audit / assessment firm",
          "Integrated TIC provider",
          "Other"
        ]
      },
      {
        key: "tic_q1_industries_served",
        label: "Industries served",
        type: "checkbox",
        options: [
          "Manufacturing / engineering",
          "Food / agriculture",
          "Construction / infrastructure",
          "Electrical / electronics",
          "Environmental / energy",
          "Consumer products",
          "Healthcare / life sciences",
          "Other"
        ]
      },
      {
        key: "tic_q1_number_employees",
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
        key: "tic_q1_annual_turnover",
        label: "Annual turnover",
        type: "radio",
        options: [
          "Under ₹10 Cr",
          "₹10–50 Cr",
          "Over ₹50–250 Cr",
          "Over ₹250 Cr",
          "Prefer not to disclose"
        ]
      },
      {
        key: "tic_q1_number_laboratories_branches_field",
        label: "Number of laboratories / branches and field inspectors (where applicable)",
        type: "textarea"
      }
    ]
  },
  {
    number: 2,
    key: "business_priorities",
    title: "2. Business Priorities",
    defaultDepartment: "Executive Leadership",
    description: "Identify the highest-value improvement opportunities.",
    questions: [
      {
        key: "tic_q2_rank_top_three_areas",
        label: "Rank your top three areas to improve",
        type: "rank",
        gridRows: [
          "Testing turnaround",
          "Field inspection",
          "Certification / audit",
          "Quality / compliance",
          "Equipment / resource utilisation",
          "Client acquisition",
          "Client service",
          "Finance / administration",
          "Reporting / analytics"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority.",
        required: true
      },
      {
        key: "tic_q2_single_biggest_problem_want",
        label: "What is the single biggest problem you want solved?",
        type: "textarea",
        required: true
      },
      {
        key: "tic_q2_estimated_annual_cost_this",
        label: "Estimated annual cost of this problem (lost revenue, rework or staff time)",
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
        key: "tic_q2_main_goals_next_1",
        label: "Main goals for the next 1–3 years",
        type: "checkbox",
        options: [
          "Increase service capacity",
          "Reduce turnaround time",
          "Improve margins",
          "Reduce rework",
          "Expand service scope",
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
    defaultDepartment: "IT / Systems",
    description: "Systems, connectivity and records.",
    questions: [
      {
        key: "tic_q3_systems_currently_used",
        label: "Systems currently used (mention product names if known)",
        type: "checkbox",
        options: [
          "LIMS",
          "Inspection / field service software",
          "Certification / audit platform",
          "QMS / document control",
          "ERP / accounting",
          "CRM / client portal",
          "Excel / paper",
          "Other"
        ]
      },
      {
        key: "tic_q3_systems_connected",
        label: "How are systems connected?",
        type: "radio",
        options: [
          "Integrated",
          "Partially integrated",
          "Separate systems",
          "Manual transfer",
          "Not sure"
        ]
      },
      {
        key: "tic_q3_house_it_team",
        label: "In-house IT team",
        type: "radio",
        options: [
          "None / outsourced",
          "1–3",
          "4–10",
          "Over 10"
        ]
      },
      {
        key: "tic_q3_work_recorded",
        label: "How is work recorded?",
        type: "rating_grid",
        gridColumns: [
          "Paper",
          "Excel",
          "Software",
          "Mixed"
        ],
        gridRows: [
          "Sample / test records",
          "Inspection",
          "Certification / audit",
          "Quality",
          "Equipment",
          "Client orders",
          "Finance / HR"
        ],
        helpText: "Select one per row. Skip rows that do not apply."
      },
      {
        key: "tic_q3_ai_automation_tools_currently",
        label: "Which AI or automation tools are currently used, and for what purpose?",
        type: "textarea"
      },
      {
        key: "tic_q3_where_records_stored_authorised",
        label: "Where are records stored, and can authorised staff export them?",
        type: "textarea"
      }
    ]
  },
  {
    number: 4,
    key: "testing_laboratory_operations",
    title: "4. Testing & Laboratory Operations",
    defaultDepartment: "Laboratory Management",
    description: "Sample handling, testing and reporting.",
    questions: [
      {
        key: "tic_q4_testing_activities",
        label: "Testing activities",
        type: "checkbox",
        options: [
          "Sample registration",
          "Sample preparation",
          "Instrument testing",
          "Manual testing",
          "Result review",
          "Report generation",
          "Sample storage / disposal",
          "Other"
        ]
      },
      {
        key: "tic_q4_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Sample backlog",
          "Manual result entry",
          "Repeated tests",
          "Instrument availability",
          "Report preparation",
          "Sample identification errors",
          "Turnaround delays",
          "Other"
        ]
      },
      {
        key: "tic_q4_samples_test_methods_instrument",
        label: "How are samples, test methods, instrument results and report approvals tracked?",
        type: "textarea"
      },
      {
        key: "tic_q4_testing_reporting_steps_consume",
        label: "Which testing or reporting steps consume the most staff time, and why?",
        type: "textarea"
      },
      {
        key: "tic_q4_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Samples / jobs per month",
            options: [
              "Under 100",
              "100–999",
              "1000–4999",
              "5000 or more",
              "Not sure"
            ]
          },
          {
            label: "Typical sample-to-approved-report time",
            options: [
              "Under 1 day",
              "1–3 days",
              "4–7 days",
              "Over 7 days",
              "Not sure"
            ]
          },
          {
            label: "Tests repeated due to internal errors",
            options: [
              "Under 2%",
              "2–5%",
              "Over 5%",
              "Not sure"
            ]
          },
          {
            label: "Staff hours per week on result entry / report preparation",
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
    number: 5,
    key: "inspection_field_operations",
    title: "5. Inspection & Field Operations",
    defaultDepartment: "Inspection Team",
    description: "Field execution, evidence capture and reporting.",
    questions: [
      {
        key: "tic_q5_inspection_activities",
        label: "Inspection activities",
        type: "checkbox",
        options: [
          "Incoming goods",
          "In-process inspection",
          "Final product inspection",
          "Site / asset inspection",
          "Supplier inspection",
          "Visual / dimensional checks",
          "Non-destructive testing",
          "Other"
        ]
      },
      {
        key: "tic_q5_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Inspector travel / scheduling",
          "Inconsistent findings",
          "Manual checklists",
          "Evidence retrieval",
          "Report delays",
          "Repeat visits",
          "Limited site connectivity",
          "Other"
        ]
      },
      {
        key: "tic_q5_inspection_assignments_checklists_photographs",
        label: "How are inspection assignments, checklists, photographs and findings recorded?",
        type: "textarea"
      },
      {
        key: "tic_q5_inspection_tasks_require_repeated",
        label: "Which inspection tasks require repeated manual review or data entry?",
        type: "textarea"
      },
      {
        key: "tic_q5_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Inspections per month",
            options: [
              "Under 50",
              "50–199",
              "200–999",
              "1000 or more",
              "Not sure"
            ]
          },
          {
            label: "Time to prepare an inspection report",
            options: [
              "Under 1 hour",
              "1–4 hours",
              "Over 4 hours",
              "Not sure"
            ]
          },
          {
            label: "Repeat visits due to incomplete evidence or errors",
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
    number: 6,
    key: "certification_auditing_assessment",
    title: "6. Certification, Auditing & Assessment",
    defaultDepartment: "Certification Team",
    description: "Application review, audits and certification lifecycle.",
    questions: [
      {
        key: "tic_q6_activities_performed",
        label: "Activities performed",
        type: "checkbox",
        options: [
          "Application review",
          "Scope / eligibility review",
          "Audit planning",
          "Evidence review",
          "Nonconformity follow-up",
          "Certification decision support",
          "Surveillance / renewal",
          "Other"
        ]
      },
      {
        key: "tic_q6_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Incomplete applications",
          "Manual evidence review",
          "Audit scheduling",
          "Inconsistent documentation",
          "Corrective action delays",
          "Renewal tracking",
          "Decision backlog",
          "Other"
        ]
      },
      {
        key: "tic_q6_audit_evidence_findings_corrective",
        label: "How are audit evidence, findings, corrective actions and certification decisions tracked?",
        type: "textarea"
      },
      {
        key: "tic_q6_steps_delay_completion_most",
        label: "Which steps delay completion most often, excluding mandatory waiting periods?",
        type: "textarea"
      },
      {
        key: "tic_q6_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Applications / audits per month",
            options: [
              "Under 20",
              "20–99",
              "100–499",
              "500 or more",
              "Not sure"
            ]
          },
          {
            label: "Staff hours per week reviewing evidence / preparing reports",
            options: [
              "Under 10",
              "10–40",
              "Over 40",
              "Not sure"
            ]
          },
          {
            label: "Cases delayed beyond agreed turnaround",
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
    key: "quality_accreditation_regulatory_compliance",
    title: "7. Quality, Accreditation & Regulatory Compliance",
    defaultDepartment: "Quality / Compliance",
    description: "Traceability, impartiality and quality management.",
    questions: [
      {
        key: "tic_q7_applicable_standards_requirements",
        label: "Applicable standards or requirements",
        type: "checkbox",
        options: [
          "ISO/IEC 17025",
          "ISO/IEC 17020",
          "ISO/IEC 17021-1",
          "ISO/IEC 17065",
          "ISO 9001",
          "Sector / regulator requirements",
          "None / Not sure",
          "Other"
        ]
      },
      {
        key: "tic_q7_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Document version control",
          "Traceability",
          "Audit preparation",
          "Nonconformity tracking",
          "Corrective actions",
          "Data integrity",
          "Impartiality / conflicts of interest",
          "Other"
        ]
      },
      {
        key: "tic_q7_controlled_procedures_audit_trails",
        label: "How are controlled procedures, audit trails, deviations and corrective actions maintained?",
        type: "textarea"
      },
      {
        key: "tic_q7_records_decisions_require_independent",
        label: "Which records or decisions require independent review, authorised sign-off or validated systems?",
        type: "textarea"
      },
      {
        key: "tic_q7_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Staff hours per month preparing audit / compliance evidence",
            options: [
              "Under 20",
              "20–80",
              "Over 80",
              "Not sure"
            ]
          },
          {
            label: "Typical time to close internal nonconformities",
            options: [
              "Under 7 days",
              "7–30 days",
              "Over 30 days",
              "Not sure"
            ]
          },
          {
            label: "Reports corrected after release",
            options: [
              "Under 1%",
              "1–5%",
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
    number: 8,
    key: "equipment_resource_operational_planning",
    title: "8. Equipment, Resource & Operational Planning",
    defaultDepartment: "Operations",
    description: "Capacity, calibration and utilisation.",
    questions: [
      {
        key: "tic_q8_resources_managed",
        label: "Resources managed",
        type: "checkbox",
        options: [
          "Laboratory instruments",
          "Calibration equipment",
          "Field inspection tools",
          "Testing consumables",
          "Qualified auditors / inspectors",
          "Laboratory staff",
          "Vehicles / travel",
          "Other"
        ]
      },
      {
        key: "tic_q8_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Equipment downtime",
          "Calibration scheduling",
          "Capacity bottlenecks",
          "Staff skill matching",
          "Consumable shortages",
          "Uneven workload",
          "Manual scheduling",
          "Other"
        ]
      },
      {
        key: "tic_q8_equipment_usage_calibration_due",
        label: "How are equipment usage, calibration due dates, maintenance and staff qualifications tracked?",
        type: "textarea"
      },
      {
        key: "tic_q8_where_resource_constraints_cause",
        label: "Where do resource constraints cause lost capacity or delayed jobs?",
        type: "textarea"
      },
      {
        key: "tic_q8_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Unplanned equipment downtime per month",
            options: [
              "Under 5 hours",
              "5–20 hours",
              "Over 20 hours",
              "Not sure"
            ]
          },
          {
            label: "Average billable resource utilisation",
            options: [
              "Under 50%",
              "50–80%",
              "Over 80%",
              "Not sure"
            ]
          },
          {
            label: "Jobs delayed due to resource unavailability",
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
    description: "Enquiries, quotations, service and renewals.",
    questions: [
      {
        key: "tic_q9_client_channels",
        label: "Client channels",
        type: "checkbox",
        options: [
          "Direct sales",
          "Website / portal",
          "Email",
          "Phone / WhatsApp",
          "Tender / procurement portals",
          "Referral partners",
          "Repeat contracts",
          "Other"
        ]
      },
      {
        key: "tic_q9_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Slow quotations",
          "Complex scope estimation",
          "Low conversion",
          "Status enquiries",
          "Complaint resolution",
          "Renewal follow-up",
          "Service profitability visibility",
          "Other"
        ]
      },
      {
        key: "tic_q9_enquiries_quotations_service_status",
        label: "How are enquiries, quotations, service status, complaints and renewals tracked?",
        type: "textarea"
      },
      {
        key: "tic_q9_recurring_client_enquiries_quotation",
        label: "Which recurring client enquiries or quotation tasks take the most time?",
        type: "textarea"
      },
      {
        key: "tic_q9_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Typical quotation turnaround",
            options: [
              "Under 1 day",
              "1–3 days",
              "Over 3 days",
              "Not sure"
            ]
          },
          {
            label: "Quotation-to-order conversion",
            options: [
              "Under 20%",
              "20–50%",
              "Over 50%",
              "Not sure"
            ]
          },
          {
            label: "Client enquiries per month",
            options: [
              "Under 100",
              "100–499",
              "500 or more",
              "Not sure"
            ]
          },
          {
            label: "Typical first response time",
            options: [
              "Under 1 hour",
              "1–8 hours",
              "Over 8 hours",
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
    description: "Costing, workforce and paperwork.",
    questions: [
      {
        key: "tic_q10_major_finance_challenges",
        label: "Major finance challenges",
        type: "checkbox",
        options: [
          "Job costing",
          "Invoice preparation",
          "Margin tracking",
          "Collections",
          "Supplier payments",
          "Cash flow",
          "Tax / reporting",
          "Other"
        ]
      },
      {
        key: "tic_q10_major_hr_challenges",
        label: "Major HR challenges",
        type: "checkbox",
        options: [
          "Recruitment",
          "Competency records",
          "Training / qualification expiry",
          "Attendance",
          "Payroll",
          "Staff allocation",
          "Productivity",
          "Other"
        ]
      },
      {
        key: "tic_q10_major_administrative_challenges",
        label: "Major administrative challenges",
        type: "checkbox",
        options: [
          "Contracts",
          "Document filing",
          "Approvals",
          "Travel claims",
          "Compliance records",
          "Management reports",
          "Manual data entry",
          "Other"
        ]
      },
      {
        key: "tic_q10_repetitive_activities_consume_most",
        label: "Which repetitive activities consume the most employee time?",
        type: "textarea"
      },
      {
        key: "tic_q10_approximate_performance_indicators",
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
    description: "Data availability, constraints and measurable outcomes.",
    questions: [
      {
        key: "tic_q11_years_digital_historical_data",
        label: "Years of digital historical data",
        type: "radio",
        options: [
          "Under 1 year",
          "1–3 years",
          "Over 3 years",
          "Not sure"
        ]
      },
      {
        key: "tic_q11_available_data_assets",
        label: "Available data assets",
        type: "checkbox",
        options: [
          "Sample / instrument results",
          "Inspection photos / checklists",
          "Audit evidence / reports",
          "Certification / renewal records",
          "Equipment / calibration logs",
          "Client / job records",
          "Financial / timesheet records",
          "Other"
        ]
      },
      {
        key: "tic_q11_records_linked_sample_job",
        label: "Can records be linked by sample, job, asset or certificate ID?",
        type: "radio",
        options: [
          "Yes, consistently",
          "Partially",
          "No",
          "Not sure"
        ]
      },
      {
        key: "tic_q11_reliable_data_top_three",
        label: "How reliable is data for your top three areas?",
        type: "radio",
        options: [
          "Mostly complete",
          "Some missing / inconsistent records",
          "Mostly manual / incomplete",
          "Not sure"
        ]
      },
      {
        key: "tic_q11_business_data_stored_cloud",
        label: "Can business data be stored on the cloud?",
        type: "radio",
        options: [
          "Yes",
          "On-premise only",
          "Needs approval",
          "Not sure"
        ]
      },
      {
        key: "tic_q11_client_contracts_accreditation_regulators",
        label: "Do client contracts, accreditation or regulators restrict data sharing or automated processing?",
        type: "radio",
        options: [
          "Yes",
          "No",
          "Not sure"
        ]
      },
      {
        key: "tic_q11_activities_require_validated_outputs",
        label: "Which activities require validated outputs, independent review or authorised human decisions?",
        type: "textarea"
      },
      {
        key: "tic_q11_preferred_approach",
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
        key: "tic_q11_indicative_first_year_budget",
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
        key: "tic_q11_expected_timeline",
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
        key: "tic_q11_concerns_about_ai_adoption",
        label: "Concerns about AI adoption",
        type: "checkbox",
        options: [
          "Cost / ROI",
          "Client confidentiality",
          "Accuracy / validation",
          "Accreditation / impartiality",
          "Integration",
          "Data quality",
          "Staff adoption",
          "Other"
        ]
      },
      {
        key: "tic_q11_would_evaluate_approve_ai",
        label: "Who would evaluate or approve an AI initiative (name / role)?",
        type: "textarea",
        required: true
      },
      {
        key: "tic_q11_measurable_result_should_improve",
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
        key: "tic_q12_other_important_business_information",
        label: "Any other important business information or challenges?",
        type: "textarea"
      },
      {
        key: "tic_q12_open_follow_up_discovery",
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
        key: "tic_q12_filled_designation_date",
        label: "Filled by, designation and date",
        type: "text",
        helpText: "I confirm that the information provided is accurate to the best of my knowledge and may be used by A2000 to prepare the AI Enablement discovery assessment.",
        required: true
      }
    ]
  }
];
