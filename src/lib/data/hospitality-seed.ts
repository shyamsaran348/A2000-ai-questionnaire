import type { SectionDefinition } from "./hospital-seed";

/** Hospitality Industry - converted from A2000_Hospitality_Industry_Discovery_Questions. */
export const HOSPITALITY_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "hs_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "hs_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "hs_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "hs_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "hs_q1_type_hospitality_business_operate",
        label: "Which type(s) of hospitality business do you operate?",
        type: "checkbox",
        options: [
          "Hotel",
          "Resort / retreat",
          "Serviced apartment / extended stay",
          "Restaurant / café / bar",
          "Catering / banquet / event venue",
          "Hostel / guesthouse",
          "Other"
        ]
      },
      {
        key: "hs_q1_organisation_s_operating_model",
        label: "What is your organisation’s operating model?",
        type: "radio",
        options: [
          "Independent single property",
          "Multi-property group / chain",
          "Franchise / managed property",
          "Owner-operated business",
          "Management / operating company",
          "Mixed model",
          "Other"
        ]
      },
      {
        key: "hs_q1_primary_customer_segment",
        label: "What is your primary customer segment?",
        type: "radio",
        options: [
          "Business travellers",
          "Leisure / holiday guests",
          "Families / groups",
          "Corporate / institutional clients",
          "Local dining customers",
          "Events / weddings / conferences",
          "Other"
        ]
      },
      {
        key: "hs_q1_where_most_bookings_sales",
        label: "Where do most bookings or sales originate?",
        type: "checkbox",
        options: [
          "Direct website / app",
          "Phone / email / walk-in",
          "Online travel agencies / booking platforms",
          "Corporate / travel agents",
          "Social media / messaging",
          "Events / group contracts",
          "Other"
        ]
      },
      {
        key: "hs_q1_approximately_large_operation",
        label: "Approximately how large is your operation?",
        type: "radio",
        options: [
          "1–20 employees",
          "21–50",
          "51–100",
          "101–250",
          "251–500",
          "More than 500",
          "Other"
        ]
      },
      {
        key: "hs_q1_approximate_operating_scale",
        label: "What is the approximate operating scale?",
        type: "radio",
        options: [
          "1 property / outlet",
          "2–5",
          "6–10",
          "11–25",
          "More than 25",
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
        key: "hs_q2_top_three_business_priorities",
        label: "What are your top three business priorities for the next 12–24 months?",
        type: "rank",
        gridRows: [
          "Increase occupancy / bookings / covers",
          "Improve guest satisfaction and repeat visits",
          "Increase revenue per room / customer",
          "Reduce operating and labour costs",
          "Improve service consistency and speed",
          "Expand properties / outlets / services",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "hs_q2_single_largest_operational_business",
        label: "What is the single largest operational or business problem affecting performance today?",
        type: "radio",
        options: [
          "Low occupancy / demand fluctuations",
          "High booking cancellations / no-shows",
          "Slow or inconsistent guest service",
          "Staffing and scheduling challenges",
          "Food waste / inventory / procurement issues",
          "High operating costs / weak profitability",
          "Other"
        ]
      },
      {
        key: "hs_q2_estimated_annual_financial_impact",
        label: "What is the estimated annual financial impact of this problem?",
        type: "radio",
        options: [
          "Less than ₹5 lakh",
          "₹5–25 lakh",
          "₹25 lakh–₹1 crore",
          "₹1–5 crore",
          "More than ₹5 crore",
          "Not quantified / Not sure",
          "Other"
        ]
      },
      {
        key: "hs_q2_performance_indicators_most_important",
        label: "Which performance indicators are most important to management?",
        type: "checkbox",
        options: [
          "Occupancy / average daily rate / RevPAR",
          "Revenue per available seat / average spend",
          "Guest satisfaction / review scores",
          "Repeat booking / customer retention",
          "Labour cost / productivity",
          "Food cost / waste / operating margin",
          "Other"
        ]
      },
      {
        key: "hs_q2_performance_service_levels_reviewed",
        label: "How are performance and service levels reviewed?",
        type: "checkbox",
        options: [
          "Live dashboards",
          "Daily property / outlet reports",
          "Weekly operating reviews",
          "Monthly management reports",
          "Periodic brand / owner reviews",
          "Mostly manual / ad hoc",
          "Other"
        ]
      },
      {
        key: "hs_q2_measurable_improvement_would_make",
        label: "What measurable improvement would make the greatest difference over the next six months?",
        type: "checkbox",
        options: [
          "Higher occupancy / bookings / covers",
          "Higher average spend / room revenue",
          "Faster guest response and issue resolution",
          "Reduced labour / food / operating cost",
          "Better guest ratings and repeat visits",
          "Reduced waste / cancellations / service errors",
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
        key: "hs_q3_systems_currently_used",
        label: "Which systems are currently used?",
        type: "checkbox",
        options: [
          "Property management system (PMS)",
          "Point of sale (POS) / restaurant system",
          "Booking engine / channel manager",
          "Customer relationship management (CRM)",
          "Revenue management / pricing system",
          "Accounting / inventory / HR software",
          "Other"
        ]
      },
      {
        key: "hs_q3_guest_customer_enquiries_managed",
        label: "How are guest and customer enquiries managed?",
        type: "checkbox",
        options: [
          "Central CRM / service platform",
          "PMS / POS-linked records",
          "Call centre / front desk",
          "Email / messaging applications",
          "Social media inboxes",
          "Separate staff-managed channels",
          "Other"
        ]
      },
      {
        key: "hs_q3_where_operational_information_mainly",
        label: "Where is operational information mainly stored?",
        type: "radio",
        options: [
          "Integrated business platform",
          "Separate software systems",
          "Cloud databases / shared drives",
          "Spreadsheets",
          "Paper registers / forms",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "hs_q3_reliable_complete_guest_booking",
        label: "How reliable and complete is your guest, booking, sales and operations data?",
        type: "radio",
        options: [
          "Consistently reliable",
          "Mostly reliable with some gaps",
          "Spread across disconnected systems",
          "Frequent errors / duplicate records",
          "Mostly manual and difficult to validate",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "hs_q3_easily_systems_share_information",
        label: "How easily do your systems share information?",
        type: "radio",
        options: [
          "Integrated in real time",
          "Integrated through scheduled data transfers",
          "Some integrations; many manual transfers",
          "Mostly separate systems",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "hs_q3_guest_privacy_payment_information",
        label: "How are guest privacy, payment information and system access protected?",
        type: "radio",
        options: [
          "Formal policies and access controls",
          "Central IT / security oversight",
          "Vendor-managed controls",
          "Partly documented / inconsistent",
          "Not sure",
          "Other"
        ]
      }
    ]
  },
  {
    number: 4,
    key: "reservations_bookings_revenue_management",
    title: "4. Reservations, Bookings & Revenue Management",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "hs_q4_room_table_event_service",
        label: "How are room, table, event or service reservations received and managed?",
        type: "radio",
        options: [
          "PMS / reservation platform",
          "Booking engine / website",
          "Online travel or booking platforms",
          "Phone / email / messaging",
          "Walk-in / manual register",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "hs_q4_availability_rates_packages_restrictions",
        label: "How are availability, rates, packages and restrictions updated across channels?",
        type: "radio",
        options: [
          "Central channel manager / platform",
          "Revenue management system",
          "Manual updates by staff",
          "Platform-specific updates",
          "Third-party / agency managed",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "hs_q4_demand_occupancy_covers_event",
        label: "How are demand, occupancy, covers or event bookings forecast?",
        type: "radio",
        options: [
          "Automated forecasting tools",
          "Historical booking and sales reports",
          "Seasonality / event-based estimates",
          "Manager judgement",
          "Spreadsheets",
          "No formal forecasting",
          "Other"
        ]
      },
      {
        key: "hs_q4_main_causes_lost_bookings",
        label: "What are the main causes of lost bookings or revenue?",
        type: "checkbox",
        options: [
          "Low demand / weak visibility",
          "Slow enquiry response",
          "Availability / inventory errors",
          "Pricing / rate decisions",
          "Cancellations / no-shows",
          "Channel commissions / booking friction",
          "Other"
        ]
      },
      {
        key: "hs_q4_cancellations_no_shows_overbooking",
        label: "How are cancellations, no-shows, overbooking and booking changes handled?",
        type: "checkbox",
        options: [
          "Automated policies and workflows",
          "PMS / booking platform alerts",
          "Staff-managed follow-up",
          "Manual calls / messages",
          "Spreadsheets / registers",
          "Handled case by case",
          "Other"
        ]
      },
      {
        key: "hs_q4_room_rates_table_promotions",
        label: "How are room rates, table promotions, packages or event prices decided?",
        type: "radio",
        options: [
          "Revenue optimisation software",
          "Demand / competitor analysis",
          "Fixed pricing rules",
          "Manager decisions",
          "Manual spreadsheets",
          "Combination of these",
          "Other"
        ]
      }
    ]
  },
  {
    number: 5,
    key: "guest_experience_front_office_customer",
    title: "5. Guest Experience, Front Office & Customer Service",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "hs_q5_guest_journey_stages_generate",
        label: "Which guest journey stages generate the most staff activity?",
        type: "checkbox",
        options: [
          "Pre-arrival enquiries and requests",
          "Booking confirmation / changes",
          "Check-in / arrival",
          "In-stay / dining / service requests",
          "Check-out / payment",
          "Post-stay feedback and follow-up",
          "Other"
        ]
      },
      {
        key: "hs_q5_guests_typically_contact_team",
        label: "How do guests typically contact your team during their stay or visit?",
        type: "checkbox",
        options: [
          "Front desk / in-person",
          "Phone",
          "Website / guest app",
          "Messaging applications",
          "Email",
          "QR code / digital service request",
          "Other"
        ]
      },
      {
        key: "hs_q5_guest_requests_most_repetitive",
        label: "Which guest requests are most repetitive?",
        type: "checkbox",
        options: [
          "Booking / availability questions",
          "Check-in / check-out information",
          "Facilities, amenities and directions",
          "Room / table / service requests",
          "Billing and payment queries",
          "Complaints / lost property",
          "Other"
        ]
      },
      {
        key: "hs_q5_guest_complaints_service_recovery",
        label: "How are guest complaints and service recovery cases recorded and followed up?",
        type: "checkbox",
        options: [
          "Central CRM / service ticketing",
          "PMS / POS notes",
          "Supervisor logbook",
          "Messaging / email",
          "Spreadsheets",
          "Mostly verbal / informal",
          "Other"
        ]
      },
      {
        key: "hs_q5_guest_feedback_collected_analysed",
        label: "How is guest feedback collected and analysed?",
        type: "checkbox",
        options: [
          "Online review platforms",
          "Post-stay / post-visit surveys",
          "In-person feedback",
          "Social media",
          "Staff observations",
          "Feedback is not regularly analysed",
          "Other"
        ]
      },
      {
        key: "hs_q5_identify_returning_guests_preferences",
        label: "How do you identify returning guests, preferences and special requirements?",
        type: "checkbox",
        options: [
          "CRM / guest profile system",
          "PMS history / loyalty platform",
          "Staff-maintained notes",
          "Guest-provided information each visit",
          "Spreadsheets",
          "Not systematically tracked",
          "Other"
        ]
      }
    ]
  },
  {
    number: 6,
    key: "rooms_housekeeping_facilities_maintenance",
    title: "6. Rooms, Housekeeping, Facilities & Maintenance",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "hs_q6_property_operations_managed_team",
        label: "Which property operations are managed by your team?",
        type: "checkbox",
        options: [
          "Room allocation and readiness",
          "Housekeeping and cleaning",
          "Laundry and linen",
          "Facilities / utilities management",
          "Repairs and maintenance",
          "Security / access / parking",
          "Other"
        ]
      },
      {
        key: "hs_q6_housekeeping_tasks_room_status",
        label: "How are housekeeping tasks and room status updates assigned?",
        type: "radio",
        options: [
          "PMS / housekeeping application",
          "Mobile task management",
          "Supervisor assignment",
          "Phone / messaging",
          "Paper boards / registers",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "hs_q6_commonly_delays_room_facility",
        label: "What commonly delays room or facility readiness?",
        type: "checkbox",
        options: [
          "Late check-outs / early arrivals",
          "Cleaning workload / staff shortages",
          "Laundry / linen availability",
          "Maintenance issues",
          "Inspection / approval delays",
          "Room status information not updated",
          "Other"
        ]
      },
      {
        key: "hs_q6_equipment_facility_maintenance_activities",
        label: "How are equipment and facility maintenance activities scheduled?",
        type: "checkbox",
        options: [
          "Computerised maintenance system",
          "Preventive maintenance calendar",
          "Condition-based monitoring",
          "Staff / guest-reported faults",
          "Manual registers / spreadsheets",
          "Mostly reactive",
          "Other"
        ]
      },
      {
        key: "hs_q6_assets_facilities_create_greatest",
        label: "Which assets or facilities create the greatest maintenance burden?",
        type: "checkbox",
        options: [
          "HVAC / air conditioning",
          "Lifts / escalators",
          "Kitchen / refrigeration equipment",
          "Water / plumbing / electrical systems",
          "Laundry / housekeeping equipment",
          "Pools / spa / recreational facilities",
          "Other"
        ]
      },
      {
        key: "hs_q6_energy_water_utility_consumption",
        label: "How are energy, water and utility consumption monitored?",
        type: "radio",
        options: [
          "Automated meters / building management system",
          "Utility dashboards",
          "Periodic meter readings",
          "Monthly bills / spreadsheets",
          "No regular monitoring",
          "Not sure",
          "Other"
        ]
      }
    ]
  },
  {
    number: 7,
    key: "food_beverage_kitchen_service_operations",
    title: "7. Food & Beverage, Kitchen & Service Operations",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "hs_q7_food_beverage_operations_manage",
        label: "Which food and beverage operations do you manage?",
        type: "checkbox",
        options: [
          "Restaurant / café service",
          "Room service",
          "Bar / lounge",
          "Banquet / catering",
          "Buffet / all-day dining",
          "Central kitchen / multiple outlets",
          "Other"
        ]
      },
      {
        key: "hs_q7_orders_received_sent_kitchen",
        label: "How are orders received and sent to the kitchen or service team?",
        type: "radio",
        options: [
          "Integrated POS / kitchen display system",
          "Waiter handheld devices",
          "QR / online ordering",
          "Phone / room service",
          "Paper order slips",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "hs_q7_menus_recipes_portion_sizes",
        label: "How are menus, recipes, portion sizes and selling prices maintained?",
        type: "radio",
        options: [
          "Central recipe / menu management system",
          "POS-linked menu database",
          "Spreadsheets / documents",
          "Chef / manager controlled",
          "Manual updates at outlets",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "hs_q7_food_demand_ingredient_quantities",
        label: "How are food demand and ingredient quantities forecast?",
        type: "radio",
        options: [
          "POS-based forecasting",
          "Historical sales analysis",
          "Reservations / event counts",
          "Chef / purchasing estimates",
          "Manual spreadsheets",
          "No formal forecast",
          "Other"
        ]
      },
      {
        key: "hs_q7_main_causes_food_waste",
        label: "What are the main causes of food waste, stock loss or cost variance?",
        type: "checkbox",
        options: [
          "Demand / portion forecasting errors",
          "Overproduction / buffet leftovers",
          "Spoilage / expiry",
          "Supplier quality / price changes",
          "Recipe / portion inconsistency",
          "Stock recording errors / pilferage",
          "Other"
        ]
      },
      {
        key: "hs_q7_kitchen_quality_hygiene_food",
        label: "How are kitchen quality, hygiene, food safety and temperature records maintained?",
        type: "radio",
        options: [
          "Digital food safety / checklist system",
          "Automated temperature monitoring",
          "Supervisor inspection forms",
          "Paper logs / registers",
          "External audit records",
          "Combination of these",
          "Other"
        ]
      }
    ]
  },
  {
    number: 8,
    key: "procurement_inventory_supplier_management",
    title: "8. Procurement, Inventory & Supplier Management",
    defaultDepartment: "Procurement / Supply Chain",
    description: "",
    questions: [
      {
        key: "hs_q8_categories_require_regular_purchasing",
        label: "Which categories require regular purchasing?",
        type: "checkbox",
        options: [
          "Food ingredients and beverages",
          "Housekeeping and guest amenities",
          "Laundry and cleaning supplies",
          "Maintenance / engineering parts",
          "Furniture, fixtures and equipment",
          "Event / catering supplies",
          "Other"
        ]
      },
      {
        key: "hs_q8_purchase_requests_supplier_quotations",
        label: "How are purchase requests, supplier quotations and approvals handled?",
        type: "radio",
        options: [
          "Procurement / ERP workflow",
          "Inventory system",
          "Email approvals",
          "Phone / messaging",
          "Spreadsheets / paper forms",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "hs_q8_stock_levels_consumption_reorder",
        label: "How are stock levels, consumption and reorder quantities tracked?",
        type: "checkbox",
        options: [
          "Real-time inventory system",
          "POS-linked inventory",
          "Periodic physical counts",
          "Spreadsheets",
          "Manual store registers",
          "Supplier-managed replenishment",
          "Other"
        ]
      },
      {
        key: "hs_q8_main_supplier_purchasing_challenges",
        label: "What are the main supplier or purchasing challenges?",
        type: "checkbox",
        options: [
          "Price changes / budget pressure",
          "Late or unreliable delivery",
          "Quality inconsistency",
          "Seasonal availability",
          "Too many manual purchase steps",
          "Poor stock visibility / overstocking",
          "Other"
        ]
      },
      {
        key: "hs_q8_supplier_performance_contracts_product",
        label: "How are supplier performance, contracts and product quality reviewed?",
        type: "checkbox",
        options: [
          "Supplier management platform",
          "Formal scorecards / audits",
          "Periodic manager reviews",
          "Purchase history / spreadsheets",
          "Mostly informal",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "hs_q8_expiry_dates_batch_details",
        label: "How are expiry dates, batch details and food / beverage traceability managed?",
        type: "checkbox",
        options: [
          "Inventory / traceability software",
          "Barcode / QR tracking",
          "Manual labels and registers",
          "Supplier documents",
          "Not systematically tracked",
          "Not applicable",
          "Other"
        ]
      }
    ]
  },
  {
    number: 9,
    key: "sales_marketing_events_distribution_channels",
    title: "9. Sales, Marketing, Events & Distribution Channels",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "hs_q9_channels_contribute_most_bookings",
        label: "Which channels contribute most to your bookings or sales?",
        type: "checkbox",
        options: [
          "Direct website / app",
          "Online travel / reservation platforms",
          "Corporate accounts / travel agents",
          "Walk-in / phone bookings",
          "Social media / messaging",
          "Events / group / catering contracts",
          "Other"
        ]
      },
      {
        key: "hs_q9_marketing_campaigns_offers_planned",
        label: "How are marketing campaigns and offers planned and evaluated?",
        type: "radio",
        options: [
          "Marketing automation / analytics platform",
          "CRM campaign tools",
          "Social media analytics",
          "Agency / consultant reports",
          "Spreadsheets / manual tracking",
          "No formal measurement",
          "Other"
        ]
      },
      {
        key: "hs_q9_corporate_clients_event_enquiries",
        label: "How are corporate clients, event enquiries and group bookings managed?",
        type: "radio",
        options: [
          "CRM / sales pipeline",
          "Event management platform",
          "Email / phone follow-up",
          "Spreadsheets",
          "Individual staff records",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "hs_q9_main_challenge_converting_enquiries",
        label: "What is the main challenge in converting enquiries into confirmed bookings or sales?",
        type: "radio",
        options: [
          "Slow response / follow-up",
          "Pricing / proposal preparation",
          "Limited availability / capacity",
          "Lead qualification",
          "Competition / channel commissions",
          "Inconsistent sales tracking",
          "Other"
        ]
      },
      {
        key: "hs_q9_guest_preferences_campaign_results",
        label: "How are guest preferences, campaign results and repeat business analysed?",
        type: "checkbox",
        options: [
          "Integrated CRM / analytics",
          "Loyalty platform",
          "Booking / POS reports",
          "Social / review analytics",
          "Manual spreadsheets",
          "Not systematically analysed",
          "Other"
        ]
      },
      {
        key: "hs_q9_event_plans_banquet_orders",
        label: "How are event plans, banquet orders, schedules and service requirements coordinated?",
        type: "radio",
        options: [
          "Event management system",
          "Shared digital function sheets",
          "CRM / booking platform",
          "Email / messaging",
          "Paper documents / spreadsheets",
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
        key: "hs_q10_finance_administration_activities_take",
        label: "Which finance and administration activities take the most time?",
        type: "checkbox",
        options: [
          "Daily sales / cash reconciliation",
          "Invoice and expense processing",
          "Supplier payments / purchase matching",
          "Budgeting and profitability reporting",
          "Tax / statutory reporting",
          "Contract and document administration",
          "Other"
        ]
      },
      {
        key: "hs_q10_pos_sales_room_charges",
        label: "How are POS sales, room charges, online payments and accounting records reconciled?",
        type: "radio",
        options: [
          "Automated system integration",
          "Accounting / ERP workflows",
          "Payment gateway reports",
          "Manual spreadsheets",
          "Paper records / manual checks",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "hs_q10_employee_shifts_attendance_staffing",
        label: "How are employee shifts, attendance and staffing levels planned?",
        type: "radio",
        options: [
          "Workforce management software",
          "HR / payroll system",
          "Department manager rosters",
          "Spreadsheets / messaging",
          "Manual registers",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "hs_q10_hr_activities_create_most",
        label: "Which HR activities create the most recurring workload?",
        type: "checkbox",
        options: [
          "Recruitment and onboarding",
          "Training and service standards",
          "Shift / attendance management",
          "Leave and payroll queries",
          "Performance reviews",
          "Contractor / temporary staff management",
          "Other"
        ]
      },
      {
        key: "hs_q10_approximately_much_staff_time",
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
        key: "hs_q11_has_organisation_already_implemented",
        label: "Has your organisation already implemented AI, advanced analytics or workflow automation?",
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
        key: "hs_q11_areas_would_benefit_most",
        label: "Which areas would benefit most from better automation or decision support?",
        type: "checkbox",
        options: [
          "Guest enquiries and personalised service",
          "Bookings, demand and pricing forecasts",
          "Housekeeping / maintenance coordination",
          "Food demand, inventory and waste",
          "Marketing, sales and guest retention",
          "Finance, HR and management reporting",
          "Other"
        ]
      },
      {
        key: "hs_q11_would_prefer_new_solution",
        label: "How would you prefer a new solution to work with existing systems?",
        type: "radio",
        options: [
          "Integrate with current PMS / POS / CRM",
          "Separate reporting / analytics layer",
          "Pilot at one property / outlet",
          "Automate one manual workflow first",
          "Need assessment before deciding",
          "Other"
        ]
      },
      {
        key: "hs_q11_level_automation_acceptable_guest",
        label: "What level of automation is acceptable for guest-facing or operational activities?",
        type: "radio",
        options: [
          "Recommendations for staff only",
          "Automated drafts with staff approval",
          "Automated low-risk routine responses / tasks",
          "Controlled automation with escalation rules",
          "Human handling for all guest decisions",
          "Not yet decided",
          "Other"
        ]
      },
      {
        key: "hs_q11_implementation_budget_range_could",
        label: "What implementation budget range could be considered for a successful initial project?",
        type: "radio",
        options: [
          "Below ₹2 lakh",
          "₹2–5 lakh",
          "₹5–15 lakh",
          "₹15–50 lakh",
          "Above ₹50 lakh",
          "Not yet decided",
          "Other"
        ]
      },
      {
        key: "hs_q11_preferred_timeline_initial_project",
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
        key: "hs_q11_would_sponsor_evaluate_approve",
        label: "Who would sponsor, evaluate and approve an AI or automation initiative?",
        type: "checkbox",
        options: [
          "Owner / managing director",
          "General manager / property head",
          "Operations / department head",
          "IT / systems lead",
          "Finance / procurement",
          "Cross-functional management team",
          "Other"
        ]
      },
      {
        key: "hs_q11_outcomes_would_define_success",
        label: "What outcomes would define success six months after implementation?",
        type: "checkbox",
        options: [
          "Higher occupancy / revenue / covers",
          "Improved guest satisfaction / review scores",
          "Reduced labour / food / operating costs",
          "Faster service and enquiry handling",
          "Less waste / fewer booking errors",
          "Improved staff productivity and reporting",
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
        key: "hs_q12_there_important_workflows_guest",
        label: "Are there any important workflows, guest-service issues or recurring operational problems not covered above?",
        type: "textarea"
      },
      {
        key: "hs_q12_property_outlet_department_process",
        label: "Which property, outlet, department or process should be considered first for a detailed assessment?",
        type: "textarea"
      },
      {
        key: "hs_q12_there_guest_privacy_payment",
        label: "Are there any guest privacy, payment security, brand, regulatory or vendor restrictions to consider before a project begins?",
        type: "textarea"
      },
      {
        key: "hs_q12_please_share_non_sensitive",
        label: "Please share any non-sensitive examples of blank forms, menus, reports, process maps or system screenshots that could help explain the workflow.",
        type: "textarea"
      },
      {
        key: "hs_q12_additional_comments_expectations",
        label: "Additional comments or expectations:",
        type: "textarea"
      },
      {
        key: "hs_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is accurate to the best of my knowledge and may be used by A2000 to prepare the AI Enablement discovery assessment.",
        required: true
      }
    ]
  }
];
