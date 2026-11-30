import type { SectionDefinition } from "./hospital-seed";

/** Computer Industry - converted from A2000_Computer_Industry_Discovery_Questions. */
export const COMPUTER_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "cm_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "cm_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "cm_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "cm_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "cm_q1_type_computer_business_best",
        label: "Which type of computer business best describes your organisation?",
        type: "checkbox",
        options: [
          "Computer / hardware manufacturer",
          "Component / peripheral manufacturer",
          "Distributor / wholesaler",
          "Retailer / e-commerce seller",
          "System integrator / IT infrastructure supplier",
          "Repair / maintenance / service provider",
          "Refurbisher / used-device reseller",
          "Other"
        ]
      },
      {
        key: "cm_q1_products_services_provide",
        label: "Which products or services do you provide?",
        type: "checkbox",
        options: [
          "Desktops / laptops / workstations",
          "Servers / storage / networking hardware",
          "Components / peripherals / accessories",
          "Custom-built systems / integration",
          "Installation / configuration / deployment",
          "Repair / maintenance / refurbishment",
          "Other"
        ]
      },
      {
        key: "cm_q1_products_services_provide_details",
        label: "Please add any details or examples.",
        type: "textarea"
      },
      {
        key: "cm_q1_main_customers",
        label: "Who are your main customers?",
        type: "checkbox",
        options: [
          "Individual consumers",
          "Small and medium businesses",
          "Large enterprises",
          "Government / education",
          "Dealers / resellers",
          "IT service providers",
          "Other"
        ]
      },
      {
        key: "cm_q1_many_employees_organisation_have",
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
        key: "cm_q1_many_offices_stores_warehouses",
        label: "How many offices, stores, warehouses, service centres or operating locations do you manage?",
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
        key: "cm_q1_approximate_annual_turnover",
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
        key: "cm_q1_briefly_describe_organisation_generates",
        label: "Briefly describe how your organisation generates revenue and how a typical product or service moves from enquiry to delivery.",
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
        key: "cm_q2_top_three_business_priorities",
        label: "What are your top three business priorities for the next 12–24 months?",
        type: "rank",
        gridRows: [
          "Increase revenue / market share",
          "Improve profit margins",
          "Reduce procurement / operating costs",
          "Improve stock availability / fulfilment",
          "Improve product quality / reduce returns",
          "Improve service response / resolution",
          "Expand online / business sales",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "cm_q2_single_biggest_operational_problem",
        label: "What is the single biggest operational problem affecting your business today?",
        type: "textarea"
      },
      {
        key: "cm_q2_areas_create_greatest_avoidable",
        label: "Which areas create the greatest avoidable cost, delay or lost revenue?",
        type: "checkbox",
        options: [
          "Component shortages / price changes",
          "Excess / obsolete inventory",
          "Order / quotation processing delays",
          "Configuration / assembly errors",
          "Repair / support backlogs",
          "Warranty returns / product defects",
          "Manual administration / reporting",
          "Other"
        ],
        maxSelect: 3,
        helpText: "Choose up to three."
      },
      {
        key: "cm_q2_estimated_annual_financial_impact",
        label: "What is the estimated annual financial impact of the biggest problem?",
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
        key: "cm_q2_performance_measures_currently_track",
        label: "Which performance measures do you currently track?",
        type: "checkbox",
        options: [
          "Sales conversion / order value",
          "Gross margin / profitability",
          "Inventory turns / stock-outs",
          "Order fulfilment / delivery time",
          "Assembly / configuration accuracy",
          "Repair turnaround / first-time fix",
          "Return / warranty claim rate",
          "Support response / resolution time",
          "Other"
        ]
      },
      {
        key: "cm_q2_performance_measures_currently_track_details",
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
        key: "cm_q3_systems_tools_currently_used",
        label: "Which systems or tools are currently used?",
        type: "checkbox",
        options: [
          "ERP / accounting",
          "CRM / sales platform",
          "Inventory / warehouse management",
          "POS / e-commerce platform",
          "Service desk / ticketing system",
          "Repair / asset management system",
          "Product configuration / deployment tools",
          "Excel / paper / standalone tools",
          "Other"
        ]
      },
      {
        key: "cm_q3_these_systems_connected_able",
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
        key: "cm_q3_where_important_product_customer",
        label: "Where are important product, customer, sales and service records stored?",
        type: "radio",
        options: [
          "Central business database",
          "Separate software applications",
          "Shared drives / cloud folders",
          "Spreadsheets",
          "Paper records",
          "Combination",
          "Not sure"
        ]
      },
      {
        key: "cm_q3_reliable_complete_records",
        label: "How reliable and complete are your records?",
        type: "radio",
        options: [
          "Consistent and regularly updated",
          "Mostly reliable, with some gaps",
          "Spread across systems / teams",
          "Frequent errors / missing records",
          "Not sure"
        ]
      },
      {
        key: "cm_q3_manages_it_systems_data",
        label: "Who manages your IT systems, data and reporting?",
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
        key: "cm_q3_recurring_reports_data_entry",
        label: "Which recurring reports, data entry, product lookup or coordination tasks take significant staff time? Who performs them and how often?",
        type: "textarea"
      }
    ]
  },
  {
    number: 4,
    key: "product_design_development_configuration",
    title: "4. Product Design, Development & Configuration",
    defaultDepartment: "Product / Specialist teams",
    description: "",
    questions: [
      {
        key: "cm_q4_product_development_configuration_activities",
        label: "Which product development or configuration activities does your organisation perform?",
        type: "checkbox",
        options: [
          "Hardware / component design",
          "Custom PC / workstation configuration",
          "Server / storage / network solution design",
          "Product testing / validation",
          "Firmware / driver configuration",
          "Customer-specific system integration",
          "Not applicable",
          "Other"
        ]
      },
      {
        key: "cm_q4_product_specifications_bills_materials",
        label: "How are product specifications, bills of materials, compatibility information and configuration versions maintained?",
        type: "radio",
        options: [
          "Product lifecycle / engineering system",
          "ERP / product database",
          "Vendor portals / product catalogues",
          "Shared folders / spreadsheets",
          "Email / paper documents",
          "Combination",
          "Not sure"
        ]
      },
      {
        key: "cm_q4_staff_check_compatibility_between",
        label: "How do staff check compatibility between components, devices, operating systems, drivers, peripherals and customer requirements?",
        type: "textarea"
      },
      {
        key: "cm_q4_tasks_involve_repeated_preparation",
        label: "Which tasks involve repeated preparation or checking of product specifications, configuration proposals, technical documents or deployment plans?",
        type: "textarea"
      },
      {
        key: "cm_q4_product_changes_end_life",
        label: "How are product changes, end-of-life notices, firmware updates and supplier specification changes communicated internally and to customers?",
        type: "textarea"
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
        key: "cm_q5_hardware_component_software_suppliers",
        label: "How are hardware, component and software suppliers selected, approved and monitored?",
        type: "radio",
        options: [
          "Formal supplier management system",
          "ERP / procurement platform",
          "Vendor portals / partner systems",
          "Spreadsheets / email",
          "Mostly manual / relationship-based",
          "Combination",
          "Other"
        ]
      },
      {
        key: "cm_q5_plan_purchases_devices_components",
        label: "How do you plan purchases of devices, components, peripherals and spare parts?",
        type: "radio",
        options: [
          "Forecast / system-based planning",
          "Based on confirmed customer orders",
          "Historical sales / usage",
          "Reorder levels",
          "Staff judgement / manual review",
          "Vendor-managed replenishment",
          "Combination"
        ]
      },
      {
        key: "cm_q5_procurement_supplier_issues_occur",
        label: "What procurement or supplier issues occur most often?",
        type: "checkbox",
        options: [
          "Component price volatility",
          "Stock shortages / long lead times",
          "Product end-of-life / discontinuation",
          "Quality / compatibility issues",
          "Delayed warranty / replacement support",
          "Supplier documentation / pricing changes",
          "Single-source dependency",
          "Other"
        ],
        maxSelect: 3,
        helpText: "Choose up to three."
      },
      {
        key: "cm_q5_track_supplier_quotations_purchase",
        label: "Can you track supplier quotations, purchase orders, delivery dates, serial numbers and supplier performance in one place?",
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
        key: "cm_q5_often_shortages_urgent_purchases",
        label: "How often do shortages, urgent purchases or excess / obsolete stock affect operations?",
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
        key: "cm_q5_describe_supplier_follow_up",
        label: "Describe supplier follow-up, quotation comparison, price updates, purchase approvals or invoice matching tasks that consume significant time.",
        type: "textarea"
      }
    ]
  },
  {
    number: 6,
    key: "hardware_assembly_production_testing",
    title: "6. Hardware Assembly, Production & Testing",
    defaultDepartment: "Product / Specialist teams",
    description: "",
    questions: [
      {
        key: "cm_q6_hardware_operations_performed_house",
        label: "Which hardware operations are performed in-house?",
        type: "checkbox",
        options: [
          "PCB / component manufacturing",
          "Device / peripheral assembly",
          "Desktop / workstation assembly",
          "Server / storage configuration",
          "Imaging / operating system installation",
          "Customisation / labelling / packaging",
          "Testing / burn-in / quality checks",
          "Not applicable",
          "Other"
        ]
      },
      {
        key: "cm_q6_work_orders_assembly_instructions",
        label: "How are work orders, assembly instructions, component allocation and production progress managed?",
        type: "radio",
        options: [
          "MES / production system",
          "ERP / inventory system",
          "Dedicated configuration software",
          "Spreadsheets / boards",
          "Paper / verbal updates",
          "Combination",
          "Not applicable"
        ]
      },
      {
        key: "cm_q6_main_causes_assembly_configuration",
        label: "What are the main causes of assembly or configuration delays and errors?",
        type: "checkbox",
        options: [
          "Missing components",
          "Incorrect part selection / compatibility",
          "Manual configuration / imaging",
          "Rework / test failures",
          "Staff capacity / skills",
          "Scheduling / order changes",
          "Other"
        ]
      },
      {
        key: "cm_q6_devices_assembled_systems_tested",
        label: "How are devices or assembled systems tested before dispatch?",
        type: "checkbox",
        options: [
          "Automated test tools",
          "Standardised test scripts",
          "Manual technician checks",
          "Vendor / third-party testing",
          "Limited / inconsistent testing",
          "Not applicable"
        ]
      },
      {
        key: "cm_q6_operating_measures_available_select",
        label: "Which operating measures are available? Select those tracked and provide typical values if known.",
        type: "checkbox",
        options: [
          "Units assembled / configured per day",
          "Assembly / configuration time",
          "First-pass test success",
          "Rework / defect rate",
          "Component usage variance",
          "Dispatch accuracy",
          "Production / technician utilisation",
          "Not currently measured"
        ]
      },
      {
        key: "cm_q6_assembly_errors_test_failures",
        label: "How are assembly errors, test failures, component substitutions and recurring production issues recorded and resolved?",
        type: "textarea"
      }
    ]
  },
  {
    number: 7,
    key: "quality_assurance_support_compliance",
    title: "7. Quality Assurance, Support & Compliance",
    defaultDepartment: "Quality, Risk & Compliance",
    description: "",
    questions: [
      {
        key: "cm_q7_quality_checks_carried_out",
        label: "Which quality checks are carried out?",
        type: "checkbox",
        options: [
          "Incoming component inspection",
          "Assembly / configuration inspection",
          "Functional / performance testing",
          "Compatibility / interoperability testing",
          "Burn-in / stress testing",
          "Packaging / accessory verification",
          "Data sanitisation / refurbishment checks",
          "Other"
        ]
      },
      {
        key: "cm_q7_inspection_results_faults_non",
        label: "How are inspection results, faults, non-conformances and corrective actions recorded?",
        type: "radio",
        options: [
          "QMS / quality software",
          "ERP / production system",
          "Service / ticketing system",
          "Spreadsheets / shared files",
          "Paper forms",
          "Combination",
          "Not sure"
        ]
      },
      {
        key: "cm_q7_trace_device_component_its",
        label: "Can you trace a device or component to its serial number, supplier, purchase, configuration, test, customer and warranty records?",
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
        key: "cm_q7_product_data_protection_environmental",
        label: "Which product, data protection, environmental, safety or customer compliance requirements apply to your business?",
        type: "textarea"
      },
      {
        key: "cm_q7_quality_issues_occur_most",
        label: "What quality issues occur most frequently?",
        type: "checkbox",
        options: [
          "Component / hardware failures",
          "Compatibility / driver problems",
          "Configuration / imaging errors",
          "Shipping damage / missing accessories",
          "Refurbishment / data handling issues",
          "Customer complaints / repeat faults",
          "Documentation / traceability gaps",
          "Other"
        ]
      },
      {
        key: "cm_q7_customer_support_requests_technical",
        label: "How are customer support requests, technical escalations, recurring faults and corrective actions reviewed and closed?",
        type: "textarea"
      }
    ]
  },
  {
    number: 8,
    key: "sales_orders_customer_management",
    title: "8. Sales, Orders & Customer Management",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "cm_q8_sales_channels_use",
        label: "Which sales channels do you use?",
        type: "checkbox",
        options: [
          "Retail stores / showrooms",
          "Direct B2B sales",
          "E-commerce / online marketplace",
          "Dealers / resellers",
          "Government / institutional tenders",
          "Corporate / enterprise accounts",
          "Other"
        ]
      },
      {
        key: "cm_q8_enquiries_quotations_product_recommendations",
        label: "How are enquiries, quotations, product recommendations, discounts, orders and follow-ups managed?",
        type: "radio",
        options: [
          "CRM / sales system",
          "ERP / POS / e-commerce platform",
          "Spreadsheets / email",
          "Phone / messaging / paper",
          "Combination",
          "Other"
        ]
      },
      {
        key: "cm_q8_sales_staff_identify_suitable",
        label: "How do sales staff identify suitable products or configurations based on customer needs, budget, compatibility and availability?",
        type: "textarea"
      },
      {
        key: "cm_q8_where_quotations_tenders_credit",
        label: "Where do quotations, tenders, credit approvals, order confirmations or customer responses most often get delayed?",
        type: "textarea"
      },
      {
        key: "cm_q8_track_customer_specific_pricing",
        label: "How do you track customer-specific pricing, purchase history, device details, service history and renewal opportunities?",
        type: "textarea"
      },
      {
        key: "cm_q8_measure_sales_conversion_customer",
        label: "How do you measure sales conversion, customer satisfaction, repeat purchases and account retention?",
        type: "textarea"
      }
    ]
  },
  {
    number: 9,
    key: "inventory_distribution_repairs_warranty",
    title: "9. Inventory, Distribution, Repairs & Warranty",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "cm_q9_inventory_categories_manage",
        label: "Which inventory categories do you manage?",
        type: "checkbox",
        options: [
          "Finished computers / devices",
          "Components / spare parts",
          "Peripherals / accessories",
          "Networking / server equipment",
          "Refurbished / returned devices",
          "Software / licensed products",
          "Repair / replacement stock",
          "Other"
        ]
      },
      {
        key: "cm_q9_stock_levels_warehouse_locations",
        label: "How are stock levels, warehouse locations, serial numbers, batch numbers and product ageing tracked?",
        type: "radio",
        options: [
          "ERP / WMS",
          "Barcode / RFID system",
          "POS / inventory platform",
          "Spreadsheets",
          "Paper / manual counts",
          "Combination",
          "Not sure"
        ]
      },
      {
        key: "cm_q9_inventory_issues_occur_most",
        label: "What inventory issues occur most often?",
        type: "checkbox",
        options: [
          "Stock-outs / missed orders",
          "Excess / obsolete products",
          "Serial number / stock mismatches",
          "Price depreciation / ageing stock",
          "Damaged / returned goods",
          "Poor branch / warehouse visibility",
          "Other"
        ]
      },
      {
        key: "cm_q9_orders_picked_packed_shipped",
        label: "How are orders picked, packed, shipped, delivered and confirmed? How are courier or distributor delays monitored?",
        type: "textarea"
      },
      {
        key: "cm_q9_repair_requests_diagnostics_job",
        label: "How are repair requests, diagnostics, job cards, technician allocation, spare-part usage and repair status managed?",
        type: "textarea"
      },
      {
        key: "cm_q9_warranty_eligibility_vendor_claims",
        label: "How are warranty eligibility, vendor claims, replacements, returns and recurring product faults tracked?",
        type: "textarea"
      },
      {
        key: "cm_q9_typical_repair_service_turnaround",
        label: "What are your typical repair or service turnaround times?",
        type: "checkbox",
        options: [
          "Same day",
          "1–2 days",
          "3–5 days",
          "6–10 days",
          "More than 10 days",
          "Varies by issue / parts availability",
          "Not measured / Not applicable"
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
        key: "cm_q10_finance_administrative_processes_require",
        label: "Which finance and administrative processes require substantial manual effort?",
        type: "checkbox",
        options: [
          "Purchase / sales invoice processing",
          "Reconciliation / expense processing",
          "Product / project costing",
          "Credit control / collections",
          "Payroll / attendance",
          "Management reporting",
          "Warranty / returns administration",
          "Other"
        ]
      },
      {
        key: "cm_q10_profitability_margins_tracked_across",
        label: "How are profitability and margins tracked across product categories, brands, channels, customers, branches or service jobs?",
        type: "textarea"
      },
      {
        key: "cm_q10_staff_skills_technical_certifications",
        label: "How are staff skills, technical certifications, vendor training, shift allocation and workload managed?",
        type: "radio",
        options: [
          "HR / training system",
          "Service / workforce system",
          "Spreadsheets",
          "Paper / manual records",
          "Combination",
          "Not sure"
        ]
      },
      {
        key: "cm_q10_administrative_tasks_involve_repeated",
        label: "Which administrative tasks involve repeated data entry, document processing, approvals or follow-ups?",
        type: "textarea"
      },
      {
        key: "cm_q10_approximately_much_staff_time",
        label: "Approximately how much staff time is spent each week on repetitive reporting, data entry, document handling or coordination?",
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
        key: "cm_q11_data_records_could_made",
        label: "Which data or records could be made available for an initial assessment?",
        type: "checkbox",
        options: [
          "Sales / enquiry / customer records",
          "Product catalogue / specifications",
          "Procurement / supplier records",
          "Inventory / serial number records",
          "Assembly / configuration / test records",
          "Support / repair / warranty tickets",
          "Finance / workforce records",
          "Reports / spreadsheets / documents",
          "Other"
        ]
      },
      {
        key: "cm_q11_many_years_useful_historical",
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
        key: "cm_q11_records_consistently_linked_using",
        label: "Are records consistently linked using identifiers such as SKU, model, part number, serial number, asset ID, order number, ticket or customer account?",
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
        key: "cm_q11_restrictions_apply_using_connecting",
        label: "What restrictions apply to using or connecting your business data and systems?",
        type: "radio",
        options: [
          "Customer / employee privacy requirements",
          "Vendor / licensing agreements",
          "Product / design confidentiality",
          "Cybersecurity / network access controls",
          "Customer contractual / regulatory requirements",
          "No known restrictions",
          "Other"
        ]
      },
      {
        key: "cm_q11_where_would_new_ai",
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
        key: "cm_q11_level_human_review_would",
        label: "What level of human review would be required for AI-supported outputs or actions?",
        type: "radio",
        options: [
          "Staff review before every action",
          "Technical review for recommendations",
          "Review for exceptions / high-risk cases",
          "Manager approval for decisions",
          "AI may automate low-risk routine tasks",
          "Not yet decided"
        ]
      },
      {
        key: "cm_q11_outcomes_would_make_ai",
        label: "Which outcomes would make an AI or automation project successful within six months?",
        type: "checkbox",
        options: [
          "Higher sales conversion / margins",
          "Lower inventory / procurement costs",
          "Faster order fulfilment",
          "Fewer assembly / configuration errors",
          "Faster repair / support resolution",
          "Lower returns / warranty claims",
          "Less manual administration",
          "Better reporting / visibility",
          "Other"
        ]
      },
      {
        key: "cm_q11_outcomes_would_make_ai_details",
        label: "Provide measurable targets if possible.",
        type: "textarea"
      },
      {
        key: "cm_q11_implementation_budget_range_has",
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
        key: "cm_q11_when_would_ideally_want",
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
        key: "cm_q11_would_evaluate_approve_own",
        label: "Who would evaluate, approve and own an AI or automation initiative?",
        type: "checkbox",
        options: [
          "Owner / Managing Director",
          "Operations / Supply Chain Head",
          "Sales / Commercial Head",
          "Service / Support Head",
          "IT / Digital Transformation Head",
          "Finance Head",
          "Cross-functional team",
          "Other"
        ]
      },
      {
        key: "cm_q11_concerns_conditions_must_addressed",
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
        key: "cm_q12_there_important_processes_recurring",
        label: "Are there important processes, recurring issues, customer requirements or improvement plans not covered above?",
        type: "textarea"
      },
      {
        key: "cm_q12_one_operational_problem_could",
        label: "If one operational problem could be solved first, what should it be and why?",
        type: "textarea"
      },
      {
        key: "cm_q12_provide_further_process_details",
        label: "Who can provide further process details or demonstrate the current workflow, if required?",
        type: "textarea"
      },
      {
        key: "cm_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "The information provided is accurate to the best of my knowledge. I understand it will be used to assess potential business process improvement, AI and automation opportunities.",
        required: true
      }
    ]
  }
];
