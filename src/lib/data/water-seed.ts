import type { SectionDefinition } from "./hospital-seed";

/** Water Industry - converted from A2000_Water_Industry_Discovery_Questions. */
export const WATER_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "wa_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "wa_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "wa_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "wa_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "wa_q1_water_sector_activities_describe",
        label: "Which water-sector activities describe your organisation?",
        type: "checkbox",
        options: [
          "Municipal / public water utility",
          "Bulk water supply / transmission",
          "Drinking water treatment",
          "Wastewater collection / treatment",
          "Industrial water services",
          "Irrigation / agricultural water",
          "Desalination / reuse",
          "Other"
        ]
      },
      {
        key: "wa_q1_operating_model_best_describes",
        label: "Which operating model best describes your organisation?",
        type: "radio",
        options: [
          "Government-owned / operated",
          "Municipal / regional authority",
          "Private utility / concession",
          "Industrial in-house water operation",
          "Engineering / EPC / O&M contractor",
          "Technology / equipment supplier",
          "Laboratory / consultancy",
          "Other"
        ]
      },
      {
        key: "wa_q1_services_customer_groups_primarily",
        label: "Which services or customer groups do you primarily serve?",
        type: "checkbox",
        options: [
          "Residential households",
          "Commercial customers",
          "Industrial facilities",
          "Agriculture / irrigation users",
          "Public institutions",
          "Municipal / local authorities",
          "Other utilities / bulk purchasers",
          "Other"
        ]
      },
      {
        key: "wa_q1_scale_operations",
        label: "What is the scale of your operations?",
        type: "checkbox",
        options: [
          "Single facility / service area",
          "2–5 facilities / zones",
          "6–20 facilities / zones",
          "21–50 facilities / zones",
          "More than 50 facilities / zones",
          "Regional / national network",
          "Project-based / contractor model",
          "Other"
        ]
      },
      {
        key: "wa_q1_water_sources_part_operations",
        label: "Which water sources are part of your operations?",
        type: "checkbox",
        options: [
          "Surface water",
          "Groundwater / wells",
          "Reservoirs / dams",
          "Desalinated seawater / brackish water",
          "Recycled / reclaimed wastewater",
          "Rainwater harvesting",
          "Purchased bulk water",
          "Other"
        ]
      },
      {
        key: "wa_q1_revenue_funding_sources_most",
        label: "Which revenue or funding sources are most important?",
        type: "checkbox",
        options: [
          "Water tariffs / user charges",
          "Wastewater / sanitation charges",
          "Industrial service contracts",
          "Government funding / grants",
          "Bulk water supply contracts",
          "Engineering / O&M contracts",
          "Equipment / technology sales",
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
        key: "wa_q2_top_three_priorities_next",
        label: "What are your top three priorities for the next 6–12 months?",
        type: "rank",
        gridRows: [
          "Reduce non-revenue water / leakage",
          "Improve water quality and treatment performance",
          "Increase supply reliability and continuity",
          "Reduce energy and chemical consumption",
          "Improve wastewater treatment and reuse",
          "Strengthen asset reliability and maintenance",
          "Improve customer service and collections",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "wa_q2_largest_operational_challenge",
        label: "What is your largest operational challenge?",
        type: "radio",
        options: [
          "Leakage and network losses",
          "Variable source-water quality or availability",
          "Treatment process instability",
          "Pump / plant breakdowns and downtime",
          "Regulatory sampling and reporting workload",
          "Customer complaints, billing or collections",
          "Energy, chemical or operating cost pressure",
          "Other"
        ]
      },
      {
        key: "wa_q2_estimated_monthly_financial_resource",
        label: "What is the estimated monthly financial or resource impact?",
        type: "radio",
        options: [
          "Under ₹50,000",
          "₹50,000–₹2 lakh",
          "₹2–₹5 lakh",
          "₹5–₹15 lakh",
          "More than ₹15 lakh",
          "Primarily staff time / service disruption",
          "Not quantified",
          "Other"
        ]
      },
      {
        key: "wa_q2_performance_indicators_matter_most",
        label: "Which performance indicators matter most?",
        type: "checkbox",
        options: [
          "Non-revenue water / water loss",
          "Water quality compliance",
          "Supply continuity / service pressure",
          "Treatment throughput and efficiency",
          "Energy use per unit of water",
          "Wastewater discharge / reuse quality",
          "Asset uptime and response time",
          "Other"
        ]
      },
      {
        key: "wa_q2_improvement_would_meaningful_within",
        label: "What improvement would be meaningful within six months?",
        type: "checkbox",
        options: [
          "5–10%",
          "11–20%",
          "21–30%",
          "31–40%",
          "More than 40%",
          "A defined compliance / service-quality outcome",
          "Not yet defined",
          "Other"
        ]
      }
    ]
  },
  {
    number: 3,
    key: "technology_data_operational_governance",
    title: "3. Technology, Data & Operational Governance",
    defaultDepartment: "IT / Data team",
    description: "",
    questions: [
      {
        key: "wa_q3_systems_currently_used",
        label: "Which systems are currently used?",
        type: "checkbox",
        options: [
          "SCADA / telemetry",
          "GIS / network asset mapping",
          "CMMS / maintenance management",
          "Laboratory information management system",
          "Billing / customer information system",
          "ERP / finance / procurement",
          "IoT sensors / smart meters",
          "Other"
        ]
      },
      {
        key: "wa_q3_where_operating_water_quality",
        label: "Where are operating and water-quality records stored?",
        type: "checkbox",
        options: [
          "Central utility / operations platform",
          "SCADA historian / telemetry database",
          "Laboratory information system",
          "GIS / asset management platform",
          "Spreadsheets and shared drives",
          "Paper logs / registers",
          "Multiple disconnected repositories",
          "Other"
        ]
      },
      {
        key: "wa_q3_systems_data_sources_connected",
        label: "How are systems and data sources connected?",
        type: "checkbox",
        options: [
          "Integrated platforms and APIs",
          "Some system integrations",
          "Historian / scheduled data exports",
          "Manual spreadsheet updates",
          "Email-based handoffs",
          "Separate systems by plant / zone",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "wa_q3_assets_network_locations_samples",
        label: "How are assets, network locations, samples and customer records identified?",
        type: "checkbox",
        options: [
          "Standard asset IDs and GIS references",
          "Standard sample and laboratory IDs",
          "Unique meter / customer identifiers",
          "Common data dictionary and naming standards",
          "Manual matching across systems",
          "Different formats by facility / contractor",
          "Other"
        ]
      },
      {
        key: "wa_q3_reliable_complete_historical_data",
        label: "How reliable and complete is your historical data?",
        type: "radio",
        options: [
          "Continuous, validated and centralised",
          "Mostly complete with some gaps",
          "Inconsistent by plant / network zone",
          "Sensor downtime / missing readings",
          "Paper and legacy records need digitisation",
          "Not measured",
          "Other"
        ]
      },
      {
        key: "wa_q3_operational_technology_cybersecurity_controls",
        label: "Which operational technology and cybersecurity controls are in place?",
        type: "checkbox",
        options: [
          "Segregated IT and OT networks",
          "Role-based access and multi-factor authentication",
          "Controlled remote access and vendor accounts",
          "Change management and audit logs",
          "Backups and recovery procedures",
          "Incident response and asset inventory",
          "Not sure",
          "Other"
        ]
      }
    ]
  },
  {
    number: 4,
    key: "water_sources_intake_supply_planning",
    title: "4. Water Sources, Intake & Supply Planning",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "wa_q4_monitor_source_water_availability",
        label: "How do you monitor source-water availability?",
        type: "checkbox",
        options: [
          "Reservoir / dam level monitoring",
          "Groundwater level and borewell monitoring",
          "River / intake flow measurement",
          "Rainfall and catchment monitoring",
          "Supplier / bulk-water allocation data",
          "Manual field inspections and reports",
          "Other"
        ]
      },
      {
        key: "wa_q4_source_water_conditions_create",
        label: "Which source-water conditions create the most operational difficulty?",
        type: "checkbox",
        options: [
          "Seasonal scarcity and drought",
          "Floods / extreme rainfall",
          "Turbidity and suspended solids",
          "Salinity / conductivity variation",
          "Algal blooms / organic matter",
          "Industrial or agricultural contamination risk",
          "Source allocation / supplier constraints",
          "Other"
        ]
      },
      {
        key: "wa_q4_water_demand_supply_forecasts",
        label: "How are water demand and supply forecasts prepared?",
        type: "checkbox",
        options: [
          "Hydrological / demand forecasting tools",
          "Historical consumption analysis",
          "Reservoir and source-level models",
          "Manual engineering estimates",
          "Seasonal planning spreadsheets",
          "External agency forecasts",
          "Other"
        ]
      },
      {
        key: "wa_q4_intake_pumping_source_allocation",
        label: "How are intake, pumping and source allocation decisions coordinated?",
        type: "checkbox",
        options: [
          "Integrated operations control system",
          "SCADA dashboards and alarms",
          "Operator shift handover and procedures",
          "Daily planning meetings",
          "Spreadsheets / phone coordination",
          "Manual local control",
          "Other"
        ]
      },
      {
        key: "wa_q4_source_treatment_information_difficult",
        label: "Which source-to-treatment information is difficult to consolidate?",
        type: "checkbox",
        options: [
          "Source quality and sampling data",
          "Available volume and allocation",
          "Weather / catchment information",
          "Pump and intake availability",
          "Energy and pumping costs",
          "Supplier / inter-agency records",
          "Other"
        ]
      },
      {
        key: "wa_q4_supply_restrictions_shortages_source",
        label: "How are supply restrictions, shortages or source disruptions communicated?",
        type: "checkbox",
        options: [
          "Automated alerts and customer notifications",
          "Operations / emergency response workflow",
          "Municipal / authority coordination",
          "Call centre and field team updates",
          "Public website / social channels",
          "Manual notices and phone calls",
          "Other"
        ]
      }
    ]
  },
  {
    number: 5,
    key: "treatment_plant_operations_process_control",
    title: "5. Treatment Plant Operations & Process Control",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "wa_q5_treatment_processes_operated",
        label: "Which treatment processes are operated?",
        type: "checkbox",
        options: [
          "Coagulation / flocculation / sedimentation",
          "Filtration",
          "Disinfection / chlorination / UV / ozone",
          "Membrane filtration / reverse osmosis",
          "Softening / ion exchange",
          "Advanced oxidation / activated carbon",
          "Sludge treatment / dewatering",
          "Other"
        ]
      },
      {
        key: "wa_q5_treatment_operations_require_most",
        label: "Which treatment operations require the most operator attention?",
        type: "checkbox",
        options: [
          "Chemical dosing and adjustment",
          "Filter backwash scheduling",
          "Membrane fouling / cleaning",
          "Disinfection residual management",
          "Process alarm investigation",
          "Sludge handling and disposal",
          "Daily process reporting",
          "Other"
        ]
      },
      {
        key: "wa_q5_process_measurements_monitored_continuously",
        label: "Which process measurements are monitored continuously?",
        type: "checkbox",
        options: [
          "Flow and pressure",
          "pH and conductivity",
          "Turbidity",
          "Residual disinfectant",
          "Dissolved oxygen / ORP",
          "Tank / basin levels",
          "Membrane differential pressure",
          "Other"
        ]
      },
      {
        key: "wa_q5_process_deviations_alarms_handled",
        label: "How are process deviations and alarms handled?",
        type: "radio",
        options: [
          "SCADA alarms with defined response procedures",
          "Operator review and escalation",
          "Automated notification to maintenance / process teams",
          "Shift log and manual handover",
          "Alarm acknowledgement without structured follow-up",
          "Varies by plant",
          "Other"
        ]
      },
      {
        key: "wa_q5_chemical_consumption_dosing_optimised",
        label: "How are chemical consumption and dosing optimised?",
        type: "checkbox",
        options: [
          "Validated process control strategy",
          "Operator adjustments based on lab results",
          "Flow / quality-based dosing automation",
          "Supplier recommendations",
          "Manual calculation / spreadsheet",
          "Not systematically measured",
          "Other"
        ]
      },
      {
        key: "wa_q5_treatment_performance_changes_evaluated",
        label: "How are treatment performance changes evaluated and approved?",
        type: "checkbox",
        options: [
          "Qualified process engineer review",
          "Plant manager / authorised operator approval",
          "Laboratory confirmation",
          "Documented operating procedures and change control",
          "Controlled pilot / trial before adoption",
          "Other"
        ]
      }
    ]
  },
  {
    number: 6,
    key: "distribution_network_leakage_water_loss",
    title: "6. Distribution Network, Leakage & Water Loss",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "wa_q6_distribution_network_components_manage",
        label: "Which distribution network components do you manage?",
        type: "checkbox",
        options: [
          "Transmission mains",
          "Distribution pipelines",
          "Pumping stations",
          "Storage reservoirs / elevated tanks",
          "District metered areas / pressure zones",
          "Service connections and meters",
          "Valves / hydrants / pressure control",
          "Other"
        ]
      },
      {
        key: "wa_q6_leakage_non_revenue_water",
        label: "How are leakage and non-revenue water identified?",
        type: "checkbox",
        options: [
          "District metered area water balances",
          "Acoustic / leak detection surveys",
          "Pressure and flow analytics",
          "Smart meter / consumption anomalies",
          "Customer reports and field inspections",
          "Periodic manual audits",
          "Other"
        ]
      },
      {
        key: "wa_q6_network_issues_occur_most",
        label: "Which network issues occur most frequently?",
        type: "checkbox",
        options: [
          "Pipe bursts and leakage",
          "Low / excessive pressure",
          "Intermittent supply",
          "Unauthorised connections / meter bypass",
          "Meter inaccuracy / ageing",
          "Water quality deterioration in network",
          "Valve / pump operating issues",
          "Other"
        ]
      },
      {
        key: "wa_q6_network_repairs_field_crews",
        label: "How are network repairs and field crews coordinated?",
        type: "checkbox",
        options: [
          "Work order / mobile workforce platform",
          "GIS-linked asset and incident system",
          "Call centre / customer complaint dispatch",
          "Contractor service workflow",
          "Phone / messaging and manual logs",
          "Spreadsheets and paper job cards",
          "Other"
        ]
      },
      {
        key: "wa_q6_pressure_flow_storage_levels",
        label: "How are pressure, flow and storage levels monitored?",
        type: "checkbox",
        options: [
          "Real-time telemetry / SCADA",
          "Smart pressure and flow sensors",
          "Smart meters and district meters",
          "Scheduled field readings",
          "Operator / customer reports",
          "Manual inspection only",
          "Other"
        ]
      },
      {
        key: "wa_q6_information_needed_prioritise_network",
        label: "What information is needed to prioritise network interventions?",
        type: "checkbox",
        options: [
          "Estimated leakage volume and duration",
          "Criticality of affected customers / facilities",
          "Asset age and failure history",
          "Pressure / flow and hydraulic conditions",
          "Repair crew and material availability",
          "Road / access and permit constraints",
          "Other"
        ]
      }
    ]
  },
  {
    number: 7,
    key: "wastewater_reuse_environmental_performance",
    title: "7. Wastewater, Reuse & Environmental Performance",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "wa_q7_wastewater_services_provided",
        label: "Which wastewater services are provided?",
        type: "checkbox",
        options: [
          "Sewer collection networks",
          "Pumping / lift stations",
          "Municipal wastewater treatment",
          "Industrial effluent treatment",
          "Sludge treatment and disposal",
          "Treated wastewater reuse",
          "Septage / faecal sludge management",
          "Other"
        ]
      },
      {
        key: "wa_q7_wastewater_processes_operated",
        label: "Which wastewater processes are operated?",
        type: "checkbox",
        options: [
          "Screening / grit removal",
          "Primary clarification",
          "Activated sludge / biological treatment",
          "Aeration and nutrient removal",
          "Secondary clarification",
          "Disinfection / tertiary treatment",
          "Anaerobic digestion / sludge dewatering",
          "Other"
        ]
      },
      {
        key: "wa_q7_wastewater_measurements_results_tracked",
        label: "Which wastewater measurements and results are tracked?",
        type: "checkbox",
        options: [
          "Influent / effluent flow",
          "BOD / COD",
          "TSS / turbidity",
          "pH and temperature",
          "Dissolved oxygen",
          "Nitrogen / phosphorus",
          "Microbiological indicators",
          "Other"
        ]
      },
      {
        key: "wa_q7_wastewater_operating_problems_most",
        label: "Which wastewater operating problems are most common?",
        type: "checkbox",
        options: [
          "Influent load variability",
          "Industrial discharge / toxic shock",
          "Aeration energy consumption",
          "Biological process instability",
          "Sludge bulking / dewatering",
          "Odour and corrosion",
          "Effluent quality or discharge non-compliance",
          "Other"
        ]
      },
      {
        key: "wa_q7_treated_water_reuse_opportunities",
        label: "How are treated-water reuse opportunities managed?",
        type: "checkbox",
        options: [
          "Industrial reuse contracts",
          "Agricultural / irrigation reuse",
          "Municipal landscaping / non-potable use",
          "Groundwater recharge programmes",
          "Internal plant reuse",
          "Reuse quality and customer monitoring",
          "Not currently pursued",
          "Other"
        ]
      },
      {
        key: "wa_q7_environmental_incidents_compliance_obligations",
        label: "How are environmental incidents and compliance obligations tracked?",
        type: "checkbox",
        options: [
          "Environmental management system",
          "Regulatory reporting platform",
          "Laboratory and sampling records",
          "Incident / corrective-action register",
          "Consultant / contractor reports",
          "Spreadsheets and manual submissions",
          "Other"
        ]
      }
    ]
  },
  {
    number: 8,
    key: "water_quality_laboratory_regulatory_compliance",
    title: "8. Water Quality, Laboratory & Regulatory Compliance",
    defaultDepartment: "Quality, Risk & Compliance",
    description: "",
    questions: [
      {
        key: "wa_q8_water_quality_sampling_activities",
        label: "Which water quality sampling activities are performed?",
        type: "checkbox",
        options: [
          "Raw water sampling",
          "In-process treatment sampling",
          "Treated drinking water sampling",
          "Distribution network sampling",
          "Wastewater influent / effluent sampling",
          "Industrial discharge sampling",
          "Groundwater / source monitoring",
          "Other"
        ]
      },
      {
        key: "wa_q8_samples_collected_tracked",
        label: "How are samples collected and tracked?",
        type: "checkbox",
        options: [
          "LIMS with barcode / chain of custody",
          "Mobile field sampling application",
          "Laboratory-issued sample IDs",
          "Paper forms and registers",
          "Spreadsheets and manual labels",
          "External laboratory workflow",
          "Other"
        ]
      },
      {
        key: "wa_q8_laboratory_activities_create_most",
        label: "Which laboratory activities create the most workload?",
        type: "checkbox",
        options: [
          "Sample scheduling and route planning",
          "Test result entry and validation",
          "Quality control / calibration records",
          "Out-of-specification investigation",
          "Certificate / report preparation",
          "Regulatory submission and evidence collation",
          "External laboratory coordination",
          "Other"
        ]
      },
      {
        key: "wa_q8_abnormal_non_compliant_results",
        label: "How are abnormal or non-compliant results escalated?",
        type: "checkbox",
        options: [
          "Defined threshold alerts and escalation matrix",
          "Laboratory manager / quality team review",
          "Operations and public health notification procedure",
          "Confirmatory sampling and investigation",
          "Corrective action tracking",
          "Manual phone / email notification",
          "Other"
        ]
      },
      {
        key: "wa_q8_compliance_audit_obligations_apply",
        label: "Which compliance and audit obligations apply?",
        type: "checkbox",
        options: [
          "Drinking water quality standards",
          "Wastewater discharge standards",
          "Environmental permits and consent conditions",
          "Industrial effluent / reuse requirements",
          "Public health and safety reporting",
          "Accredited laboratory quality requirements",
          "Local / national regulatory reporting",
          "Other"
        ]
      },
      {
        key: "wa_q8_compliance_reports_evidence_prepared",
        label: "How are compliance reports and evidence prepared?",
        type: "checkbox",
        options: [
          "Automated reporting from validated systems",
          "LIMS / operations data exports",
          "Standard regulatory templates",
          "Manual spreadsheet consolidation",
          "Consultant / external laboratory support",
          "Paper records and manual review",
          "Other"
        ]
      }
    ]
  },
  {
    number: 9,
    key: "asset_reliability_energy_field_maintenance",
    title: "9. Asset Reliability, Energy & Field Maintenance",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "wa_q9_assets_most_critical_service",
        label: "Which assets are most critical to service continuity?",
        type: "checkbox",
        options: [
          "Pumps and motors",
          "Treatment process equipment",
          "Membranes / filters",
          "Pipelines and valves",
          "Electrical systems and backup power",
          "Instrumentation and control systems",
          "Storage tanks / reservoirs",
          "Other"
        ]
      },
      {
        key: "wa_q9_maintenance_planned_recorded",
        label: "How is maintenance planned and recorded?",
        type: "checkbox",
        options: [
          "CMMS with preventive schedules",
          "Condition-based maintenance platform",
          "OEM / contractor maintenance system",
          "Spreadsheets and work order forms",
          "Operator shift logs",
          "Reactive call-outs and manual records",
          "Other"
        ]
      },
      {
        key: "wa_q9_maintenance_problems_create_greatest",
        label: "Which maintenance problems create the greatest cost or downtime?",
        type: "checkbox",
        options: [
          "Unplanned pump / motor failure",
          "Repeated pipe bursts",
          "Instrumentation / sensor faults",
          "Membrane / filter replacement",
          "Spare parts shortages",
          "Contractor response delays",
          "Maintenance backlog and asset ageing",
          "Other"
        ]
      },
      {
        key: "wa_q9_energy_consumption_monitored",
        label: "How is energy consumption monitored?",
        type: "checkbox",
        options: [
          "Plant / asset-level energy meters",
          "SCADA / historian energy data",
          "Utility bills and meter readings",
          "Energy management system",
          "Manual spreadsheet reporting",
          "Not routinely analysed",
          "Other"
        ]
      },
      {
        key: "wa_q9_spare_parts_contractor_services",
        label: "How are spare parts and contractor services managed?",
        type: "checkbox",
        options: [
          "Integrated procurement / inventory system",
          "Critical spares register and reorder levels",
          "Framework / service-level agreements",
          "Contractor portal and work order workflow",
          "Spreadsheets and manual purchasing",
          "Facility-specific records",
          "Other"
        ]
      },
      {
        key: "wa_q9_asset_failure_risks_maintenance",
        label: "How are asset failure risks and maintenance priorities approved?",
        type: "checkbox",
        options: [
          "Risk-based asset criticality model",
          "Reliability / maintenance engineer review",
          "Operations manager approval",
          "Safety and permit-to-work requirements",
          "Documented inspection and maintenance standards",
          "Other"
        ]
      }
    ]
  },
  {
    number: 10,
    key: "customer_service_billing_administration",
    title: "10. Customer Service, Billing & Administration",
    defaultDepartment: "Finance, HR & Administration",
    description: "",
    questions: [
      {
        key: "wa_q10_customer_service_activities_manage",
        label: "Which customer service activities do you manage?",
        type: "checkbox",
        options: [
          "New connections and service requests",
          "Meter reading and consumption enquiries",
          "Billing and payment support",
          "Leakage / outage complaints",
          "Water quality complaints",
          "Service disconnection / reconnection",
          "Industrial customer account management",
          "Other"
        ]
      },
      {
        key: "wa_q10_customer_enquiries_create_most",
        label: "Which customer enquiries create the most workload?",
        type: "checkbox",
        options: [
          "High or unusual bills",
          "Supply interruption / low pressure",
          "Leakage and repair status",
          "Connection / meter applications",
          "Payment and arrears enquiries",
          "Water quality concerns",
          "Tariff / service policy questions",
          "Other"
        ]
      },
      {
        key: "wa_q10_customer_records_communications_managed",
        label: "How are customer records and communications managed?",
        type: "checkbox",
        options: [
          "Customer information / billing platform",
          "CRM and contact centre system",
          "Mobile field service application",
          "Website / self-service portal",
          "Email and messaging channels",
          "Spreadsheets and manual registers",
          "Other"
        ]
      },
      {
        key: "wa_q10_meter_readings_billing_exceptions",
        label: "How are meter readings and billing exceptions handled?",
        type: "checkbox",
        options: [
          "Automated meter reading / AMI",
          "Mobile meter reading application",
          "Manual meter reader uploads",
          "Estimated billing and exception review",
          "Spreadsheet reconciliation",
          "Billing vendor / outsourced process",
          "Other"
        ]
      },
      {
        key: "wa_q10_finance_administrative_tasks_require",
        label: "Which finance and administrative tasks require the most effort?",
        type: "checkbox",
        options: [
          "Billing and payment reconciliation",
          "Arrears and collection follow-up",
          "Procurement and invoice processing",
          "Budget and operating cost reporting",
          "Staff rostering and payroll",
          "Contract and permit document management",
          "Management and regulatory reporting",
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
        key: "wa_q11_current_level_ai_automation",
        label: "What is your current level of AI and automation adoption?",
        type: "radio",
        options: [
          "Mostly manual workflows",
          "Basic rule-based automation",
          "Automation in selected departments",
          "Analytics and reporting automation",
          "AI pilots using approved data",
          "AI integrated into governed workflows",
          "Other"
        ]
      },
      {
        key: "wa_q11_workflows_should_prioritised_initial",
        label: "Which workflows should be prioritised for an initial improvement?",
        type: "checkbox",
        options: [
          "Demand / source-water forecasting",
          "Treatment process and quality reporting",
          "Leakage / non-revenue water analytics",
          "Wastewater process and compliance reporting",
          "Predictive maintenance and energy optimisation",
          "Customer service and billing support",
          "Regulatory evidence and document workflows",
          "Other"
        ]
      },
      {
        key: "wa_q11_ai_operating_model_acceptable",
        label: "What AI operating model is acceptable?",
        type: "checkbox",
        options: [
          "Decision support with operator approval",
          "Read-only analysis of approved operational data",
          "Recommendations reviewed by qualified engineers",
          "Pilot using historical / simulated data first",
          "Secure deployment within approved IT / OT architecture",
          "Different controls by system criticality",
          "Not yet decided",
          "Other"
        ]
      },
      {
        key: "wa_q11_safeguards_essential",
        label: "Which safeguards are essential?",
        type: "checkbox",
        options: [
          "No direct AI control of safety-critical processes",
          "Human approval for process setpoint changes",
          "OT network segregation and cybersecurity review",
          "Validated sensor and laboratory data",
          "Regulatory / engineering sign-off",
          "Audit trails and fail-safe operating procedures",
          "Restricted access to infrastructure-sensitive information",
          "Other"
        ]
      },
      {
        key: "wa_q11_preferred_implementation_timeframe",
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
        key: "wa_q11_budget_range_has_been",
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
        key: "wa_q11_will_sponsor_evaluate_approve",
        label: "Who will sponsor, evaluate and approve an AI / automation initiative?",
        type: "checkbox",
        options: [
          "Managing director / utility leadership",
          "Operations / treatment plant leadership",
          "Engineering / asset management",
          "Water quality / laboratory leadership",
          "IT / OT / cybersecurity",
          "Finance / customer services",
          "Regulatory / environmental compliance",
          "Other"
        ]
      },
      {
        key: "wa_q11_measurable_result_would_like",
        label: "What measurable result would you like within six months?",
        type: "checkbox",
        options: [
          "Reduced water losses",
          "Improved water quality reporting and compliance",
          "Lower energy / chemical consumption",
          "Reduced unplanned downtime",
          "Faster incident and repair response",
          "Improved customer service and collections",
          "Better environmental and asset visibility",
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
        key: "wa_q12_restrictions_dependencies_must_considered",
        label: "Which restrictions or dependencies must be considered?",
        type: "checkbox",
        options: [
          "Drinking water and public health standards",
          "Environmental permits and discharge limits",
          "Utility / critical infrastructure cybersecurity",
          "OT vendor and remote-access restrictions",
          "Customer privacy and billing-data protection",
          "Procurement and public-sector approval rules",
          "Water allocation / source-use permissions",
          "Other"
        ]
      },
      {
        key: "wa_q12_workflow_should_examined_first",
        label: "Which workflow should be examined first in a detailed process review?",
        type: "checkbox",
        options: [
          "Source monitoring-to-supply forecast",
          "Treatment measurements-to-process performance report",
          "District meter readings-to-leakage investigation",
          "Laboratory sample-to-compliance submission",
          "Asset alarm-to-maintenance work order",
          "Customer complaint-to-field resolution",
          "Invoice / meter data-to-billing exception handling",
          "Other"
        ]
      },
      {
        key: "wa_q12_please_describe_important_workflow",
        label: "Please describe any important workflow, regulatory requirement, safety procedure or operational exception not covered above. Do not include infrastructure credentials, sensitive network diagrams or personal customer details.",
        type: "textarea"
      },
      {
        key: "wa_q12_should_validate_process_ownership",
        label: "Who should validate process ownership, data permissions, engineering controls, cybersecurity and regulatory safeguards?",
        type: "textarea"
      },
      {
        key: "wa_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is an authorised, high-level description of our organisation's processes and does not disclose sensitive infrastructure credentials or personal customer information.",
        required: true
      }
    ]
  }
];
