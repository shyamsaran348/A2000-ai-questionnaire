import type { SectionDefinition } from "./hospital-seed";

/** Petroleum Industry - converted from A2000_Petroleum_Industry_Discovery_Questions. */
export const PETROLEUM_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "pe_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "pe_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "pe_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "pe_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "pe_q1_petroleum_value_chain_activities",
        label: "Which petroleum value-chain activities describe your organisation?",
        type: "checkbox",
        options: [
          "Exploration and production (upstream)",
          "Drilling / well services",
          "Oilfield services / equipment",
          "Pipelines and midstream transportation",
          "Storage terminals / tank farms",
          "Refining / petrochemicals",
          "Fuel distribution / retail / trading",
          "Other"
        ]
      },
      {
        key: "pe_q1_primary_operating_model",
        label: "What is your primary operating model?",
        type: "radio",
        options: [
          "Asset owner / operator",
          "Engineering, procurement and construction",
          "Drilling / oilfield contractor",
          "Maintenance / inspection service provider",
          "Pipeline / terminal operator",
          "Refiner / processor",
          "Distributor / trader",
          "Other"
        ]
      },
      {
        key: "pe_q1_assets_facilities_operate_support",
        label: "Which assets or facilities do you operate or support?",
        type: "checkbox",
        options: [
          "Wells, fields and production sites",
          "Drilling rigs and well-service equipment",
          "Pipelines, pumping and compressor stations",
          "Storage tanks and terminals",
          "Refineries / processing plants",
          "Fuel depots and distribution networks",
          "Offshore facilities / marine assets",
          "Other"
        ]
      },
      {
        key: "pe_q1_scale_operations",
        label: "What is the scale of your operations?",
        type: "checkbox",
        options: [
          "Single site / asset",
          "2–5 sites",
          "6–20 sites",
          "21–50 sites",
          "More than 50 sites",
          "Multi-country operations",
          "Project / contract-based operations",
          "Other"
        ]
      },
      {
        key: "pe_q1_products_services_most_important",
        label: "Which products or services are most important?",
        type: "checkbox",
        options: [
          "Crude oil and condensate",
          "Natural gas / LNG / LPG",
          "Refined fuels and lubricants",
          "Petrochemical feedstocks / products",
          "Drilling and well services",
          "Engineering / maintenance services",
          "Storage, transport and trading",
          "Other"
        ]
      },
      {
        key: "pe_q1_regulatory_operating_environments_apply",
        label: "Which regulatory and operating environments apply?",
        type: "checkbox",
        options: [
          "Onshore",
          "Offshore",
          "Industrial / refinery sites",
          "Pipeline and terminal networks",
          "Cross-border / international operations",
          "Public-sector / state-owned operations",
          "Multiple operating environments",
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
        key: "pe_q2_top_three_priorities_next",
        label: "What are your top three priorities for the next 6–12 months?",
        type: "rank",
        gridRows: [
          "Improve production / throughput reliability",
          "Reduce unplanned downtime",
          "Improve asset integrity and maintenance",
          "Reduce operating and logistics costs",
          "Strengthen process safety and compliance",
          "Improve supply, inventory and delivery performance",
          "Improve energy efficiency / emissions performance",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "pe_q2_largest_operational_challenge_affecting",
        label: "What is the largest operational challenge affecting performance?",
        type: "radio",
        options: [
          "Equipment failure and unplanned shutdowns",
          "Production variability / process inefficiency",
          "Delayed maintenance and spare parts",
          "Pipeline / terminal scheduling constraints",
          "Quality variation or product losses",
          "Safety, environmental or compliance administration",
          "Manual reporting and fragmented operational data",
          "Other"
        ]
      },
      {
        key: "pe_q2_estimated_monthly_financial_resource",
        label: "What is the estimated monthly financial or resource impact?",
        type: "radio",
        options: [
          "Under ₹1 lakh",
          "₹1–5 lakh",
          "₹5–20 lakh",
          "₹20–50 lakh",
          "More than ₹50 lakh",
          "Primarily downtime / production loss / staff hours",
          "Not quantified",
          "Other"
        ]
      },
      {
        key: "pe_q2_performance_indicators_matter_most",
        label: "Which performance indicators matter most?",
        type: "checkbox",
        options: [
          "Production volume / recovery / throughput",
          "Availability and unplanned downtime",
          "Maintenance cost and equipment reliability",
          "Energy intensity and yield",
          "Inventory, loss and delivery performance",
          "Safety and environmental indicators",
          "Operating cost / margin",
          "Other"
        ]
      },
      {
        key: "pe_q2_improvement_would_meaningful_within",
        label: "What improvement would be meaningful within six months?",
        type: "checkbox",
        options: [
          "5–10%",
          "11–20%",
          "21–30%",
          "31–40%",
          "More than 40%",
          "A defined safety / reliability / emissions outcome",
          "Not yet defined",
          "Other"
        ]
      }
    ]
  },
  {
    number: 3,
    key: "operational_technology_data_cybersecurity",
    title: "3. Operational Technology, Data & Cybersecurity",
    defaultDepartment: "IT / Data team",
    description: "",
    questions: [
      {
        key: "pe_q3_systems_currently_used",
        label: "Which systems are currently used?",
        type: "checkbox",
        options: [
          "SCADA / distributed control system (DCS)",
          "Historian / industrial data platform",
          "Enterprise asset management (EAM / CMMS)",
          "ERP / procurement / inventory",
          "Laboratory information management (LIMS)",
          "Geospatial / pipeline integrity systems",
          "HSE / incident management platform",
          "Other"
        ]
      },
      {
        key: "pe_q3_where_operational_engineering_data",
        label: "Where is operational and engineering data stored?",
        type: "checkbox",
        options: [
          "Industrial historian / OT data platform",
          "SCADA / DCS systems",
          "EAM / CMMS and ERP",
          "Engineering document management",
          "Laboratory / quality systems",
          "Spreadsheets, logs and paper records",
          "Multiple disconnected repositories",
          "Other"
        ]
      },
      {
        key: "pe_q3_it_operational_technology_environments",
        label: "How are IT and operational technology environments connected?",
        type: "radio",
        options: [
          "Segregated OT with controlled data gateway",
          "Approved one-way data transfer",
          "Managed industrial DMZ / secure integration",
          "Limited approved interfaces",
          "Manual exports and reports",
          "Connectivity varies by site",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "pe_q3_sensors_meters_instrument_data",
        label: "How are sensors, meters and instrument data validated?",
        type: "radio",
        options: [
          "Automated range / plausibility checks",
          "Calibration and maintenance records",
          "Redundant sensor comparison",
          "Operator review and exception logs",
          "Manual inspection / sampling",
          "Process varies by asset",
          "Other"
        ]
      },
      {
        key: "pe_q3_reliable_complete_historical_operating",
        label: "How reliable and complete is historical operating data?",
        type: "radio",
        options: [
          "Standardised, time-synchronised and validated",
          "Mostly complete with some gaps",
          "Different formats across sites / assets",
          "Missing tags, inconsistent units or timestamps",
          "Paper / legacy records need digitisation",
          "Not measured",
          "Other"
        ]
      },
      {
        key: "pe_q3_cybersecurity_access_controls_apply",
        label: "What cybersecurity and access controls apply to OT data?",
        type: "checkbox",
        options: [
          "Formal OT security programme and segmentation",
          "Role-based access and monitored remote access",
          "Approved vendor / contractor access controls",
          "Change management and asset inventory",
          "Site-specific controls with varying maturity",
          "Not sure",
          "Other"
        ]
      }
    ]
  },
  {
    number: 4,
    key: "exploration_drilling_production_operations",
    title: "4. Exploration, Drilling & Production Operations",
    defaultDepartment: "Product / Specialist teams",
    description: "",
    questions: [
      {
        key: "pe_q4_upstream_workflows_operate_support",
        label: "Which upstream workflows do you operate or support?",
        type: "checkbox",
        options: [
          "Geological / geophysical exploration",
          "Reservoir modelling and field development",
          "Well planning and drilling",
          "Well completion / intervention",
          "Production operations and optimisation",
          "Artificial lift / gas lift operations",
          "Offshore production and marine support",
          "Other"
        ]
      },
      {
        key: "pe_q4_activities_consume_most_engineering",
        label: "Which activities consume the most engineering or operations time?",
        type: "checkbox",
        options: [
          "Reviewing well / reservoir data",
          "Drilling performance and daily reports",
          "Production surveillance and allocation",
          "Well integrity monitoring",
          "Workover / intervention planning",
          "Production deferment analysis",
          "Preparing operating reports",
          "Other"
        ]
      },
      {
        key: "pe_q4_drilling_well_activities_monitored",
        label: "How are drilling and well activities monitored?",
        type: "radio",
        options: [
          "Real-time drilling data platform",
          "Daily drilling reports and dashboards",
          "Service company data feeds",
          "Rig / wellsite control systems",
          "Manual shift reports and spreadsheets",
          "Combination of tools",
          "Other"
        ]
      },
      {
        key: "pe_q4_production_exceptions_identified_escalated",
        label: "How are production exceptions identified and escalated?",
        type: "checkbox",
        options: [
          "Automated alarm / event management",
          "Production surveillance dashboards",
          "Operator rounds and shift handover",
          "Engineer review of historian trends",
          "Manual production reports",
          "Site-specific process",
          "Other"
        ]
      },
      {
        key: "pe_q4_reservoir_well_production_forecasts",
        label: "How are reservoir, well and production forecasts prepared?",
        type: "radio",
        options: [
          "Integrated reservoir / production models",
          "Specialist engineering software",
          "Historian and spreadsheet analysis",
          "Periodic expert review",
          "External technical consultant",
          "Varies by field / asset",
          "Other"
        ]
      },
      {
        key: "pe_q4_upstream_performance_problems_most",
        label: "Which upstream performance problems are most important?",
        type: "checkbox",
        options: [
          "Unplanned well downtime",
          "Declining production / recovery",
          "Drilling time and non-productive time",
          "Water / gas handling constraints",
          "Artificial lift / equipment performance",
          "Well integrity and intervention backlog",
          "Other"
        ]
      }
    ]
  },
  {
    number: 5,
    key: "refining_processing_plant_operations",
    title: "5. Refining, Processing & Plant Operations",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "pe_q5_plant_processes_relevant_organisation",
        label: "Which plant processes are relevant to your organisation?",
        type: "checkbox",
        options: [
          "Crude distillation / separation",
          "Hydrotreating / desulphurisation",
          "Catalytic cracking / reforming",
          "Gas processing / LNG / LPG",
          "Petrochemical processing",
          "Blending and product finishing",
          "Utilities, steam and power generation",
          "Other"
        ]
      },
      {
        key: "pe_q5_plant_activities_require_most",
        label: "Which plant activities require the most operator or engineer attention?",
        type: "checkbox",
        options: [
          "Process parameter monitoring",
          "Unit yield and energy optimisation",
          "Alarm investigation and response",
          "Feedstock / product blend planning",
          "Start-up, shutdown and changeover coordination",
          "Shift logs and operating reports",
          "Other"
        ]
      },
      {
        key: "pe_q5_process_deviations_identified_investigated",
        label: "How are process deviations identified and investigated?",
        type: "radio",
        options: [
          "Alarm management and event historian",
          "Operator / control-room review",
          "Process engineering analysis",
          "Root-cause investigation workflow",
          "Manual logbooks and shift handovers",
          "Varies by unit",
          "Other"
        ]
      },
      {
        key: "pe_q5_operating_procedures_control_limits",
        label: "How are operating procedures and control limits maintained?",
        type: "checkbox",
        options: [
          "Controlled procedure management system",
          "DCS / control system configuration governance",
          "Engineering change management",
          "Approved operating envelopes and checklists",
          "Paper procedures / local documents",
          "Not consistently controlled",
          "Other"
        ]
      },
      {
        key: "pe_q5_production_plans_feedstock_product",
        label: "How are production plans and feedstock / product schedules prepared?",
        type: "checkbox",
        options: [
          "Advanced planning and scheduling tools",
          "ERP / supply planning integration",
          "Process simulation and optimisation",
          "Spreadsheets and planner judgement",
          "Daily operations meetings",
          "External trading / supply inputs",
          "Other"
        ]
      },
      {
        key: "pe_q5_process_performance_issues_most",
        label: "Which process performance issues are most costly?",
        type: "checkbox",
        options: [
          "Yield loss / off-spec product",
          "Energy and utility consumption",
          "Equipment bottlenecks",
          "Unplanned unit shutdowns",
          "Flaring / emissions events",
          "Feedstock quality variation",
          "Other"
        ]
      }
    ]
  },
  {
    number: 6,
    key: "asset_integrity_maintenance_reliability",
    title: "6. Asset Integrity, Maintenance & Reliability",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "pe_q6_asset_classes_require_most",
        label: "Which asset classes require the most maintenance effort?",
        type: "checkbox",
        options: [
          "Pumps, compressors and turbines",
          "Pressure vessels, boilers and heat exchangers",
          "Pipelines, valves and metering systems",
          "Electrical and instrumentation systems",
          "Drilling rigs and well equipment",
          "Storage tanks and loading equipment",
          "Marine / offshore structures",
          "Other"
        ]
      },
      {
        key: "pe_q6_maintenance_work_planned_scheduled",
        label: "How is maintenance work planned and scheduled?",
        type: "checkbox",
        options: [
          "EAM / CMMS work-order workflow",
          "Reliability-centred maintenance programme",
          "Preventive maintenance calendar",
          "Condition-based maintenance triggers",
          "Spreadsheets and manual planning",
          "Contractor-led maintenance planning",
          "Other"
        ]
      },
      {
        key: "pe_q6_maintenance_activities_create_most",
        label: "Which maintenance activities create the most delays?",
        type: "checkbox",
        options: [
          "Failure diagnosis and troubleshooting",
          "Work-order prioritisation",
          "Equipment inspection and condition assessment",
          "Spare parts availability",
          "Contractor mobilisation and permits",
          "Shutdown / turnaround planning",
          "Work completion and record updates",
          "Other"
        ]
      },
      {
        key: "pe_q6_condition_monitoring_methods_used",
        label: "Which condition monitoring methods are used?",
        type: "checkbox",
        options: [
          "Vibration analysis",
          "Thermography / infrared inspection",
          "Ultrasound / acoustic monitoring",
          "Oil / lubricant analysis",
          "Corrosion / thickness monitoring",
          "Process historian / sensor trends",
          "Manual rounds and inspection",
          "Other"
        ]
      },
      {
        key: "pe_q6_equipment_criticality_failure_risks",
        label: "How are equipment criticality and failure risks assessed?",
        type: "checkbox",
        options: [
          "Formal risk-based asset register",
          "Reliability / FMEA / RBI methods",
          "Criticality ranking in EAM",
          "Engineering review and inspection history",
          "Manual site-specific assessment",
          "Not standardised",
          "Other"
        ]
      },
      {
        key: "pe_q6_spare_parts_maintenance_materials",
        label: "How are spare parts and maintenance materials managed?",
        type: "checkbox",
        options: [
          "ERP / inventory integration",
          "EAM materials planning",
          "Min-max / reorder controls",
          "Vendor-managed inventory",
          "Spreadsheets and manual requests",
          "Site stores / manual issue records",
          "Other"
        ]
      }
    ]
  },
  {
    number: 7,
    key: "supply_chain_storage_transport_trading",
    title: "7. Supply Chain, Storage, Transport & Trading",
    defaultDepartment: "Procurement / Supply Chain",
    description: "",
    questions: [
      {
        key: "pe_q7_supply_chain_activities_manage",
        label: "Which supply chain activities do you manage?",
        type: "checkbox",
        options: [
          "Crude / feedstock procurement",
          "Product sourcing and trading",
          "Pipeline transportation",
          "Marine / tanker logistics",
          "Road / rail fuel distribution",
          "Terminal and tank farm operations",
          "Customer delivery / retail supply",
          "Other"
        ]
      },
      {
        key: "pe_q7_logistics_scheduling_tasks_take",
        label: "Which logistics and scheduling tasks take the most time?",
        type: "checkbox",
        options: [
          "Shipment and vessel scheduling",
          "Pipeline nomination and allocation",
          "Tank capacity and product movements",
          "Truck / rail dispatch planning",
          "Inventory reconciliation",
          "Delivery exception management",
          "Supplier and customer coordination",
          "Other"
        ]
      },
      {
        key: "pe_q7_tank_pipeline_product_inventories",
        label: "How are tank, pipeline and product inventories monitored?",
        type: "checkbox",
        options: [
          "Automated tank gauging / SCADA",
          "Pipeline flow and mass balance systems",
          "ERP / inventory management",
          "Terminal management system",
          "Manual dip / meter readings",
          "Spreadsheet reconciliation",
          "Other"
        ]
      },
      {
        key: "pe_q7_product_quality_custody_transfer",
        label: "How are product quality and custody-transfer records managed?",
        type: "radio",
        options: [
          "LIMS / laboratory system",
          "Metering and custody transfer platform",
          "Automated certificate / batch records",
          "Manual sampling and inspection logs",
          "Supplier / customer documentation",
          "Mixed approach",
          "Other"
        ]
      },
      {
        key: "pe_q7_suppliers_contractors_logistics_partners",
        label: "How are suppliers, contractors and logistics partners evaluated?",
        type: "checkbox",
        options: [
          "Supplier performance management platform",
          "ERP procurement and contract records",
          "HSE / quality prequalification",
          "Scorecards and periodic reviews",
          "Manual references and spreadsheets",
          "Not standardised",
          "Other"
        ]
      },
      {
        key: "pe_q7_delivery_disruptions_inventory_exceptions",
        label: "How are delivery disruptions and inventory exceptions handled?",
        type: "checkbox",
        options: [
          "Control tower / exception dashboard",
          "Automated threshold alerts",
          "Operations / logistics escalation workflow",
          "Manual calls, email and spreadsheets",
          "Site-specific contingency plans",
          "Other"
        ]
      }
    ]
  },
  {
    number: 8,
    key: "quality_hse_process_safety_environment",
    title: "8. Quality, HSE, Process Safety & Environment",
    defaultDepartment: "Quality, Risk & Compliance",
    description: "",
    questions: [
      {
        key: "pe_q8_quality_compliance_activities_most",
        label: "Which quality and compliance activities are most important?",
        type: "checkbox",
        options: [
          "Feedstock and product testing",
          "Product specification / batch release",
          "Calibration and measurement assurance",
          "Regulatory reporting and audits",
          "Supplier / contractor quality checks",
          "Document control and traceability",
          "Other"
        ]
      },
      {
        key: "pe_q8_incidents_near_misses_unsafe",
        label: "How are incidents, near misses and unsafe conditions recorded?",
        type: "radio",
        options: [
          "HSE / incident management platform",
          "Mobile inspection / reporting tools",
          "Permit-to-work system",
          "Paper forms and manual registers",
          "Contractor reporting channels",
          "Mixed process",
          "Other"
        ]
      },
      {
        key: "pe_q8_safety_process_safety_workflows",
        label: "Which safety and process safety workflows require the most administration?",
        type: "checkbox",
        options: [
          "Permit-to-work and isolation records",
          "Job safety analysis / risk assessments",
          "Management of change",
          "Safety-critical equipment inspection",
          "Alarm and incident investigation",
          "Emergency drills and action tracking",
          "Audit and corrective action closure",
          "Other"
        ]
      },
      {
        key: "pe_q8_emissions_flaring_spills_environmental",
        label: "How are emissions, flaring, spills and environmental indicators monitored?",
        type: "checkbox",
        options: [
          "Continuous emissions / environmental monitoring",
          "Metering and operational historian",
          "Environmental management system",
          "Laboratory sampling and reports",
          "Manual logs and spreadsheets",
          "External monitoring provider",
          "Other"
        ]
      },
      {
        key: "pe_q8_regulatory_obligations_reporting_deadlines",
        label: "How are regulatory obligations and reporting deadlines tracked?",
        type: "checkbox",
        options: [
          "Compliance management platform",
          "Regulatory register and calendar",
          "HSE / legal team workflow",
          "Site-level checklists",
          "Consultant / external adviser support",
          "Manual reminders",
          "Other"
        ]
      },
      {
        key: "pe_q8_audit_findings_corrective_actions",
        label: "How are audit findings and corrective actions followed through?",
        type: "radio",
        options: [
          "Central action management system",
          "HSE / quality platform",
          "Assigned owners and due-date alerts",
          "Periodic management review",
          "Spreadsheets and email follow-up",
          "No consistent central process",
          "Other"
        ]
      }
    ]
  },
  {
    number: 9,
    key: "commercial_customer_energy_performance",
    title: "9. Commercial, Customer & Energy Performance",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "pe_q9_commercial_activities_most_important",
        label: "Which commercial activities are most important?",
        type: "checkbox",
        options: [
          "Crude / product sales and trading",
          "Fuel wholesale / distribution",
          "Industrial / commercial customer accounts",
          "Retail station network management",
          "Contract pricing and nominations",
          "Product blending / margin management",
          "Customer service and credit management",
          "Other"
        ]
      },
      {
        key: "pe_q9_commercial_processes_require_most",
        label: "Which commercial processes require the most manual effort?",
        type: "checkbox",
        options: [
          "Demand and price forecasting",
          "Contract and nomination administration",
          "Order capture and delivery scheduling",
          "Invoice and quantity reconciliation",
          "Customer credit and collections",
          "Margin and profitability reporting",
          "Market / competitor intelligence",
          "Other"
        ]
      },
      {
        key: "pe_q9_customer_orders_delivery_requests",
        label: "How are customer orders and delivery requests received?",
        type: "checkbox",
        options: [
          "Customer portal / EDI",
          "ERP order management",
          "Email and phone",
          "Sales representative / distributor network",
          "Retail / point-of-sale systems",
          "Spreadsheets and manual entry",
          "Other"
        ]
      },
      {
        key: "pe_q9_energy_use_operating_costs",
        label: "How are energy use, operating costs and efficiency reviewed?",
        type: "checkbox",
        options: [
          "Energy management / monitoring system",
          "Unit-level energy intensity dashboards",
          "Daily / monthly operations reports",
          "Engineering performance studies",
          "Manual utility and cost reports",
          "Not consistently measured",
          "Other"
        ]
      },
      {
        key: "pe_q9_customer_complaints_product_quality",
        label: "How are customer complaints and product quality claims managed?",
        type: "checkbox",
        options: [
          "CRM / customer service platform",
          "Quality incident / claims workflow",
          "ERP order and batch traceability",
          "Email / phone and manual registers",
          "Distributor / dealer escalation",
          "Other"
        ]
      },
      {
        key: "pe_q9_commercial_customer_indicators_monitored",
        label: "Which commercial or customer indicators are monitored?",
        type: "checkbox",
        options: [
          "Sales volume and margin",
          "Forecast accuracy and demand",
          "Order fulfilment and on-time delivery",
          "Inventory and working capital",
          "Customer retention / service levels",
          "Energy cost and efficiency",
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
        key: "pe_q10_finance_activities_require_most",
        label: "Which finance activities require the most manual work?",
        type: "checkbox",
        options: [
          "Production cost allocation",
          "Procurement and invoice matching",
          "Joint venture / partner cost reporting",
          "Capital project cost tracking",
          "Fuel / product inventory valuation",
          "Revenue, margin and trading settlement",
          "Budget, forecast and management reporting",
          "Other"
        ]
      },
      {
        key: "pe_q10_capital_projects_turnaround_budgets",
        label: "How are capital projects and turnaround budgets monitored?",
        type: "checkbox",
        options: [
          "Project controls / ERP system",
          "Cost and schedule dashboards",
          "Contractor progress reporting",
          "Engineering change / variation control",
          "Spreadsheets and periodic reviews",
          "External project management consultant",
          "Other"
        ]
      },
      {
        key: "pe_q10_workforce_activities_most_time",
        label: "Which workforce activities are most time-consuming?",
        type: "checkbox",
        options: [
          "Shift roster and workforce mobilisation",
          "Contractor onboarding and site access",
          "Competency / certification tracking",
          "Training and safety induction",
          "Travel, accommodation and camp management",
          "Payroll, attendance and leave",
          "Other"
        ]
      },
      {
        key: "pe_q10_contractor_vendor_compliance_documents",
        label: "How are contractor and vendor compliance documents maintained?",
        type: "radio",
        options: [
          "Supplier / contractor management system",
          "Permit / site access platform",
          "HSE prequalification repository",
          "Insurance / certificate expiry alerts",
          "Manual document folders and registers",
          "Varies by site",
          "Other"
        ]
      },
      {
        key: "pe_q10_administrative_records_processed_frequently",
        label: "Which administrative records are processed frequently?",
        type: "checkbox",
        options: [
          "Work orders and inspection reports",
          "Permits, risk assessments and safety records",
          "Purchase orders and supplier invoices",
          "Shipment, custody transfer and delivery records",
          "Regulatory / environmental reports",
          "HR, training and contractor records",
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
        key: "pe_q11_current_level_ai_automation",
        label: "What is your current level of AI and automation adoption?",
        type: "radio",
        options: [
          "Mostly manual workflows",
          "Basic rule-based automation",
          "Automation in selected business functions",
          "Operational analytics / predictive models",
          "AI pilots in approved environments",
          "AI integrated into governed workflows",
          "Other"
        ]
      },
      {
        key: "pe_q11_workflows_should_prioritised_initial",
        label: "Which workflows should be prioritised for an initial improvement?",
        type: "checkbox",
        options: [
          "Production / process performance reporting",
          "Maintenance planning and equipment health analytics",
          "Drilling / well reporting and data analysis",
          "Inventory, logistics and delivery coordination",
          "HSE / compliance documentation and action tracking",
          "Quality, laboratory and product records",
          "Finance, procurement and contractor administration",
          "Other"
        ]
      },
      {
        key: "pe_q11_ai_operating_model_acceptable",
        label: "What AI operating model is acceptable?",
        type: "checkbox",
        options: [
          "Read-only analysis of approved operational data",
          "Recommendations requiring engineer / operator approval",
          "Automation for low-risk administrative tasks",
          "Private / segregated environment for sensitive data",
          "Pilot on historical / synthetic data first",
          "Different controls by asset criticality and data class",
          "Not yet decided",
          "Other"
        ]
      },
      {
        key: "pe_q11_safeguards_essential",
        label: "Which safeguards are essential?",
        type: "checkbox",
        options: [
          "No direct AI control of safety-critical equipment",
          "OT network segregation and approved data gateways",
          "Engineering validation and documented change control",
          "Process safety / HAZOP / MOC review where applicable",
          "Human approval for operating decisions",
          "Cybersecurity, audit logs and access controls",
          "Environmental and regulatory compliance review",
          "Other"
        ]
      },
      {
        key: "pe_q11_preferred_implementation_timeframe",
        label: "What is your preferred implementation timeframe?",
        type: "radio",
        options: [
          "Within 1 month",
          "1–3 months",
          "3–6 months",
          "6–12 months",
          "More than 12 months",
          "Exploration only / not decided",
          "Other"
        ]
      },
      {
        key: "pe_q11_budget_range_has_been",
        label: "What budget range has been considered for an initial project?",
        type: "radio",
        options: [
          "Under ₹1 lakh",
          "₹1–3 lakh",
          "₹3–5 lakh",
          "₹5–10 lakh",
          "₹10–25 lakh",
          "More than ₹25 lakh",
          "Not yet decided",
          "Other"
        ]
      },
      {
        key: "pe_q11_will_sponsor_evaluate_approve",
        label: "Who will sponsor, evaluate and approve an AI / automation initiative?",
        type: "checkbox",
        options: [
          "Asset / operations leadership",
          "Production / process engineering",
          "Maintenance / reliability leadership",
          "HSE / process safety",
          "OT / IT cybersecurity",
          "Supply chain / commercial",
          "Finance / procurement / executive leadership",
          "Other"
        ]
      },
      {
        key: "pe_q11_measurable_result_would_like",
        label: "What measurable result would you like within six months?",
        type: "checkbox",
        options: [
          "Reduced unplanned downtime",
          "Improved throughput / yield / production visibility",
          "Lower maintenance / logistics cost",
          "Faster reporting and administrative cycle time",
          "Improved inventory / delivery accuracy",
          "Better HSE / environmental action tracking",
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
        key: "pe_q12_restrictions_dependencies_must_considered",
        label: "Which restrictions or dependencies must be considered?",
        type: "checkbox",
        options: [
          "Process safety and safety-critical system requirements",
          "OT cybersecurity and network segregation",
          "Regulatory / licence and reporting obligations",
          "Environmental permits and emissions requirements",
          "Confidential geological / commercial data",
          "Contractor / joint venture data restrictions",
          "Site access, operational continuity and change control",
          "Other"
        ]
      },
      {
        key: "pe_q12_workflow_should_examined_first",
        label: "Which workflow should be examined first in a detailed process review?",
        type: "checkbox",
        options: [
          "Sensor / historian data-to-production performance report",
          "Equipment condition-to-maintenance work order",
          "Drilling daily report-to-performance analysis",
          "Tank / pipeline inventory-to-shipment reconciliation",
          "HSE incident-to-corrective action closure",
          "Laboratory test-to-product release record",
          "Purchase request-to-invoice and supplier payment",
          "Other"
        ]
      },
      {
        key: "pe_q12_please_describe_important_operating",
        label: "Please describe any important operating constraint, safety requirement, data dependency or exception not covered above. Do not include sensitive facility layouts, access credentials, security configurations or restricted operational details.",
        type: "textarea"
      },
      {
        key: "pe_q12_should_validate_workflow_engineering",
        label: "Who should validate the workflow, engineering assumptions, OT security and safety controls?",
        type: "textarea"
      },
      {
        key: "pe_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is an authorised, high-level description of our organisation's processes and does not disclose restricted facility, security or operational details.",
        required: true
      }
    ]
  }
];
