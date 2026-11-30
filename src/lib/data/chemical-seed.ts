import type { SectionDefinition } from "./hospital-seed";

/** Chemical Industry - converted from A2000_Chemical_Industry_Discovery_Questions. */
export const CHEMICAL_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "ch_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "ch_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "ch_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "ch_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "ch_q1_type_chemical_business_best",
        label: "Which type of chemical business best describes your organisation?",
        type: "checkbox",
        options: [
          "Basic / commodity chemicals",
          "Specialty chemicals",
          "Industrial / process chemicals",
          "Agrochemicals / fertilisers",
          "Paints, coatings, adhesives or sealants",
          "Polymers, resins or plastics",
          "Pharmaceuticals / personal care ingredients",
          "Distributor / storage / services",
          "Other"
        ]
      },
      {
        key: "ch_q1_products_services_provide_include",
        label: "Which products or services do you provide? Include broad product families and customer applications, without disclosing confidential formulas.",
        type: "textarea"
      },
      {
        key: "ch_q1_main_customers_end_use",
        label: "Who are your main customers or end-use industries?",
        type: "checkbox",
        options: [
          "Manufacturing / industrial",
          "Agriculture",
          "Construction / infrastructure",
          "Automotive / transport",
          "Pharmaceuticals / healthcare",
          "Consumer goods / retail",
          "Export / international customers",
          "Other"
        ]
      },
      {
        key: "ch_q1_many_employees_organisation_have",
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
        key: "ch_q1_many_manufacturing_plants_laboratories",
        label: "How many manufacturing plants, laboratories, warehouses, branches or operating sites do you manage?",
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
        key: "ch_q1_approximate_annual_turnover",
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
        key: "ch_q1_briefly_describe_organisation_generates",
        label: "Briefly describe how your organisation generates revenue and how a typical customer order moves through your business.",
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
        key: "ch_q2_top_three_business_priorities",
        label: "What are your top three business priorities for the next 12–24 months?",
        type: "rank",
        gridRows: [
          "Increase revenue / enter new markets",
          "Reduce manufacturing / operating costs",
          "Improve batch consistency / product quality",
          "Improve plant capacity / utilisation",
          "Reduce waste / energy consumption",
          "Improve safety / compliance performance",
          "Improve delivery / customer service",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "ch_q2_single_biggest_operational_problem",
        label: "What is the single biggest operational problem affecting your business today?",
        type: "textarea"
      },
      {
        key: "ch_q2_areas_create_greatest_avoidable",
        label: "Which areas create the greatest avoidable cost, delay or lost output?",
        type: "checkbox",
        options: [
          "Raw material variability / shortages",
          "Batch failures / rework / off-spec product",
          "Plant downtime / process interruptions",
          "Energy / utility consumption",
          "Laboratory testing / release delays",
          "Documentation / regulatory administration",
          "Inventory / logistics issues",
          "Other"
        ],
        maxSelect: 3,
        helpText: "Choose up to three."
      },
      {
        key: "ch_q2_estimated_annual_financial_impact",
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
        key: "ch_q2_performance_measures_currently_track",
        label: "Which performance measures do you currently track?",
        type: "checkbox",
        options: [
          "Batch yield / right-first-time rate",
          "Off-spec / rejection / rework rate",
          "Production output / capacity utilisation",
          "Plant downtime / reliability",
          "Energy / utility use per unit",
          "On-time delivery / order fulfilment",
          "Safety incidents / near misses",
          "Customer complaints / returns",
          "Other"
        ]
      },
      {
        key: "ch_q2_performance_measures_currently_track_details",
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
        key: "ch_q3_systems_tools_currently_used",
        label: "Which systems or tools are currently used?",
        type: "checkbox",
        options: [
          "ERP / finance",
          "MES / batch or process control",
          "SCADA / DCS / PLC systems",
          "LIMS / laboratory system",
          "QMS / document management",
          "EHS / safety / compliance system",
          "CRM / supply chain / warehouse tools",
          "Excel / paper / standalone tools",
          "Other"
        ]
      },
      {
        key: "ch_q3_these_systems_connected_able",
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
        key: "ch_q3_where_important_production_quality",
        label: "Where are important production, quality and business records stored?",
        type: "radio",
        options: [
          "Central database / business system",
          "Separate software applications",
          "Plant historian / control system",
          "Shared drives / cloud folders",
          "Spreadsheets / paper records",
          "Combination",
          "Not sure"
        ]
      },
      {
        key: "ch_q3_reliable_complete_records",
        label: "How reliable and complete are your records?",
        type: "radio",
        options: [
          "Consistent and regularly updated",
          "Mostly reliable, with some gaps",
          "Spread across systems / departments",
          "Frequent errors / missing records",
          "Not sure"
        ]
      },
      {
        key: "ch_q3_manages_it_systems_plant",
        label: "Who manages your IT systems, plant automation, data and reporting?",
        type: "radio",
        options: [
          "Internal IT / digital team",
          "Process control / instrumentation team",
          "Dedicated data / analytics team",
          "External technology provider",
          "Department managers / staff",
          "No clear owner",
          "Other"
        ]
      },
      {
        key: "ch_q3_recurring_reports_reconciliations_data",
        label: "Which recurring reports, reconciliations, data entry or document tasks take significant staff time? Who performs them and how often?",
        type: "textarea"
      }
    ]
  },
  {
    number: 4,
    key: "product_formulation_r_d_technical",
    title: "4. Product Formulation, R&D & Technical Documentation",
    defaultDepartment: "Product / Specialist teams",
    description: "",
    questions: [
      {
        key: "ch_q4_research_development_formulation_activities",
        label: "Which research, development or formulation activities does your organisation perform?",
        type: "checkbox",
        options: [
          "New chemical / product development",
          "Formulation / blending optimisation",
          "Product customisation",
          "Application testing / technical trials",
          "Scale-up from lab to production",
          "Product improvement / reformulation",
          "Not applicable",
          "Other"
        ]
      },
      {
        key: "ch_q4_product_specifications_formulation_versions",
        label: "How are product specifications, formulation versions, technical data sheets and change approvals managed?",
        type: "radio",
        options: [
          "Dedicated R&D / formulation system",
          "PLM / ERP / document management",
          "Shared folders / spreadsheets",
          "Email / paper approvals",
          "Combination",
          "Not sure"
        ]
      },
      {
        key: "ch_q4_formulation_process_changes_evaluated",
        label: "How are formulation or process changes evaluated for their impact on quality, cost, raw material availability, production and customer requirements?",
        type: "textarea"
      },
      {
        key: "ch_q4_r_d_technical_tasks",
        label: "Which R&D or technical tasks involve repeated document preparation, literature or specification searches, test-result comparison or report writing?",
        type: "textarea"
      },
      {
        key: "ch_q4_customer_technical_queries_product",
        label: "How are customer technical queries, product compatibility questions and application recommendations handled?",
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
        key: "ch_q5_raw_material_packaging_utility",
        label: "How are raw material, packaging and utility suppliers selected, approved and monitored?",
        type: "radio",
        options: [
          "Formal supplier qualification system",
          "ERP / procurement platform",
          "Spreadsheets / email",
          "Mostly manual / relationship-based",
          "Combination",
          "Other"
        ]
      },
      {
        key: "ch_q5_plan_purchases_raw_materials",
        label: "How do you plan purchases of raw materials, additives, catalysts, packaging and consumables?",
        type: "radio",
        options: [
          "Forecast / MRP-based planning",
          "Production plan / batch requirements",
          "Historical usage",
          "Reorder levels",
          "Staff judgement / manual review",
          "Supplier-managed replenishment",
          "Combination"
        ]
      },
      {
        key: "ch_q5_procurement_supplier_issues_occur",
        label: "What procurement or supplier issues occur most often?",
        type: "checkbox",
        options: [
          "Price volatility",
          "Variable raw material quality",
          "Late deliveries / long lead times",
          "Supplier capacity constraints",
          "Incomplete certificates / safety documents",
          "Import / customs delays",
          "Single-source dependency",
          "Other"
        ],
        maxSelect: 3,
        helpText: "Choose up to three."
      },
      {
        key: "ch_q5_track_supplier_quotations_purchase",
        label: "Can you track supplier quotations, purchase orders, promised dates, incoming inspection and supplier performance in one place?",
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
        key: "ch_q5_often_raw_material_shortages",
        label: "How often do raw material shortages, urgent purchases or excess buying affect operations?",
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
        key: "ch_q5_describe_supplier_follow_up",
        label: "Describe supplier follow-up, certificate review, quotation comparison, purchase approval or invoice matching tasks that consume significant time.",
        type: "textarea"
      }
    ]
  },
  {
    number: 6,
    key: "chemical_manufacturing_plant_operations",
    title: "6. Chemical Manufacturing & Plant Operations",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "ch_q6_manufacturing_processing_activities_performed",
        label: "Which manufacturing or processing activities are performed in-house?",
        type: "checkbox",
        options: [
          "Chemical synthesis / reaction",
          "Mixing / blending / formulation",
          "Distillation / separation / purification",
          "Drying / milling / granulation",
          "Polymerisation / compounding",
          "Filling / packaging / labelling",
          "Bulk storage / transfer",
          "Other"
        ]
      },
      {
        key: "ch_q6_production_schedules_batch_instructions",
        label: "How are production schedules, batch instructions, process parameters and manufacturing records managed?",
        type: "radio",
        options: [
          "MES / electronic batch records",
          "DCS / SCADA / process control",
          "ERP / production planning",
          "Spreadsheets / paper batch sheets",
          "Combination",
          "Not sure"
        ]
      },
      {
        key: "ch_q6_main_causes_production_delays",
        label: "What are the main causes of production delays, yield loss or process variation?",
        type: "checkbox",
        options: [
          "Raw material variability",
          "Equipment failure / downtime",
          "Process instability / batch variation",
          "Cleaning / changeover time",
          "Utility / energy interruptions",
          "Labour / skill availability",
          "Planning / scheduling issues",
          "Other"
        ]
      },
      {
        key: "ch_q6_plant_process_performance_monitored",
        label: "How is plant and process performance monitored?",
        type: "checkbox",
        options: [
          "Live sensors / connected equipment",
          "DCS / SCADA / historian data",
          "Operator readings / shift logs",
          "Manual inspections / spreadsheets",
          "Not consistently monitored",
          "Not applicable"
        ]
      },
      {
        key: "ch_q6_operating_measures_available_select",
        label: "Which operating measures are available? Select those tracked and provide typical values if known.",
        type: "checkbox",
        options: [
          "Batch cycle time",
          "Yield / conversion / material balance",
          "Right-first-time / off-spec rate",
          "Equipment downtime / reliability",
          "Energy / steam / water use per unit",
          "Waste / effluent generation",
          "Plan vs actual production",
          "Not currently measured"
        ]
      },
      {
        key: "ch_q6_process_deviations_equipment_breakdowns",
        label: "How are process deviations, equipment breakdowns, batch delays and recurring operating issues recorded, investigated and resolved?",
        type: "textarea"
      }
    ]
  },
  {
    number: 7,
    key: "quality_control_laboratory_testing_compliance",
    title: "7. Quality Control, Laboratory Testing & Compliance",
    defaultDepartment: "Quality, Risk & Compliance",
    description: "",
    questions: [
      {
        key: "ch_q7_laboratory_quality_checks_carried",
        label: "Which laboratory or quality checks are carried out?",
        type: "checkbox",
        options: [
          "Incoming raw material testing",
          "In-process sampling / testing",
          "Finished product testing",
          "Stability / shelf-life testing",
          "Physical / chemical analysis",
          "Microbiological testing",
          "Packaging / label verification",
          "Other"
        ]
      },
      {
        key: "ch_q7_samples_test_results_certificates",
        label: "How are samples, test results, certificates of analysis (COAs), deviations and corrective actions recorded?",
        type: "radio",
        options: [
          "LIMS / laboratory software",
          "QMS / ERP",
          "Spreadsheets / shared files",
          "Paper laboratory records",
          "Combination",
          "Not sure"
        ]
      },
      {
        key: "ch_q7_trace_finished_batch_its",
        label: "Can you trace a finished batch to its raw materials, suppliers, production records, equipment, test results and dispatch/customer order?",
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
        key: "ch_q7_regulatory_safety_environmental_quality",
        label: "Which regulatory, safety, environmental, quality or customer requirements apply to your operations? Identify relevant frameworks or authorities where appropriate.",
        type: "textarea"
      },
      {
        key: "ch_q7_quality_issues_occur_most",
        label: "What quality issues occur most frequently?",
        type: "checkbox",
        options: [
          "Raw material out of specification",
          "Batch variation / failed specifications",
          "Contamination / cross-contamination",
          "Packaging / labelling errors",
          "Stability / shelf-life issues",
          "Customer complaints / returns",
          "Documentation / traceability gaps",
          "Other"
        ]
      },
      {
        key: "ch_q7_out_specification_results_process",
        label: "How are out-of-specification results, process deviations, investigations, root causes and corrective actions reviewed and closed?",
        type: "textarea"
      },
      {
        key: "ch_q7_safety_data_sheets_product",
        label: "How are safety data sheets (SDS), product labels, hazard classifications, permits and compliance documents created, updated and distributed?",
        type: "textarea"
      }
    ]
  },
  {
    number: 8,
    key: "sales_customer_management_technical_support",
    title: "8. Sales, Customer Management & Technical Support",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "ch_q8_sales_channels_use",
        label: "Which sales channels do you use?",
        type: "checkbox",
        options: [
          "Direct sales team",
          "Distributors / dealers",
          "Online / marketplace sales",
          "Industrial / institutional accounts",
          "Tender / project-based sales",
          "Export / international sales",
          "Other"
        ]
      },
      {
        key: "ch_q8_enquiries_quotations_product_selection",
        label: "How are enquiries, quotations, product selection, price approvals, orders and sales follow-ups managed?",
        type: "radio",
        options: [
          "CRM / sales system",
          "ERP / distributor platform",
          "Spreadsheets / email",
          "Phone / messaging / paper",
          "Combination",
          "Other"
        ]
      },
      {
        key: "ch_q8_prices_determined_updated_when",
        label: "How are prices determined and updated when feedstock, energy, freight, currency or market prices change?",
        type: "textarea"
      },
      {
        key: "ch_q8_where_technical_enquiries_sample",
        label: "Where do technical enquiries, sample requests, customer approvals or quotation responses most often get delayed?",
        type: "textarea"
      },
      {
        key: "ch_q8_customer_specific_specifications_approved",
        label: "How are customer-specific specifications, approved products, complaints, returns and order history tracked?",
        type: "textarea"
      },
      {
        key: "ch_q8_measure_sales_conversion_customer",
        label: "How do you measure sales conversion, customer retention, complaint resolution and on-time fulfilment?",
        type: "textarea"
      }
    ]
  },
  {
    number: 9,
    key: "inventory_warehousing_logistics_distribution",
    title: "9. Inventory, Warehousing, Logistics & Distribution",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "ch_q9_inventory_categories_manage",
        label: "Which inventory categories do you manage?",
        type: "checkbox",
        options: [
          "Raw materials / additives",
          "Work in progress / intermediates",
          "Finished chemicals / products",
          "Packaging materials",
          "Spare parts / maintenance supplies",
          "Bulk tanks / silos",
          "Returned / rejected materials",
          "Other"
        ]
      },
      {
        key: "ch_q9_stock_levels_batch_numbers",
        label: "How are stock levels, batch numbers, expiry / retest dates, storage conditions and warehouse locations tracked?",
        type: "radio",
        options: [
          "ERP / WMS",
          "Barcode / RFID system",
          "Dedicated tank / silo monitoring",
          "Spreadsheets",
          "Paper / manual counts",
          "Combination",
          "Not sure"
        ]
      },
      {
        key: "ch_q9_inventory_storage_issues_occur",
        label: "What inventory or storage issues occur most often?",
        type: "checkbox",
        options: [
          "Stock-outs / missed orders",
          "Excess / slow-moving stock",
          "Expiry / retest date management",
          "Incorrect stock records",
          "Storage condition deviations",
          "Tank / warehouse capacity constraints",
          "Other"
        ]
      },
      {
        key: "ch_q9_chemical_shipments_planned_transporters",
        label: "How are chemical shipments planned, transporters selected, vehicle suitability checked and delivery progress monitored?",
        type: "textarea"
      },
      {
        key: "ch_q9_hazardous_materials_incompatible_products",
        label: "How are hazardous materials, incompatible products, storage segregation, handling instructions and transport documentation controlled?",
        type: "textarea"
      },
      {
        key: "ch_q9_typical_order_fulfilment_delivery",
        label: "What are your typical order fulfilment or delivery lead times?",
        type: "checkbox",
        options: [
          "Same day / next day",
          "2–3 days",
          "4–7 days",
          "1–2 weeks",
          "More than 2 weeks",
          "Varies by product / destination",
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
        key: "ch_q10_finance_administrative_processes_require",
        label: "Which finance and administrative processes require substantial manual effort?",
        type: "checkbox",
        options: [
          "Purchase / sales invoice processing",
          "Reconciliation / expense processing",
          "Product / batch costing",
          "Credit control / collections",
          "Payroll / attendance",
          "Management reporting",
          "Regulatory / document administration",
          "Other"
        ]
      },
      {
        key: "ch_q10_costs_profitability_tracked_across",
        label: "How are costs and profitability tracked across products, batches, plants, customers or business units?",
        type: "textarea"
      },
      {
        key: "ch_q10_staff_shifts_operator_competencies",
        label: "How are staff shifts, operator competencies, laboratory training, safety training and authorisations managed?",
        type: "radio",
        options: [
          "HR / training system",
          "EHS / competency system",
          "Spreadsheets",
          "Paper / manual records",
          "Combination",
          "Not sure"
        ]
      },
      {
        key: "ch_q10_administrative_tasks_involve_repeated",
        label: "Which administrative tasks involve repeated data entry, document preparation, approvals or follow-ups?",
        type: "textarea"
      },
      {
        key: "ch_q10_approximately_much_staff_time",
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
        key: "ch_q11_data_records_could_made",
        label: "Which data or records could be made available for an initial assessment?",
        type: "checkbox",
        options: [
          "Sales / customer / quotation records",
          "Procurement / supplier records",
          "Batch / production / process records",
          "Laboratory / quality / COA records",
          "Plant / equipment / energy records",
          "Inventory / logistics records",
          "EHS / compliance / document records",
          "Finance / workforce records",
          "Other"
        ]
      },
      {
        key: "ch_q11_many_years_useful_historical",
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
        key: "ch_q11_records_consistently_linked_using",
        label: "Are records consistently linked using identifiers such as product code, batch / lot number, raw material lot, equipment ID, sample ID, purchase order or customer order?",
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
        key: "ch_q11_restrictions_apply_using_connecting",
        label: "What restrictions apply to using or connecting your business data and systems?",
        type: "checkbox",
        options: [
          "Confidential formulation / trade secret protection",
          "Process safety / operational technology security",
          "Customer / supplier confidentiality",
          "Privacy / personal data requirements",
          "Regulatory / contractual restrictions",
          "Site network / hosting restrictions",
          "Other"
        ]
      },
      {
        key: "ch_q11_where_would_new_ai",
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
        key: "ch_q11_level_human_review_would",
        label: "What level of human review would be required for AI-supported outputs or actions?",
        type: "radio",
        options: [
          "Staff review before every action",
          "Qualified technical review before use",
          "Review for exceptions / high-risk cases",
          "Manager approval for decisions",
          "AI may automate low-risk administrative tasks",
          "Not yet decided"
        ]
      },
      {
        key: "ch_q11_outcomes_would_make_ai",
        label: "Which outcomes would make an AI or automation project successful within six months?",
        type: "checkbox",
        options: [
          "Lower production / material costs",
          "Better batch yield / fewer off-spec batches",
          "Higher plant uptime / lower energy use",
          "Faster laboratory release / reporting",
          "Better inventory / delivery performance",
          "Faster document / compliance workflows",
          "Fewer customer complaints",
          "Less manual administration",
          "Other"
        ]
      },
      {
        key: "ch_q11_outcomes_would_make_ai_details",
        label: "Provide measurable targets if possible.",
        type: "textarea"
      },
      {
        key: "ch_q11_implementation_budget_range_has",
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
        key: "ch_q11_when_would_ideally_want",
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
        key: "ch_q11_would_evaluate_approve_own",
        label: "Who would evaluate, approve and own an AI or automation initiative?",
        type: "checkbox",
        options: [
          "Owner / Managing Director",
          "Plant / Operations Head",
          "R&D / Technical Head",
          "Quality / Regulatory Head",
          "EHS / Safety Head",
          "IT / Digital Transformation Head",
          "Finance Head",
          "Cross-functional team",
          "Other"
        ]
      },
      {
        key: "ch_q11_concerns_conditions_must_addressed",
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
        key: "ch_q12_there_important_processes_recurring",
        label: "Are there important processes, recurring issues, customer requirements or improvement plans not covered above?",
        type: "textarea"
      },
      {
        key: "ch_q12_one_operational_problem_could",
        label: "If one operational problem could be solved first, what should it be and why?",
        type: "textarea"
      },
      {
        key: "ch_q12_provide_further_process_details",
        label: "Who can provide further process details or demonstrate the current workflow, if required?",
        type: "textarea"
      },
      {
        key: "ch_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "The information provided is accurate to the best of my knowledge. I understand it will be used to assess potential business process improvement, AI and automation opportunities.",
        required: true
      }
    ]
  }
];
