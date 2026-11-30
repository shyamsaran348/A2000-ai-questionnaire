import type { SectionDefinition } from "./hospital-seed";

/** Energy & Electric Power Industry - converted from A2000_Energy_and_Electric_Power_Industry_Discovery_Questions. */
export const ENERGY_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "eg_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "eg_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "eg_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "eg_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "eg_q1_part_energy_electric_power",
        label: "Which part(s) of the energy and electric power value chain does your organisation operate in?",
        type: "checkbox",
        options: [
          "Power generation",
          "Transmission",
          "Distribution / utility",
          "Retail / customer supply",
          "Renewable energy / storage",
          "Energy trading / services",
          "Other"
        ]
      },
      {
        key: "eg_q1_main_energy_sources_service",
        label: "What are your main energy sources or service lines?",
        type: "checkbox",
        options: [
          "Thermal / fossil fuel",
          "Hydro",
          "Solar",
          "Wind",
          "Nuclear",
          "Storage / hybrid systems",
          "Other"
        ]
      },
      {
        key: "eg_q1_operating_model_best_describes",
        label: "Which operating model best describes your organisation?",
        type: "radio",
        options: [
          "Public-sector utility",
          "Private utility / independent power producer",
          "Energy project developer / EPC",
          "Equipment or service provider",
          "Energy retailer / trader",
          "Multi-business group",
          "Other"
        ]
      },
      {
        key: "eg_q1_geographies_serve_operate",
        label: "Which geographies do you serve or operate in?",
        type: "checkbox",
        options: [
          "Single site / local area",
          "Multiple districts",
          "State / province-wide",
          "National",
          "Cross-border / international",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "eg_q1_approximately_large_organisation",
        label: "Approximately how large is your organisation?",
        type: "radio",
        options: [
          "1–50 employees",
          "51–200",
          "201–500",
          "501–1,000",
          "1,001–5,000",
          "More than 5,000",
          "Not sure"
        ]
      },
      {
        key: "eg_q1_many_major_operating_sites",
        label: "How many major operating sites, plants, substations, control centres or service territories do you manage?",
        type: "radio",
        options: [
          "1",
          "2–5",
          "6–20",
          "21–50",
          "More than 50",
          "Not sure",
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
        key: "eg_q2_top_three_business_priorities",
        label: "What are your top three business priorities for the next 12–24 months?",
        type: "rank",
        gridRows: [
          "Improve reliability / uptime",
          "Reduce operating and maintenance costs",
          "Increase generation / network capacity",
          "Improve safety and regulatory compliance",
          "Improve customer service / collections",
          "Accelerate renewable / clean energy transition",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "eg_q2_single_largest_operational_business",
        label: "What is the single largest operational or business problem affecting performance today?",
        type: "radio",
        options: [
          "Unplanned outages / equipment failures",
          "Network losses / inefficiencies",
          "Forecasting and balancing challenges",
          "Maintenance and asset lifecycle issues",
          "Customer billing / service issues",
          "Supply, procurement or project delays",
          "Other"
        ]
      },
      {
        key: "eg_q2_estimated_annual_financial_impact",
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
        key: "eg_q2_performance_indicators_most_important",
        label: "Which performance indicators are most important to leadership?",
        type: "checkbox",
        options: [
          "Plant availability / capacity factor",
          "SAIDI / SAIFI or outage duration / frequency",
          "Energy losses / efficiency",
          "Cost per unit generated or supplied",
          "Safety incidents / compliance",
          "Revenue, billing and collections",
          "Other"
        ]
      },
      {
        key: "eg_q2_operational_targets_performance_reviewed",
        label: "How are operational targets and performance reviewed?",
        type: "checkbox",
        options: [
          "Real-time dashboards",
          "Daily operating reports",
          "Weekly reviews",
          "Monthly management reviews",
          "Periodic regulatory reporting",
          "Mostly manual / ad hoc",
          "Other"
        ]
      },
      {
        key: "eg_q2_measurable_improvement_would_make",
        label: "What measurable improvement would make the greatest difference over the next six months?",
        type: "checkbox",
        options: [
          "Fewer outages / higher availability",
          "Lower maintenance or operating cost",
          "Improved forecast accuracy",
          "Reduced technical / commercial losses",
          "Faster customer response and collections",
          "Better project delivery / compliance",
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
        key: "eg_q3_systems_currently_used_across",
        label: "Which systems are currently used across your organisation?",
        type: "checkbox",
        options: [
          "SCADA / EMS / DMS",
          "ERP / finance / procurement",
          "EAM / CMMS / asset management",
          "AMI / smart metering / meter data management",
          "GIS / network modelling",
          "CRM / billing / customer portal",
          "Other"
        ]
      },
      {
        key: "eg_q3_operational_data_collected_from",
        label: "How is operational data collected from plants, substations, lines, meters or field teams?",
        type: "radio",
        options: [
          "Automated sensors / telemetry",
          "SCADA / control systems",
          "Smart meters / AMI",
          "Mobile field applications",
          "Manual logs / spreadsheets",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "eg_q3_where_most_operational_business",
        label: "Where is most operational and business data stored?",
        type: "checkbox",
        options: [
          "Centralised database / data platform",
          "Individual software systems",
          "Cloud platforms",
          "Local servers at sites",
          "Spreadsheets / shared drives",
          "Paper records",
          "Other"
        ]
      },
      {
        key: "eg_q3_reliable_complete_data_needed",
        label: "How reliable and complete is the data needed for reporting and analysis?",
        type: "radio",
        options: [
          "Consistently reliable",
          "Mostly reliable with some gaps",
          "Data spread across disconnected systems",
          "Frequent errors / missing records",
          "Mostly manual and difficult to validate",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "eg_q3_easily_systems_exchange_information",
        label: "How easily can your systems exchange information?",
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
        key: "eg_q3_cybersecurity_access_data_governance",
        label: "How are cybersecurity, access and data governance managed for operational technology and business systems?",
        type: "radio",
        options: [
          "Formal policies and dedicated teams",
          "Central IT controls with OT coordination",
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
    key: "generation_renewable_assets_energy_storage",
    title: "4. Generation, Renewable Assets & Energy Storage",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "eg_q4_generation_storage_assets_within",
        label: "Which generation or storage assets are within your operational scope?",
        type: "checkbox",
        options: [
          "Thermal / combined-cycle plants",
          "Hydro plants",
          "Solar farms / rooftop portfolios",
          "Wind farms",
          "Battery / pumped storage",
          "Hybrid / distributed generation",
          "Other"
        ]
      },
      {
        key: "eg_q4_generation_renewable_output_currently",
        label: "How is generation or renewable output currently forecast?",
        type: "radio",
        options: [
          "Automated forecasting software",
          "Weather-based models",
          "Operator estimates",
          "Historical averages / spreadsheets",
          "Forecasts supplied by third parties",
          "No formal forecast",
          "Other"
        ]
      },
      {
        key: "eg_q4_main_causes_generation_shortfall",
        label: "What are the main causes of generation shortfall or output variability?",
        type: "checkbox",
        options: [
          "Equipment trips / failures",
          "Weather and resource variability",
          "Fuel or water constraints",
          "Grid curtailment / dispatch instructions",
          "Degradation / soiling / component wear",
          "Operational or staffing constraints",
          "Other"
        ]
      },
      {
        key: "eg_q4_plant_operating_parameters_asset",
        label: "How are plant operating parameters and asset performance monitored?",
        type: "radio",
        options: [
          "Continuous control-room monitoring",
          "Automated performance dashboards",
          "Periodic inspection / reports",
          "Manual logs and spreadsheets",
          "OEM / contractor monitoring",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "eg_q4_identify_performance_degradation_turbines",
        label: "How do you identify performance degradation in turbines, boilers, inverters, panels, wind turbines or storage systems?",
        type: "checkbox",
        options: [
          "Condition-monitoring alerts",
          "Performance-ratio / efficiency analysis",
          "Scheduled inspections",
          "Operator observations",
          "OEM reports",
          "Issues found after failure",
          "Other"
        ]
      },
      {
        key: "eg_q4_dispatch_generation_schedules_storage",
        label: "How are dispatch, generation schedules and storage charging / discharging decisions made?",
        type: "radio",
        options: [
          "Optimisation software",
          "Control-room / operator decisions",
          "Grid or market instructions",
          "Fixed schedules",
          "Manual spreadsheets",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "eg_q4_main_challenge_improving_generation",
        label: "What is the main challenge in improving generation or storage performance?",
        type: "radio",
        options: [
          "Forecast accuracy",
          "Unplanned downtime",
          "Efficiency / heat-rate / yield",
          "Renewable intermittency",
          "Storage utilisation / degradation",
          "Curtailment / dispatch constraints",
          "Other"
        ]
      }
    ]
  },
  {
    number: 5,
    key: "transmission_distribution_grid_operations",
    title: "5. Transmission, Distribution & Grid Operations",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "eg_q5_network_operations_managed_organisation",
        label: "Which network operations are managed by your organisation?",
        type: "checkbox",
        options: [
          "Transmission lines and substations",
          "Distribution feeders and substations",
          "Grid / system operations",
          "Microgrids / distributed networks",
          "Interconnection / grid access",
          "Network planning and expansion",
          "Other"
        ]
      },
      {
        key: "eg_q5_network_conditions_grid_performance",
        label: "How are network conditions and grid performance monitored?",
        type: "radio",
        options: [
          "SCADA / EMS / DMS",
          "Remote sensors / smart devices",
          "Control-room operator monitoring",
          "Field patrols / inspections",
          "Customer outage reports",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "eg_q5_faults_outages_service_interruptions",
        label: "How are faults, outages and service interruptions detected and located?",
        type: "checkbox",
        options: [
          "Automated fault detection / indicators",
          "SCADA / protection relay alerts",
          "Smart meter notifications",
          "Customer calls / complaints",
          "Field crew reports",
          "Manual analysis",
          "Other"
        ]
      },
      {
        key: "eg_q5_field_maintenance_restoration_jobs",
        label: "How are field maintenance and restoration jobs assigned and tracked?",
        type: "radio",
        options: [
          "Workforce management system",
          "Mobile field service application",
          "Control-room dispatch",
          "Phone / messaging",
          "Paper job cards / spreadsheets",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "eg_q5_largest_causes_technical_commercial",
        label: "What are the largest causes of technical and commercial losses?",
        type: "checkbox",
        options: [
          "Line / transformer losses",
          "Overloaded or ageing assets",
          "Metering inaccuracies",
          "Theft / unauthorised connections",
          "Billing / data issues",
          "Poor network visibility / planning",
          "Other"
        ]
      },
      {
        key: "eg_q5_load_demand_network_capacity",
        label: "How are load, demand and network capacity forecasts prepared?",
        type: "checkbox",
        options: [
          "Automated forecasting models",
          "Historical load profiles",
          "Weather and calendar-based analysis",
          "Operator / planner estimates",
          "External forecasts",
          "Manual spreadsheets",
          "Other"
        ]
      },
      {
        key: "eg_q5_vegetation_encroachment_right_way",
        label: "How are vegetation, encroachment, right-of-way and physical asset risks identified?",
        type: "checkbox",
        options: [
          "Drone / aerial imagery",
          "GIS / satellite analysis",
          "Routine patrols",
          "Public / customer reports",
          "Contractor inspections",
          "Mostly reactive",
          "Other"
        ]
      }
    ]
  },
  {
    number: 6,
    key: "asset_maintenance_reliability_field_service",
    title: "6. Asset Maintenance, Reliability & Field Service",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "eg_q6_maintenance_primarily_scheduled",
        label: "How is maintenance primarily scheduled?",
        type: "radio",
        options: [
          "Condition-based / predictive",
          "Preventive calendar-based",
          "Run-to-failure / corrective",
          "OEM-recommended schedules",
          "Risk-based maintenance",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "eg_q6_asset_failures_maintenance_history",
        label: "How are asset failures and maintenance history recorded?",
        type: "checkbox",
        options: [
          "EAM / CMMS",
          "SCADA / historian records",
          "Field service applications",
          "Spreadsheets",
          "Paper logs",
          "Multiple disconnected sources",
          "Other"
        ]
      },
      {
        key: "eg_q6_assets_create_greatest_maintenance",
        label: "Which assets create the greatest maintenance burden or business risk?",
        type: "checkbox",
        options: [
          "Transformers / switchgear",
          "Turbines / generators / boilers",
          "Lines / cables / poles",
          "Inverters / panels / wind components",
          "Meters / protection / control systems",
          "Batteries / storage equipment",
          "Other"
        ]
      },
      {
        key: "eg_q6_spare_parts_maintenance_materials",
        label: "How are spare parts and maintenance materials planned?",
        type: "radio",
        options: [
          "System-based demand planning",
          "Criticality-based stock levels",
          "Technician / engineer estimates",
          "Manual reorder process",
          "Supplier-managed inventory",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "eg_q6_commonly_delays_maintenance_field",
        label: "What commonly delays maintenance or field work?",
        type: "checkbox",
        options: [
          "Fault diagnosis / information gaps",
          "Parts availability",
          "Crew scheduling / travel",
          "Permit / access approvals",
          "Contractor availability",
          "Incomplete work instructions",
          "Other"
        ]
      },
      {
        key: "eg_q6_inspection_reports_work_orders",
        label: "How are inspection reports, work orders and technical documents prepared?",
        type: "radio",
        options: [
          "Automatically from systems",
          "Standard digital templates",
          "Manual data entry",
          "Paper forms then re-entry",
          "Contractor / OEM reports",
          "Combination of these",
          "Other"
        ]
      }
    ]
  },
  {
    number: 7,
    key: "safety_environment_quality_regulatory_compliance",
    title: "7. Safety, Environment, Quality & Regulatory Compliance",
    defaultDepartment: "Quality, Risk & Compliance",
    description: "",
    questions: [
      {
        key: "eg_q7_regulatory_safety_management_requirements",
        label: "Which regulatory, safety or management requirements apply to your operations?",
        type: "checkbox",
        options: [
          "Electricity / grid codes and licences",
          "Electrical safety / worker safety rules",
          "Environmental permits and reporting",
          "Generation / emissions standards",
          "Renewable / market obligations",
          "ISO or other management standards",
          "Other"
        ]
      },
      {
        key: "eg_q7_permits_work_isolation_lockout",
        label: "How are permits to work, isolation, lockout-tagout and switching approvals managed?",
        type: "radio",
        options: [
          "Digital permit / workflow system",
          "Integrated control-room process",
          "Paper forms and signatures",
          "Email / messaging approvals",
          "Contractor-managed process",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "eg_q7_safety_incidents_near_misses",
        label: "How are safety incidents, near misses and hazards reported and analysed?",
        type: "checkbox",
        options: [
          "Dedicated EHS system",
          "Mobile reporting tools",
          "Supervisor / safety officer reports",
          "Spreadsheets / email",
          "Paper registers",
          "Reporting is inconsistent",
          "Other"
        ]
      },
      {
        key: "eg_q7_environmental_measurements_compliance_reports",
        label: "How are environmental measurements and compliance reports prepared?",
        type: "checkbox",
        options: [
          "Automated monitoring and reporting",
          "Dedicated environmental system",
          "Laboratory / contractor reports",
          "Manual calculations and spreadsheets",
          "Periodic consultant support",
          "Not applicable / Not sure",
          "Other"
        ]
      },
      {
        key: "eg_q7_inspections_audits_regulatory_submissions",
        label: "How are inspections, audits, regulatory submissions and corrective actions tracked?",
        type: "checkbox",
        options: [
          "Central compliance platform",
          "EHS / quality / document system",
          "Spreadsheets and reminders",
          "Email / shared folders",
          "External consultants",
          "Mostly manual",
          "Other"
        ]
      },
      {
        key: "eg_q7_where_compliance_activities_consume",
        label: "Where do compliance activities consume the most staff time?",
        type: "checkbox",
        options: [
          "Evidence collection and document review",
          "Report preparation",
          "Permit and approval tracking",
          "Incident investigation",
          "Audit preparation / corrective actions",
          "Regulatory change monitoring",
          "Other"
        ]
      }
    ]
  },
  {
    number: 8,
    key: "procurement_projects_supply_chain",
    title: "8. Procurement, Projects & Supply Chain",
    defaultDepartment: "Procurement / Supply Chain",
    description: "",
    questions: [
      {
        key: "eg_q8_procurement_categories_most_critical",
        label: "Which procurement categories are most critical to your operations?",
        type: "checkbox",
        options: [
          "Fuel / energy inputs",
          "Transformers, switchgear and electrical equipment",
          "Turbines, panels, inverters or batteries",
          "Cables, conductors and line materials",
          "Spare parts and maintenance services",
          "EPC / construction / specialist services",
          "Other"
        ]
      },
      {
        key: "eg_q8_supplier_quotations_technical_specifications",
        label: "How are supplier quotations, technical specifications and bids evaluated?",
        type: "radio",
        options: [
          "Structured procurement platform",
          "Technical and commercial review teams",
          "Spreadsheet comparisons",
          "Manual document review",
          "Consultant / engineering support",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "eg_q8_main_procurement_supply_chain",
        label: "What are the main procurement or supply-chain difficulties?",
        type: "checkbox",
        options: [
          "Long equipment lead times",
          "Price volatility",
          "Supplier quality / reliability",
          "Specification mismatches",
          "Import / logistics delays",
          "Limited supplier visibility",
          "Other"
        ]
      },
      {
        key: "eg_q8_major_projects_such_as",
        label: "How are major projects such as plant upgrades, renewable installations or network expansion monitored?",
        type: "radio",
        options: [
          "Project management platform",
          "ERP / project controls",
          "Contractor progress reports",
          "Spreadsheets and meetings",
          "Manual site inspections",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "eg_q8_often_projects_experience_delays",
        label: "How often do projects experience delays or cost overruns?",
        type: "radio",
        options: [
          "Rarely",
          "Less than 10% of projects",
          "10–25%",
          "26–50%",
          "More than 50%",
          "Not measured",
          "Other"
        ]
      },
      {
        key: "eg_q8_contracts_warranties_equipment_manuals",
        label: "How are contracts, warranties, equipment manuals and supplier documents managed?",
        type: "checkbox",
        options: [
          "Central document management system",
          "ERP / procurement system",
          "Shared drives / cloud folders",
          "Email inboxes",
          "Paper files",
          "Multiple disconnected sources",
          "Other"
        ]
      }
    ]
  },
  {
    number: 9,
    key: "customers_metering_billing_energy_markets",
    title: "9. Customers, Metering, Billing & Energy Markets",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "eg_q9_main_customers_counterparties",
        label: "Who are your main customers or counterparties?",
        type: "checkbox",
        options: [
          "Residential consumers",
          "Commercial and industrial consumers",
          "Government / public bodies",
          "Discoms / utilities / grid operators",
          "Generators / traders / market participants",
          "Project owners / energy service clients",
          "Other"
        ]
      },
      {
        key: "eg_q9_customer_requests_complaints_service",
        label: "How are customer requests, complaints and service issues received?",
        type: "checkbox",
        options: [
          "Customer portal / mobile app",
          "Call centre / CRM",
          "Email / messaging",
          "Field office / walk-in",
          "Field staff",
          "Multiple channels without central tracking",
          "Other"
        ]
      },
      {
        key: "eg_q9_meter_readings_consumption_data",
        label: "How are meter readings and consumption data collected?",
        type: "radio",
        options: [
          "Smart meters / AMI",
          "Remote meter reading",
          "Manual meter reading",
          "Customer-submitted readings",
          "Third-party meter data",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "eg_q9_billing_revenue_processes_require",
        label: "Which billing or revenue processes require the most manual work?",
        type: "checkbox",
        options: [
          "Meter data validation",
          "Tariff / rate application",
          "Bill generation and corrections",
          "Payment reconciliation",
          "Dispute and adjustment handling",
          "Collections and follow-up",
          "Other"
        ]
      },
      {
        key: "eg_q9_abnormal_consumption_meter_tampering",
        label: "How are abnormal consumption, meter tampering, theft or billing anomalies identified?",
        type: "checkbox",
        options: [
          "Automated analytics / alerts",
          "Rule-based exception reports",
          "Field inspections",
          "Customer complaints",
          "Manual data review",
          "Mostly reactive",
          "Other"
        ]
      },
      {
        key: "eg_q9_participate_energy_markets_demand",
        label: "If you participate in energy markets, how are demand, prices, generation schedules and settlement positions managed?",
        type: "checkbox",
        options: [
          "Energy trading / market platform",
          "Forecasting and optimisation tools",
          "Operator / trader analysis",
          "Spreadsheets",
          "External market service provider",
          "Not applicable",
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
        key: "eg_q10_finance_administration_activities_take",
        label: "Which finance and administration activities take the most time?",
        type: "checkbox",
        options: [
          "Invoice processing and approvals",
          "Budgeting and cost allocation",
          "Fuel / energy purchase reconciliation",
          "Project cost tracking",
          "Regulatory and management reporting",
          "Document and contract administration",
          "Other"
        ]
      },
      {
        key: "eg_q10_invoices_purchase_orders_work",
        label: "How are invoices, purchase orders, work completion records and payments matched?",
        type: "radio",
        options: [
          "Automated ERP workflow",
          "Document capture / OCR",
          "Manual verification",
          "Spreadsheets",
          "Email-based approvals",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "eg_q10_employees_shift_rosters_contractors",
        label: "How are employees, shift rosters, contractors and field crews scheduled?",
        type: "radio",
        options: [
          "Workforce management software",
          "HR / ERP system",
          "Supervisor-created rosters",
          "Spreadsheets / messaging",
          "Contractor-managed schedules",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "eg_q10_recurring_hr_administrative_tasks",
        label: "What recurring HR or administrative tasks create the most workload?",
        type: "checkbox",
        options: [
          "Recruitment and onboarding",
          "Training and competency records",
          "Shift / attendance management",
          "Contractor documentation",
          "Travel / expense claims",
          "Internal helpdesk and correspondence",
          "Other"
        ]
      },
      {
        key: "eg_q10_approximately_much_staff_time",
        label: "Approximately how much staff time is spent on repetitive manual data entry, reporting or document handling?",
        type: "radio",
        options: [
          "Less than 5 hours per week",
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
        key: "eg_q11_has_organisation_already_implemented",
        label: "Has your organisation already implemented AI, machine learning, advanced analytics or automation?",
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
        key: "eg_q11_types_work_would_benefit",
        label: "Which types of work would benefit most from better automation or decision support?",
        type: "checkbox",
        options: [
          "Forecasting and optimisation",
          "Asset health / predictive maintenance",
          "Grid / plant operations analytics",
          "Document processing and reporting",
          "Customer service and billing",
          "Safety, compliance and risk monitoring",
          "Other"
        ]
      },
      {
        key: "eg_q11_would_prefer_new_solution",
        label: "How would you prefer a new solution to work with existing operational systems?",
        type: "radio",
        options: [
          "Integrate with current systems",
          "Separate analytics / reporting layer",
          "Limited pilot on selected assets or sites",
          "Replace a manual process first",
          "Not sure; need assessment",
          "Other"
        ]
      },
      {
        key: "eg_q11_level_automation_acceptable_operational",
        label: "What level of automation is acceptable for operational decisions?",
        type: "radio",
        options: [
          "Insights and recommendations only",
          "Alerts with human approval",
          "Automated low-risk administrative actions",
          "Controlled automation within approved limits",
          "No automated control of operational equipment",
          "Not yet decided",
          "Other"
        ]
      },
      {
        key: "eg_q11_implementation_budget_range_could",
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
        key: "eg_q11_preferred_timeline_initial_project",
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
        key: "eg_q11_would_sponsor_evaluate_approve",
        label: "Who would sponsor, evaluate and approve an AI or automation initiative?",
        type: "checkbox",
        options: [
          "Managing director / CEO",
          "Operations / plant head",
          "Engineering / asset management head",
          "IT / OT / cybersecurity head",
          "Finance / procurement",
          "Cross-functional committee",
          "Other"
        ]
      },
      {
        key: "eg_q11_outcomes_would_define_success",
        label: "What outcomes would define success six months after implementation?",
        type: "checkbox",
        options: [
          "Measured reduction in downtime / outages",
          "Lower maintenance / operating cost",
          "Improved forecast / planning accuracy",
          "Reduced losses or faster restoration",
          "Faster billing / service / reporting",
          "Improved safety / compliance performance",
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
        key: "eg_q12_there_important_workflows_operational",
        label: "Are there any important workflows, operational constraints or recurring issues not covered above?",
        type: "textarea"
      },
      {
        key: "eg_q12_process_asset_group_site",
        label: "Which process, asset group, site or department should be considered first for a detailed assessment?",
        type: "textarea"
      },
      {
        key: "eg_q12_there_data_access_cybersecurity",
        label: "Are there any data access, cybersecurity, regulatory, safety or vendor restrictions that should be considered before a project begins?",
        type: "textarea"
      },
      {
        key: "eg_q12_please_share_non_sensitive",
        label: "Please share any non-sensitive examples of reports, process maps, blank forms or system screenshots that could help us understand the workflow.",
        type: "textarea"
      },
      {
        key: "eg_q12_additional_comments_expectations",
        label: "Additional comments or expectations:",
        type: "textarea"
      },
      {
        key: "eg_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is accurate to the best of my knowledge and may be used by A2000 to prepare the AI Enablement discovery assessment.",
        required: true
      }
    ]
  }
];
