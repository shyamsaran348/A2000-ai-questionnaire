import type { SectionDefinition } from "./hospital-seed";

/** Electronics Discovery Assessment - converted from A2000_Electronics_Industry_Discovery_Questions. */
export const ELECTRONICS_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Management",
    description: "Business model, products and operational scale.",
    questions: [
      {
        key: "el_q1_company_name",
        label: "Company name",
        type: "text",
        placeholder: "Full registered name of the company",
        required: true
      },
      {
        key: "el_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "el_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "el_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "el_q1_locations",
        label: "Operational locations",
        type: "text",
        placeholder: "e.g., Head office in Chennai; branches in Bengaluru and Pune"
      },
      {
        key: "el_q1_type_business",
        label: "Type of business",
        type: "checkbox",
        options: [
          "OEM / Product manufacturer",
          "EMS / Contract assembly",
          "PCB / Component manufacturer",
          "Semiconductor design / Fabrication",
          "Industrial electronics",
          "Distribution / Trading",
          "Repair / Service",
          "Other"
        ]
      },
      {
        key: "el_q1_product_categories",
        label: "Product categories",
        type: "checkbox",
        options: [
          "Consumer electronics",
          "Electronic components / ICs",
          "PCBs / Assemblies",
          "Industrial controls",
          "Power electronics",
          "Telecom / IoT devices",
          "Test / Medical electronics",
          "Other"
        ]
      },
      {
        key: "el_q1_main_markets",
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
        key: "el_q1_employees",
        label: "Employees",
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
        key: "el_q1_annual_turnover",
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
        key: "el_q1_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Active product / part numbers",
            options: [
              "Under 100",
              "100–1000",
              "Over 1000",
              "Not sure"
            ]
          },
          {
            label: "Production sites",
            options: [
              "None",
              "1",
              "2–5",
              "Over 5",
              "Not sure"
            ]
          },
          {
            label: "Monthly units produced or handled",
            options: [
              "Under 1000",
              "1000–10000",
              "Over 10000",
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
    description: "Identify the highest-value improvement opportunities.",
    questions: [
      {
        key: "el_q2_rank_top_three_areas",
        label: "Rank your top three areas to improve",
        type: "rank",
        gridRows: [
          "Product engineering / NPI",
          "Procurement / Component sourcing",
          "Production / Yield",
          "Equipment reliability",
          "Quality / Testing",
          "Inventory / Traceability",
          "Sales / Demand planning",
          "After-sales / Warranty",
          "Finance / Administration",
          "Reporting / Analytics"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority.",
        required: true
      },
      {
        key: "el_q2_single_biggest_problem_want",
        label: "What is the single biggest problem you want solved? Which process is affected?",
        type: "textarea",
        required: true
      },
      {
        key: "el_q2_estimated_annual_cost_this",
        label: "Estimated annual cost of this problem",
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
        key: "el_q2_main_business_goals_next",
        label: "Main business goals for the next 1–3 years",
        type: "checkbox",
        options: [
          "Improve yield",
          "Reduce costs",
          "Increase capacity",
          "Faster product launches",
          "Improve delivery",
          "Grow revenue",
          "Reduce warranty costs",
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
    description: "Systems, connectivity and operational records.",
    questions: [
      {
        key: "el_q3_systems_use",
        label: "Systems in use (mention product names if known)",
        type: "checkbox",
        options: [
          "ERP / Accounting",
          "MES / Production systems",
          "EDA / CAD / PLM",
          "QMS / Test systems",
          "WMS / Barcode systems",
          "SCADA / Equipment monitoring",
          "CRM / Excel / Paper",
          "Other"
        ]
      },
      {
        key: "el_q3_software_names_key_systems",
        label: "Software names and key systems used",
        type: "textarea"
      },
      {
        key: "el_q3_departments_connected",
        label: "How are departments connected?",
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
        key: "el_q3_house_it_team",
        label: "In-house IT team",
        type: "radio",
        options: [
          "None / Outsourced",
          "1–3",
          "4–10",
          "Over 10"
        ]
      },
      {
        key: "el_q3_work_recorded",
        label: "How is work recorded?",
        type: "rating_grid",
        gridColumns: [
          "Paper",
          "Excel",
          "Software",
          "Mixed"
        ],
        gridRows: [
          "Engineering",
          "Purchasing",
          "Production",
          "Quality / Testing",
          "Inventory",
          "Sales / Service",
          "Finance / HR"
        ],
        helpText: "Select one per row. Skip rows that do not apply."
      },
      {
        key: "el_q3_ai_automation_tools_currently",
        label: "Are AI or automation tools currently used? Mention tools and purpose.",
        type: "textarea"
      }
    ]
  },
  {
    number: 4,
    key: "product_engineering_new_product_introduction",
    title: "4. Product Engineering & New Product Introduction",
    defaultDepartment: "Engineering / R&D",
    description: "Design changes, validation and product launch efficiency.",
    questions: [
      {
        key: "el_q4_activities_performed",
        label: "Activities performed",
        type: "checkbox",
        options: [
          "Circuit / PCB design",
          "Firmware development",
          "Prototyping",
          "Design validation",
          "BOM preparation",
          "Engineering change management",
          "Product qualification",
          "Other"
        ]
      },
      {
        key: "el_q4_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Repeated design revisions",
          "Component obsolescence",
          "Prototype delays",
          "Manual BOM updates",
          "Design-to-production handover",
          "Documentation errors",
          "Repeated validation",
          "Other"
        ]
      },
      {
        key: "el_q4_boms_design_versions_engineering",
        label: "How are BOMs, design versions, engineering changes and validation results tracked?",
        type: "textarea"
      },
      {
        key: "el_q4_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Time from design release to production readiness",
            options: [
              "Under 2 weeks",
              "2–8 weeks",
              "Over 8 weeks",
              "Not sure"
            ]
          },
          {
            label: "Engineering hours per week on repetitive documentation / BOM updates",
            options: [
              "Under 10",
              "10–40",
              "Over 40",
              "Not sure"
            ]
          },
          {
            label: "Product launches delayed in the past year",
            options: [
              "None",
              "1–3",
              "Over 3",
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
    key: "procurement_component_sourcing",
    title: "5. Procurement & Component Sourcing",
    defaultDepartment: "Procurement",
    description: "Component availability, supplier performance and purchasing effort.",
    questions: [
      {
        key: "el_q5_components_sourced",
        label: "Components sourced",
        type: "checkbox",
        options: [
          "ICs / Semiconductors",
          "Passive components",
          "PCBs",
          "Connectors / Cables",
          "Displays / Sensors",
          "Mechanical parts",
          "Finished electronics",
          "Other"
        ]
      },
      {
        key: "el_q5_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Long lead times",
          "Component shortages",
          "Price fluctuations",
          "Counterfeit / suspect parts",
          "Supplier quality",
          "Obsolescence",
          "Manual quotation comparison",
          "Other"
        ]
      },
      {
        key: "el_q5_supplier_quotations_approved_alternatives",
        label: "How are supplier quotations, approved alternatives, purchase orders and lead times tracked?",
        type: "textarea"
      },
      {
        key: "el_q5_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Purchase orders per month",
            options: [
              "Under 50",
              "50–200",
              "201–1000",
              "Over 1000",
              "Not sure"
            ]
          },
          {
            label: "Supplier deliveries arriving late",
            options: [
              "Under 5%",
              "5–15%",
              "Over 15%",
              "Not sure"
            ]
          },
          {
            label: "Production stoppages due to component shortages per month",
            options: [
              "None",
              "1–3",
              "Over 3",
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
    key: "production_equipment_management",
    title: "6. Production & Equipment Management",
    defaultDepartment: "Production / Maintenance",
    description: "Throughput, yield, equipment reliability and scheduling.",
    questions: [
      {
        key: "el_q6_production_activities",
        label: "Production activities",
        type: "checkbox",
        options: [
          "SMT / PCB assembly",
          "Through-hole assembly",
          "Semiconductor processing",
          "Final assembly",
          "Programming / Configuration",
          "Packaging",
          "Equipment maintenance",
          "Other"
        ]
      },
      {
        key: "el_q6_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Low throughput",
          "Unplanned downtime",
          "Changeover delays",
          "Yield losses",
          "Scheduling conflicts",
          "Manual production reporting",
          "Energy / Resource costs",
          "Other"
        ]
      },
      {
        key: "el_q6_production_orders_machine_status",
        label: "How are production orders, machine status, downtime causes and output tracked?",
        type: "textarea"
      },
      {
        key: "el_q6_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "First-pass yield (units passing without rework)",
            options: [
              "Under 90%",
              "90–97%",
              "Over 97%",
              "Not sure"
            ]
          },
          {
            label: "Unplanned equipment downtime as share of scheduled time",
            options: [
              "Under 5%",
              "5–10%",
              "Over 10%",
              "Not sure"
            ]
          },
          {
            label: "Production orders completed late",
            options: [
              "Under 5%",
              "5–15%",
              "Over 15%",
              "Not sure"
            ]
          },
          {
            label: "Manual production reporting hours per week",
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
    key: "quality_testing_compliance",
    title: "7. Quality, Testing & Compliance",
    defaultDepartment: "Quality / Test Engineering",
    description: "Defect detection, testing effort and traceability.",
    questions: [
      {
        key: "el_q7_inspection_testing_methods",
        label: "Inspection / testing methods",
        type: "checkbox",
        options: [
          "Incoming inspection",
          "AOI / SPI",
          "X-ray inspection",
          "Electrical / Functional testing",
          "Reliability testing",
          "Manual visual inspection",
          "Final acceptance testing",
          "Other"
        ]
      },
      {
        key: "el_q7_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "False inspection rejects",
          "Missed defects",
          "Repeated testing",
          "Root-cause analysis",
          "Scrap / Rework",
          "Serial / Lot traceability",
          "Audit documentation",
          "Other"
        ]
      },
      {
        key: "el_q7_defect_images_test_results",
        label: "How are defect images, test results, serial numbers, corrective actions and compliance records linked? Mention applicable standards (e.g. IPC, ISO, RoHS).",
        type: "textarea"
      },
      {
        key: "el_q7_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Units requiring rework or scrap",
            options: [
              "Under 2%",
              "2–5%",
              "Over 5%",
              "Not sure"
            ]
          },
          {
            label: "Time to investigate recurring defects",
            options: [
              "Under 1 day",
              "1–5 days",
              "Over 5 days",
              "Not sure"
            ]
          },
          {
            label: "Staff hours per week reviewing test / inspection results",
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
    number: 8,
    key: "inventory_sales_distribution",
    title: "8. Inventory, Sales & Distribution",
    defaultDepartment: "Supply Chain / Sales",
    description: "Stock availability, demand planning and order fulfilment.",
    questions: [
      {
        key: "el_q8_sales_distribution_channels",
        label: "Sales / distribution channels",
        type: "checkbox",
        options: [
          "OEM customers",
          "Distributors / Dealers",
          "Direct B2B",
          "Retail",
          "E-commerce",
          "Export",
          "Contract manufacturing customers",
          "Other"
        ]
      },
      {
        key: "el_q8_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Excess / obsolete stock",
          "Stock discrepancies",
          "Demand fluctuations",
          "Order fulfilment delays",
          "Forecast errors",
          "Margin tracking",
          "Manual order entry",
          "Other"
        ]
      },
      {
        key: "el_q8_part_level_inventory_demand",
        label: "How are part-level inventory, demand forecasts, customer orders and dispatches managed?",
        type: "textarea"
      },
      {
        key: "el_q8_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Inventory value classified as slow-moving / obsolete",
            options: [
              "Under 5%",
              "5–15%",
              "Over 15%",
              "Not sure"
            ]
          },
          {
            label: "Customer orders delivered late",
            options: [
              "Under 5%",
              "5–15%",
              "Over 15%",
              "Not sure"
            ]
          },
          {
            label: "Stock reconciliation frequency",
            options: [
              "Daily",
              "Weekly",
              "Monthly",
              "Less often",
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
    key: "customer_service_warranty_returns",
    title: "9. Customer Service, Warranty & Returns",
    defaultDepartment: "Service / Customer Relations",
    description: "Support workload, failure analysis and warranty costs.",
    questions: [
      {
        key: "el_q9_service_activities",
        label: "Service activities",
        type: "checkbox",
        options: [
          "Technical enquiries",
          "Installation support",
          "Troubleshooting",
          "Warranty claims",
          "Returns / RMA",
          "Repairs",
          "Field failure analysis",
          "Other"
        ]
      },
      {
        key: "el_q9_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Slow response",
          "Repeated enquiries",
          "Manual warranty verification",
          "Difficulty identifying failure causes",
          "Spare parts availability",
          "Repair delays",
          "Recurring product failures",
          "Other"
        ]
      },
      {
        key: "el_q9_service_tickets_serial_numbers",
        label: "How are service tickets, serial numbers, repair histories and warranty claims recorded and linked to production records?",
        type: "textarea"
      },
      {
        key: "el_q9_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Service enquiries per month",
            options: [
              "Under 100",
              "100–500",
              "Over 500",
              "Not sure"
            ]
          },
          {
            label: "Average time to resolve a service request",
            options: [
              "Under 1 day",
              "1–5 days",
              "Over 5 days",
              "Not sure"
            ]
          },
          {
            label: "Units returned under warranty as share of units sold (comparable cohort)",
            options: [
              "Under 1%",
              "1–3%",
              "Over 3%",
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
    description: "Cost visibility and repetitive administrative work.",
    questions: [
      {
        key: "el_q10_major_finance_challenges",
        label: "Major finance challenges",
        type: "checkbox",
        options: [
          "Product / Job costing",
          "Margin analysis",
          "Invoice processing",
          "Supplier payments",
          "Collections",
          "Cash flow",
          "Tax / Reporting",
          "Other"
        ]
      },
      {
        key: "el_q10_major_hr_challenges",
        label: "Major HR challenges",
        type: "checkbox",
        options: [
          "Skilled technician recruitment",
          "Shift scheduling",
          "Attendance",
          "Payroll",
          "Training / Certification",
          "Workforce allocation",
          "Employee records",
          "Other"
        ]
      },
      {
        key: "el_q10_major_administrative_challenges",
        label: "Major administrative challenges",
        type: "checkbox",
        options: [
          "Document management",
          "Approvals",
          "Contracts",
          "Compliance records",
          "Asset records",
          "Manual data entry",
          "Management reports",
          "Other"
        ]
      },
      {
        key: "el_q10_repetitive_tasks_consume_most",
        label: "Which repetitive tasks consume the most employee time?",
        type: "textarea"
      },
      {
        key: "el_q10_approximate_performance_indicators",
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
    description: "Data availability, constraints, investment and measurable outcomes.",
    questions: [
      {
        key: "el_q11_years_digital_historical_data",
        label: "Years of digital historical data",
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
        key: "el_q11_available_data_assets",
        label: "Available data assets",
        type: "checkbox",
        options: [
          "BOMs / Design files",
          "Machine logs / Sensor data",
          "Inspection images / Test results",
          "Production / Serial records",
          "Purchase / Inventory records",
          "Sales / Service records",
          "Invoices / Reports",
          "Other"
        ]
      },
      {
        key: "el_q11_production_test_service_records",
        label: "Can production, test and service records be linked by serial / lot / part number?",
        type: "radio",
        options: [
          "Yes",
          "Partially",
          "No",
          "Not sure",
          "Not applicable"
        ]
      },
      {
        key: "el_q11_data_quality_top_three",
        label: "Data quality in your top three priority areas",
        type: "radio",
        options: [
          "Mostly complete and reliable",
          "Some missing / inconsistent records",
          "Mostly manual / incomplete",
          "Not sure"
        ]
      },
      {
        key: "el_q11_business_data_stored_cloud",
        label: "Can business data be stored on cloud systems?",
        type: "radio",
        options: [
          "Yes",
          "No, on-premise only",
          "Needs approval",
          "Not sure"
        ]
      },
      {
        key: "el_q11_there_customer_ip_export",
        label: "Are there customer, IP, export-control or security restrictions on sharing designs, firmware or production data? Describe restrictions without sharing sensitive details.",
        type: "textarea"
      },
      {
        key: "el_q11_preferred_approach",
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
        key: "el_q11_indicative_first_year_budget",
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
        key: "el_q11_expected_timeline",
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
        key: "el_q11_concerns_about_ai_adoption",
        label: "Concerns about AI adoption",
        type: "checkbox",
        options: [
          "Cost / ROI",
          "Data privacy / IP",
          "Integration",
          "Data quality",
          "Accuracy / False rejects",
          "Staff adoption",
          "Validation / Human oversight",
          "Other"
        ]
      },
      {
        key: "el_q11_would_evaluate_approve_ai",
        label: "Who would evaluate or approve an AI initiative? (Name / role)",
        type: "textarea",
        required: true
      },
      {
        key: "el_q11_measurable_result_should_improve",
        label: "Which measurable result should improve within six months? Give current and target values if known (e.g. yield, downtime, warranty costs).",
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
        key: "el_q12_other_important_business_information",
        label: "Any other important business information or challenges?",
        type: "textarea"
      },
      {
        key: "el_q12_open_follow_up_discovery",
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
        key: "el_q12_filled_designation_date",
        label: "Filled by, designation and date",
        type: "text",
        helpText: "I confirm that the information provided is accurate to the best of my knowledge and may be used by A2000 to prepare the AI Enablement discovery assessment.",
        required: true
      }
    ]
  }
];
