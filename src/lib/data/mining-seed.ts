import type { SectionDefinition } from "./hospital-seed";

/** Mining Industry - converted from A2000_Mining_Industry_Discovery_Questions. */
export const MINING_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "mn_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "mn_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "mn_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "mn_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "mn_q1_best_describes_mining_operation",
        label: "Which best describes your mining operation?",
        type: "radio",
        options: [
          "Metal mining",
          "Coal mining",
          "Industrial minerals",
          "Quarrying and aggregates",
          "Exploration and development",
          "Contract mining or mining services",
          "Other"
        ]
      },
      {
        key: "mn_q1_stages_mining_lifecycle_operate",
        label: "Which stages of the mining lifecycle do you operate?",
        type: "checkbox",
        options: [
          "Exploration and resource evaluation",
          "Mine development and construction",
          "Open-pit extraction",
          "Underground extraction",
          "Processing and beneficiation",
          "Closure, rehabilitation or reclamation",
          "Other"
        ]
      },
      {
        key: "mn_q1_commodities_mineral_groups_primarily",
        label: "What commodities or mineral groups do you primarily work with?",
        type: "checkbox",
        options: [
          "Base metals",
          "Precious metals",
          "Coal",
          "Industrial minerals",
          "Construction materials",
          "Critical or battery minerals",
          "Other"
        ]
      },
      {
        key: "mn_q1_operating_model_best_describes",
        label: "Which operating model best describes your organisation?",
        type: "radio",
        options: [
          "Owner-operated mine",
          "Mining contractor",
          "Exploration company",
          "Mineral processor or plant operator",
          "Quarry operator",
          "Equipment, logistics or technical service provider",
          "Other"
        ]
      },
      {
        key: "mn_q1_many_operating_sites_projects",
        label: "How many operating sites or projects do you manage?",
        type: "radio",
        options: [
          "1",
          "2–3",
          "4–10",
          "More than 10",
          "Exploration-stage projects only",
          "Not sure"
        ]
      },
      {
        key: "mn_q1_approximately_many_employees_contractors",
        label: "Approximately how many employees and contractors work across your operations?",
        type: "radio",
        options: [
          "1–50",
          "51–200",
          "201–500",
          "501–2,000",
          "More than 2,000",
          "Not sure"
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
        key: "mn_q2_top_three_business_priorities",
        label: "What are the top three business priorities for the next 6–12 months?",
        type: "rank",
        gridRows: [
          "Increase production or throughput",
          "Improve recovery, grade or product quality",
          "Reduce operating and maintenance costs",
          "Improve safety and risk control",
          "Extend reserves or advance exploration",
          "Improve sustainability and regulatory performance",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "mn_q2_largest_operational_problem_affecting",
        label: "What is the largest operational problem affecting performance today?",
        type: "radio",
        options: [
          "Unplanned equipment downtime",
          "Low productivity or bottlenecks",
          "Variable ore grade or recovery",
          "Safety incidents or exposure risks",
          "Water, energy or tailings constraints",
          "Supply chain, workforce or contractor delays",
          "Other"
        ]
      },
      {
        key: "mn_q2_estimated_financial_production_impact",
        label: "What is the estimated financial or production impact of this problem?",
        type: "radio",
        options: [
          "Under ₹5 lakh per month",
          "₹5–25 lakh per month",
          "₹25 lakh–₹1 crore per month",
          "Over ₹1 crore per month",
          "Mainly lost production, risk or compliance exposure",
          "Not sure"
        ]
      },
      {
        key: "mn_q2_performance_measures_most_important",
        label: "Which performance measures are most important to management?",
        type: "checkbox",
        options: [
          "Tonnes mined or processed",
          "Equipment availability and utilisation",
          "Cost per tonne",
          "Recovery rate and product quality",
          "Lost-time injury frequency or safety indicators",
          "Energy, water or emissions intensity",
          "Other"
        ]
      },
      {
        key: "mn_q2_measurable_improvement_would_make",
        label: "What measurable improvement would make the biggest difference within six months?",
        type: "checkbox",
        options: [
          "Less unplanned downtime",
          "Higher throughput or recovery",
          "Lower cost per tonne",
          "Fewer safety incidents and exposures",
          "Better planning and resource visibility",
          "Improved compliance and reporting",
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
        key: "mn_q3_operational_systems_currently_used",
        label: "Which operational systems are currently used?",
        type: "checkbox",
        options: [
          "Mine planning or geological software",
          "Fleet management or dispatch system",
          "SCADA, PLC or process control systems",
          "Maintenance or asset management system",
          "ERP, procurement or inventory system",
          "Safety, environment or compliance platforms",
          "Other"
        ]
      },
      {
        key: "mn_q3_where_production_equipment_site",
        label: "Where are production, equipment and site records mainly stored?",
        type: "radio",
        options: [
          "Integrated operational database",
          "Mine or plant systems",
          "Spreadsheets and shared files",
          "Paper logs and shift reports",
          "Separate systems at each site",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "mn_q3_connected_operational_systems",
        label: "How connected are your operational systems?",
        type: "checkbox",
        options: [
          "Integrated across key functions",
          "Some systems are connected",
          "Mostly separate systems",
          "Data is transferred manually",
          "Not sure"
        ]
      },
      {
        key: "mn_q3_reliable_timely_operational_data",
        label: "How reliable and timely is operational data?",
        type: "radio",
        options: [
          "Live or near-real-time and routinely checked",
          "Daily data with occasional gaps",
          "Shift-based reports with delays",
          "Frequent missing, inconsistent or duplicate records",
          "Not sure"
        ]
      },
      {
        key: "mn_q3_dashboards_management_reports_prepared",
        label: "How are dashboards and management reports prepared?",
        type: "checkbox",
        options: [
          "Automatically from connected systems",
          "System reports with manual adjustments",
          "Spreadsheets and manual consolidation",
          "Prepared separately by each site or department",
          "Other"
        ]
      },
      {
        key: "mn_q3_connectivity_constraints_affect_digital",
        label: "What connectivity constraints affect digital systems at your sites?",
        type: "checkbox",
        options: [
          "Reliable site-wide network",
          "Limited connectivity in remote areas",
          "Intermittent connectivity underground or in pits",
          "Restricted or isolated operational networks",
          "Offline-first processes are required",
          "Not sure"
        ]
      }
    ]
  },
  {
    number: 4,
    key: "geology_exploration_mine_planning",
    title: "4. Geology, Exploration & Mine Planning",
    defaultDepartment: "Product / Specialist teams",
    description: "",
    questions: [
      {
        key: "mn_q4_geological_exploration_activities_perform",
        label: "Which geological and exploration activities do you perform?",
        type: "checkbox",
        options: [
          "Geological mapping and sampling",
          "Drilling and core logging",
          "Geophysical or geochemical surveys",
          "Resource and reserve estimation",
          "Geotechnical investigations",
          "Grade control and ore reconciliation",
          "Other"
        ]
      },
      {
        key: "mn_q4_exploration_data_drill_logs",
        label: "How are exploration data, drill logs, assays and geological models managed?",
        type: "radio",
        options: [
          "Central specialist software and database",
          "Separate tools with periodic consolidation",
          "Spreadsheets and documents",
          "Paper records and manual entry",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "mn_q4_geological_models_resource_estimates",
        label: "How are geological models and resource estimates updated?",
        type: "checkbox",
        options: [
          "Defined update and validation workflow",
          "After each drilling or sampling campaign",
          "At scheduled study or reporting milestones",
          "Primarily through manual updates",
          "Other"
        ]
      },
      {
        key: "mn_q4_mine_plans_schedules_production",
        label: "How are mine plans, schedules and production targets developed?",
        type: "checkbox",
        options: [
          "Integrated mine planning software",
          "Specialist tools plus spreadsheet adjustments",
          "Manual planning and coordination",
          "Contractor or consultant-led planning",
          "Other"
        ]
      },
      {
        key: "mn_q4_often_actual_mining_conditions",
        label: "How often do actual mining conditions differ materially from the plan?",
        type: "radio",
        options: [
          "Rarely",
          "Monthly",
          "Weekly",
          "Daily or each shift",
          "Not formally measured"
        ]
      },
      {
        key: "mn_q4_grade_control_ore_movement",
        label: "How are grade control, ore movement and reconciliation variances investigated?",
        type: "checkbox",
        options: [
          "Automated reconciliation and alerts",
          "Regular technical review",
          "Manual spreadsheet analysis",
          "Ad hoc investigation",
          "Other"
        ]
      }
    ]
  },
  {
    number: 5,
    key: "drilling_blasting_extraction",
    title: "5. Drilling, Blasting & Extraction",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "mn_q5_extraction_drilling_activities_used",
        label: "Which extraction and drilling activities are used at your sites?",
        type: "checkbox",
        options: [
          "Open-pit drilling and blasting",
          "Underground drilling and blasting",
          "Surface mechanical extraction",
          "Underground mechanical mining",
          "Quarry drilling and extraction",
          "Contractor-managed operations",
          "Other"
        ]
      },
      {
        key: "mn_q5_drilling_plans_patterns_execution",
        label: "How are drilling plans, patterns and execution records managed?",
        type: "checkbox",
        options: [
          "Digital drill planning and machine data",
          "Specialist software with manual updates",
          "Shift reports and spreadsheets",
          "Paper logs",
          "Other"
        ]
      },
      {
        key: "mn_q5_blast_designs_approvals_post",
        label: "How are blast designs, approvals and post-blast results documented?",
        type: "checkbox",
        options: [
          "Controlled digital workflow",
          "Specialist blasting software",
          "Documents and spreadsheets",
          "Contractor records",
          "Other"
        ]
      },
      {
        key: "mn_q5_equipment_crews_work_areas",
        label: "How are equipment, crews and work areas allocated across shifts?",
        type: "checkbox",
        options: [
          "Automated dispatch or scheduling",
          "Shift planning software",
          "Supervisor coordination and radio",
          "Spreadsheets or whiteboards",
          "Other"
        ]
      },
      {
        key: "mn_q5_delays_cycle_times_production",
        label: "How are delays, cycle times and production losses recorded?",
        type: "checkbox",
        options: [
          "Automatically from fleet or production systems",
          "Operator or supervisor digital entry",
          "Shift reports and spreadsheets",
          "Not recorded consistently",
          "Other"
        ]
      },
      {
        key: "mn_q5_extraction_activities_monitored_plan",
        label: "How are extraction activities monitored for plan compliance and operational risk?",
        type: "checkbox",
        options: [
          "Live monitoring and alerts",
          "Routine supervisor inspections",
          "Shift-end review",
          "Manual reports and audits",
          "Other"
        ]
      }
    ]
  },
  {
    number: 6,
    key: "processing_plant_product_quality",
    title: "6. Processing, Plant & Product Quality",
    defaultDepartment: "Quality, Risk & Compliance",
    description: "",
    questions: [
      {
        key: "mn_q6_processing_activities_operate",
        label: "Which processing activities do you operate?",
        type: "checkbox",
        options: [
          "Crushing and screening",
          "Washing, sizing or separation",
          "Grinding and milling",
          "Flotation, leaching or concentration",
          "Smelting or refining",
          "Aggregate or mineral product processing",
          "Other"
        ]
      },
      {
        key: "mn_q6_plant_throughput_recovery_process",
        label: "How are plant throughput, recovery and process conditions monitored?",
        type: "checkbox",
        options: [
          "Integrated SCADA or process historian",
          "Plant dashboards with operator input",
          "Manual sampling and shift reports",
          "Separate equipment-level systems",
          "Other"
        ]
      },
      {
        key: "mn_q6_feed_variability_ore_blending",
        label: "How are feed variability, ore blending and process adjustments managed?",
        type: "checkbox",
        options: [
          "Models and automated recommendations",
          "Defined operating procedures and technical review",
          "Operator experience and manual adjustments",
          "Spreadsheets and daily meetings",
          "Other"
        ]
      },
      {
        key: "mn_q6_samples_laboratory_results_product",
        label: "How are samples, laboratory results and product specifications tracked?",
        type: "checkbox",
        options: [
          "Laboratory information management system",
          "Integrated quality database",
          "Spreadsheets and certificates",
          "Paper registers and manual filing",
          "Other"
        ]
      },
      {
        key: "mn_q6_product_quality_deviations_recovery",
        label: "How are product quality deviations and recovery losses identified?",
        type: "checkbox",
        options: [
          "Automated alerts and trend analysis",
          "Routine laboratory and plant reviews",
          "Manual reconciliation",
          "Customer complaints or shipment rejections",
          "Other"
        ]
      },
      {
        key: "mn_q6_process_changes_tested_approved",
        label: "How are process changes tested, approved and recorded?",
        type: "checkbox",
        options: [
          "Formal management-of-change process",
          "Engineering approval and controlled logs",
          "Shift-level authorisation",
          "Informal or inconsistent process",
          "Other"
        ]
      }
    ]
  },
  {
    number: 7,
    key: "equipment_maintenance_fleet",
    title: "7. Equipment, Maintenance & Fleet",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "mn_q7_assets_most_critical_production",
        label: "Which assets are most critical to production?",
        type: "checkbox",
        options: [
          "Haul trucks and loaders",
          "Drills, excavators and dozers",
          "Conveyors, crushers and mills",
          "Pumps, fans and compressors",
          "Mobile support equipment",
          "Power, ventilation or dewatering systems",
          "Other"
        ]
      },
      {
        key: "mn_q7_preventive_corrective_maintenance_planned",
        label: "How is preventive and corrective maintenance planned?",
        type: "checkbox",
        options: [
          "Computerised maintenance management system",
          "OEM or asset software",
          "Spreadsheets and work orders",
          "Paper logs and supervisor planning",
          "Other"
        ]
      },
      {
        key: "mn_q7_equipment_breakdowns_failure_causes",
        label: "How are equipment breakdowns and failure causes recorded?",
        type: "checkbox",
        options: [
          "Digital fault codes and work-order history",
          "Technician reports in a maintenance system",
          "Shift logs or spreadsheets",
          "Informal records",
          "Other"
        ]
      },
      {
        key: "mn_q7_spare_parts_availability_maintenance",
        label: "How are spare parts availability and maintenance materials managed?",
        type: "checkbox",
        options: [
          "Integrated inventory and maintenance system",
          "ERP or warehouse system",
          "Spreadsheets and manual stock checks",
          "Supplier-managed inventory",
          "Other"
        ]
      },
      {
        key: "mn_q7_equipment_health_early_warning",
        label: "How are equipment health and early warning signs monitored?",
        type: "checkbox",
        options: [
          "Sensors and condition-monitoring systems",
          "Oil, vibration or thermal inspections",
          "Operator checklists",
          "Scheduled inspections only",
          "Not consistently monitored",
          "Other"
        ]
      },
      {
        key: "mn_q7_much_unplanned_downtime_critical",
        label: "How much unplanned downtime do critical assets typically experience?",
        type: "radio",
        options: [
          "Less than 2% of scheduled time",
          "2–5%",
          "6–10%",
          "More than 10%",
          "Not tracked"
        ]
      }
    ]
  },
  {
    number: 8,
    key: "safety_environment_compliance",
    title: "8. Safety, Environment & Compliance",
    defaultDepartment: "Quality, Risk & Compliance",
    description: "",
    questions: [
      {
        key: "mn_q8_safety_processes_generate_most",
        label: "Which safety processes generate the most records or administrative work?",
        type: "checkbox",
        options: [
          "Hazard and near-miss reporting",
          "Permit-to-work and isolation",
          "Inspections and audits",
          "Incident investigation",
          "Training and competency records",
          "Contractor safety management",
          "Other"
        ]
      },
      {
        key: "mn_q8_site_hazards_changing_operating",
        label: "How are site hazards and changing operating conditions communicated?",
        type: "radio",
        options: [
          "Digital alerts and control-room systems",
          "Shift briefings and radio",
          "Paper notices and registers",
          "Messaging or email",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "mn_q8_incidents_near_misses_corrective",
        label: "How are incidents, near misses and corrective actions tracked?",
        type: "checkbox",
        options: [
          "Central safety management system",
          "Digital forms and workflow",
          "Spreadsheets and email",
          "Paper records",
          "Other"
        ]
      },
      {
        key: "mn_q8_environmental_measures_monitored",
        label: "Which environmental measures are monitored?",
        type: "checkbox",
        options: [
          "Water use and discharge",
          "Air quality and dust",
          "Tailings and waste",
          "Energy use and emissions",
          "Land disturbance and rehabilitation",
          "Noise and biodiversity",
          "Other"
        ]
      },
      {
        key: "mn_q8_environmental_sampling_permits_regulatory",
        label: "How are environmental sampling, permits and regulatory submissions managed?",
        type: "checkbox",
        options: [
          "Integrated environmental compliance system",
          "Specialist tools and scheduled reports",
          "Spreadsheets and document folders",
          "Consultant-led or manual process",
          "Other"
        ]
      },
      {
        key: "mn_q8_standards_permits_reporting_obligations",
        label: "Which standards, permits or reporting obligations are most relevant?",
        type: "checkbox",
        options: [
          "Mining and explosives regulations",
          "Occupational health and safety",
          "Environmental permits and monitoring",
          "Tailings or dam safety requirements",
          "Product, export or customer requirements",
          "Other"
        ]
      }
    ]
  },
  {
    number: 9,
    key: "supply_chain_logistics_site_services",
    title: "9. Supply Chain, Logistics & Site Services",
    defaultDepartment: "Procurement / Supply Chain",
    description: "",
    questions: [
      {
        key: "mn_q9_supply_categories_most_affect",
        label: "Which supply categories most affect continuity of operations?",
        type: "checkbox",
        options: [
          "Fuel, power and lubricants",
          "Explosives and drilling consumables",
          "Tyres, wear parts and spares",
          "Chemicals and processing reagents",
          "Contractors and specialist services",
          "Food, accommodation and site services",
          "Other"
        ]
      },
      {
        key: "mn_q9_procurement_requests_approvals_purchase",
        label: "How are procurement requests, approvals and purchase orders handled?",
        type: "checkbox",
        options: [
          "Integrated procurement workflow",
          "ERP with manual approvals",
          "Email and spreadsheets",
          "Phone or messaging-based coordination",
          "Other"
        ]
      },
      {
        key: "mn_q9_inbound_materials_stock_levels",
        label: "How are inbound materials, stock levels and critical spares monitored?",
        type: "checkbox",
        options: [
          "Live inventory and reorder alerts",
          "Periodic system updates",
          "Manual counts and spreadsheets",
          "Supplier-managed or consignment stock",
          "Other"
        ]
      },
      {
        key: "mn_q9_ore_concentrate_aggregates_other",
        label: "How are ore, concentrate, aggregates or other products weighed and dispatched?",
        type: "checkbox",
        options: [
          "Integrated weighbridge and dispatch system",
          "Digital shipment and logistics platform",
          "Manual tickets and spreadsheets",
          "Contractor or customer-managed process",
          "Other"
        ]
      },
      {
        key: "mn_q9_transport_rail_port_customer",
        label: "How are transport, rail, port or customer delivery delays tracked?",
        type: "checkbox",
        options: [
          "Live logistics tracking and alerts",
          "Carrier updates and dashboards",
          "Manual calls and status reports",
          "Only after a missed delivery",
          "Other"
        ]
      },
      {
        key: "mn_q9_contractors_site_access_accommodation",
        label: "How are contractors, site access, accommodation and workforce movements coordinated?",
        type: "checkbox",
        options: [
          "Integrated contractor/site management system",
          "Separate digital systems",
          "Spreadsheets and manual registers",
          "Paper records and local coordination",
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
        key: "mn_q10_production_costs_budgets_cost",
        label: "How are production costs, budgets and cost per tonne calculated?",
        type: "checkbox",
        options: [
          "Integrated ERP and operational cost systems",
          "Monthly reports with spreadsheet analysis",
          "Manual department submissions",
          "Outsourced or consultant-supported",
          "Other"
        ]
      },
      {
        key: "mn_q10_production_volumes_inventory_values",
        label: "How are production volumes, inventory values and sales reconciled?",
        type: "checkbox",
        options: [
          "Integrated systems and automated reconciliation",
          "Periodic reports with manual checks",
          "Spreadsheets and document matching",
          "Manual process with frequent delays",
          "Other"
        ]
      },
      {
        key: "mn_q10_recurring_administrative_tasks_take",
        label: "Which recurring administrative tasks take the most staff time?",
        type: "checkbox",
        options: [
          "Shift and production report preparation",
          "Invoice and purchase order processing",
          "Payroll, attendance and rosters",
          "Contractor documentation",
          "Regulatory and management reporting",
          "Training and personnel records",
          "Other"
        ]
      },
      {
        key: "mn_q10_employee_contractor_skills_certifications",
        label: "How are employee and contractor skills, certifications and medical/fitness clearances tracked?",
        type: "checkbox",
        options: [
          "Central workforce management system",
          "HR or safety platform",
          "Spreadsheets and manual reminders",
          "Paper files and supervisor knowledge",
          "Other"
        ]
      },
      {
        key: "mn_q10_budgets_forecasts_actual_operating",
        label: "How are budgets, forecasts and actual operating costs reviewed?",
        type: "checkbox",
        options: [
          "Live dashboards and regular forecast updates",
          "Monthly management reporting",
          "Spreadsheets prepared by departments",
          "Periodic external support",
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
        key: "mn_q11_activities_would_benefit_most",
        label: "Which activities would benefit most from reducing manual effort or improving insight?",
        type: "checkbox",
        options: [
          "Production and shift reporting",
          "Equipment failure and maintenance planning",
          "Mine planning, grade and reconciliation analysis",
          "Plant performance and quality analysis",
          "Safety and environmental reporting",
          "Procurement, logistics and administration",
          "Other"
        ]
      },
      {
        key: "mn_q11_level_automation_would_organisation",
        label: "What level of automation would your organisation be comfortable adopting initially?",
        type: "radio",
        options: [
          "Search, summaries and document assistance",
          "Dashboards, alerts and analysis recommendations",
          "Automating routine administrative workflows",
          "Decision support with supervisor approval",
          "Automation of selected low-risk workflows",
          "Not sure"
        ]
      },
      {
        key: "mn_q11_decisions_actions_must_always",
        label: "Which decisions or actions must always remain under qualified human control?",
        type: "checkbox",
        options: [
          "Blast design and execution approvals",
          "Ground control and geotechnical decisions",
          "Equipment operation and safety-critical controls",
          "Process changes affecting plant safety or product release",
          "Environmental or regulatory certifications",
          "Other"
        ]
      },
      {
        key: "mn_q11_main_barriers_adopting_ai",
        label: "What are the main barriers to adopting AI or automation?",
        type: "checkbox",
        options: [
          "Remote connectivity and infrastructure",
          "Legacy or disconnected systems",
          "Data quality and availability",
          "Cybersecurity and operational technology risk",
          "Regulatory, safety or workforce concerns",
          "Budget, skills or change management",
          "Other"
        ]
      },
      {
        key: "mn_q11_implementation_budget_range_could",
        label: "What implementation budget range could be considered for an initial project?",
        type: "radio",
        options: [
          "Under ₹5 lakh",
          "₹5–15 lakh",
          "₹15–50 lakh",
          "₹50 lakh–₹1 crore",
          "Above ₹1 crore",
          "Not yet decided"
        ]
      },
      {
        key: "mn_q11_when_would_ideally_want",
        label: "When would you ideally want the first solution in operation?",
        type: "radio",
        options: [
          "Within 1 month",
          "1–3 months",
          "3–6 months",
          "6–12 months",
          "No fixed timeline"
        ]
      },
      {
        key: "mn_q11_would_approve_own_ai",
        label: "Who would approve and own an AI/automation project?",
        type: "checkbox",
        options: [
          "Managing director/site general manager",
          "Mine manager or operations head",
          "Engineering/maintenance head",
          "IT/OT or digital transformation lead",
          "Safety/environment head",
          "Joint decision",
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
        key: "mn_q12_recurring_mining_site_task",
        label: "Which recurring mining or site task do employees believe should be simpler, faster or more reliable?",
        type: "textarea"
      },
      {
        key: "mn_q12_there_site_specific_systems",
        label: "Are there site-specific systems, operating procedures, union/contractor arrangements or regulatory requirements a proposed solution must respect?",
        type: "textarea"
      },
      {
        key: "mn_q12_would_successful_six_month",
        label: "What would a successful six-month outcome look like for your organisation?",
        type: "textarea"
      },
      {
        key: "mn_q12_please_share_additional_process",
        label: "Please share any additional process details, constraints or examples that would help us understand your operations.",
        type: "textarea"
      },
      {
        key: "mn_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is accurate to the best of my knowledge and that any information shared is authorised for this discovery exercise.",
        required: true
      }
    ]
  }
];
