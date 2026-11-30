import type { SectionDefinition } from "./hospital-seed";

/** Transportation Industry - converted from A2000_Transportation_Industry_Discovery_Questions. */
export const TRANSPORTATION_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "tr_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "tr_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "tr_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "tr_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "tr_q1_transportation_activities_describe_organisation",
        label: "Which transportation activities describe your organisation?",
        type: "checkbox",
        options: [
          "Passenger road transport",
          "Bus / coach / school transport",
          "Taxi, ride-hailing or on-demand mobility",
          "Rail / metro / tram operations",
          "Fleet management / vehicle leasing",
          "Transport infrastructure / terminal operations",
          "Specialised, accessible or community transport",
          "Other"
        ]
      },
      {
        key: "tr_q1_customer_groups_primarily_serve",
        label: "Which customer groups do you primarily serve?",
        type: "checkbox",
        options: [
          "Individual passengers / commuters",
          "Corporate and employee transport",
          "Schools / universities",
          "Government / public sector",
          "Tourism and charter customers",
          "Other transport operators / business clients",
          "Freight or commercial customers",
          "Other"
        ]
      },
      {
        key: "tr_q1_main_operating_revenue_model",
        label: "What is your main operating and revenue model?",
        type: "radio",
        options: [
          "Scheduled routes and fares",
          "On-demand trips / metered fares",
          "Contracts / service-level agreements",
          "Subscription / pass / membership",
          "Leasing / fleet management fees",
          "Public service or government-funded contracts",
          "Combination of models",
          "Other"
        ]
      },
      {
        key: "tr_q1_approximate_size_active_fleet",
        label: "What is the approximate size of your active fleet?",
        type: "radio",
        options: [
          "1–10 vehicles",
          "11–50",
          "51–200",
          "201–500",
          "501–2,000",
          "More than 2,000",
          "Asset-light / partner-owned fleet",
          "Other"
        ]
      },
      {
        key: "tr_q1_large_workforce_driver_contractor",
        label: "How large is your workforce and driver / contractor network?",
        type: "radio",
        options: [
          "1–25",
          "26–100",
          "101–500",
          "501–2,000",
          "2,001–10,000",
          "More than 10,000",
          "Primarily outsourced / partner network",
          "Other"
        ]
      },
      {
        key: "tr_q1_geographic_area_serve",
        label: "What geographic area do you serve?",
        type: "radio",
        options: [
          "Single town / city",
          "Multiple cities / districts",
          "State / regional network",
          "National operations",
          "Cross-border / international",
          "Urban and rural mixed network",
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
        key: "tr_q2_top_three_business_priorities",
        label: "What are your top three business priorities for the next 6–12 months?",
        type: "rank",
        gridRows: [
          "Increase passenger / customer volumes",
          "Improve punctuality and service reliability",
          "Reduce fuel, energy and operating costs",
          "Improve fleet utilisation",
          "Reduce breakdowns and vehicle downtime",
          "Improve safety and customer experience",
          "Expand routes, coverage or service capacity",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "tr_q2_largest_operational_challenge_affecting",
        label: "What is the largest operational challenge affecting performance?",
        type: "radio",
        options: [
          "Unreliable schedules / delays",
          "Vehicle breakdowns and maintenance",
          "Driver availability / scheduling",
          "Low vehicle utilisation or empty capacity",
          "Fuel / energy cost and consumption",
          "Traffic, route disruption or poor demand visibility",
          "Customer complaints, refunds or missed services",
          "Other"
        ]
      },
      {
        key: "tr_q2_estimated_financial_impact_this",
        label: "What is the estimated financial impact of this challenge?",
        type: "radio",
        options: [
          "Less than ₹50,000 per month",
          "₹50,000–₹2 lakh per month",
          "₹2–₹5 lakh per month",
          "₹5–₹15 lakh per month",
          "More than ₹15 lakh per month",
          "Measured through delay, downtime or lost trips",
          "Not yet quantified",
          "Other"
        ]
      },
      {
        key: "tr_q2_performance_indicators_most_important",
        label: "Which performance indicators are most important to leadership?",
        type: "checkbox",
        options: [
          "On-time departure / arrival",
          "Trips completed / cancelled",
          "Fleet utilisation and availability",
          "Cost per kilometre / passenger / trip",
          "Fuel or energy consumption",
          "Accidents, incidents and safety events",
          "Customer satisfaction / complaints",
          "Other"
        ]
      },
      {
        key: "tr_q2_measurable_improvement_would_meaningful",
        label: "What measurable improvement would be meaningful within six months?",
        type: "checkbox",
        options: [
          "5–10%",
          "11–20%",
          "21–30%",
          "31–40%",
          "More than 40%",
          "Meet a specific punctuality / safety / cost target",
          "Not yet defined",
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
        key: "tr_q3_core_systems_used_daily",
        label: "Which core systems are used in daily operations?",
        type: "checkbox",
        options: [
          "Transport / fleet management system",
          "Route planning and scheduling software",
          "GPS / telematics platform",
          "Maintenance / workshop management",
          "Ticketing, booking and fare collection",
          "ERP / accounting / procurement",
          "CRM / customer support / dispatch",
          "Other"
        ]
      },
      {
        key: "tr_q3_data_sources_available",
        label: "Which data sources are available?",
        type: "checkbox",
        options: [
          "GPS location and trip history",
          "Vehicle diagnostics / telematics",
          "Fuel / energy and charging records",
          "Driver duty, attendance and shift records",
          "Bookings, ticketing and passenger counts",
          "Maintenance, repair and inspection history",
          "Traffic, weather and road condition data",
          "Other"
        ]
      },
      {
        key: "tr_q3_systems_connected",
        label: "How are systems connected?",
        type: "radio",
        options: [
          "Integrated platform with shared data",
          "APIs connecting key systems",
          "Some integrations with manual handoffs",
          "Separate systems by department / location",
          "Spreadsheets and manual data entry",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "tr_q3_reliable_timely_operational_data",
        label: "How reliable and timely is your operational data?",
        type: "radio",
        options: [
          "Near real-time and quality-controlled",
          "Mostly reliable with occasional gaps",
          "Delayed / periodic updates",
          "Different formats or inconsistent identifiers",
          "Incomplete, duplicated or inaccurate",
          "Not measured",
          "Other"
        ]
      },
      {
        key: "tr_q3_vehicles_trips_drivers_customers",
        label: "How are vehicles, trips, drivers and customers uniquely identified across systems?",
        type: "radio",
        options: [
          "Consistent master records / identifiers",
          "Integrated fleet or transport platform",
          "Partly standardised across systems",
          "Manual matching / spreadsheets",
          "Records differ by depot or partner",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "tr_q3_access_privacy_retention_managed",
        label: "How are access, privacy and retention managed for location and passenger data?",
        type: "radio",
        options: [
          "Central role-based access and retention rules",
          "Permissions controlled within each platform",
          "Manual approvals by data owners",
          "Broad access in some teams",
          "Varies by vendor / location",
          "Not sure",
          "Other"
        ]
      }
    ]
  },
  {
    number: 4,
    key: "demand_forecasting_routes_service_planning",
    title: "4. Demand Forecasting, Routes & Service Planning",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "tr_q4_passenger_trip_demand_forecast",
        label: "How is passenger or trip demand forecast?",
        type: "checkbox",
        options: [
          "Historical bookings / ticket sales",
          "Passenger counts and occupancy trends",
          "Seasonality, events and calendar patterns",
          "Customer contracts / scheduled demand",
          "Manual planner estimates",
          "Demand forecasting tools",
          "Other"
        ]
      },
      {
        key: "tr_q4_routes_timetables_service_frequencies",
        label: "How are routes, timetables and service frequencies designed?",
        type: "checkbox",
        options: [
          "Route optimisation / planning software",
          "GIS and network modelling",
          "Historical performance and passenger demand",
          "Regulatory / contractual requirements",
          "Operations team experience",
          "Manual spreadsheets and maps",
          "Other"
        ]
      },
      {
        key: "tr_q4_factors_make_route_schedule",
        label: "Which factors make route and schedule planning difficult?",
        type: "checkbox",
        options: [
          "Traffic and congestion variability",
          "Changing passenger demand",
          "Road closures / construction / weather",
          "Vehicle and driver availability",
          "Interchange / terminal capacity",
          "Service coverage and accessibility requirements",
          "Other"
        ]
      },
      {
        key: "tr_q4_route_timetable_changes_evaluated",
        label: "How are route or timetable changes evaluated before implementation?",
        type: "checkbox",
        options: [
          "Scenario modelling and simulation",
          "Pilot / trial operation",
          "Cost and demand analysis",
          "Safety / regulatory review",
          "Operations team assessment",
          "Changes made reactively",
          "Other"
        ]
      },
      {
        key: "tr_q4_often_routes_stops_schedules",
        label: "How often are routes, stops or schedules adjusted?",
        type: "radio",
        options: [
          "Less than quarterly",
          "Quarterly",
          "Monthly",
          "Weekly",
          "Daily / dynamically",
          "Mainly during disruptions",
          "Other"
        ]
      },
      {
        key: "tr_q4_delays_missed_trips_service",
        label: "How are delays, missed trips and service gaps analysed?",
        type: "checkbox",
        options: [
          "Automated performance dashboards",
          "GPS and schedule comparison",
          "Customer complaints / feedback",
          "Periodic manual reports",
          "Ad hoc review by operations",
          "Not analysed consistently",
          "Other"
        ]
      }
    ]
  },
  {
    number: 5,
    key: "dispatch_trip_execution_passenger_operations",
    title: "5. Dispatch, Trip Execution & Passenger Operations",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "tr_q5_vehicles_assigned_trips_service",
        label: "How are vehicles assigned to trips or service requests?",
        type: "checkbox",
        options: [
          "Automated dispatch and allocation",
          "Rules based on location, capacity and availability",
          "Dispatcher assigns manually",
          "Driver / partner accepts jobs",
          "Pre-assigned route and shift rosters",
          "Different methods by service type",
          "Other"
        ]
      },
      {
        key: "tr_q5_live_trips_monitored",
        label: "How are live trips monitored?",
        type: "checkbox",
        options: [
          "Central operations control centre",
          "GPS / telematics dashboards",
          "Driver mobile application",
          "Customer tracking / notifications",
          "Partner or subcontractor portals",
          "Phone-based updates",
          "Other"
        ]
      },
      {
        key: "tr_q5_causes_most_trip_disruption",
        label: "What causes the most trip disruption?",
        type: "checkbox",
        options: [
          "Traffic and road incidents",
          "Vehicle faults / unavailability",
          "Driver absence or late reporting",
          "Passenger no-shows / demand changes",
          "Weather or external emergencies",
          "Terminal, station or depot congestion",
          "Other"
        ]
      },
      {
        key: "tr_q5_disruptions_handled_communicated",
        label: "How are disruptions handled and communicated?",
        type: "radio",
        options: [
          "Automated alerts and re-routing workflow",
          "Control-room coordination",
          "Driver / dispatcher phone communication",
          "Passenger app / SMS notifications",
          "Manual updates through customer support",
          "No standard process",
          "Other"
        ]
      },
      {
        key: "tr_q5_passenger_boarding_occupancy_capacity",
        label: "How are passenger boarding, occupancy and capacity recorded?",
        type: "checkbox",
        options: [
          "Automated ticketing / passenger counters",
          "Electronic manifests / reservations",
          "Driver or conductor records",
          "Manual counts / paper registers",
          "Partner reports",
          "Not captured consistently",
          "Other"
        ]
      },
      {
        key: "tr_q5_accessibility_special_assistance_priority",
        label: "How are accessibility, special assistance and priority travel requests coordinated?",
        type: "checkbox",
        options: [
          "Booking system with service flags",
          "Dedicated assistance team / dispatch workflow",
          "Driver instructions and manual coordination",
          "Customer support records",
          "Not consistently recorded",
          "Other"
        ]
      }
    ]
  },
  {
    number: 6,
    key: "fleet_maintenance_asset_management",
    title: "6. Fleet, Maintenance & Asset Management",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "tr_q6_vehicle_inspections_preventive_maintenance",
        label: "How are vehicle inspections and preventive maintenance scheduled?",
        type: "checkbox",
        options: [
          "Usage / mileage-based schedules",
          "Time-based maintenance plans",
          "Telematics / condition-based alerts",
          "Manufacturer / warranty requirements",
          "Workshop supervisor planning",
          "Mostly reactive maintenance",
          "Other"
        ]
      },
      {
        key: "tr_q6_fleet_maintenance_issues_occur",
        label: "Which fleet maintenance issues occur most often?",
        type: "checkbox",
        options: [
          "Engine / drivetrain faults",
          "Tyres, brakes and suspension",
          "Electrical / electronic systems",
          "Battery / charging / fuel systems",
          "Accident damage",
          "Parts shortages or workshop delays",
          "Other"
        ]
      },
      {
        key: "tr_q6_maintenance_jobs_workshop_capacity",
        label: "How are maintenance jobs and workshop capacity managed?",
        type: "checkbox",
        options: [
          "Fleet maintenance management system",
          "Digital work orders and technician allocation",
          "Workshop scheduling software",
          "Spreadsheets / paper job cards",
          "External service provider coordination",
          "Other"
        ]
      },
      {
        key: "tr_q6_spare_parts_tyres_consumables",
        label: "How are spare parts, tyres and consumables managed?",
        type: "checkbox",
        options: [
          "Integrated inventory and reorder controls",
          "Depot-level stock systems",
          "Supplier-managed replenishment",
          "Manual stock counts / spreadsheets",
          "Parts purchased when faults occur",
          "Other"
        ]
      },
      {
        key: "tr_q6_vehicle_condition_downtime_lifecycle",
        label: "How are vehicle condition, downtime and lifecycle costs reviewed?",
        type: "checkbox",
        options: [
          "Fleet dashboards and cost-per-km analysis",
          "Telematics and maintenance history",
          "Periodic vehicle inspections",
          "Finance / workshop reports",
          "Manual review by fleet managers",
          "Not measured consistently",
          "Other"
        ]
      },
      {
        key: "tr_q6_vehicle_cleaning_charging_refuelling",
        label: "How are vehicle cleaning, charging / refuelling and depot readiness coordinated?",
        type: "checkbox",
        options: [
          "Automated depot / fleet workflow",
          "Scheduled shift and turnaround plans",
          "Charging / fuel management platform",
          "Manual checklists and supervisor allocation",
          "Third-party service coordination",
          "Other"
        ]
      }
    ]
  },
  {
    number: 7,
    key: "drivers_workforce_safety",
    title: "7. Drivers, Workforce & Safety",
    defaultDepartment: "Quality, Risk & Compliance",
    description: "",
    questions: [
      {
        key: "tr_q7_driver_shifts_rosters_duty",
        label: "How are driver shifts, rosters and duty limits managed?",
        type: "checkbox",
        options: [
          "Workforce / rostering software",
          "Integrated transport scheduling",
          "Manual roster and spreadsheet",
          "Depot supervisor allocation",
          "Contractor / partner scheduling",
          "Other"
        ]
      },
      {
        key: "tr_q7_driver_workforce_issues_create",
        label: "Which driver and workforce issues create the most operational pressure?",
        type: "checkbox",
        options: [
          "Absence / last-minute unavailability",
          "Overtime and shift coverage",
          "Licence / certification expiry",
          "Training and competency gaps",
          "High turnover / recruitment",
          "Fatigue and working-time compliance",
          "Other"
        ]
      },
      {
        key: "tr_q7_driver_performance_service_quality",
        label: "How are driver performance and service quality assessed?",
        type: "radio",
        options: [
          "Safety and telematics scorecards",
          "Punctuality / trip completion metrics",
          "Customer feedback and complaints",
          "Incident and compliance records",
          "Supervisor observation",
          "No consistent measurement",
          "Other"
        ]
      },
      {
        key: "tr_q7_safety_incidents_near_misses",
        label: "How are safety incidents, near misses and vehicle damage reported?",
        type: "checkbox",
        options: [
          "Digital incident management system",
          "Driver mobile reporting",
          "Control-room / supervisor escalation",
          "Paper forms and manual registers",
          "Insurance / third-party reporting",
          "Other"
        ]
      },
      {
        key: "tr_q7_driver_training_licences_permits",
        label: "How are driver training, licences, permits and medical / fitness checks tracked?",
        type: "checkbox",
        options: [
          "Central compliance / HR platform",
          "Automated expiry alerts",
          "Depot-level records",
          "Contractor compliance portal",
          "Spreadsheets / paper files",
          "Other"
        ]
      },
      {
        key: "tr_q7_fatigue_speeding_unsafe_driving",
        label: "How are fatigue, speeding and unsafe driving risks monitored?",
        type: "checkbox",
        options: [
          "Telematics alerts and defined escalation",
          "In-cab monitoring / driver assistance systems",
          "Periodic driving behaviour reports",
          "Supervisor review after incidents",
          "Manual / limited monitoring",
          "Other"
        ]
      }
    ]
  },
  {
    number: 8,
    key: "customer_experience_ticketing_revenue",
    title: "8. Customer Experience, Ticketing & Revenue",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "tr_q8_customers_book_pay_access",
        label: "How do customers book, pay for or access your services?",
        type: "checkbox",
        options: [
          "Website / mobile app",
          "Ticket counter / retail agent",
          "Contact centre",
          "Corporate / institutional booking",
          "Third-party marketplace / aggregator",
          "On-board purchase",
          "Other"
        ]
      },
      {
        key: "tr_q8_payment_fare_models_use",
        label: "Which payment and fare models do you use?",
        type: "checkbox",
        options: [
          "Fixed route / zone fares",
          "Distance / time-based fares",
          "Subscriptions / passes",
          "Prepaid wallet / stored value",
          "Contract / account billing",
          "Dynamic / demand-based pricing",
          "Combination of models",
          "Other"
        ]
      },
      {
        key: "tr_q8_customer_requests_complaints_occur",
        label: "Which customer requests or complaints occur most frequently?",
        type: "checkbox",
        options: [
          "Delay / cancellation / missed connection",
          "Booking, ticket or payment issue",
          "Refund / cancellation request",
          "Lost property / passenger assistance",
          "Driver behaviour / safety concern",
          "Vehicle cleanliness / comfort",
          "Other"
        ]
      },
      {
        key: "tr_q8_complaints_refunds_service_recovery",
        label: "How are complaints, refunds and service recovery handled?",
        type: "checkbox",
        options: [
          "CRM / case management workflow",
          "Ticketing / booking system",
          "Call centre and manual escalation",
          "Email / messaging and spreadsheets",
          "Partner / aggregator process",
          "Other"
        ]
      },
      {
        key: "tr_q8_fare_revenue_ticket_sales",
        label: "How are fare revenue, ticket sales and payment settlements reconciled?",
        type: "checkbox",
        options: [
          "Automated ticketing-to-finance reconciliation",
          "Payment gateway / bank settlement reports",
          "Agent / partner settlement platform",
          "Manual spreadsheet reconciliation",
          "Periodic sample checks",
          "Not formalised",
          "Other"
        ]
      },
      {
        key: "tr_q8_customer_satisfaction_repeat_usage",
        label: "How is customer satisfaction and repeat usage measured?",
        type: "checkbox",
        options: [
          "Post-trip surveys / ratings",
          "Complaint and resolution trends",
          "Repeat booking / retention analysis",
          "App / website engagement",
          "Corporate account reviews",
          "Not measured consistently",
          "Other"
        ]
      }
    ]
  },
  {
    number: 9,
    key: "depots_terminals_partners_service_contracts",
    title: "9. Depots, Terminals, Partners & Service Contracts",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "tr_q9_facilities_operating_locations_manage",
        label: "Which facilities and operating locations do you manage?",
        type: "checkbox",
        options: [
          "Vehicle depots / garages",
          "Bus terminals / stations",
          "Passenger pickup / drop-off hubs",
          "Charging / refuelling facilities",
          "Control centres",
          "Third-party interchange / partner facilities",
          "Other"
        ]
      },
      {
        key: "tr_q9_terminal_bay_parking_vehicle",
        label: "How are terminal, bay, parking and vehicle turnaround activities coordinated?",
        type: "checkbox",
        options: [
          "Terminal / depot management system",
          "Slot and bay allocation tools",
          "Control-room scheduling",
          "Manual boards / radio / phone",
          "Spreadsheets and paper registers",
          "Other"
        ]
      },
      {
        key: "tr_q9_third_parties_important_service",
        label: "Which third parties are important to service delivery?",
        type: "checkbox",
        options: [
          "Vehicle maintenance providers",
          "Fuel / energy suppliers",
          "Ticketing / payment providers",
          "Subcontracted operators / drivers",
          "Technology / telematics vendors",
          "Road, terminal or infrastructure authorities",
          "Other"
        ]
      },
      {
        key: "tr_q9_service_contracts_partner_performance",
        label: "How are service contracts and partner performance monitored?",
        type: "checkbox",
        options: [
          "SLA dashboards and scorecards",
          "Automated trip / service reporting",
          "Monthly partner review",
          "Manual invoice and performance checks",
          "Contract owner follow-up",
          "Other"
        ]
      },
      {
        key: "tr_q9_partner_coordination_activities_consume",
        label: "Which partner coordination activities consume the most time?",
        type: "checkbox",
        options: [
          "Trip allocation and status updates",
          "Vehicle / driver availability confirmation",
          "Incident ownership and escalation",
          "Invoice and trip reconciliation",
          "Maintenance / parts coordination",
          "Compliance evidence and contract reporting",
          "Other"
        ]
      }
    ]
  },
  {
    number: 10,
    key: "finance_procurement_administration",
    title: "10. Finance, Procurement & Administration",
    defaultDepartment: "Finance, HR & Administration",
    description: "",
    questions: [
      {
        key: "tr_q10_finance_activities_require_most",
        label: "Which finance activities require the most manual effort?",
        type: "checkbox",
        options: [
          "Fuel / energy expense verification",
          "Trip, route and vehicle profitability",
          "Driver / contractor payments",
          "Fare, ticket and payment reconciliation",
          "Maintenance and repair cost allocation",
          "Insurance, claims and accident costs",
          "Other"
        ]
      },
      {
        key: "tr_q10_operating_costs_budgets_analysed",
        label: "How are operating costs and budgets analysed?",
        type: "checkbox",
        options: [
          "ERP / finance dashboards",
          "Cost per trip / kilometre / passenger",
          "Depot / route profitability reports",
          "Budget versus actual spreadsheets",
          "Periodic management review",
          "Not analysed at operational level",
          "Other"
        ]
      },
      {
        key: "tr_q10_vehicle_purchases_leasing_replacement",
        label: "How are vehicle purchases, leasing and replacement decisions made?",
        type: "checkbox",
        options: [
          "Lifecycle cost and utilisation analysis",
          "Age / mileage / condition thresholds",
          "Manufacturer / lease contract schedules",
          "Budget cycle and management review",
          "Reactive replacement after major failures",
          "Other"
        ]
      },
      {
        key: "tr_q10_procurement_supplier_orders_managed",
        label: "How are procurement and supplier orders managed?",
        type: "checkbox",
        options: [
          "ERP / procurement workflow",
          "Fleet maintenance system",
          "Vendor portals and catalogues",
          "Email / phone and manual purchase orders",
          "Depot-level purchasing",
          "Other"
        ]
      },
      {
        key: "tr_q10_management_reports_prepared_manually",
        label: "Which management reports are prepared manually?",
        type: "checkbox",
        options: [
          "Fleet availability and utilisation",
          "Route / trip punctuality and completion",
          "Fuel / energy consumption and cost",
          "Maintenance and breakdown performance",
          "Driver safety and workforce compliance",
          "Revenue, refunds and contract profitability",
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
        key: "tr_q11_current_level_ai_automation",
        label: "What is your current level of AI and automation adoption?",
        type: "radio",
        options: [
          "Mostly manual workflows",
          "Basic rule-based automation",
          "Dashboards / operational analytics",
          "Predictive models in selected areas",
          "AI pilots in dispatch / customer service / maintenance",
          "AI integrated into core operations",
          "Other"
        ]
      },
      {
        key: "tr_q11_workflows_would_most_valuable",
        label: "Which workflows would be most valuable to improve first?",
        type: "checkbox",
        options: [
          "Demand forecasting and route planning",
          "Dispatch, vehicle and driver allocation",
          "Delay prediction and disruption management",
          "Predictive maintenance and spare-parts planning",
          "Driver safety and compliance monitoring",
          "Customer support, refunds and passenger communication",
          "Cost, fuel and revenue reconciliation",
          "Other"
        ]
      },
      {
        key: "tr_q11_ai_operating_model_acceptable",
        label: "Which AI operating model is acceptable?",
        type: "checkbox",
        options: [
          "Decision support for planners / dispatchers",
          "Recommendations requiring supervisor approval",
          "Automation for low-risk administrative tasks",
          "Automated customer updates with review rules",
          "Restricted pilot using historical / simulated data",
          "Different approach by workflow risk",
          "Not yet decided",
          "Other"
        ]
      },
      {
        key: "tr_q11_safeguards_essential",
        label: "What safeguards are essential?",
        type: "checkbox",
        options: [
          "Passenger and employee privacy controls",
          "Human approval for safety-critical decisions",
          "Explainable recommendations and audit trails",
          "Testing against historical and live operating conditions",
          "Fail-safe fallback and manual dispatch capability",
          "Secure access to vehicle / location systems",
          "Other"
        ]
      },
      {
        key: "tr_q11_preferred_implementation_timeframe",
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
        key: "tr_q11_budget_range_has_been",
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
        key: "tr_q11_will_sponsor_evaluate_approve",
        label: "Who will sponsor, evaluate and approve an AI / automation initiative?",
        type: "checkbox",
        options: [
          "CEO / business leadership",
          "Transport / operations director",
          "Fleet / maintenance leadership",
          "Technology / digital transformation",
          "Customer experience / commercial team",
          "Safety / compliance / risk leadership",
          "Finance / procurement",
          "Other"
        ]
      },
      {
        key: "tr_q11_measurable_result_would_like",
        label: "What measurable result would you like to achieve within six months?",
        type: "checkbox",
        options: [
          "Improved punctuality / fewer cancellations",
          "Lower fuel / energy cost per kilometre",
          "Higher fleet utilisation / availability",
          "Reduced breakdowns and maintenance downtime",
          "Faster customer issue resolution",
          "Improved safety and compliance",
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
        key: "tr_q12_restrictions_dependencies_should_considered",
        label: "Which restrictions or dependencies should be considered?",
        type: "checkbox",
        options: [
          "Passenger privacy and location-data rules",
          "Transport licences / permits / route obligations",
          "Driver working-time and safety requirements",
          "Vehicle, roadworthiness and inspection standards",
          "Insurance / claims and contractual requirements",
          "Public-service accessibility obligations",
          "Partner / infrastructure dependencies",
          "Other"
        ]
      },
      {
        key: "tr_q12_workflow_should_examined_first",
        label: "Which workflow should be examined first in a detailed process review?",
        type: "checkbox",
        options: [
          "Demand-to-route and timetable planning",
          "Booking-to-trip execution",
          "Live disruption-to-service recovery",
          "Vehicle fault-to-repair lifecycle",
          "Driver roster-to-duty completion",
          "Passenger complaint-to-resolution",
          "Fare-to-settlement reconciliation",
          "Other"
        ]
      },
      {
        key: "tr_q12_please_describe_important_process",
        label: "Please describe any important process, exception or operating context not covered above.",
        type: "textarea"
      },
      {
        key: "tr_q12_should_validate_current_workflow",
        label: "Who should validate the current workflow and review proposed opportunities?",
        type: "textarea"
      },
      {
        key: "tr_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is an accurate high-level representation of our transportation operations.",
        required: true
      }
    ]
  }
];
