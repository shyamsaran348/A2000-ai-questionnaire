import type { SectionDefinition } from "./hospital-seed";

/** Building Materials & Equipment - converted from A2000_Building_Materials_and_Equipment_Industry_Discovery_Questions. */
export const BUILDING_MATERIALS_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "bm_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "bm_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "bm_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "bm_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "bm_q1_type_business_best_describes",
        label: "Which type of business best describes your organisation?",
        type: "checkbox",
        options: [
          "Building material manufacturer",
          "Construction equipment manufacturer",
          "Distributor / wholesaler",
          "Retailer / dealer",
          "Equipment rental / leasing",
          "Equipment service / repair",
          "Other"
        ]
      },
      {
        key: "bm_q1_products_equipment_supply_work",
        label: "Which products or equipment do you supply or work with?",
        type: "checkbox",
        options: [
          "Cement / concrete / aggregates",
          "Steel / metal / roofing",
          "Bricks / blocks / tiles / stone",
          "Paints / chemicals / insulation",
          "Plumbing / electrical / fittings",
          "Construction machinery / tools",
          "Other"
        ]
      },
      {
        key: "bm_q1_products_equipment_supply_work_details",
        label: "Please add any details or examples.",
        type: "textarea"
      },
      {
        key: "bm_q1_main_customers",
        label: "Who are your main customers?",
        type: "checkbox",
        options: [
          "Builders / contractors",
          "Infrastructure / EPC companies",
          "Dealers / retailers",
          "Architects / engineers",
          "Government / public sector",
          "Individual property owners",
          "Other"
        ]
      },
      {
        key: "bm_q1_many_employees_organisation_have",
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
        key: "bm_q1_many_plants_branches_warehouses",
        label: "How many plants, branches, warehouses, yards or service locations do you operate?",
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
        key: "bm_q1_approximate_annual_turnover",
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
        key: "bm_q1_briefly_describe_business_generates",
        label: "Briefly describe how your business generates revenue and how an order moves from enquiry to fulfilment.",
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
        key: "bm_q2_top_three_business_priorities",
        label: "What are your top three business priorities for the next 12–24 months?",
        type: "rank",
        gridRows: [
          "Increase sales / market share",
          "Reduce production / operating costs",
          "Improve product quality",
          "Improve stock availability",
          "Improve delivery reliability",
          "Expand locations / product range",
          "Improve equipment utilisation / rental income",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "bm_q2_single_biggest_operational_problem",
        label: "What is the single biggest operational problem affecting your business today?",
        type: "textarea"
      },
      {
        key: "bm_q2_areas_create_greatest_avoidable",
        label: "Which areas create the greatest avoidable cost, delay or lost revenue?",
        type: "checkbox",
        options: [
          "Raw material price / availability",
          "Production downtime / wastage",
          "Excess / obsolete inventory",
          "Transport / delivery delays",
          "Quotation / order processing",
          "Equipment breakdown / idle time",
          "Manual administration / reporting",
          "Other"
        ],
        maxSelect: 3,
        helpText: "Choose up to three."
      },
      {
        key: "bm_q2_estimated_annual_financial_impact",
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
        key: "bm_q2_performance_measures_currently_track",
        label: "Which performance measures do you currently track?",
        type: "checkbox",
        options: [
          "Sales / gross margin",
          "Production output / capacity utilisation",
          "Yield / wastage / rejection",
          "Inventory turns / stock-outs",
          "On-time delivery",
          "Equipment utilisation / downtime",
          "Rental utilisation / overdue returns",
          "Customer complaints / retention",
          "Other"
        ]
      },
      {
        key: "bm_q2_performance_measures_currently_track_details",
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
        key: "bm_q3_systems_tools_currently_used",
        label: "Which systems or tools are currently used?",
        type: "checkbox",
        options: [
          "ERP / accounting",
          "Production / plant management",
          "Inventory / warehouse system",
          "CRM / sales / dealer management",
          "Transport / fleet management",
          "Equipment rental / maintenance system",
          "Laboratory / quality system",
          "Excel / paper / standalone tools",
          "Other"
        ]
      },
      {
        key: "bm_q3_these_systems_connected_able",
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
        key: "bm_q3_where_important_operational_information",
        label: "Where is important operational information stored?",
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
        key: "bm_q3_reliable_complete_records",
        label: "How reliable and complete are your records?",
        type: "radio",
        options: [
          "Consistent and regularly updated",
          "Mostly reliable, with some gaps",
          "Spread across systems",
          "Frequent errors / missing records",
          "Not sure"
        ]
      },
      {
        key: "bm_q3_manages_it_systems_data",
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
        key: "bm_q3_recurring_reports_data_entry",
        label: "Which recurring reports, data entry or coordination tasks take significant staff time? Who performs them and how often?",
        type: "textarea"
      }
    ]
  },
  {
    number: 4,
    key: "product_development_specifications_technical_documentation",
    title: "4. Product Development, Specifications & Technical Documentation",
    defaultDepartment: "Product / Specialist teams",
    description: "",
    questions: [
      {
        key: "bm_q4_product_equipment_development_activities",
        label: "Which product or equipment development activities do you perform?",
        type: "checkbox",
        options: [
          "Product formulation / material development",
          "Product design / engineering",
          "Customisation / project-specific specifications",
          "Prototyping / sample development",
          "Technical testing / validation",
          "Product range updates",
          "Not applicable",
          "Other"
        ]
      },
      {
        key: "bm_q4_product_specifications_drawings_bills",
        label: "How are product specifications, drawings, bills of materials, technical data sheets and revisions maintained?",
        type: "radio",
        options: [
          "PLM / engineering system",
          "ERP / product database",
          "Shared folders / spreadsheets",
          "Email / paper documents",
          "Combination",
          "Not sure"
        ]
      },
      {
        key: "bm_q4_respond_technical_product_enquiries",
        label: "How do you respond to technical product enquiries, specification comparisons, compliance documentation or requests for samples?",
        type: "textarea"
      },
      {
        key: "bm_q4_tasks_involve_repeated_preparation",
        label: "Which tasks involve repeated preparation, checking or searching of product documents, quotations, technical data or project requirements?",
        type: "textarea"
      },
      {
        key: "bm_q4_often_incorrect_specifications_outdated",
        label: "How often do incorrect specifications, outdated documents or unclear product information cause delays or errors?",
        type: "radio",
        options: [
          "Daily",
          "Weekly",
          "Monthly",
          "Occasionally",
          "Rarely",
          "Not measured"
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
        key: "bm_q5_suppliers_selected_approved_monitored",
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
        key: "bm_q5_plan_purchases_raw_materials",
        label: "How do you plan purchases of raw materials, components, consumables or resale products?",
        type: "radio",
        options: [
          "Forecast / MRP-based planning",
          "Based on confirmed orders / projects",
          "Historical usage",
          "Reorder levels",
          "Staff judgement / manual review",
          "Supplier-managed replenishment",
          "Combination"
        ]
      },
      {
        key: "bm_q5_procurement_supplier_issues_occur",
        label: "What procurement or supplier issues occur most often?",
        type: "checkbox",
        options: [
          "Price volatility",
          "Late deliveries",
          "Inconsistent material quality",
          "Incomplete certificates / documents",
          "Supplier capacity constraints",
          "Long lead times",
          "Single-source dependency",
          "Other"
        ],
        maxSelect: 3,
        helpText: "Choose up to three."
      },
      {
        key: "bm_q5_track_supplier_quotations_purchase",
        label: "Can you track supplier quotations, purchase orders, promised dates, receipts and supplier quality in one place?",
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
        key: "bm_q5_often_material_shortages_urgent",
        label: "How often do material shortages, urgent purchases or excess buying affect operations?",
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
        key: "bm_q5_describe_supplier_follow_up",
        label: "Describe supplier follow-up, quotation comparison, purchase approval or invoice matching tasks that consume significant time.",
        type: "textarea"
      }
    ]
  },
  {
    number: 6,
    key: "manufacturing_processing_equipment_operations",
    title: "6. Manufacturing, Processing & Equipment Operations",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "bm_q6_manufacturing_processing_activities_performed",
        label: "Which manufacturing or processing activities are performed in-house?",
        type: "checkbox",
        options: [
          "Crushing / screening / batching",
          "Mixing / blending / formulation",
          "Cutting / machining / fabrication",
          "Moulding / extrusion / forming",
          "Kiln / furnace / heat processing",
          "Assembly / packaging",
          "Not applicable",
          "Other"
        ]
      },
      {
        key: "bm_q6_production_plans_work_orders",
        label: "How are production plans, work orders, batch records and shop-floor progress managed?",
        type: "radio",
        options: [
          "MES / plant management system",
          "ERP / production planning",
          "Spreadsheets / boards",
          "Paper / verbal updates",
          "Combination",
          "Not applicable"
        ]
      },
      {
        key: "bm_q6_main_causes_production_delays",
        label: "What are the main causes of production delays, low yield or lost capacity?",
        type: "checkbox",
        options: [
          "Equipment breakdown / downtime",
          "Raw material variation / shortages",
          "Energy / fuel interruptions or cost",
          "Labour / skill availability",
          "Changeovers / setup time",
          "Quality issues / rework",
          "Planning / scheduling issues",
          "Other"
        ]
      },
      {
        key: "bm_q6_plant_equipment_performance_monitored",
        label: "How is plant or equipment performance monitored?",
        type: "checkbox",
        options: [
          "Live sensors / connected equipment",
          "PLC / SCADA / machine logs",
          "Operator records",
          "Manual inspections / spreadsheets",
          "Not consistently monitored",
          "Not applicable"
        ]
      },
      {
        key: "bm_q6_operating_measures_available_select",
        label: "Which operating measures are available? Select those tracked and provide typical values if known.",
        type: "checkbox",
        options: [
          "Output per shift / day",
          "Capacity utilisation / OEE",
          "Energy / fuel consumption per unit",
          "Yield / scrap / wastage",
          "Downtime hours",
          "Maintenance hours / cost",
          "Plan vs actual production",
          "Not currently measured"
        ]
      },
      {
        key: "bm_q6_equipment_breakdowns_production_deviations",
        label: "How are equipment breakdowns, production deviations, material wastage and recurring operating issues recorded and investigated?",
        type: "textarea"
      }
    ]
  },
  {
    number: 7,
    key: "quality_control_testing_compliance",
    title: "7. Quality Control, Testing & Compliance",
    defaultDepartment: "Quality, Risk & Compliance",
    description: "",
    questions: [
      {
        key: "bm_q7_quality_checks_tests_carried",
        label: "Which quality checks or tests are carried out?",
        type: "checkbox",
        options: [
          "Incoming raw material inspection",
          "In-process quality checks",
          "Finished product testing",
          "Dimensional / strength / performance tests",
          "Chemical / laboratory tests",
          "Equipment safety / load testing",
          "Site / field quality checks",
          "Other"
        ]
      },
      {
        key: "bm_q7_test_results_inspection_reports",
        label: "How are test results, inspection reports, defects and corrective actions recorded?",
        type: "radio",
        options: [
          "QMS / laboratory system",
          "ERP / production system",
          "Spreadsheets / shared files",
          "Paper forms",
          "Combination",
          "Not sure"
        ]
      },
      {
        key: "bm_q7_trace_finished_product_batch",
        label: "Can you trace a finished product or batch to its raw materials, supplier, production conditions and test results?",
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
        key: "bm_q7_standards_product_certifications_statutory",
        label: "Which standards, product certifications, statutory requirements or customer specifications apply to your products or equipment?",
        type: "textarea"
      },
      {
        key: "bm_q7_quality_problems_occur_most",
        label: "What quality problems occur most frequently?",
        type: "checkbox",
        options: [
          "Raw material variation",
          "Dimensional / finish defects",
          "Strength / performance failures",
          "Packaging / labelling errors",
          "Damage during storage / transport",
          "Site complaints / returns",
          "Other"
        ]
      },
      {
        key: "bm_q7_customer_complaints_test_failures",
        label: "How are customer complaints, test failures, root causes and corrective actions reviewed and closed?",
        type: "textarea"
      }
    ]
  },
  {
    number: 8,
    key: "sales_quotations_distribution",
    title: "8. Sales, Quotations & Distribution",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "bm_q8_sales_channels_use",
        label: "Which sales channels do you use?",
        type: "checkbox",
        options: [
          "Direct sales team",
          "Dealers / distributors",
          "Retail outlets / branches",
          "Online / marketplace sales",
          "Project / tender-based sales",
          "Contractor / institutional accounts",
          "Other"
        ]
      },
      {
        key: "bm_q8_enquiries_quotations_price_approvals",
        label: "How are enquiries, quotations, price approvals, orders and sales follow-ups managed?",
        type: "radio",
        options: [
          "CRM / sales system",
          "ERP / dealer platform",
          "Spreadsheets / email",
          "Phone / messaging / paper",
          "Combination",
          "Other"
        ]
      },
      {
        key: "bm_q8_prices_determined_updated_when",
        label: "How are prices determined and updated when raw material, freight, currency or market prices change?",
        type: "textarea"
      },
      {
        key: "bm_q8_where_quotations_tender_responses",
        label: "Where do quotations, tender responses, order confirmations or customer approvals most often get delayed?",
        type: "textarea"
      },
      {
        key: "bm_q8_track_customer_specific_pricing",
        label: "How do you track customer-specific pricing, credit terms, order status, promised delivery dates and outstanding enquiries?",
        type: "textarea"
      },
      {
        key: "bm_q8_measure_sales_conversion_order",
        label: "How do you measure sales conversion, order fulfilment, customer satisfaction and repeat business?",
        type: "textarea"
      }
    ]
  },
  {
    number: 9,
    key: "inventory_logistics_equipment_rental",
    title: "9. Inventory, Logistics & Equipment Rental",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "bm_q9_inventory_categories_manage",
        label: "Which inventory categories do you manage?",
        type: "checkbox",
        options: [
          "Raw materials",
          "Work in progress",
          "Finished products",
          "Spare parts / consumables",
          "Resale / traded goods",
          "Rental equipment / fleet",
          "Multiple categories",
          "Other"
        ]
      },
      {
        key: "bm_q9_stock_levels_warehouse_locations",
        label: "How are stock levels, warehouse locations, batch / lot details and reorder requirements tracked?",
        type: "radio",
        options: [
          "WMS / ERP",
          "Barcode / RFID system",
          "Spreadsheets",
          "Paper / manual counts",
          "Combination",
          "Not sure"
        ]
      },
      {
        key: "bm_q9_inventory_issues_occur_most",
        label: "What inventory issues occur most often?",
        type: "checkbox",
        options: [
          "Stock-outs / missed orders",
          "Excess / slow-moving stock",
          "Incorrect stock records",
          "Damage / deterioration",
          "Poor warehouse visibility",
          "Batch / expiry traceability",
          "Other"
        ]
      },
      {
        key: "bm_q9_deliveries_planned_vehicle_loads",
        label: "How are deliveries planned, vehicle loads assigned, route progress monitored and proof of delivery captured?",
        type: "textarea"
      },
      {
        key: "bm_q9_rent_lease_equipment_manage",
        label: "If you rent or lease equipment, how do you manage availability, bookings, utilisation, operating hours, return dates and overdue assets?",
        type: "textarea"
      },
      {
        key: "bm_q9_equipment_inspections_preventive_maintenance",
        label: "How are equipment inspections, preventive maintenance, breakdowns and service history scheduled and recorded?",
        type: "textarea"
      },
      {
        key: "bm_q9_typical_order_fulfilment_equipment",
        label: "What are your typical order fulfilment or equipment availability delays?",
        type: "checkbox",
        options: [
          "Same day / next day",
          "2–3 days",
          "4–7 days",
          "1–2 weeks",
          "More than 2 weeks",
          "Varies by product / location",
          "Not measured"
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
        key: "bm_q10_finance_administrative_processes_require",
        label: "Which finance and administrative processes require substantial manual effort?",
        type: "checkbox",
        options: [
          "Purchase / sales invoice processing",
          "Reconciliation / expense processing",
          "Product / project costing",
          "Credit control / collections",
          "Payroll / attendance",
          "Management reporting",
          "Document / compliance administration",
          "Other"
        ]
      },
      {
        key: "bm_q10_costs_profitability_tracked_across",
        label: "How are costs and profitability tracked across products, plants, branches, projects, customers or rental assets?",
        type: "textarea"
      },
      {
        key: "bm_q10_staff_shifts_operator_skills",
        label: "How are staff shifts, operator skills, equipment licences, safety training and workload allocation managed?",
        type: "radio",
        options: [
          "HR / workforce system",
          "Plant / maintenance system",
          "Spreadsheets",
          "Paper / manual records",
          "Combination",
          "Not sure"
        ]
      },
      {
        key: "bm_q10_administrative_tasks_involve_repeated",
        label: "Which administrative tasks involve repeated data entry, document handling, approvals or follow-ups?",
        type: "textarea"
      },
      {
        key: "bm_q10_approximately_much_staff_time",
        label: "Approximately how much staff time is spent each week on repetitive reporting, data entry, document processing or coordination?",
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
        key: "bm_q11_data_records_could_made",
        label: "Which data or records could be made available for an initial assessment?",
        type: "checkbox",
        options: [
          "Sales / quotation / customer records",
          "Procurement / supplier records",
          "Production / machine / energy records",
          "Inventory / warehouse / delivery records",
          "Quality / laboratory / test records",
          "Equipment rental / maintenance records",
          "Finance / workforce records",
          "Reports / spreadsheets / documents",
          "Other"
        ]
      },
      {
        key: "bm_q11_many_years_useful_historical",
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
        key: "bm_q11_records_consistently_linked_using",
        label: "Are records consistently linked using identifiers such as product code, batch / lot number, purchase order, work order, equipment ID, delivery or customer order?",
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
        key: "bm_q11_restrictions_apply_using_connecting",
        label: "What restrictions apply to using or connecting your business data and systems?",
        type: "radio",
        options: [
          "Customer / project confidentiality",
          "Product formula / design confidentiality",
          "Privacy / personal data requirements",
          "Supplier / contractual restrictions",
          "Site / plant network security",
          "No known restrictions",
          "Other"
        ]
      },
      {
        key: "bm_q11_where_would_new_ai",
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
        key: "bm_q11_level_human_review_would",
        label: "What level of human review would be required for AI-supported outputs or actions?",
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
        key: "bm_q11_outcomes_would_make_ai",
        label: "Which outcomes would make an AI or automation project successful within six months?",
        type: "checkbox",
        options: [
          "Lower material / operating costs",
          "Higher production yield / uptime",
          "Better stock availability",
          "Faster quotations / order fulfilment",
          "Lower delivery cost / delay",
          "Better equipment utilisation",
          "Fewer quality complaints",
          "Less manual administration",
          "Other"
        ]
      },
      {
        key: "bm_q11_outcomes_would_make_ai_details",
        label: "Provide measurable targets if possible.",
        type: "textarea"
      },
      {
        key: "bm_q11_implementation_budget_range_has",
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
        key: "bm_q11_when_would_ideally_want",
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
        key: "bm_q11_would_evaluate_approve_own",
        label: "Who would evaluate, approve and own an AI or automation initiative?",
        type: "checkbox",
        options: [
          "Owner / Managing Director",
          "Plant / Operations Head",
          "Supply Chain / Procurement Head",
          "IT / Digital Transformation Head",
          "Sales / Commercial Head",
          "Finance Head",
          "Cross-functional team",
          "Other"
        ]
      },
      {
        key: "bm_q11_concerns_conditions_must_addressed",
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
        key: "bm_q12_there_important_processes_recurring",
        label: "Are there important processes, recurring issues, customer requirements or improvement plans not covered above?",
        type: "textarea"
      },
      {
        key: "bm_q12_one_operational_problem_could",
        label: "If one operational problem could be solved first, what should it be and why?",
        type: "textarea"
      },
      {
        key: "bm_q12_provide_further_process_details",
        label: "Who can provide further process details or demonstrate the current workflow, if required?",
        type: "textarea"
      },
      {
        key: "bm_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "The information provided is accurate to the best of my knowledge. I understand it will be used to assess potential business process improvement, AI and automation opportunities.",
        required: true
      }
    ]
  }
];
