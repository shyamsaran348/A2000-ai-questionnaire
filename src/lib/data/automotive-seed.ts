import type { SectionDefinition } from "./hospital-seed";

/** Automotive Industry - converted from A2000_Automotive_Industry_Discovery_Questions. */
export const AUTOMOTIVE_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "au_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "au_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "au_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "au_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "au_q1_type_automotive_business_best",
        label: "Which type of automotive business best describes your organisation?",
        type: "checkbox",
        options: [
          "Vehicle / OEM manufacturing",
          "Automotive components / supplier",
          "Dealership / vehicle retail",
          "Service / repair workshop",
          "Fleet / mobility operator",
          "Aftermarket parts / accessories",
          "Other"
        ]
      },
      {
        key: "au_q1_products_services_provide_include",
        label: "What products or services do you provide? Include major vehicle categories, component types, service lines or customer segments.",
        type: "textarea"
      },
      {
        key: "au_q1_main_customers",
        label: "Who are your main customers?",
        type: "checkbox",
        options: [
          "Vehicle manufacturers",
          "Dealers / distributors",
          "Individual vehicle owners",
          "Businesses / fleet operators",
          "Government / public sector",
          "Export customers",
          "Other"
        ]
      },
      {
        key: "au_q1_many_employees_organisation_have",
        label: "How many employees does your organisation have?",
        type: "radio",
        options: [
          "1–10",
          "11–50",
          "51–200",
          "201–500",
          "501–1,000",
          "More than 1,000",
          "Not sure"
        ]
      },
      {
        key: "au_q1_many_operating_locations_have",
        label: "How many operating locations do you have (plants, branches, workshops, warehouses or depots)?",
        type: "radio",
        options: [
          "1",
          "2–5",
          "6–10",
          "11–25",
          "More than 25",
          "Not sure"
        ]
      },
      {
        key: "au_q1_approximate_annual_turnover",
        label: "What is your approximate annual turnover?",
        type: "radio",
        options: [
          "Under ₹1 crore",
          "₹1–10 crore",
          "₹10–50 crore",
          "₹50–250 crore",
          "₹250–1,000 crore",
          "Above ₹1,000 crore",
          "Prefer not to say"
        ]
      },
      {
        key: "au_q1_briefly_describe_organisation_earns",
        label: "Briefly describe how your organisation earns revenue and how work moves from customer demand to delivery.",
        type: "textarea"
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
        key: "au_q2_top_three_business_priorities",
        label: "What are your top three business priorities for the next 12–24 months?",
        type: "rank",
        gridRows: [
          "Increase revenue / market share",
          "Reduce operating costs",
          "Improve production / service capacity",
          "Improve quality / reduce defects",
          "Improve delivery / turnaround time",
          "Improve customer experience / retention",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "au_q2_single_biggest_operational_problem",
        label: "What is the single biggest operational problem affecting performance today?",
        type: "textarea"
      },
      {
        key: "au_q2_areas_create_greatest_avoidable",
        label: "Which areas create the greatest avoidable cost or lost time?",
        type: "checkbox",
        options: [
          "Material / parts shortages",
          "Production delays / downtime",
          "Rework / warranty claims",
          "Manual administration / data entry",
          "Vehicle servicing delays",
          "Inventory / demand mismatch",
          "Customer follow-up / lead handling",
          "Other"
        ],
        maxSelect: 3,
        helpText: "Choose up to three."
      },
      {
        key: "au_q2_estimated_financial_impact_biggest",
        label: "What is the estimated financial impact of the biggest problem over a year?",
        type: "radio",
        options: [
          "Under ₹5 lakh",
          "₹5–25 lakh",
          "₹25 lakh–₹1 crore",
          "₹1–5 crore",
          "Above ₹5 crore",
          "Not measured / Not sure"
        ]
      },
      {
        key: "au_q2_performance_measures_currently_track",
        label: "Which performance measures do you currently track?",
        type: "checkbox",
        options: [
          "Production / service throughput",
          "On-time delivery / turnaround",
          "Defect / rejection / rework rate",
          "Equipment / technician utilisation",
          "Inventory turns / stock-outs",
          "Sales conversion / customer retention",
          "Warranty / complaint rate",
          "Other"
        ]
      },
      {
        key: "au_q2_performance_measures_currently_track_details",
        label: "Provide current values or targets where available.",
        type: "textarea"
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
        key: "au_q3_systems_tools_currently_used",
        label: "Which systems or tools are currently used?",
        type: "checkbox",
        options: [
          "ERP / accounting",
          "MES / production planning",
          "CAD / PLM / engineering tools",
          "CRM / dealer management",
          "Workshop / service management",
          "Inventory / warehouse system",
          "Fleet / telematics platform",
          "Excel / paper / standalone tools",
          "Other"
        ]
      },
      {
        key: "au_q3_these_systems_connected_able",
        label: "Are these systems connected and able to share information?",
        type: "radio",
        options: [
          "Mostly integrated",
          "Some systems connected",
          "Mostly separate",
          "Manual data transfer between systems",
          "Not sure"
        ]
      },
      {
        key: "au_q3_where_important_operational_information",
        label: "Where is important operational information stored?",
        type: "radio",
        options: [
          "Central database / business system",
          "Individual software applications",
          "Shared drives / cloud folders",
          "Spreadsheets",
          "Paper records",
          "Combination of these",
          "Not sure"
        ]
      },
      {
        key: "au_q3_reliable_complete_records",
        label: "How reliable and complete are your records?",
        type: "radio",
        options: [
          "Consistent and regularly updated",
          "Mostly reliable, with some gaps",
          "Data is spread across systems",
          "Frequent errors / missing information",
          "Not sure"
        ]
      },
      {
        key: "au_q3_manages_it_systems_reporting",
        label: "Who manages your IT systems, reporting and data?",
        type: "radio",
        options: [
          "Internal IT / data team",
          "Dedicated system administrators",
          "External IT provider",
          "Department managers / staff",
          "No clear owner",
          "Other"
        ]
      },
      {
        key: "au_q3_recurring_reports_data_tasks",
        label: "Which recurring reports or data tasks take significant staff time? Who prepares them and how often?",
        type: "textarea"
      }
    ]
  },
  {
    number: 4,
    key: "product_engineering_design_development",
    title: "4. Product Engineering, Design & Development",
    defaultDepartment: "Product / Specialist teams",
    description: "",
    questions: [
      {
        key: "au_q4_engineering_product_development_activities",
        label: "Which engineering or product development activities does your organisation perform?",
        type: "checkbox",
        options: [
          "Vehicle design / development",
          "Component design / engineering",
          "CAD / CAE / simulation",
          "Product adaptation / customisation",
          "Engineering change management",
          "Prototype development / validation",
          "Not applicable",
          "Other"
        ]
      },
      {
        key: "au_q4_drawings_specifications_bills_materials",
        label: "How are drawings, specifications, bills of materials (BOMs), revisions and engineering changes managed?",
        type: "radio",
        options: [
          "PLM / product data system",
          "ERP / engineering software",
          "Shared folders / spreadsheets",
          "Paper / email approvals",
          "Combination",
          "Not sure"
        ]
      },
      {
        key: "au_q4_engineering_tasks_involve_repeated",
        label: "Which engineering tasks involve repeated manual work, document review or searching for information?",
        type: "textarea"
      },
      {
        key: "au_q4_design_changes_assessed_their",
        label: "How are design changes assessed for their impact on cost, sourcing, production, quality and delivery?",
        type: "textarea"
      },
      {
        key: "au_q4_approximately_long_typical_engineering",
        label: "Approximately how long does a typical engineering change or product development approval take?",
        type: "radio",
        options: [
          "Under 1 week",
          "1–4 weeks",
          "1–3 months",
          "More than 3 months",
          "Varies significantly",
          "Not applicable / Not sure"
        ]
      }
    ]
  },
  {
    number: 5,
    key: "procurement_supplier_management",
    title: "5. Procurement & Supplier Management",
    defaultDepartment: "Procurement / Supply Chain",
    description: "",
    questions: [
      {
        key: "au_q5_suppliers_selected_approved_monitored",
        label: "How are suppliers selected, approved and monitored?",
        type: "radio",
        options: [
          "Formal supplier management system",
          "ERP / procurement platform",
          "Spreadsheets / email",
          "Mostly manual / relationship-based",
          "Combination",
          "Other"
        ]
      },
      {
        key: "au_q5_plan_purchases_identify_material",
        label: "How do you plan purchases and identify material or component requirements?",
        type: "radio",
        options: [
          "Forecast / MRP-based planning",
          "Production or service orders",
          "Historical usage",
          "Staff judgement / manual review",
          "Supplier-managed replenishment",
          "Combination"
        ]
      },
      {
        key: "au_q5_procurement_supplier_issues_occur",
        label: "What procurement or supplier issues occur most often?",
        type: "checkbox",
        options: [
          "Late deliveries",
          "Price fluctuations",
          "Quality problems",
          "Incorrect / incomplete documentation",
          "Supplier capacity constraints",
          "Long lead times",
          "Single-source dependency",
          "Other"
        ],
        maxSelect: 3,
        helpText: "Choose up to three."
      },
      {
        key: "au_q5_track_supplier_performance_purchase",
        label: "Can you track supplier performance, purchase orders, delivery commitments and incoming quality in one place?",
        type: "radio",
        options: [
          "Yes, fully",
          "Partly",
          "No, information is separate",
          "Mostly manual",
          "Not sure"
        ]
      },
      {
        key: "au_q5_often_shortages_excess_purchases",
        label: "How often do shortages, excess purchases or urgent procurement affect operations?",
        type: "radio",
        options: [
          "Daily",
          "Weekly",
          "Monthly",
          "Occasionally",
          "Rarely",
          "Not measured"
        ]
      },
      {
        key: "au_q5_describe_supplier_follow_up",
        label: "Describe any supplier follow-up, quotation comparison, invoice matching or purchasing tasks that consume significant time.",
        type: "textarea"
      }
    ]
  },
  {
    number: 6,
    key: "manufacturing_production_operations",
    title: "6. Manufacturing & Production Operations",
    defaultDepartment: "Product / Specialist teams",
    description: "",
    questions: [
      {
        key: "au_q6_production_activities_performed_house",
        label: "Which production activities are performed in-house?",
        type: "checkbox",
        options: [
          "Machining / fabrication",
          "Stamping / moulding / casting",
          "Welding / painting / finishing",
          "Component assembly",
          "Vehicle assembly",
          "Packaging / dispatch",
          "Not applicable",
          "Other"
        ]
      },
      {
        key: "au_q6_production_schedules_work_orders",
        label: "How are production schedules, work orders and shop-floor progress managed?",
        type: "radio",
        options: [
          "MES / integrated production system",
          "ERP / planning software",
          "Spreadsheets / boards",
          "Paper / verbal updates",
          "Combination",
          "Not applicable"
        ]
      },
      {
        key: "au_q6_main_causes_production_delays",
        label: "What are the main causes of production delays or lost capacity?",
        type: "checkbox",
        options: [
          "Equipment breakdown / downtime",
          "Material shortages",
          "Labour / skill availability",
          "Changeovers / setup time",
          "Quality issues / rework",
          "Planning / scheduling issues",
          "Other"
        ]
      },
      {
        key: "au_q6_machine_production_line_performance",
        label: "How is machine or production-line performance monitored?",
        type: "checkbox",
        options: [
          "Live sensors / connected equipment",
          "Machine logs / production system",
          "Operator records",
          "Manual inspections / spreadsheets",
          "Not consistently monitored",
          "Not applicable"
        ]
      },
      {
        key: "au_q6_production_measures_available_select",
        label: "Which production measures are available? Select those you track and provide typical values if known.",
        type: "checkbox",
        options: [
          "Output per shift / day",
          "OEE / equipment utilisation",
          "Downtime hours",
          "Scrap / rejection rate",
          "Rework hours",
          "Changeover time",
          "Plan vs actual production",
          "Not currently measured"
        ]
      },
      {
        key: "au_q6_production_defects_downtime_events",
        label: "How are production defects, downtime events and recurring process issues recorded and investigated?",
        type: "textarea"
      }
    ]
  },
  {
    number: 7,
    key: "quality_testing_compliance",
    title: "7. Quality, Testing & Compliance",
    defaultDepartment: "Quality, Risk & Compliance",
    description: "",
    questions: [
      {
        key: "au_q7_quality_checks_tests_carried",
        label: "Which quality checks or tests are carried out?",
        type: "checkbox",
        options: [
          "Incoming material inspection",
          "In-process inspection",
          "Final product inspection",
          "Functional / performance testing",
          "Dimensional / laboratory testing",
          "Road / vehicle testing",
          "Supplier quality audits",
          "Other"
        ]
      },
      {
        key: "au_q7_inspection_results_defects_non",
        label: "How are inspection results, defects, non-conformances and corrective actions recorded?",
        type: "radio",
        options: [
          "QMS / quality software",
          "ERP / MES",
          "Spreadsheets / shared files",
          "Paper forms",
          "Combination",
          "Not sure"
        ]
      },
      {
        key: "au_q7_trace_finished_vehicle_component",
        label: "Can you trace a finished vehicle or component to its relevant batch, serial number, supplier, production and inspection records?",
        type: "radio",
        options: [
          "Yes, end-to-end",
          "Partly",
          "Only for selected products",
          "Mostly manual",
          "No / Not sure"
        ]
      },
      {
        key: "au_q7_quality_compliance_requirements_most",
        label: "Which quality or compliance requirements are most relevant to your operations? Include applicable standards, customer requirements or regulatory obligations.",
        type: "textarea"
      },
      {
        key: "au_q7_quality_issues_occur_most",
        label: "What quality issues occur most frequently?",
        type: "checkbox",
        options: [
          "Incoming material defects",
          "Production process defects",
          "Assembly / fitment issues",
          "Testing failures",
          "Documentation / traceability gaps",
          "Customer complaints / warranty",
          "Other"
        ]
      },
      {
        key: "au_q7_root_causes_identified_corrective",
        label: "How are root causes identified and corrective actions verified?",
        type: "textarea"
      }
    ]
  },
  {
    number: 8,
    key: "vehicle_sales_dealership_customer_management",
    title: "8. Vehicle Sales, Dealership & Customer Management",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "au_q8_sales_channels_use",
        label: "Which sales channels do you use?",
        type: "checkbox",
        options: [
          "Company-owned showroom / sales team",
          "Dealer / distributor network",
          "Online enquiries / digital sales",
          "Corporate / fleet sales",
          "Marketplace / third-party platforms",
          "Not applicable",
          "Other"
        ]
      },
      {
        key: "au_q8_enquiries_leads_quotations_test",
        label: "How are enquiries, leads, quotations, test drives, bookings and sales follow-ups managed?",
        type: "radio",
        options: [
          "CRM / dealer management system",
          "Separate digital tools",
          "Spreadsheets / email",
          "Phone / messaging / paper",
          "Combination",
          "Not applicable"
        ]
      },
      {
        key: "au_q8_where_sales_opportunities_customer",
        label: "Where do sales opportunities or customer enquiries most often get delayed or lost?",
        type: "textarea"
      },
      {
        key: "au_q8_track_vehicle_availability_customer",
        label: "How do you track vehicle availability, customer orders, delivery status, registration documentation and handover?",
        type: "textarea"
      },
      {
        key: "au_q8_customer_information_captured_used",
        label: "Which customer information is captured and used for follow-up or retention? (Do not include personal details in this questionnaire.)",
        type: "checkbox",
        options: [
          "Enquiry / purchase history",
          "Vehicle model / configuration interest",
          "Service / maintenance history",
          "Complaint / feedback history",
          "Campaign response",
          "Limited or no central customer history",
          "Other"
        ]
      },
      {
        key: "au_q8_measure_sales_conversion_customer",
        label: "How do you measure sales conversion, customer satisfaction and repeat business?",
        type: "textarea"
      }
    ]
  },
  {
    number: 9,
    key: "after_sales_service_repairs_parts",
    title: "9. After-Sales Service, Repairs, Parts & Warranty",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "au_q9_after_sales_activities_provide",
        label: "Which after-sales activities do you provide?",
        type: "checkbox",
        options: [
          "Scheduled maintenance / servicing",
          "Diagnostics / repairs",
          "Breakdown / roadside assistance",
          "Body / collision repair",
          "Spare parts sales",
          "Warranty claims / recalls",
          "Fleet maintenance",
          "Not applicable",
          "Other"
        ]
      },
      {
        key: "au_q9_service_bookings_job_cards",
        label: "How are service bookings, job cards, technician allocation, repair progress and customer updates managed?",
        type: "radio",
        options: [
          "Workshop / service management system",
          "Dealer management / ERP",
          "Spreadsheets / messaging",
          "Paper / manual coordination",
          "Combination",
          "Not applicable"
        ]
      },
      {
        key: "au_q9_main_causes_long_service",
        label: "What are the main causes of long service turnaround times?",
        type: "checkbox",
        options: [
          "Parts not available",
          "Diagnostic complexity",
          "Technician capacity / skills",
          "Approval delays",
          "Rework / repeat visits",
          "Scheduling / bay availability",
          "Other"
        ]
      },
      {
        key: "au_q9_spare_parts_demand_stock",
        label: "How are spare parts demand, stock levels, vehicle compatibility and replenishment managed?",
        type: "textarea"
      },
      {
        key: "au_q9_warranty_claims_recurring_faults",
        label: "How are warranty claims, recurring faults, service campaigns and customer complaints reviewed?",
        type: "textarea"
      },
      {
        key: "au_q9_typical_service_repair_turnaround",
        label: "What are your typical service or repair turnaround times?",
        type: "checkbox",
        options: [
          "Same day",
          "1–2 days",
          "3–5 days",
          "6–10 days",
          "More than 10 days",
          "Varies by job / Not measured",
          "Not applicable"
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
        key: "au_q10_finance_administrative_processes_require",
        label: "Which finance and administrative processes require substantial manual effort?",
        type: "checkbox",
        options: [
          "Purchase / sales invoice processing",
          "Reconciliation / expense processing",
          "Job / product costing",
          "Payroll / attendance",
          "Management reporting",
          "Document / compliance administration",
          "Other"
        ]
      },
      {
        key: "au_q10_costs_profitability_tracked_across",
        label: "How are costs and profitability tracked across products, vehicle models, service jobs, branches or customer accounts?",
        type: "textarea"
      },
      {
        key: "au_q10_staff_shifts_technician_skills",
        label: "How are staff shifts, technician skills, training, certifications and workload allocation managed?",
        type: "radio",
        options: [
          "HR / workforce system",
          "Workshop / production planning system",
          "Spreadsheets",
          "Paper / manual records",
          "Combination",
          "Not sure"
        ]
      },
      {
        key: "au_q10_administrative_tasks_repeated_frequently",
        label: "Which administrative tasks are repeated frequently and involve copying information between systems?",
        type: "textarea"
      },
      {
        key: "au_q10_approximately_much_staff_time",
        label: "Approximately how much staff time is spent each week on repetitive reporting, data entry, document handling or follow-ups?",
        type: "radio",
        options: [
          "Under 5 hours",
          "5–15 hours",
          "16–40 hours",
          "41–80 hours",
          "More than 80 hours",
          "Not measured"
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
        key: "au_q11_data_records_could_made",
        label: "Which data or records could be made available for an initial assessment?",
        type: "checkbox",
        options: [
          "Sales / customer enquiry records",
          "Production / machine records",
          "Inventory / procurement records",
          "Quality / inspection records",
          "Service / repair / warranty records",
          "Finance / workforce records",
          "Reports / spreadsheets / documents",
          "Other"
        ]
      },
      {
        key: "au_q11_many_years_useful_historical",
        label: "For how many years are useful historical records available?",
        type: "radio",
        options: [
          "Less than 6 months",
          "6–12 months",
          "1–2 years",
          "3–5 years",
          "More than 5 years",
          "Not sure"
        ]
      },
      {
        key: "au_q11_records_consistently_linked_using",
        label: "Are records consistently linked using identifiers such as vehicle identification number (VIN), part number, serial / batch number, work order, job card or customer order?",
        type: "radio",
        options: [
          "Yes, consistently",
          "For some processes",
          "Inconsistent identifiers",
          "Mostly manual matching",
          "Not sure"
        ]
      },
      {
        key: "au_q11_restrictions_apply_using_connecting",
        label: "What restrictions apply to using or connecting your business data and systems?",
        type: "radio",
        options: [
          "Customer / manufacturer confidentiality",
          "Vehicle cybersecurity / safety requirements",
          "Privacy / personal data requirements",
          "Supplier or contractual restrictions",
          "Hosting / network security restrictions",
          "No known restrictions",
          "Other"
        ]
      },
      {
        key: "au_q11_where_would_new_ai",
        label: "Where would new AI or automation systems be permitted to operate?",
        type: "checkbox",
        options: [
          "Cloud-based systems",
          "On-premises systems",
          "Private cloud / controlled environment",
          "Must integrate with existing platforms",
          "Not yet decided",
          "Other"
        ]
      },
      {
        key: "au_q11_level_human_review_would",
        label: "Which level of human review would be required for AI-supported outputs?",
        type: "radio",
        options: [
          "Staff review before every action",
          "Review for exceptions / high-risk cases",
          "Manager approval for decisions",
          "AI may automate low-risk routine tasks",
          "Not yet decided"
        ]
      },
      {
        key: "au_q11_outcomes_would_make_ai",
        label: "Which outcomes would make an AI or automation project successful within six months?",
        type: "checkbox",
        options: [
          "Lower operating cost",
          "Faster production / service turnaround",
          "Fewer defects / warranty claims",
          "Better inventory availability",
          "Higher sales conversion / retention",
          "Less manual administration",
          "Better reporting / visibility",
          "Other"
        ]
      },
      {
        key: "au_q11_outcomes_would_make_ai_details",
        label: "Provide measurable targets if possible.",
        type: "textarea"
      },
      {
        key: "au_q11_implementation_budget_range_has",
        label: "What implementation budget range has been considered?",
        type: "radio",
        options: [
          "Under ₹2 lakh",
          "₹2–5 lakh",
          "₹5–15 lakh",
          "₹15–50 lakh",
          "Above ₹50 lakh",
          "Not yet decided"
        ]
      },
      {
        key: "au_q11_when_would_ideally_want",
        label: "When would you ideally want to begin?",
        type: "radio",
        options: [
          "Immediately / within 1 month",
          "1–3 months",
          "3–6 months",
          "6–12 months",
          "Exploring only / Not decided"
        ]
      },
      {
        key: "au_q11_would_evaluate_approve_own",
        label: "Who would evaluate, approve and own an AI or automation initiative?",
        type: "checkbox",
        options: [
          "Owner / Managing Director",
          "Operations / Plant Head",
          "IT / Digital Transformation Head",
          "Finance Head",
          "Sales / Service Head",
          "Cross-functional team",
          "Other"
        ]
      },
      {
        key: "au_q11_concerns_conditions_must_addressed",
        label: "What concerns or conditions must be addressed before adopting AI or automation?",
        type: "textarea"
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
        key: "au_q12_there_important_processes_recurring",
        label: "Are there any important processes, recurring issues, customer requirements or improvement plans not covered above?",
        type: "textarea"
      },
      {
        key: "au_q12_one_operational_problem_could",
        label: "If one operational problem could be solved first, what should it be and why?",
        type: "textarea"
      },
      {
        key: "au_q12_provide_further_process_details",
        label: "Who can provide further process details or demonstrate the current workflow, if required?",
        type: "textarea"
      },
      {
        key: "au_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "The information provided is accurate to the best of my knowledge. I understand it will be used to assess potential business process improvement, AI and automation opportunities.",
        required: true
      }
    ]
  }
];
