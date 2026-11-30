import type { SectionDefinition } from "./hospital-seed";

/** Shipping Industry - converted from A2000_Shipping_Industry_Discovery_Questions. */
export const SHIPPING_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "sh_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "sh_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "sh_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "sh_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "sh_q1_shipping_cargo_service_model",
        label: "Which shipping or cargo-service model best describes your organisation?",
        type: "radio",
        options: [
          "Shipping line / vessel operator",
          "Freight forwarder / NVOCC",
          "Ship agency / port services",
          "Container / equipment operator",
          "Inland / coastal / barge operator",
          "Terminal / stevedoring services",
          "Other"
        ]
      },
      {
        key: "sh_q1_cargo_types_services_handle",
        label: "Which cargo types and services do you handle?",
        type: "checkbox",
        options: [
          "Full container load (FCL)",
          "Less than container load (LCL)",
          "Bulk / break-bulk cargo",
          "Liquid / specialised cargo",
          "Ro-Ro / project cargo",
          "General cargo / mixed",
          "Other"
        ]
      },
      {
        key: "sh_q1_trade_service_coverage_operate",
        label: "Which trade or service coverage do you operate?",
        type: "checkbox",
        options: [
          "Domestic",
          "Regional / cross-border",
          "International",
          "Port-to-port",
          "Door-to-door",
          "Multimodal",
          "Other"
        ]
      },
      {
        key: "sh_q1_many_vessels_routes_branches",
        label: "How many vessels, routes, branches, depots or operating locations do you manage?",
        type: "radio",
        options: [
          "1",
          "2–5",
          "6–20",
          "21–50",
          "More than 50",
          "Depends on charter / partner capacity",
          "Not sure"
        ]
      },
      {
        key: "sh_q1_main_customers",
        label: "Who are your main customers?",
        type: "checkbox",
        options: [
          "Importers / exporters",
          "Freight forwarders / logistics providers",
          "Manufacturers / traders",
          "Shipping lines / vessel owners",
          "Government / port authorities",
          "Individuals / small businesses",
          "Other"
        ]
      },
      {
        key: "sh_q1_approximately_many_shipments_bookings",
        label: "Approximately how many shipments, bookings or cargo jobs do you handle per month?",
        type: "radio",
        options: [
          "Under 100",
          "100–500",
          "501–2,000",
          "2,001–10,000",
          "More than 10,000",
          "Seasonal / highly variable",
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
        key: "sh_q2_top_three_business_priorities",
        label: "What are your top three business priorities for the next 12 months?",
        type: "rank",
        gridRows: [
          "Increase shipment volume / revenue",
          "Improve vessel / fleet utilisation",
          "Reduce operating and fuel costs",
          "Improve schedule reliability",
          "Reduce documentation and clearance delays",
          "Improve customer visibility and service",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "sh_q2_operational_problem_causes_greatest",
        label: "Which operational problem causes the greatest difficulty today?",
        type: "checkbox",
        options: [
          "Booking and capacity coordination",
          "Documentation errors / delays",
          "Vessel or transport schedule disruption",
          "Port / terminal congestion",
          "Cargo tracking and status visibility",
          "Billing disputes / manual administration",
          "Other"
        ]
      },
      {
        key: "sh_q2_estimated_monthly_financial_impact",
        label: "What is the estimated monthly financial impact of this problem?",
        type: "radio",
        options: [
          "Below ₹25,000",
          "₹25,000–₹1 lakh",
          "₹1–5 lakh",
          "₹5–20 lakh",
          "Above ₹20 lakh",
          "Not measured",
          "Not sure"
        ]
      },
      {
        key: "sh_q2_performance_indicators_regularly_review",
        label: "Which performance indicators do you regularly review?",
        type: "checkbox",
        options: [
          "On-time departure / arrival",
          "Vessel / container utilisation",
          "Booking-to-confirmation time",
          "Cargo dwell / transit time",
          "Documentation / customs clearance time",
          "Cost per shipment / revenue per voyage",
          "Other"
        ]
      },
      {
        key: "sh_q2_three_measurable_improvements_would",
        label: "Which three measurable improvements would matter most within six months?",
        type: "checkbox",
        options: [
          "Fewer delays / better schedule reliability",
          "Higher asset / container utilisation",
          "Faster booking and documentation",
          "Fewer cargo or data errors",
          "Lower fuel / port / operating cost",
          "Faster billing and customer response",
          "Other"
        ],
        maxSelect: 3,
        helpText: "Choose up to three."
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
        key: "sh_q3_systems_currently_used",
        label: "Which systems are currently used?",
        type: "checkbox",
        options: [
          "Transport / shipping management system",
          "Freight forwarding / booking platform",
          "ERP / accounting software",
          "Port / terminal or vessel operations system",
          "Container / equipment tracking system",
          "Spreadsheets / email / messaging",
          "Other"
        ]
      },
      {
        key: "sh_q3_bookings_shipment_milestones_cargo",
        label: "How are bookings, shipment milestones and cargo records maintained?",
        type: "radio",
        options: [
          "Central platform with shared records",
          "Separate systems by branch / service",
          "Customer and carrier portals",
          "System plus spreadsheets",
          "Mostly email / manual records",
          "Varies by shipment type",
          "Other"
        ]
      },
      {
        key: "sh_q3_frequently_shipment_status_information",
        label: "How frequently is shipment status information updated?",
        type: "radio",
        options: [
          "Real time / event-driven",
          "Several times per day",
          "Daily",
          "Only at key milestones",
          "When staff receive updates",
          "Not consistently",
          "Not sure"
        ]
      },
      {
        key: "sh_q3_reliable_complete_shipment_schedule",
        label: "How reliable and complete are shipment, schedule, container and customer records?",
        type: "radio",
        options: [
          "Very reliable and standardised",
          "Mostly reliable with some gaps",
          "Inconsistent across carriers / locations",
          "Significant missing or duplicate data",
          "Mostly manual / unstructured",
          "Not assessed",
          "Not sure"
        ]
      },
      {
        key: "sh_q3_systems_exchange_information_carriers",
        label: "How do your systems exchange information with carriers, ports, customs brokers and customers?",
        type: "checkbox",
        options: [
          "Automated API / EDI integrations",
          "Some partner integrations",
          "Customer / carrier portals",
          "Email attachments and spreadsheets",
          "Manual re-entry between systems",
          "Limited partner data exchange",
          "Other"
        ]
      }
    ]
  },
  {
    number: 4,
    key: "customer_enquiries_bookings_commercial_management",
    title: "4. Customer Enquiries, Bookings & Commercial Management",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "sh_q4_customers_request_rates_schedules",
        label: "How do customers request rates, schedules or shipment bookings?",
        type: "checkbox",
        options: [
          "Customer portal / online platform",
          "Email",
          "Phone",
          "Sales / account managers",
          "EDI / API integration",
          "Messaging / branch counter",
          "Other"
        ]
      },
      {
        key: "sh_q4_rate_enquiries_quotations_prepared",
        label: "How are rate enquiries and quotations prepared?",
        type: "checkbox",
        options: [
          "Central rate management system",
          "Integrated pricing / quoting platform",
          "Carrier and partner rate sheets",
          "Spreadsheets and manual comparison",
          "Staff request rates from partners",
          "Different methods by trade lane",
          "Other"
        ]
      },
      {
        key: "sh_q4_bookings_checked_confirmed_against",
        label: "How are bookings checked and confirmed against available capacity?",
        type: "checkbox",
        options: [
          "Automated capacity validation",
          "Booking platform with approval rules",
          "Operations team checks manually",
          "Carrier / vessel confirmation by email",
          "Partner allocation / allotment",
          "Not consistently checked",
          "Other"
        ]
      },
      {
        key: "sh_q4_commonly_delays_booking_confirmation",
        label: "What commonly delays booking confirmation?",
        type: "checkbox",
        options: [
          "Incomplete cargo / shipment details",
          "Rate or surcharge approval",
          "Space / equipment availability",
          "Carrier or partner response time",
          "Credit / customer approval",
          "Manual data entry / duplicate checks",
          "Other"
        ]
      },
      {
        key: "sh_q4_customer_specific_rates_contracts",
        label: "How are customer-specific rates, contracts, surcharges and validity dates maintained?",
        type: "checkbox",
        options: [
          "Central contract / rate database",
          "ERP / pricing module",
          "Shared spreadsheets",
          "Email and individual files",
          "Account managers maintain records",
          "Not consistently controlled",
          "Other"
        ]
      },
      {
        key: "sh_q4_much_time_spent_preparing",
        label: "How much time is spent preparing quotations, checking rates and following up bookings?",
        type: "radio",
        options: [
          "Under 5 hours per week",
          "5–15 hours",
          "16–30 hours",
          "31–60 hours",
          "More than 60 hours",
          "Not tracked",
          "Not sure"
        ]
      }
    ]
  },
  {
    number: 5,
    key: "cargo_acceptance_documentation_customs_coordination",
    title: "5. Cargo Acceptance, Documentation & Customs Coordination",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "sh_q5_documents_commonly_prepared_checked",
        label: "Which documents are commonly prepared or checked?",
        type: "checkbox",
        options: [
          "Booking confirmations / shipping instructions",
          "Bill of lading / sea waybill",
          "Commercial invoice / packing list",
          "Certificates / permits / declarations",
          "Cargo manifests / loading lists",
          "Delivery orders / release documents",
          "Other"
        ]
      },
      {
        key: "sh_q5_shipment_documents_received_entered",
        label: "How are shipment documents received and entered into your systems?",
        type: "radio",
        options: [
          "Customer portal / structured upload",
          "EDI / system integration",
          "Document extraction software",
          "Email attachments and manual entry",
          "Scanned / paper documents",
          "Combination of methods",
          "Other"
        ]
      },
      {
        key: "sh_q5_document_details_checked_completeness",
        label: "How are document details checked for completeness and consistency?",
        type: "radio",
        options: [
          "Automated validation rules",
          "Document checklist and staff review",
          "Cross-check against booking / invoice data",
          "Manual comparison across documents",
          "Checks performed only before submission",
          "No standardised validation",
          "Other"
        ]
      },
      {
        key: "sh_q5_customs_brokers_authorities_other",
        label: "How are customs brokers, authorities and other clearance partners coordinated?",
        type: "radio",
        options: [
          "Integrated platform / status exchange",
          "Broker portal",
          "Email / phone coordination",
          "Messaging groups",
          "Customer or agent manages process",
          "Varies by country / port",
          "Other"
        ]
      },
      {
        key: "sh_q5_most_common_documentation_clearance",
        label: "What are the most common documentation or clearance problems?",
        type: "checkbox",
        options: [
          "Missing / late documents",
          "Incorrect shipment or consignee details",
          "HS code / classification queries",
          "Permit / certificate gaps",
          "Amendments and re-submissions",
          "Unclear status / partner follow-up",
          "Other"
        ]
      },
      {
        key: "sh_q5_dangerous_goods_temperature_controlled",
        label: "How are dangerous goods, temperature-controlled or other special cargo requirements handled?",
        type: "checkbox",
        options: [
          "Specialised compliance system and trained review",
          "Standard forms and manual checks",
          "Carrier / customer declarations",
          "External specialist / broker review",
          "Requirements vary by cargo and route",
          "Not handled",
          "Other"
        ]
      }
    ]
  },
  {
    number: 6,
    key: "vessel_route_port_capacity_operations",
    title: "6. Vessel, Route, Port & Capacity Operations",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "sh_q6_vessel_schedules_route_plans",
        label: "How are vessel schedules, route plans or transport capacity plans created?",
        type: "radio",
        options: [
          "Fleet / voyage planning system",
          "Central operations team",
          "Carrier / vessel partner schedules",
          "Spreadsheets and manual planning",
          "Charter / spot capacity coordination",
          "Combination of methods",
          "Other"
        ]
      },
      {
        key: "sh_q6_schedule_changes_port_calls",
        label: "How are schedule changes, port calls and operational disruptions communicated?",
        type: "checkbox",
        options: [
          "Automated event alerts / shared platform",
          "Operations control team updates",
          "Carrier / port notifications",
          "Email / phone / messaging",
          "Customer service manually informs clients",
          "Not consistently communicated",
          "Other"
        ]
      },
      {
        key: "sh_q6_factors_most_frequently_affect",
        label: "Which factors most frequently affect schedule reliability?",
        type: "checkbox",
        options: [
          "Weather / sea conditions",
          "Port congestion / berth availability",
          "Vessel or equipment issues",
          "Cargo readiness / documentation",
          "Customs / regulatory clearance",
          "Labour / operational constraints",
          "Other"
        ]
      },
      {
        key: "sh_q6_vessel_container_trailer_other",
        label: "How are vessel, container, trailer or other transport assets allocated?",
        type: "checkbox",
        options: [
          "Optimisation / planning software",
          "Asset availability dashboard",
          "Operations planner judgement",
          "Partner / carrier allocation",
          "Spreadsheets / manual tracking",
          "Not applicable",
          "Other"
        ]
      },
      {
        key: "sh_q6_monitor_asset_utilisation_empty",
        label: "How do you monitor asset utilisation and empty repositioning?",
        type: "checkbox",
        options: [
          "Live utilisation / repositioning dashboard",
          "Periodic operational reports",
          "Manual tracking by operations",
          "Carrier / partner reports",
          "Not measured consistently",
          "Not applicable",
          "Other"
        ]
      },
      {
        key: "sh_q6_operational_information_hardest_obtain",
        label: "Which operational information is hardest to obtain in time?",
        type: "checkbox",
        options: [
          "Vessel / route ETA updates",
          "Port / berth / terminal status",
          "Container / equipment availability",
          "Cargo readiness / loading status",
          "Weather / disruption information",
          "Partner capacity / service updates",
          "Other"
        ]
      }
    ]
  },
  {
    number: 7,
    key: "container_cargo_handling_warehouse_terminal",
    title: "7. Container, Cargo Handling & Warehouse / Terminal Operations",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "sh_q7_cargo_handling_activities_manage",
        label: "Which cargo handling activities do you manage directly?",
        type: "checkbox",
        options: [
          "Container receiving / release",
          "Loading / unloading / stevedoring",
          "Container yard / depot operations",
          "Cargo consolidation / deconsolidation",
          "Warehousing / cross-docking",
          "Survey / weighing / inspection",
          "Other"
        ]
      },
      {
        key: "sh_q7_container_cargo_movements_recorded",
        label: "How are container and cargo movements recorded?",
        type: "checkbox",
        options: [
          "Barcode / RFID / gate system",
          "Terminal operating system",
          "GPS / telematics / IoT",
          "Mobile scanning / handheld devices",
          "Paper records and manual entry",
          "Carrier / partner status feeds",
          "Other"
        ]
      },
      {
        key: "sh_q7_container_condition_seal_damage",
        label: "How are container condition, seal, damage and inspection records captured?",
        type: "checkbox",
        options: [
          "Digital inspection with photos",
          "Mobile forms / checklists",
          "Surveyor reports",
          "Paper forms",
          "Email / messaging",
          "Only when a claim arises",
          "Other"
        ]
      },
      {
        key: "sh_q7_yard_warehouse_handling_resources",
        label: "How are yard, warehouse or handling resources scheduled?",
        type: "checkbox",
        options: [
          "Terminal / warehouse planning system",
          "Equipment and labour allocation software",
          "Supervisor planning",
          "Daily spreadsheets",
          "Partner-managed operations",
          "Not applicable",
          "Other"
        ]
      },
      {
        key: "sh_q7_causes_most_delays_errors",
        label: "What causes the most delays or errors during cargo handling?",
        type: "checkbox",
        options: [
          "Incorrect cargo / container information",
          "Equipment or labour unavailability",
          "Yard congestion / poor allocation",
          "Loading / unloading coordination",
          "Damage / discrepancy reporting",
          "Gate, weighbridge or release delays",
          "Other"
        ]
      },
      {
        key: "sh_q7_cargo_shortages_damage_demurrage",
        label: "How are cargo shortages, damage, demurrage, detention or storage exceptions identified and followed up?",
        type: "checkbox",
        options: [
          "Automated exception alerts and case tracking",
          "System reports and operations review",
          "Customer / carrier notifications",
          "Manual logs and spreadsheets",
          "Only after invoice or claim",
          "Not consistently monitored",
          "Other"
        ]
      }
    ]
  },
  {
    number: 8,
    key: "shipment_tracking_exceptions_customer_communication",
    title: "8. Shipment Tracking, Exceptions & Customer Communication",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "sh_q8_customers_currently_track_their",
        label: "How can customers currently track their shipments?",
        type: "checkbox",
        options: [
          "Customer portal with milestone visibility",
          "Mobile app / tracking page",
          "Automated email / SMS updates",
          "Customer service enquiry",
          "Carrier / third-party tracking links",
          "Manual updates from operations",
          "Other"
        ]
      },
      {
        key: "sh_q8_milestone_updates_received_consolidated",
        label: "How are milestone updates received and consolidated?",
        type: "radio",
        options: [
          "Automated carrier / port data feeds",
          "EDI / API integrations",
          "Partner portals",
          "Email notifications",
          "Manual calls and messages",
          "Combination of methods",
          "Other"
        ]
      },
      {
        key: "sh_q8_delayed_missing_unusual_shipment",
        label: "How are delayed, missing or unusual shipment events identified?",
        type: "radio",
        options: [
          "Automated exception rules / alerts",
          "Control tower / operations dashboard",
          "Daily status reports",
          "Customer or partner reports",
          "Staff manually check tracking sites",
          "No formal exception process",
          "Other"
        ]
      },
      {
        key: "sh_q8_customers_informed_when_eta",
        label: "How are customers informed when an ETA or schedule changes?",
        type: "radio",
        options: [
          "Automated proactive notifications",
          "Account manager contacts customer",
          "Customer service sends manual updates",
          "Portal status updates only",
          "Only when customer asks",
          "No consistent communication",
          "Other"
        ]
      },
      {
        key: "sh_q8_customer_service_enquiries_most",
        label: "Which customer service enquiries are most frequent?",
        type: "checkbox",
        options: [
          "Shipment location / ETA",
          "Booking and schedule confirmation",
          "Document corrections / release",
          "Charges, surcharges and invoices",
          "Cargo damage / shortage",
          "Customs / port delay status",
          "Other"
        ]
      }
    ]
  },
  {
    number: 9,
    key: "delivery_claims_billing_partner_performance",
    title: "9. Delivery, Claims, Billing & Partner Performance",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "sh_q9_final_cargo_delivery_shipment",
        label: "How is final cargo delivery or shipment completion confirmed?",
        type: "checkbox",
        options: [
          "Digital proof of delivery",
          "Customer / consignee portal confirmation",
          "Signed delivery note",
          "Carrier / agent status feed",
          "Email / phone confirmation",
          "Paper records entered later",
          "Other"
        ]
      },
      {
        key: "sh_q9_claims_damage_loss_delay",
        label: "How are claims for damage, loss, delay or service failure handled?",
        type: "radio",
        options: [
          "Central claims management workflow",
          "Insurance / surveyor portal",
          "Email and document folders",
          "Spreadsheets and manual follow-up",
          "Handled by account / operations staff",
          "No standardised process",
          "Other"
        ]
      },
      {
        key: "sh_q9_freight_charges_accessorials_demurrage",
        label: "How are freight charges, accessorials, demurrage and detention calculated and checked?",
        type: "radio",
        options: [
          "Automated tariff / rating engine",
          "Integrated shipment billing system",
          "Approved rate tables",
          "Spreadsheets and manual calculation",
          "Partner invoices checked manually",
          "Varies by trade lane / contract",
          "Other"
        ]
      },
      {
        key: "sh_q9_carrier_port_agent_subcontractor",
        label: "How are carrier, port, agent and subcontractor invoices reconciled against shipments?",
        type: "checkbox",
        options: [
          "Automated matching and exception workflow",
          "ERP / accounting integration",
          "Shipment-level manual checks",
          "Spreadsheets",
          "Sample-based review",
          "Not consistently reconciled",
          "Other"
        ]
      },
      {
        key: "sh_q9_measure_partner_carrier_performance",
        label: "How do you measure partner and carrier performance?",
        type: "checkbox",
        options: [
          "On-time schedule / milestone performance",
          "Capacity fulfilment / booking acceptance",
          "Damage / claim frequency",
          "Documentation accuracy",
          "Cost and invoice accuracy",
          "Formal scorecards / periodic reviews",
          "Other"
        ]
      },
      {
        key: "sh_q9_finance_commercial_measures_monitor",
        label: "Which finance and commercial measures do you monitor?",
        type: "checkbox",
        options: [
          "Revenue / margin per shipment",
          "Cost per container / cargo unit",
          "Demurrage / detention cost",
          "Unbilled shipments / billing cycle time",
          "Receivables / overdue balances",
          "Profitability by customer / trade lane",
          "Other"
        ]
      }
    ]
  },
  {
    number: 10,
    key: "finance_hr_safety_administration",
    title: "10. Finance, HR, Safety & Administration",
    defaultDepartment: "Finance, HR & Administration",
    description: "",
    questions: [
      {
        key: "sh_q10_finance_activities_require_most",
        label: "Which finance activities require the most manual effort?",
        type: "checkbox",
        options: [
          "Customer invoicing / debit-credit notes",
          "Supplier invoice entry / matching",
          "Payment and bank reconciliation",
          "Shipment costing / margin reporting",
          "Collections and credit control",
          "Month-end reporting",
          "Other"
        ]
      },
      {
        key: "sh_q10_customer_credit_limits_overdue",
        label: "How are customer credit limits and overdue balances monitored?",
        type: "checkbox",
        options: [
          "Automated credit checks and alerts",
          "ERP / accounting reports",
          "Finance team follow-up",
          "Sales / account manager follow-up",
          "Manual spreadsheets",
          "Not consistently monitored",
          "Other"
        ]
      },
      {
        key: "sh_q10_employee_attendance_payroll_training",
        label: "How are employee attendance, payroll, training and competency records maintained?",
        type: "checkbox",
        options: [
          "Integrated HR / learning system",
          "Separate HR / payroll software",
          "Biometric plus spreadsheets",
          "Manual registers / files",
          "Outsourced provider",
          "Other"
        ]
      },
      {
        key: "sh_q10_safety_incidents_near_misses",
        label: "How are safety incidents, near misses and operational inspections recorded?",
        type: "checkbox",
        options: [
          "Digital safety / incident management system",
          "Mobile forms and checklists",
          "Supervisor reports",
          "Paper forms / registers",
          "Only serious incidents recorded",
          "Not applicable",
          "Other"
        ]
      },
      {
        key: "sh_q10_administrative_tasks_involve_repeated",
        label: "Which administrative tasks involve repeated data entry or document handling?",
        type: "checkbox",
        options: [
          "Booking and shipping documents",
          "Customer / carrier onboarding",
          "Invoices and payment records",
          "Crew / staff and training records",
          "Safety / compliance records",
          "Management and operational reports",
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
        key: "sh_q11_has_organisation_already_tested",
        label: "Has your organisation already tested or implemented AI or automation?",
        type: "radio",
        options: [
          "In regular use",
          "Pilot / proof of concept",
          "Exploring options",
          "No, but interested",
          "No current plans",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "sh_q11_work_areas_should_assessed",
        label: "Which work areas should be assessed first for AI / automation opportunities?",
        type: "checkbox",
        options: [
          "Rates, enquiries and booking workflows",
          "Document extraction and validation",
          "Schedule, capacity and asset planning",
          "Cargo tracking and exception management",
          "Customer communication and claims",
          "Billing, reconciliation and reporting",
          "Other"
        ]
      },
      {
        key: "sh_q11_level_human_review_should",
        label: "What level of human review should apply to AI-generated outputs or actions?",
        type: "radio",
        options: [
          "AI prepares suggestions; staff approve all actions",
          "Routine low-risk updates may be automated with monitoring",
          "Human approval for rates, bookings and financial changes",
          "Human approval for customs / cargo compliance decisions",
          "Human approval for safety-critical operations",
          "To be determined",
          "Other"
        ]
      },
      {
        key: "sh_q11_expected_timeframe_starting_suitable",
        label: "What is your expected timeframe for starting a suitable project?",
        type: "radio",
        options: [
          "Within 1 month",
          "1–3 months",
          "3–6 months",
          "6–12 months",
          "More than 12 months",
          "Exploratory only",
          "Not sure"
        ]
      },
      {
        key: "sh_q11_budget_range_could_considered",
        label: "What budget range could be considered for an initial project?",
        type: "radio",
        options: [
          "Below ₹50,000",
          "₹50,000–₹2 lakh",
          "₹2–5 lakh",
          "₹5–15 lakh",
          "₹15–50 lakh",
          "Above ₹50 lakh",
          "To be determined"
        ]
      },
      {
        key: "sh_q11_would_evaluate_approve_own",
        label: "Who would evaluate, approve and own an AI / automation project?",
        type: "checkbox",
        options: [
          "Business owner / leadership",
          "Shipping / operations head",
          "Commercial / customer service head",
          "Finance head",
          "IT / digital team",
          "Joint cross-functional team",
          "Other"
        ]
      },
      {
        key: "sh_q11_would_successful_six_month",
        label: "What would a successful six-month outcome look like? Please include measurable targets where possible.",
        type: "checkbox",
        options: [
          "Faster booking and documentation",
          "Improved schedule / ETA reliability",
          "Higher vessel / container utilisation",
          "Lower demurrage, detention or operating costs",
          "Fewer errors and faster invoice processing",
          "Better customer visibility and satisfaction",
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
        key: "sh_q12_trade_lanes_cargo_types",
        label: "Which trade lanes, cargo types, locations, services or operating teams should be included in an initial assessment?",
        type: "textarea"
      },
      {
        key: "sh_q12_there_customs_port_carrier",
        label: "Are there any customs, port, carrier, customer-contract, data-sharing or security restrictions we should understand at a high level?",
        type: "textarea"
      },
      {
        key: "sh_q12_please_describe_important_process",
        label: "Please describe an important process not covered above, including who performs it, how often it occurs and where delays arise.",
        type: "textarea"
      },
      {
        key: "sh_q12_should_participate_follow_up",
        label: "Who should participate in a follow-up operational walkthrough?",
        type: "textarea"
      },
      {
        key: "sh_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is accurate to the best of my knowledge and may be used by A2000 to prepare the AI Enablement discovery assessment.",
        required: true
      }
    ]
  }
];
