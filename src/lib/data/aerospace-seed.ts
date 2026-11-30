import type { SectionDefinition } from "./hospital-seed";

/** Aerospace Industry Discovery Assessment - converted from A2000_Aerospace_Industry_Discovery_Questions. */
export const AEROSPACE_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Management",
    description: "Business model, products, customers and operating scale.",
    questions: [
      {
        key: "as_q1_company_name",
        label: "Company name",
        type: "text",
        placeholder: "Full registered name of the company",
        required: true
      },
      {
        key: "as_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "as_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "as_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "as_q1_locations",
        label: "Operating locations",
        type: "text",
        placeholder: "e.g., Head office in Chennai; branches in Bengaluru and Pune"
      },
      {
        key: "as_q1_type_aerospace_business",
        label: "Type of aerospace business",
        type: "checkbox",
        options: [
          "Aircraft / airframe manufacturer",
          "Aerospace component manufacturer",
          "Engine / propulsion systems",
          "Avionics / aerospace electronics",
          "Precision machining / fabrication",
          "MRO / aircraft maintenance",
          "Aerospace engineering / design",
          "UAV / drone manufacturer",
          "Other"
        ]
      },
      {
        key: "as_q1_main_products_services",
        label: "Main products or services",
        type: "checkbox",
        options: [
          "Aircraft structures / assemblies",
          "Engine parts / systems",
          "Avionics / electronics",
          "Landing gear / hydraulics",
          "Cabin / interiors",
          "Precision-machined parts",
          "Maintenance / overhaul services",
          "Engineering / testing services",
          "Other"
        ]
      },
      {
        key: "as_q1_main_customer_segments",
        label: "Main customer segments",
        type: "checkbox",
        options: [
          "Commercial aviation",
          "Defence / government",
          "Space industry",
          "Aircraft / engine OEMs",
          "Tier 1 / Tier 2 suppliers",
          "Airlines / aircraft operators",
          "UAV / drone operators",
          "Other"
        ]
      },
      {
        key: "as_q1_number_employees",
        label: "Number of employees",
        type: "radio",
        options: [
          "Under 50",
          "50–200",
          "201–500",
          "501–1,000",
          "Over 1,000"
        ]
      },
      {
        key: "as_q1_annual_turnover",
        label: "Annual turnover",
        type: "radio",
        options: [
          "Under ₹10 Cr",
          "₹10–50 Cr",
          "Above ₹50–250 Cr",
          "Above ₹250 Cr",
          "Prefer not to disclose"
        ]
      },
      {
        key: "as_q1_number_operating_facilities_production",
        label: "Number of operating facilities, production sites or maintenance locations",
        type: "textarea"
      }
    ]
  },
  {
    number: 2,
    key: "business_priorities",
    title: "2. Business Priorities",
    defaultDepartment: "Executive Leadership",
    description: "Identify the highest-value operational and commercial improvement opportunities.",
    questions: [
      {
        key: "as_q2_rank_top_three_areas",
        label: "Rank your top three areas to improve",
        type: "rank",
        gridRows: [
          "Engineering / product development",
          "Procurement / supplier management",
          "Manufacturing / production",
          "Quality / testing / compliance",
          "Maintenance / MRO",
          "Inventory / delivery",
          "Customer / programme management",
          "Finance / HR / administration",
          "Reporting / analytics"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority.",
        required: true
      },
      {
        key: "as_q2_single_biggest_business_problem",
        label: "What is the single biggest business problem you want solved? Which process is affected?",
        type: "textarea",
        required: true
      },
      {
        key: "as_q2_estimated_annual_cost_business",
        label: "Estimated annual cost or business impact of this problem",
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
        key: "as_q2_main_business_goals_next",
        label: "Main business goals for the next 1–3 years",
        type: "checkbox",
        options: [
          "Increase production capacity",
          "Reduce manufacturing cost",
          "Improve product quality / yield",
          "Reduce delivery delays",
          "Shorten engineering / approval cycles",
          "Improve aircraft / equipment availability",
          "Expand customer base",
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
    description: "Understand systems, integration and how operational information is captured.",
    questions: [
      {
        key: "as_q3_systems_currently_used",
        label: "Systems currently used (mention product names if known)",
        type: "checkbox",
        options: [
          "ERP / MRP",
          "MES / production tracking",
          "CAD / CAE / PLM",
          "QMS / document control",
          "CMMS / MRO software",
          "SCM / procurement systems",
          "CRM / customer portals",
          "Excel / paper records",
          "Other"
        ]
      },
      {
        key: "as_q3_these_systems_connected",
        label: "How are these systems connected?",
        type: "radio",
        options: [
          "Fully integrated",
          "Partially integrated",
          "Separate systems",
          "Manual data transfer",
          "Not sure"
        ]
      },
      {
        key: "as_q3_house_it_data_team",
        label: "In-house IT / data team",
        type: "radio",
        options: [
          "None / outsourced",
          "1–3",
          "4–10",
          "Over 10"
        ]
      },
      {
        key: "as_q3_work_recorded_each_area",
        label: "How is work recorded in each area?",
        type: "rating_grid",
        gridColumns: [
          "Paper",
          "Excel",
          "Software",
          "Mixed"
        ],
        gridRows: [
          "Engineering changes",
          "Procurement",
          "Production",
          "Inspection / testing",
          "Maintenance",
          "Inventory / delivery",
          "Customer programmes"
        ],
        helpText: "Select one per row. Skip rows that do not apply."
      },
      {
        key: "as_q3_ai_automation_tools_currently",
        label: "Which AI or automation tools are currently used, and for what purpose?",
        type: "textarea"
      },
      {
        key: "as_q3_where_key_records_stored",
        label: "Where are key records stored, and can authorised teams retrieve or export them?",
        type: "textarea"
      }
    ]
  },
  {
    number: 4,
    key: "engineering_design_product_development",
    title: "4. Engineering, Design & Product Development",
    defaultDepartment: "Engineering / R&D",
    description: "Design lifecycle, engineering changes and technical documentation.",
    questions: [
      {
        key: "as_q4_engineering_activities",
        label: "Engineering activities",
        type: "checkbox",
        options: [
          "Concept / detailed design",
          "CAD / CAE simulation",
          "Prototype development",
          "BOM preparation",
          "Design validation",
          "Configuration management",
          "Engineering change management",
          "Technical documentation",
          "Other",
          "Other"
        ]
      },
      {
        key: "as_q4_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Long design cycles",
          "Repeated design revisions",
          "Manual drawing / document review",
          "BOM inconsistencies",
          "Configuration / version errors",
          "Simulation bottlenecks",
          "Knowledge held by individuals",
          "Slow design-to-production handover",
          "Other",
          "Other"
        ]
      },
      {
        key: "as_q4_drawings_cad_files_boms",
        label: "How are drawings, CAD files, BOMs, design revisions, engineering change requests and approvals managed across teams?",
        type: "textarea"
      },
      {
        key: "as_q4_engineering_tasks_involve_repetitive",
        label: "Which engineering tasks involve repetitive document review, data entry, calculations or searching for previous designs?",
        type: "textarea"
      },
      {
        key: "as_q4_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Average time to process an engineering change request",
            options: [
              "Under 2 days",
              "2–7 days",
              "Over 7 days",
              "Not sure"
            ]
          },
          {
            label: "Engineering hours per week on repetitive documentation / BOM work",
            options: [
              "Under 10",
              "10–40",
              "Over 40",
              "Not sure"
            ]
          },
          {
            label: "Product / programme milestones delayed by engineering changes",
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
    number: 5,
    key: "procurement_aerospace_supply_chain",
    title: "5. Procurement & Aerospace Supply Chain",
    defaultDepartment: "Procurement / Supply Chain",
    description: "Supplier performance, material availability and sourcing constraints.",
    questions: [
      {
        key: "as_q5_materials_components_sourced",
        label: "Materials / components sourced",
        type: "checkbox",
        options: [
          "Aerospace-grade metals / alloys",
          "Composites / raw materials",
          "Engine / propulsion components",
          "Avionics / electronic components",
          "Fasteners / standard parts",
          "Hydraulic / mechanical systems",
          "Special processes / subcontracted work",
          "Other",
          "Other"
        ]
      },
      {
        key: "as_q5_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Long supplier lead times",
          "Single-source dependency",
          "Material price fluctuations",
          "Supplier quality issues",
          "Counterfeit / non-conforming parts risk",
          "Raw material traceability",
          "Supplier capacity constraints",
          "Manual purchase / follow-up work",
          "Other",
          "Other"
        ]
      },
      {
        key: "as_q5_approved_suppliers_purchase_orders",
        label: "How are approved suppliers, purchase orders, material certificates, batch traceability, lead times and supplier performance records managed?",
        type: "textarea"
      },
      {
        key: "as_q5_shortages_supplier_delays_changes",
        label: "How are shortages, supplier delays or changes in material availability identified and escalated before they affect production or delivery?",
        type: "textarea"
      },
      {
        key: "as_q5_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Purchase orders per month",
            options: [
              "Under 50",
              "50–200",
              "201–1,000",
              "Over 1,000",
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
            label: "Production / maintenance delays caused by material shortages per month",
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
    key: "manufacturing_production_operations",
    title: "6. Manufacturing & Production Operations",
    defaultDepartment: "Manufacturing / Production",
    description: "Production throughput, process control, machine performance and work-in-progress.",
    questions: [
      {
        key: "as_q6_manufacturing_activities",
        label: "Manufacturing activities",
        type: "checkbox",
        options: [
          "CNC machining",
          "Sheet metal / fabrication",
          "Composite layup / curing",
          "Casting / forging",
          "Surface treatment / coating",
          "Assembly / integration",
          "Wiring / harness assembly",
          "Special process operations",
          "Other",
          "Other"
        ]
      },
      {
        key: "as_q6_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Production bottlenecks",
          "Machine downtime",
          "High scrap / rework",
          "Manual production reporting",
          "Complex routing / scheduling",
          "Long setup / changeover",
          "Work-in-progress visibility",
          "Skilled labour constraints",
          "Other",
          "Other"
        ]
      },
      {
        key: "as_q6_work_orders_routing_steps",
        label: "How are work orders, routing steps, machine status, production output, process parameters and work-in-progress tracked?",
        type: "textarea"
      },
      {
        key: "as_q6_production_steps_require_repeated",
        label: "Which production steps require repeated manual inspection, recording, data transfer or supervisor intervention?",
        type: "textarea"
      },
      {
        key: "as_q6_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "On-time production order completion",
            options: [
              "Under 85%",
              "85–95%",
              "Over 95%",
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
            label: "Scrap / rework as share of production",
            options: [
              "Under 2%",
              "2–5%",
              "Over 5%",
              "Not sure"
            ]
          },
          {
            label: "Staff hours per week on manual production reporting",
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
    key: "quality_assurance_testing_compliance",
    title: "7. Quality Assurance, Testing & Compliance",
    defaultDepartment: "Quality / Testing / Compliance",
    description: "Inspection, product conformity, traceability and regulatory obligations.",
    questions: [
      {
        key: "as_q7_quality_activities",
        label: "Quality activities",
        type: "checkbox",
        options: [
          "Incoming material inspection",
          "In-process inspection",
          "Dimensional / CMM inspection",
          "NDT / NDI testing",
          "Functional / system testing",
          "Final inspection / acceptance",
          "Supplier quality audits",
          "Non-conformance / corrective action",
          "Other",
          "Other"
        ]
      },
      {
        key: "as_q7_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Manual inspection records",
          "Defect detection / classification",
          "Repeated testing",
          "Root-cause investigation",
          "Non-conformance closure delays",
          "Document / certificate traceability",
          "Audit preparation",
          "Inspection capacity constraints",
          "Other",
          "Other"
        ]
      },
      {
        key: "as_q7_inspection_results_test_reports",
        label: "How are inspection results, test reports, non-conformances, corrective actions, material certificates and product serial / lot histories recorded and linked?",
        type: "textarea"
      },
      {
        key: "as_q7_quality_decisions_require_authorised",
        label: "Which quality decisions require authorised human review, independent verification or customer / regulator approval?",
        type: "textarea"
      },
      {
        key: "as_q7_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "First-pass acceptance rate",
            options: [
              "Under 90%",
              "90–97%",
              "Over 97%",
              "Not sure"
            ]
          },
          {
            label: "Time to close a non-conformance",
            options: [
              "Under 7 days",
              "7–30 days",
              "Over 30 days",
              "Not sure"
            ]
          },
          {
            label: "Staff hours per week preparing quality / audit records",
            options: [
              "Under 10",
              "10–40",
              "Over 40",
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
    key: "maintenance_repair_overhaul",
    title: "8. Maintenance, Repair & Overhaul (MRO)",
    defaultDepartment: "Maintenance / MRO Operations",
    description: "Maintenance planning, aircraft / component availability and service records.",
    questions: [
      {
        key: "as_q8_services_performed",
        label: "Services performed",
        type: "checkbox",
        options: [
          "Aircraft line maintenance",
          "Base maintenance / heavy checks",
          "Engine maintenance",
          "Component repair / overhaul",
          "Avionics maintenance",
          "Structural repair",
          "Parts inspection / replacement",
          "Fleet / asset maintenance",
          "Other",
          "Other"
        ]
      },
      {
        key: "as_q8_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Unplanned maintenance events",
          "Long maintenance turnaround",
          "Manual logbook / work-card review",
          "Parts availability",
          "Repeat faults",
          "Technician allocation",
          "Maintenance documentation backlog",
          "Aircraft / asset downtime",
          "Other",
          "Other"
        ]
      },
      {
        key: "as_q8_maintenance_work_orders_service",
        label: "How are maintenance work orders, service bulletins, work cards, inspection findings, component histories, parts usage and release records managed?",
        type: "textarea"
      },
      {
        key: "as_q8_recurring_faults_maintenance_delays",
        label: "How are recurring faults, maintenance delays and parts requirements identified using historical maintenance records?",
        type: "textarea"
      },
      {
        key: "as_q8_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Average maintenance turnaround time",
            options: [
              "Under 1 day",
              "1–7 days",
              "Over 7 days",
              "Not sure"
            ]
          },
          {
            label: "Maintenance tasks completed on schedule",
            options: [
              "Under 85%",
              "85–95%",
              "Over 95%",
              "Not sure"
            ]
          },
          {
            label: "Repeat defects / unscheduled maintenance events",
            options: [
              "Under 5%",
              "5–15%",
              "Over 15%",
              "Not sure"
            ]
          },
          {
            label: "Aircraft / equipment downtime per month (where applicable)",
            options: [
              "Under 10 hours",
              "10–50 hours",
              "Over 50 hours",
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
    key: "inventory_delivery_customer_relationships",
    title: "9. Inventory, Delivery & Customer Relationships",
    defaultDepartment: "Supply Chain / Programme Management / Sales",
    description: "Parts traceability, programme commitments and customer communication.",
    questions: [
      {
        key: "as_q9_inventory_managed",
        label: "Inventory managed",
        type: "checkbox",
        options: [
          "Raw materials",
          "Aerospace components",
          "Certified / life-limited parts",
          "Spare parts",
          "Work-in-progress",
          "Finished assemblies",
          "Repairable / rotable components",
          "Other",
          "Other"
        ]
      },
      {
        key: "as_q9_major_challenges",
        label: "Major challenges",
        type: "checkbox",
        options: [
          "Excess / obsolete inventory",
          "Parts shortages",
          "Shelf-life / expiry tracking",
          "Serial / batch traceability",
          "Delivery schedule changes",
          "Customer order visibility",
          "Programme milestone delays",
          "Manual status updates",
          "Other",
          "Other"
        ]
      },
      {
        key: "as_q9_inventory_records_serial_batch",
        label: "How are inventory records, serial / batch numbers, shelf-life limits, customer orders, delivery commitments and programme milestones tracked?",
        type: "textarea"
      },
      {
        key: "as_q9_customers_informed_about_order",
        label: "How are customers informed about order status, engineering changes, delivery delays, maintenance progress or quality issues?",
        type: "textarea"
      },
      {
        key: "as_q9_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Inventory classified as slow-moving / obsolete",
            options: [
              "Under 5%",
              "5–15%",
              "Over 15%",
              "Not sure"
            ]
          },
          {
            label: "Customer deliveries completed on time",
            options: [
              "Under 85%",
              "85–95%",
              "Over 95%",
              "Not sure"
            ]
          },
          {
            label: "Staff hours per week on manual status reporting / reconciliation",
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
    number: 10,
    key: "finance_hr_administration",
    title: "10. Finance, HR & Administration",
    defaultDepartment: "Finance & Administration",
    description: "Understand cost visibility, workforce capability and administrative workload.",
    questions: [
      {
        key: "as_q10_major_finance_challenges",
        label: "Major finance challenges",
        type: "checkbox",
        options: [
          "Product / programme costing",
          "Job / work-order costing",
          "Project profitability",
          "Invoice processing",
          "Supplier payments",
          "Cash flow / working capital",
          "Contract billing",
          "Financial reporting",
          "Other"
        ]
      },
      {
        key: "as_q10_major_hr_workforce_challenges",
        label: "Major HR / workforce challenges",
        type: "checkbox",
        options: [
          "Recruiting specialised skills",
          "Technician / engineer allocation",
          "Shift planning",
          "Attendance / payroll",
          "Training and competency records",
          "Licence / qualification expiry",
          "Knowledge transfer",
          "Workforce productivity",
          "Other"
        ]
      },
      {
        key: "as_q10_major_administrative_challenges",
        label: "Major administrative challenges",
        type: "checkbox",
        options: [
          "Technical document control",
          "Contract management",
          "Approvals",
          "Travel / expense processing",
          "Compliance records",
          "Customer reporting",
          "Management reports",
          "Manual data entry",
          "Other"
        ]
      },
      {
        key: "as_q10_repetitive_administrative_tasks_consume",
        label: "Which repetitive administrative tasks consume the most employee time?",
        type: "textarea"
      },
      {
        key: "as_q10_approximate_performance_indicators",
        label: "Approximate performance indicators",
        type: "indicators",
        indicatorRows: [
          {
            label: "Staff hours per week on manual data entry / reporting",
            options: [
              "Under 20",
              "20–60",
              "Over 60",
              "Not sure"
            ]
          },
          {
            label: "Days to close monthly accounts / management reports",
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
    description: "Assess data availability, security constraints, implementation appetite and measurable outcomes.",
    questions: [
      {
        key: "as_q11_many_years_digital_historical",
        label: "How many years of digital historical operational data are available?",
        type: "radio",
        options: [
          "Under 1 year",
          "1–3 years",
          "Over 3 years",
          "Not sure"
        ]
      },
      {
        key: "as_q11_available_data_assets",
        label: "Available data assets",
        type: "checkbox",
        options: [
          "CAD / engineering change records",
          "BOMs / PLM data",
          "Supplier / purchase records",
          "Machine / production logs",
          "Inspection images / test results",
          "Non-conformance / corrective action records",
          "Maintenance / service histories",
          "Inventory / delivery records",
          "Financial / workforce records",
          "Other"
        ]
      },
      {
        key: "as_q11_records_linked_using_part",
        label: "Can records be linked using part, serial, batch, work-order or aircraft / asset identifiers?",
        type: "radio",
        options: [
          "Yes, consistently",
          "Partially",
          "No",
          "Not sure"
        ]
      },
      {
        key: "as_q11_reliable_data_top_three",
        label: "How reliable is the data in your top three priority areas?",
        type: "radio",
        options: [
          "Mostly complete and consistent",
          "Some missing / inconsistent records",
          "Mostly manual / incomplete",
          "Not sure"
        ]
      },
      {
        key: "as_q11_where_operational_data_hosted",
        label: "Where can operational data be hosted or processed?",
        type: "radio",
        options: [
          "Approved cloud environment",
          "On-premise only",
          "Restricted / isolated environment",
          "Depends on customer / contract approval",
          "Not sure"
        ]
      },
      {
        key: "as_q11_there_export_control_defence",
        label: "Are there export-control, defence, customer, IP or security restrictions on using or sharing operational data?",
        type: "radio",
        options: [
          "Yes",
          "No",
          "Not sure"
        ]
      },
      {
        key: "as_q11_information_types_restricted_not",
        label: "Which information types are restricted? Do not disclose the information itself; describe only the restriction or approval process.",
        type: "textarea"
      },
      {
        key: "as_q11_activities_could_use_ai",
        label: "Which activities could use AI assistance, and which must remain under qualified human approval?",
        type: "textarea"
      },
      {
        key: "as_q11_preferred_approach",
        label: "Preferred approach",
        type: "checkbox",
        options: [
          "Ready-made AI tools",
          "AI integrated with existing systems",
          "Custom AI solution",
          "Workflow automation",
          "Staff training",
          "Open to recommendations",
          "Other"
        ]
      },
      {
        key: "as_q11_indicative_first_year_budget",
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
        key: "as_q11_expected_implementation_timeline",
        label: "Expected implementation timeline",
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
        key: "as_q11_main_concerns_about_ai",
        label: "Main concerns about AI adoption",
        type: "checkbox",
        options: [
          "Cost / ROI",
          "Data security / export controls",
          "Accuracy / validation",
          "Safety / regulatory acceptance",
          "Integration with existing systems",
          "Data quality",
          "Staff adoption",
          "Customer approval",
          "Other"
        ]
      },
      {
        key: "as_q11_would_evaluate_approve_ai",
        label: "Who would evaluate or approve an AI initiative? (name / role)",
        type: "textarea",
        required: true
      },
      {
        key: "as_q11_measurable_result_should_improve",
        label: "Which measurable result should improve within six months? Give current and target values if known (e.g. production yield, engineering change cycle time, maintenance turnaround or on-time delivery).",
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
        key: "as_q12_other_important_business_information",
        label: "Any other important business information, operational challenges or constraints?",
        type: "textarea"
      },
      {
        key: "as_q12_open_follow_up_discovery",
        label: "Are you open to a follow-up discovery meeting and walkthrough of your top-priority process?",
        type: "radio",
        options: [
          "Yes, both",
          "Meeting only",
          "To be discussed",
          "No"
        ]
      },
      {
        key: "as_q12_completed_designation_date",
        label: "Completed by, designation and date",
        type: "text",
        helpText: "I confirm that the information provided is accurate to the best of my knowledge and may be used by A2000 to prepare the AI Enablement discovery assessment.",
        required: true
      }
    ]
  }
];
