import type { SectionDefinition } from "./hospital-seed";

/** Manufacturing Industry - converted from A2000_Manufacturing_Industry_Discovery_Questions. */
export const MANUFACTURING_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "mf_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "mf_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "mf_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "mf_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "mf_q1_type_manufacturing_organisation_carry",
        label: "Which type(s) of manufacturing does your organisation carry out?",
        type: "checkbox",
        options: [
          "Discrete / component manufacturing",
          "Process / chemical manufacturing",
          "Assembly / fabrication",
          "Food / beverage production",
          "Textile / apparel production",
          "Packaging / materials manufacturing",
          "Other"
        ]
      },
      {
        key: "mf_q1_best_describes_manufacturing_business",
        label: "Which best describes your manufacturing business model?",
        type: "radio",
        options: [
          "Own-brand manufacturer",
          "Contract / third-party manufacturer",
          "OEM / component supplier",
          "Job shop / make-to-order",
          "Make-to-stock / high-volume producer",
          "Mixed manufacturing model",
          "Other"
        ]
      },
      {
        key: "mf_q1_product_categories_manufacture",
        label: "Which product categories do you manufacture?",
        type: "checkbox",
        options: [
          "Consumer products",
          "Industrial machinery / equipment",
          "Automotive / transport components",
          "Electrical / electronic products",
          "Materials / chemicals",
          "Food / consumer packaged goods",
          "Other"
        ]
      },
      {
        key: "mf_q1_many_manufacturing_sites_plants",
        label: "How many manufacturing sites or plants do you operate?",
        type: "radio",
        options: [
          "1",
          "2–5",
          "6–10",
          "11–25",
          "More than 25",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "mf_q1_approximately_large_organisation",
        label: "Approximately how large is your organisation?",
        type: "radio",
        options: [
          "1–50 employees",
          "51–200",
          "201–500",
          "501–1,000",
          "1,001–5,000",
          "More than 5,000",
          "Other"
        ]
      },
      {
        key: "mf_q1_production_approach_most_common",
        label: "Which production approach is most common?",
        type: "checkbox",
        options: [
          "Make-to-stock",
          "Make-to-order",
          "Engineer-to-order",
          "Batch production",
          "Continuous production",
          "Mixed / project-based production",
          "Other"
        ]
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
        key: "mf_q2_top_three_business_priorities",
        label: "What are your top three business priorities for the next 12–24 months?",
        type: "rank",
        gridRows: [
          "Increase production capacity / throughput",
          "Improve product quality and reduce defects",
          "Reduce manufacturing and operating costs",
          "Improve on-time delivery",
          "Increase equipment uptime",
          "Improve margins / customer satisfaction",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "mf_q2_single_largest_operational_business",
        label: "What is the single largest operational or business problem affecting performance today?",
        type: "radio",
        options: [
          "Unplanned downtime / equipment breakdowns",
          "Production delays / low throughput",
          "High defect / scrap / rework rates",
          "Material shortages / supplier delays",
          "Planning / scheduling inefficiencies",
          "High labour / energy / operating costs",
          "Other"
        ]
      },
      {
        key: "mf_q2_estimated_annual_financial_impact",
        label: "What is the estimated annual financial impact of this problem?",
        type: "radio",
        options: [
          "Less than ₹10 lakh",
          "₹10–50 lakh",
          "₹50 lakh–₹2 crore",
          "₹2–10 crore",
          "More than ₹10 crore",
          "Not quantified / Not sure",
          "Other"
        ]
      },
      {
        key: "mf_q2_performance_indicators_most_important",
        label: "Which performance indicators are most important to management?",
        type: "checkbox",
        options: [
          "Overall equipment effectiveness (OEE)",
          "Production output / throughput",
          "Defect / scrap / rework rate",
          "On-time delivery / schedule adherence",
          "Unit manufacturing cost / gross margin",
          "Downtime / energy consumption",
          "Other"
        ]
      },
      {
        key: "mf_q2_production_business_performance_reviewed",
        label: "How are production and business performance reviewed?",
        type: "checkbox",
        options: [
          "Live plant dashboards",
          "Shift-wise production reports",
          "Daily production meetings",
          "Weekly operations reviews",
          "Monthly management reviews",
          "Mostly manual / ad hoc",
          "Other"
        ]
      },
      {
        key: "mf_q2_measurable_improvement_would_make",
        label: "What measurable improvement would make the greatest difference over the next six months?",
        type: "checkbox",
        options: [
          "Reduced downtime",
          "Higher throughput / capacity utilisation",
          "Lower scrap / rework",
          "Improved delivery performance",
          "Lower inventory / production cost",
          "Better quality / traceability",
          "Other"
        ]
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
        key: "mf_q3_systems_currently_used_organisation",
        label: "Which systems are currently used in your organisation?",
        type: "checkbox",
        options: [
          "ERP / manufacturing ERP",
          "MES / production execution system",
          "SCADA / PLC / industrial control systems",
          "PLM / CAD / engineering systems",
          "WMS / inventory management",
          "QMS / CMMS / maintenance systems",
          "Other"
        ]
      },
      {
        key: "mf_q3_production_equipment_data_collected",
        label: "How is production and equipment data collected?",
        type: "radio",
        options: [
          "Automated sensors / machine connectivity",
          "PLC / SCADA / historian systems",
          "MES / production terminals",
          "Operator-entered data",
          "Paper logs / spreadsheets",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "mf_q3_where_most_manufacturing_operational",
        label: "Where is most manufacturing and operational data stored?",
        type: "checkbox",
        options: [
          "Central data platform / warehouse",
          "ERP / MES databases",
          "Separate plant-level systems",
          "Cloud applications / shared drives",
          "Spreadsheets",
          "Paper records",
          "Other"
        ]
      },
      {
        key: "mf_q3_reliable_complete_data_used",
        label: "How reliable and complete is the data used for production and management decisions?",
        type: "radio",
        options: [
          "Consistently reliable",
          "Mostly reliable with some gaps",
          "Spread across disconnected systems",
          "Frequent errors / missing records",
          "Mostly manual and difficult to validate",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "mf_q3_easily_plant_systems_business",
        label: "How easily do plant systems and business systems exchange information?",
        type: "radio",
        options: [
          "Integrated in real time",
          "Integrated through scheduled interfaces",
          "Some integrations; many manual transfers",
          "Mostly separate systems",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "mf_q3_access_cybersecurity_data_governance",
        label: "How are access, cybersecurity and data governance managed across IT and operational technology?",
        type: "radio",
        options: [
          "Formal policies and dedicated teams",
          "Central IT controls with plant coordination",
          "Site-level controls",
          "Partly documented / inconsistent",
          "External provider-managed",
          "Not sure",
          "Other"
        ]
      }
    ]
  },
  {
    number: 4,
    key: "product_engineering_design_production_introduction",
    title: "4. Product Engineering, Design & Production Introduction",
    defaultDepartment: "Product / Specialist teams",
    description: "",
    questions: [
      {
        key: "mf_q4_engineering_product_development_activities",
        label: "Which engineering and product development activities are performed internally?",
        type: "checkbox",
        options: [
          "Product design / CAD",
          "Process and tooling design",
          "Prototyping / product testing",
          "Value engineering / cost reduction",
          "Product customisation",
          "Technical documentation / change management",
          "Other"
        ]
      },
      {
        key: "mf_q4_product_specifications_drawings_bills",
        label: "How are product specifications, drawings, bills of materials and revisions managed?",
        type: "radio",
        options: [
          "Integrated PLM / ERP system",
          "CAD / engineering document system",
          "Central document management",
          "Shared drives / spreadsheets",
          "Email / paper records",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "mf_q4_engineering_changes_communicated_production",
        label: "How are engineering changes communicated to production, procurement and quality teams?",
        type: "radio",
        options: [
          "Automated engineering change workflow",
          "PLM / ERP notifications",
          "Formal change notices",
          "Email / meetings",
          "Printed documents / verbal updates",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "mf_q4_commonly_delays_new_product",
        label: "What commonly delays new product introduction or engineering changes?",
        type: "checkbox",
        options: [
          "Incomplete requirements / specifications",
          "Design review / approval delays",
          "Prototype / testing capacity",
          "Material / component availability",
          "Tooling / machine readiness",
          "Communication across departments",
          "Other"
        ]
      },
      {
        key: "mf_q4_production_routings_work_instructions",
        label: "How are production routings, work instructions and standard process parameters prepared?",
        type: "radio",
        options: [
          "MES / ERP-controlled instructions",
          "Digital work instruction platform",
          "Engineering documents",
          "Spreadsheets / printed sheets",
          "Operator knowledge / verbal guidance",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "mf_q4_product_process_changes_validated",
        label: "How are product and process changes validated before full production?",
        type: "radio",
        options: [
          "Formal trials and approval process",
          "First-article / pilot production",
          "Quality / engineering sign-off",
          "Customer approval",
          "Informal operator / supervisor checks",
          "Combination of these",
          "Other"
        ]
      }
    ]
  },
  {
    number: 5,
    key: "procurement_suppliers_material_planning",
    title: "5. Procurement, Suppliers & Material Planning",
    defaultDepartment: "Procurement / Supply Chain",
    description: "",
    questions: [
      {
        key: "mf_q5_material_component_categories_most",
        label: "Which material or component categories are most critical to production?",
        type: "checkbox",
        options: [
          "Raw materials",
          "Purchased components / subassemblies",
          "Chemicals / ingredients",
          "Packaging materials",
          "Tooling / consumables",
          "Spare parts / maintenance materials",
          "Other"
        ]
      },
      {
        key: "mf_q5_material_requirements_purchase_quantities",
        label: "How are material requirements and purchase quantities calculated?",
        type: "radio",
        options: [
          "ERP / MRP planning",
          "Production schedule-based planning",
          "Forecast / demand planning tools",
          "Planner / buyer estimates",
          "Spreadsheets",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "mf_q5_suppliers_selected_purchase_quotations",
        label: "How are suppliers selected and purchase quotations evaluated?",
        type: "radio",
        options: [
          "Supplier portal / procurement system",
          "Structured technical and commercial evaluation",
          "Approved supplier list and rate contracts",
          "Spreadsheet comparison",
          "Manual email / phone process",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "mf_q5_main_supplier_procurement_challenges",
        label: "What are the main supplier and procurement challenges?",
        type: "checkbox",
        options: [
          "Long or unpredictable lead times",
          "Price volatility",
          "Quality inconsistency",
          "Supplier capacity / reliability",
          "Import / logistics delays",
          "Poor visibility of material requirements",
          "Other"
        ]
      },
      {
        key: "mf_q5_supplier_delivery_quality_service",
        label: "How are supplier delivery, quality and service performance monitored?",
        type: "checkbox",
        options: [
          "Supplier scorecards / dashboards",
          "ERP / procurement reports",
          "Incoming quality inspection",
          "Periodic supplier reviews",
          "Manual spreadsheets",
          "Not systematically measured",
          "Other"
        ]
      },
      {
        key: "mf_q5_shortages_excess_stock_material",
        label: "How are shortages, excess stock and material substitutions managed?",
        type: "radio",
        options: [
          "Automated exception alerts",
          "MRP / ERP planning workflow",
          "Planner / buyer intervention",
          "Manual stock checks",
          "Expediting / supplier follow-up",
          "Combination of these",
          "Other"
        ]
      }
    ]
  },
  {
    number: 6,
    key: "production_planning_scheduling_shop_floor",
    title: "6. Production Planning, Scheduling & Shop-Floor Operations",
    defaultDepartment: "Product / Specialist teams",
    description: "",
    questions: [
      {
        key: "mf_q6_production_plans_schedules_created",
        label: "How are production plans and schedules created?",
        type: "radio",
        options: [
          "Advanced planning and scheduling software",
          "ERP / MRP production planning",
          "MES scheduling",
          "Planner / supervisor decisions",
          "Spreadsheets",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "mf_q6_frequently_production_schedules_changed",
        label: "How frequently are production schedules changed after release?",
        type: "radio",
        options: [
          "Rarely",
          "Daily",
          "Several times per shift",
          "Weekly",
          "Only when major disruptions occur",
          "Not tracked",
          "Other"
        ]
      },
      {
        key: "mf_q6_main_reasons_production_plans",
        label: "What are the main reasons production plans are disrupted?",
        type: "checkbox",
        options: [
          "Machine breakdowns / capacity constraints",
          "Material shortages",
          "Quality holds / rework",
          "Labour / skill availability",
          "Urgent customer orders / priority changes",
          "Changeover / setup delays",
          "Other"
        ]
      },
      {
        key: "mf_q6_work_progress_tracked_across",
        label: "How is work-in-progress (WIP) tracked across production stages?",
        type: "radio",
        options: [
          "Real-time MES tracking",
          "Barcode / RFID scanning",
          "ERP transactions",
          "Operator updates / production boards",
          "Spreadsheets / paper travellers",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "mf_q6_production_output_cycle_time",
        label: "How are production output, cycle time and line performance monitored?",
        type: "radio",
        options: [
          "Automated machine / MES dashboards",
          "Shift production reports",
          "Manual operator counts",
          "Supervisor observations",
          "Spreadsheets",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "mf_q6_where_production_lose_most",
        label: "Where does production lose the most time or capacity?",
        type: "checkbox",
        options: [
          "Machine downtime",
          "Changeovers / setup",
          "Waiting for materials",
          "Rework / quality inspection",
          "Labour / skill constraints",
          "Bottleneck processes / line imbalance",
          "Other"
        ]
      },
      {
        key: "mf_q6_production_instructions_process_deviations",
        label: "How are production instructions and process deviations communicated to operators?",
        type: "radio",
        options: [
          "Digital work instructions / MES",
          "Machine / line displays",
          "Shift handover records",
          "Supervisor briefings",
          "Paper instructions / verbal communication",
          "Combination of these",
          "Other"
        ]
      }
    ]
  },
  {
    number: 7,
    key: "quality_control_testing_traceability",
    title: "7. Quality Control, Testing & Traceability",
    defaultDepartment: "Quality, Risk & Compliance",
    description: "",
    questions: [
      {
        key: "mf_q7_quality_activities_carried_out",
        label: "Which quality activities are carried out internally?",
        type: "checkbox",
        options: [
          "Incoming material inspection",
          "In-process inspection",
          "Final product inspection",
          "Laboratory / performance testing",
          "Supplier quality audits",
          "Customer complaint / failure analysis",
          "Other"
        ]
      },
      {
        key: "mf_q7_inspection_results_test_records",
        label: "How are inspection results and test records captured?",
        type: "checkbox",
        options: [
          "QMS / laboratory software",
          "MES / ERP quality module",
          "Digital forms / tablets",
          "Machine test data",
          "Spreadsheets",
          "Paper registers",
          "Other"
        ]
      },
      {
        key: "mf_q7_defects_non_conformances_corrective",
        label: "How are defects, non-conformances and corrective actions managed?",
        type: "radio",
        options: [
          "Integrated QMS workflow",
          "Digital non-conformance system",
          "8D / CAPA process records",
          "Spreadsheets / email",
          "Paper forms / meetings",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "mf_q7_product_batches_serial_numbers",
        label: "How are product batches, serial numbers, raw materials and process history traced?",
        type: "checkbox",
        options: [
          "End-to-end ERP / MES traceability",
          "Barcode / QR / RFID",
          "Batch / lot registers",
          "Paper production records",
          "Partial traceability",
          "Not systematically tracked",
          "Other"
        ]
      },
      {
        key: "mf_q7_main_causes_defects_scrap",
        label: "What are the main causes of defects, scrap or rework?",
        type: "checkbox",
        options: [
          "Raw material variation",
          "Machine / tool condition",
          "Process parameter variation",
          "Operator / handling errors",
          "Design / specification issues",
          "Measurement / inspection gaps",
          "Other"
        ]
      },
      {
        key: "mf_q7_customer_complaints_product_returns",
        label: "How are customer complaints and product returns investigated?",
        type: "radio",
        options: [
          "Integrated complaint / quality system",
          "Root-cause analysis / CAPA workflow",
          "Engineering / quality team review",
          "Manual reports / spreadsheets",
          "Supplier / customer coordination",
          "Combination of these",
          "Other"
        ]
      }
    ]
  },
  {
    number: 8,
    key: "equipment_maintenance_plant_utilities",
    title: "8. Equipment, Maintenance & Plant Utilities",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "mf_q8_equipment_maintenance_primarily_scheduled",
        label: "How is equipment maintenance primarily scheduled?",
        type: "radio",
        options: [
          "Predictive / condition-based",
          "Preventive calendar-based",
          "Usage / runtime-based",
          "Corrective / breakdown-based",
          "OEM-recommended schedule",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "mf_q8_machine_faults_downtime_maintenance",
        label: "How are machine faults, downtime and maintenance history recorded?",
        type: "checkbox",
        options: [
          "CMMS / EAM platform",
          "MES / SCADA / historian",
          "Machine monitoring system",
          "Maintenance technician reports",
          "Spreadsheets / paper logs",
          "Multiple disconnected sources",
          "Other"
        ]
      },
      {
        key: "mf_q8_equipment_utilities_create_greatest",
        label: "Which equipment or utilities create the greatest operational risk?",
        type: "checkbox",
        options: [
          "Production machines / CNC equipment",
          "Motors / drives / compressors",
          "Boilers / furnaces / ovens",
          "Pumps / conveyors / material handling",
          "HVAC / compressed air / utilities",
          "Tooling / moulds / dies",
          "Other"
        ]
      },
      {
        key: "mf_q8_spare_parts_maintenance_resources",
        label: "How are spare parts and maintenance resources planned?",
        type: "radio",
        options: [
          "CMMS / ERP inventory integration",
          "Criticality-based stock levels",
          "Maintenance team estimates",
          "Manual reorder process",
          "Supplier-managed stock",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "mf_q8_commonly_delays_maintenance_repairs",
        label: "What commonly delays maintenance and repairs?",
        type: "checkbox",
        options: [
          "Fault diagnosis / technical information",
          "Spare parts availability",
          "Technician / specialist availability",
          "Production access / shutdown windows",
          "External service provider response",
          "Approval / work permit process",
          "Other"
        ]
      },
      {
        key: "mf_q8_energy_water_compressed_air",
        label: "How are energy, water, compressed air and other utility costs monitored?",
        type: "checkbox",
        options: [
          "Automated meters / energy management system",
          "Machine / line-level monitoring",
          "Monthly utility bills",
          "Periodic manual readings",
          "Spreadsheets",
          "Not systematically monitored",
          "Other"
        ]
      }
    ]
  },
  {
    number: 9,
    key: "inventory_warehousing_logistics_customer_fulfilment",
    title: "9. Inventory, Warehousing, Logistics & Customer Fulfilment",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "mf_q9_inventory_categories_managed",
        label: "Which inventory categories are managed?",
        type: "checkbox",
        options: [
          "Raw materials",
          "Work-in-progress",
          "Finished goods",
          "Spare parts / consumables",
          "Packaging materials",
          "Customer-owned / consignment stock",
          "Other"
        ]
      },
      {
        key: "mf_q9_warehouse_receipts_movements_picking",
        label: "How are warehouse receipts, movements, picking and dispatch recorded?",
        type: "radio",
        options: [
          "Warehouse management system",
          "ERP inventory module",
          "Barcode / RFID scanning",
          "Mobile / handheld applications",
          "Spreadsheets / paper registers",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "mf_q9_main_inventory_challenges",
        label: "What are the main inventory challenges?",
        type: "checkbox",
        options: [
          "Excess / obsolete inventory",
          "Stockouts / production shortages",
          "Inaccurate stock records",
          "Slow picking / material movement",
          "Expiry / damage / traceability issues",
          "Poor visibility across sites / warehouses",
          "Other"
        ]
      },
      {
        key: "mf_q9_customer_orders_prioritised_delivery",
        label: "How are customer orders prioritised and delivery dates committed?",
        type: "radio",
        options: [
          "ERP order promising / planning tools",
          "Available-to-promise checks",
          "Production planner decisions",
          "Sales / customer service coordination",
          "Spreadsheets",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "mf_q9_main_causes_late_incomplete",
        label: "What are the main causes of late or incomplete customer deliveries?",
        type: "checkbox",
        options: [
          "Production schedule slippage",
          "Material / component shortages",
          "Quality holds / rework",
          "Warehouse / dispatch delays",
          "Transport / logistics issues",
          "Order changes / inaccurate commitments",
          "Other"
        ]
      },
      {
        key: "mf_q9_shipment_status_proof_delivery",
        label: "How are shipment status, proof of delivery and customer updates managed?",
        type: "radio",
        options: [
          "Transport / logistics management system",
          "ERP / customer portal tracking",
          "Carrier tracking links",
          "Email / phone updates",
          "Manual dispatch records",
          "Combination of these",
          "Other"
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
        key: "mf_q10_finance_administration_activities_take",
        label: "Which finance and administration activities take the most time?",
        type: "checkbox",
        options: [
          "Costing and product profitability",
          "Invoice / purchase order matching",
          "Production cost and variance reporting",
          "Budgeting and management reporting",
          "Tax / statutory documentation",
          "Contract and document administration",
          "Other"
        ]
      },
      {
        key: "mf_q10_actual_material_labour_energy",
        label: "How are actual material, labour, energy and overhead costs compared with standard costs?",
        type: "radio",
        options: [
          "Automated ERP costing",
          "Manufacturing analytics / BI",
          "Periodic cost accounting reports",
          "Spreadsheets / manual calculations",
          "Not regularly analysed",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "mf_q10_employee_skills_shift_rosters",
        label: "How are employee skills, shift rosters and production staffing managed?",
        type: "radio",
        options: [
          "HR / workforce management system",
          "MES / production labour planning",
          "Department supervisor schedules",
          "Spreadsheets / messaging",
          "Manual registers",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "mf_q10_hr_activities_create_most",
        label: "Which HR activities create the most recurring workload?",
        type: "checkbox",
        options: [
          "Recruitment and onboarding",
          "Skill / certification records",
          "Attendance and shift management",
          "Training and safety records",
          "Payroll / employee queries",
          "Contractor management",
          "Other"
        ]
      },
      {
        key: "mf_q10_approximately_much_staff_time",
        label: "Approximately how much staff time is spent each week on repetitive manual data entry, reporting or document handling?",
        type: "radio",
        options: [
          "Less than 5 hours",
          "5–15 hours",
          "16–40 hours",
          "41–80 hours",
          "More than 80 hours",
          "Not sure",
          "Other"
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
        key: "mf_q11_has_organisation_already_implemented",
        label: "Has your organisation already implemented AI, machine learning, advanced analytics or workflow automation?",
        type: "radio",
        options: [
          "In regular production use",
          "Pilot projects underway",
          "Exploring / evaluating",
          "Previously tested but paused",
          "No current initiatives",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "mf_q11_areas_would_benefit_most",
        label: "Which areas would benefit most from better automation or decision support?",
        type: "checkbox",
        options: [
          "Production planning and scheduling",
          "Quality inspection and defect analysis",
          "Predictive maintenance and equipment performance",
          "Procurement, inventory and supplier management",
          "Energy / material efficiency and cost analysis",
          "Customer orders, finance and administration",
          "Other"
        ]
      },
      {
        key: "mf_q11_would_prefer_new_solution",
        label: "How would you prefer a new solution to work with existing systems?",
        type: "radio",
        options: [
          "Integrate with ERP / MES / QMS / CMMS",
          "Separate analytics / reporting layer",
          "Pilot on one production line / plant",
          "Automate one manual workflow first",
          "Need assessment before deciding",
          "Other"
        ]
      },
      {
        key: "mf_q11_level_automation_acceptable_production",
        label: "What level of automation is acceptable for production and quality decisions?",
        type: "radio",
        options: [
          "Insights and recommendations only",
          "Alerts with supervisor approval",
          "Automated low-risk administrative tasks",
          "Controlled process adjustments within approved limits",
          "Human approval for quality release / safety-critical actions",
          "Not yet decided",
          "Other"
        ]
      },
      {
        key: "mf_q11_implementation_budget_range_could",
        label: "What implementation budget range could be considered for a successful initial project?",
        type: "radio",
        options: [
          "Below ₹5 lakh",
          "₹5–15 lakh",
          "₹15–50 lakh",
          "₹50 lakh–₹2 crore",
          "Above ₹2 crore",
          "Not yet decided",
          "Other"
        ]
      },
      {
        key: "mf_q11_preferred_timeline_initial_project",
        label: "What is your preferred timeline for an initial project?",
        type: "radio",
        options: [
          "Within 1 month",
          "1–3 months",
          "3–6 months",
          "6–12 months",
          "More than 12 months",
          "Not yet decided",
          "Other"
        ]
      },
      {
        key: "mf_q11_would_sponsor_evaluate_approve",
        label: "Who would sponsor, evaluate and approve an AI or automation initiative?",
        type: "checkbox",
        options: [
          "Owner / managing director",
          "Plant / operations head",
          "Production / engineering head",
          "Quality / maintenance head",
          "IT / OT / cybersecurity head",
          "Cross-functional management committee",
          "Other"
        ]
      },
      {
        key: "mf_q11_outcomes_would_define_success",
        label: "What outcomes would define success six months after implementation?",
        type: "checkbox",
        options: [
          "Higher OEE / throughput",
          "Reduced downtime / maintenance cost",
          "Lower defect / scrap / rework rate",
          "Improved on-time delivery",
          "Reduced inventory / material cost",
          "Improved energy efficiency / staff productivity",
          "Other"
        ]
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
        key: "mf_q12_there_important_production_workflows",
        label: "Are there any important production workflows, recurring problems or operating constraints not covered above?",
        type: "textarea"
      },
      {
        key: "mf_q12_plant_production_line_machine",
        label: "Which plant, production line, machine group, product family or department should be considered first for a detailed assessment?",
        type: "textarea"
      },
      {
        key: "mf_q12_there_safety_quality_cybersecurity",
        label: "Are there any safety, quality, cybersecurity, intellectual property, customer or vendor restrictions to consider before a project begins?",
        type: "textarea"
      },
      {
        key: "mf_q12_please_share_non_sensitive",
        label: "Please share any non-sensitive examples of blank forms, redacted reports, process maps, work instructions or system screenshots that could help explain the workflow.",
        type: "textarea"
      },
      {
        key: "mf_q12_additional_comments_expectations",
        label: "Additional comments or expectations:",
        type: "textarea"
      },
      {
        key: "mf_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is accurate to the best of my knowledge and may be used by A2000 to prepare the AI Enablement discovery assessment.",
        required: true
      }
    ]
  }
];
