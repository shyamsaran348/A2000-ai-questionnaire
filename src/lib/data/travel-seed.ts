import type { SectionDefinition } from "./hospital-seed";

/** Travel Industry - converted from A2000_Travel_Industry_Discovery_Questions. */
export const TRAVEL_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "trv_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "trv_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "trv_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "trv_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "trv_q1_travel_business_activities_describe",
        label: "Which travel business activities describe your organisation?",
        type: "checkbox",
        options: [
          "Retail travel agency / consultant",
          "Tour operator / package organiser",
          "Online travel agency / booking platform",
          "Corporate travel management",
          "Destination management / inbound operator",
          "Cruise, holiday or specialist travel seller",
          "Travel marketplace / aggregator",
          "Other"
        ]
      },
      {
        key: "trv_q1_destinations_travel_segments_primarily",
        label: "Which destinations and travel segments do you primarily serve?",
        type: "checkbox",
        options: [
          "Domestic leisure travel",
          "International leisure travel",
          "Business / corporate travel",
          "Inbound tourism",
          "Outbound tourism",
          "Group, MICE or educational travel",
          "Adventure, luxury or specialist travel",
          "Other"
        ]
      },
      {
        key: "trv_q1_main_revenue_model",
        label: "What is your main revenue model?",
        type: "radio",
        options: [
          "Commission from travel suppliers",
          "Markup on flights, hotels or packages",
          "Service / consultation fees",
          "Package or tour revenue",
          "Subscription / corporate management fee",
          "Marketplace / booking fee",
          "Combination of models",
          "Other"
        ]
      },
      {
        key: "trv_q1_customers_primarily_served",
        label: "How are customers primarily served?",
        type: "radio",
        options: [
          "Physical branches / walk-in",
          "Website / online booking",
          "Mobile application",
          "Phone / email / messaging",
          "Corporate account managers",
          "Travel agents / franchise / reseller network",
          "Mixed online and offline channels",
          "Other"
        ]
      },
      {
        key: "trv_q1_approximate_annual_booking_volume",
        label: "What is your approximate annual booking volume?",
        type: "radio",
        options: [
          "Below 500 bookings",
          "500–2,000",
          "2,001–10,000",
          "10,001–50,000",
          "50,001–250,000",
          "More than 250,000",
          "Seasonal / highly variable",
          "Other"
        ]
      },
      {
        key: "trv_q1_large_organisation",
        label: "How large is your organisation?",
        type: "radio",
        options: [
          "1–5 employees",
          "6–20",
          "21–50",
          "51–200",
          "201–500",
          "More than 500",
          "Mostly outsourced / partner network",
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
        key: "trv_q2_top_three_business_priorities",
        label: "What are your top three business priorities for the next 6–12 months?",
        type: "rank",
        gridRows: [
          "Increase enquiries and confirmed bookings",
          "Improve enquiry-to-booking conversion",
          "Increase repeat customers and referrals",
          "Reduce booking and servicing costs",
          "Expand destinations / products / supplier network",
          "Improve traveller experience and service speed",
          "Improve margins and revenue per booking",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "trv_q2_largest_operational_challenge_affecting",
        label: "What is the largest operational challenge affecting performance?",
        type: "radio",
        options: [
          "Slow enquiry response and follow-up",
          "Complex itinerary preparation and quotation",
          "Supplier availability / pricing changes",
          "Booking errors or manual data entry",
          "Cancellations, changes and refunds",
          "Peak-season workload and staffing",
          "Customer support across multiple channels",
          "Other"
        ]
      },
      {
        key: "trv_q2_estimated_financial_impact_this",
        label: "What is the estimated financial impact of this challenge?",
        type: "radio",
        options: [
          "Less than ₹50,000 per month",
          "₹50,000–₹2 lakh per month",
          "₹2–₹5 lakh per month",
          "₹5–₹15 lakh per month",
          "More than ₹15 lakh per month",
          "Measured as lost bookings / staff hours",
          "Not yet quantified",
          "Other"
        ]
      },
      {
        key: "trv_q2_performance_indicators_most_important",
        label: "Which performance indicators are most important?",
        type: "checkbox",
        options: [
          "Enquiry response time",
          "Enquiry-to-booking conversion rate",
          "Booking value / gross margin",
          "Repeat booking and referral rate",
          "Booking error / rework rate",
          "Cancellation / refund rate",
          "Customer satisfaction / complaint resolution",
          "Other"
        ]
      },
      {
        key: "trv_q2_measurable_improvement_would_meaningful",
        label: "What measurable improvement would be meaningful within six months?",
        type: "checkbox",
        options: [
          "5–10%",
          "11–20%",
          "21–30%",
          "31–40%",
          "More than 40%",
          "A defined service-time or conversion target",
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
        key: "trv_q3_systems_currently_used",
        label: "Which systems are currently used?",
        type: "checkbox",
        options: [
          "Travel agency / tour operating system",
          "GDS / airline booking platform",
          "Hotel / bedbank / supplier extranets",
          "Online booking engine / marketplace platform",
          "CRM / marketing automation",
          "Accounting / ERP / payment gateway",
          "Customer support / itinerary management tools",
          "Other"
        ]
      },
      {
        key: "trv_q3_where_travel_product_supplier",
        label: "Where is travel product and supplier information stored?",
        type: "radio",
        options: [
          "Integrated product / supplier database",
          "Supplier APIs / GDS feeds",
          "Supplier portals and extranets",
          "Shared documents / spreadsheets",
          "Email and messaging conversations",
          "Staff knowledge / manual lookup",
          "Combination of sources",
          "Other"
        ]
      },
      {
        key: "trv_q3_systems_connected",
        label: "How are systems connected?",
        type: "radio",
        options: [
          "Integrated platform with shared records",
          "APIs connect booking and finance / CRM",
          "Some integrations with manual handoffs",
          "Separate systems by product / branch",
          "Spreadsheets and manual data entry",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "trv_q3_reliable_current_product_price",
        label: "How reliable and current is product, price and availability data?",
        type: "radio",
        options: [
          "Real-time verified supplier data",
          "Frequent automated updates",
          "Periodic updates with manual checks",
          "Supplier confirmation required for most bookings",
          "Frequent discrepancies / stale rates",
          "Not measured",
          "Other"
        ]
      },
      {
        key: "trv_q3_customer_traveller_booking_supplier",
        label: "How are customer, traveller, booking and supplier records matched?",
        type: "radio",
        options: [
          "Consistent IDs across integrated systems",
          "Central CRM / booking records",
          "Partly standardised records",
          "Manual matching by staff",
          "Duplicates and inconsistent formats",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "trv_q3_personal_passport_payment_travel",
        label: "How are personal, passport, payment and travel-document data protected?",
        type: "checkbox",
        options: [
          "Role-based access, encryption and retention rules",
          "Secure platform with controlled permissions",
          "Restricted folders / manual approvals",
          "Controls vary by supplier and channel",
          "Not sure / requires review",
          "Other"
        ]
      }
    ]
  },
  {
    number: 4,
    key: "enquiries_consultation_sales",
    title: "4. Enquiries, Consultation & Sales",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "trv_q4_main_sources_travel_enquiries",
        label: "What are the main sources of travel enquiries?",
        type: "checkbox",
        options: [
          "Website forms / live chat",
          "Phone calls",
          "Email",
          "WhatsApp / messaging / social media",
          "Walk-in customers",
          "Corporate / institutional referrals",
          "Online marketplaces / partner agents",
          "Other"
        ]
      },
      {
        key: "trv_q4_information_usually_needed_understand",
        label: "What information is usually needed to understand a traveller's request?",
        type: "checkbox",
        options: [
          "Destination and travel dates",
          "Number and profile of travellers",
          "Budget and preferred travel style",
          "Flights, accommodation and transfers",
          "Activities, interests and special requirements",
          "Visa / entry or accessibility needs",
          "Corporate travel policy / approval",
          "Other"
        ]
      },
      {
        key: "trv_q4_enquiries_assigned_prioritised",
        label: "How are enquiries assigned and prioritised?",
        type: "radio",
        options: [
          "CRM lead assignment and scoring",
          "By destination / product specialist",
          "By branch / sales team",
          "Manual assignment by manager",
          "First-available consultant",
          "No consistent process",
          "Other"
        ]
      },
      {
        key: "trv_q4_follow_ups_abandoned_enquiries",
        label: "How are follow-ups and abandoned enquiries managed?",
        type: "radio",
        options: [
          "Automated reminders and CRM sequences",
          "Sales pipeline task lists",
          "Manual calls / messages",
          "Email reminders / spreadsheets",
          "Retargeting campaigns",
          "No standard follow-up",
          "Other"
        ]
      },
      {
        key: "trv_q4_most_often_prevents_enquiry",
        label: "What most often prevents an enquiry from becoming a booking?",
        type: "checkbox",
        options: [
          "Slow response / delayed quotation",
          "Price or budget mismatch",
          "Limited availability",
          "Customer comparing competitors",
          "Complex itinerary / unclear requirements",
          "Lack of follow-up or trust",
          "Other"
        ]
      },
      {
        key: "trv_q4_sales_performance_lost_opportunities",
        label: "How are sales performance and lost opportunities reviewed?",
        type: "checkbox",
        options: [
          "CRM funnel and conversion dashboards",
          "Consultant / branch performance reports",
          "Campaign and channel attribution",
          "Manual spreadsheet reports",
          "Periodic management meetings",
          "Not reviewed consistently",
          "Other"
        ]
      }
    ]
  },
  {
    number: 5,
    key: "itinerary_design_packages_pricing",
    title: "5. Itinerary Design, Packages & Pricing",
    defaultDepartment: "Product / Specialist teams",
    description: "",
    questions: [
      {
        key: "trv_q5_itineraries_travel_packages_prepared",
        label: "How are itineraries and travel packages prepared?",
        type: "radio",
        options: [
          "Pre-built packages / templates",
          "Consultant creates each itinerary manually",
          "Tour operating / itinerary software",
          "Supplier-provided itineraries",
          "Dynamic package builder",
          "Combination by trip type",
          "Other"
        ]
      },
      {
        key: "trv_q5_parts_itinerary_preparation_take",
        label: "Which parts of itinerary preparation take the most time?",
        type: "checkbox",
        options: [
          "Destination research and suitability checks",
          "Flight / hotel / transfer comparison",
          "Day-by-day itinerary creation",
          "Activity and experience selection",
          "Supplier availability confirmation",
          "Costing, markup and quotation formatting",
          "Changes for traveller preferences",
          "Other"
        ]
      },
      {
        key: "trv_q5_package_costs_selling_prices",
        label: "How are package costs and selling prices calculated?",
        type: "checkbox",
        options: [
          "Automated costing and margin rules",
          "Supplier rates plus standard markup",
          "Manual spreadsheet costing",
          "Dynamic / demand-based pricing",
          "Contracted corporate / group rates",
          "Manager approval for each quote",
          "Other"
        ]
      },
      {
        key: "trv_q5_often_supplier_prices_availability",
        label: "How often do supplier prices or availability change after a quote is prepared?",
        type: "radio",
        options: [
          "Rarely",
          "A few times per month",
          "Several times per week",
          "Daily",
          "Multiple times per day",
          "Varies significantly by destination / season",
          "Not tracked",
          "Other"
        ]
      },
      {
        key: "trv_q5_itinerary_feasibility_travel_connections",
        label: "How are itinerary feasibility and travel connections checked?",
        type: "radio",
        options: [
          "Automated schedule / connection validation",
          "Travel consultant review",
          "Supplier confirmation",
          "External maps / timetable tools",
          "Manual checks across websites",
          "No standard validation",
          "Other"
        ]
      },
      {
        key: "trv_q5_special_requirements_handled",
        label: "How are special requirements handled?",
        type: "checkbox",
        options: [
          "Structured traveller profile and booking flags",
          "Supplier-specific request workflow",
          "Consultant notes / email",
          "Manual confirmation before booking",
          "Not consistently recorded",
          "Other"
        ]
      }
    ]
  },
  {
    number: 6,
    key: "supplier_inventory_booking_operations",
    title: "6. Supplier, Inventory & Booking Operations",
    defaultDepartment: "Procurement / Supply Chain",
    description: "",
    questions: [
      {
        key: "trv_q6_suppliers_provide_travel_inventory",
        label: "Which suppliers provide your travel inventory?",
        type: "checkbox",
        options: [
          "Airlines / GDS / consolidators",
          "Hotels / resorts / bedbanks",
          "Tour, activity and attraction operators",
          "Transport / car rental / transfer providers",
          "Cruise lines",
          "Insurance / visa / ancillary providers",
          "Local destination partners / DMCs",
          "Other"
        ]
      },
      {
        key: "trv_q6_supplier_rates_contracts_allotments",
        label: "How are supplier rates, contracts and allotments managed?",
        type: "checkbox",
        options: [
          "Central supplier / contract management system",
          "API / GDS or channel manager",
          "Supplier portals and extranets",
          "Shared spreadsheets and email",
          "Manual rate sheets / PDF documents",
          "Other"
        ]
      },
      {
        key: "trv_q6_bookings_made_confirmed",
        label: "How are bookings made and confirmed?",
        type: "checkbox",
        options: [
          "Direct API / integrated booking flow",
          "GDS / booking platform",
          "Supplier portal",
          "Email / phone confirmation",
          "Manual reservation entry",
          "Different process by product / supplier",
          "Other"
        ]
      },
      {
        key: "trv_q6_booking_tasks_most_prone",
        label: "Which booking tasks are most prone to errors or rework?",
        type: "checkbox",
        options: [
          "Traveller name / date / document entry",
          "Flight / hotel / service selection",
          "Fare rules, baggage or cancellation terms",
          "Supplier confirmation and voucher issuance",
          "Payment / deposit status",
          "Multiple supplier coordination",
          "Other"
        ]
      },
      {
        key: "trv_q6_booking_changes_cancellations_refunds",
        label: "How are booking changes, cancellations and refunds processed?",
        type: "checkbox",
        options: [
          "Integrated booking workflow",
          "Supplier portal and automated status updates",
          "Dedicated servicing team",
          "Email / phone and manual tracking",
          "Spreadsheet / case-by-case follow-up",
          "Other"
        ]
      },
      {
        key: "trv_q6_booking_confirmations_vouchers_travel",
        label: "How are booking confirmations, vouchers and travel documents prepared?",
        type: "checkbox",
        options: [
          "Automatically generated from booking data",
          "Travel operations platform templates",
          "Manual document preparation",
          "Supplier-provided confirmations consolidated by staff",
          "Email attachments / shared folders",
          "Other"
        ]
      }
    ]
  },
  {
    number: 7,
    key: "traveller_support_disruptions_trip_service",
    title: "7. Traveller Support, Disruptions & On-Trip Service",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "trv_q7_traveller_support_channels_used",
        label: "Which traveller support channels are used?",
        type: "checkbox",
        options: [
          "Phone / contact centre",
          "Email",
          "WhatsApp / messaging",
          "Website chat / mobile app",
          "Social media",
          "Local destination / on-trip representatives",
          "Corporate travel desk",
          "Other"
        ]
      },
      {
        key: "trv_q7_customer_issues_occur_most",
        label: "Which customer issues occur most frequently?",
        type: "checkbox",
        options: [
          "Flight delay / cancellation / missed connection",
          "Hotel or supplier mismatch",
          "Booking change / cancellation / refund",
          "Visa, entry or travel-document query",
          "Transfer / activity / tour disruption",
          "Payment, invoice or voucher issue",
          "Emergency / medical or safety assistance",
          "Other"
        ]
      },
      {
        key: "trv_q7_live_travel_disruptions_identified",
        label: "How are live travel disruptions identified and communicated?",
        type: "radio",
        options: [
          "Supplier / airline alerts integrated into systems",
          "Travel disruption monitoring platform",
          "Staff manually monitor supplier messages",
          "Traveller contacts the agency first",
          "Local partner / tour guide updates",
          "No central monitoring",
          "Other"
        ]
      },
      {
        key: "trv_q7_urgent_cases_prioritised_escalated",
        label: "How are urgent cases prioritised and escalated?",
        type: "radio",
        options: [
          "Defined severity and response-time rules",
          "24/7 duty team / emergency contact",
          "Dedicated account / destination manager",
          "Manual escalation to management",
          "Supplier-led support process",
          "No formal escalation framework",
          "Other"
        ]
      },
      {
        key: "trv_q7_refunds_service_recovery_customer",
        label: "How are refunds, service recovery and customer complaints tracked?",
        type: "checkbox",
        options: [
          "CRM / case management with ownership and SLA",
          "Booking platform workflow",
          "Email / messaging and spreadsheets",
          "Supplier claim portal",
          "Manual branch / consultant records",
          "Other"
        ]
      },
      {
        key: "trv_q7_traveller_feedback_used_improve",
        label: "How is traveller feedback used to improve products and service?",
        type: "checkbox",
        options: [
          "Post-trip surveys and review analysis",
          "Complaint and refund trend reports",
          "Repeat booking / referral analysis",
          "Supplier scorecards",
          "Consultant feedback / manual review",
          "Not analysed consistently",
          "Other"
        ]
      }
    ]
  },
  {
    number: 8,
    key: "marketing_loyalty_distribution",
    title: "8. Marketing, Loyalty & Distribution",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "trv_q8_channels_generate_most_bookings",
        label: "Which channels generate most bookings?",
        type: "checkbox",
        options: [
          "Organic search / website",
          "Paid search / social advertising",
          "Email / messaging campaigns",
          "Social media / content",
          "Referral / loyalty programme",
          "Corporate accounts / travel agents",
          "Online travel marketplaces / affiliates",
          "Other"
        ]
      },
      {
        key: "trv_q8_campaigns_customer_segments_managed",
        label: "How are campaigns and customer segments managed?",
        type: "checkbox",
        options: [
          "CRM and marketing automation",
          "Customer / booking history segmentation",
          "Advertising platform audiences",
          "Manual lists and spreadsheets",
          "Agency / partner campaign management",
          "Not segmented consistently",
          "Other"
        ]
      },
      {
        key: "trv_q8_destination_travel_product_trends",
        label: "How are destination and travel product trends identified?",
        type: "checkbox",
        options: [
          "Booking and search analytics",
          "Supplier / destination updates",
          "Search and social trend monitoring",
          "Consultant / sales team insights",
          "Industry reports and events",
          "Manual research",
          "Other"
        ]
      },
      {
        key: "trv_q8_repeat_customers_loyalty_benefits",
        label: "How are repeat customers and loyalty benefits managed?",
        type: "radio",
        options: [
          "Central customer profile and loyalty platform",
          "CRM reminders and targeted offers",
          "Corporate account relationship management",
          "Manual customer records",
          "Supplier loyalty programmes only",
          "No formal retention process",
          "Other"
        ]
      },
      {
        key: "trv_q8_measure_marketing_profitability",
        label: "How do you measure marketing profitability?",
        type: "checkbox",
        options: [
          "Campaign-level booking attribution and margin",
          "Cost per enquiry / acquisition",
          "Revenue and booking volume by channel",
          "Manual campaign reports",
          "Agency / affiliate settlement reports",
          "Not measured consistently",
          "Other"
        ]
      }
    ]
  },
  {
    number: 9,
    key: "corporate_travel_groups_destination_partners",
    title: "9. Corporate Travel, Groups & Destination Partners",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "trv_q9_group_managed_travel_services",
        label: "Which group or managed travel services do you provide?",
        type: "checkbox",
        options: [
          "Corporate employee travel",
          "Meetings, incentives, conferences and events",
          "School / university travel",
          "Group tours and charter travel",
          "Government / institutional travel",
          "Inbound destination management",
          "Not applicable to our business",
          "Other"
        ]
      },
      {
        key: "trv_q9_corporate_travel_policies_approvals",
        label: "How are corporate travel policies and approvals managed?",
        type: "checkbox",
        options: [
          "Corporate booking tool with policy rules",
          "Travel desk approval workflow",
          "Email / manager approval",
          "Contract / account-specific rules",
          "Manual checks by consultant",
          "Not applicable / not formalised",
          "Other"
        ]
      },
      {
        key: "trv_q9_group_bookings_room_seat",
        label: "How are group bookings and room / seat allocations coordinated?",
        type: "checkbox",
        options: [
          "Group booking / tour management system",
          "Supplier allotment and rooming-list tools",
          "Shared spreadsheets and email",
          "Manual participant tracking",
          "Local operator coordination",
          "Other"
        ]
      },
      {
        key: "trv_q9_destination_partners_local_suppliers",
        label: "How are destination partners and local suppliers evaluated?",
        type: "radio",
        options: [
          "Formal service and quality scorecards",
          "Contract / rate and performance reviews",
          "Traveller feedback and incident history",
          "Periodic site / supplier audits",
          "Relationship-manager judgement",
          "No consistent process",
          "Other"
        ]
      },
      {
        key: "trv_q9_partner_coordination_activities_take",
        label: "Which partner coordination activities take the most time?",
        type: "checkbox",
        options: [
          "Availability and rate confirmation",
          "Itinerary changes and reconfirmation",
          "Voucher / manifest / rooming-list updates",
          "Payment and commission reconciliation",
          "Disruption response and traveller assistance",
          "Supplier performance and claims follow-up",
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
        key: "trv_q10_finance_activities_require_most",
        label: "Which finance activities require the most manual effort?",
        type: "checkbox",
        options: [
          "Supplier invoice and booking reconciliation",
          "Commission / markup calculation",
          "Customer deposits, balances and refunds",
          "Foreign currency and exchange-rate reconciliation",
          "Corporate billing and expense reporting",
          "Tax, invoice and statutory documentation",
          "Other"
        ]
      },
      {
        key: "trv_q10_booking_profitability_cash_flow",
        label: "How are booking profitability and cash flow monitored?",
        type: "checkbox",
        options: [
          "Booking-level margin dashboards",
          "Supplier payable / customer receivable reports",
          "ERP / accounting integration",
          "Manual spreadsheet tracking",
          "Periodic management review",
          "Not measured consistently",
          "Other"
        ]
      },
      {
        key: "trv_q10_supplier_payments_agent_commissions",
        label: "How are supplier payments and agent commissions managed?",
        type: "checkbox",
        options: [
          "Automated settlement / commission system",
          "Accounting / ERP workflow",
          "Supplier statements and portals",
          "Manual spreadsheet reconciliation",
          "Email / phone follow-up",
          "Other"
        ]
      },
      {
        key: "trv_q10_administrative_documents_processed_frequently",
        label: "Which administrative documents are processed frequently?",
        type: "checkbox",
        options: [
          "Passports / traveller details",
          "Travel vouchers and itineraries",
          "Supplier contracts and rate sheets",
          "Invoices, receipts and tax documents",
          "Visa / insurance supporting documents",
          "Corporate travel reports",
          "Other"
        ]
      },
      {
        key: "trv_q10_reports_prepared_manually",
        label: "Which reports are prepared manually?",
        type: "checkbox",
        options: [
          "Enquiry and conversion funnel",
          "Booking value and margin by destination",
          "Supplier performance and fulfilment",
          "Cancellations, refunds and complaints",
          "Customer retention and campaign results",
          "Consultant / branch productivity",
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
        key: "trv_q11_current_level_ai_automation",
        label: "What is your current level of AI and automation adoption?",
        type: "radio",
        options: [
          "Mostly manual workflows",
          "Basic rule-based automation",
          "Dashboards / business analytics",
          "Automated booking / supplier integrations",
          "AI pilots in customer service or itinerary creation",
          "AI integrated into core operations",
          "Other"
        ]
      },
      {
        key: "trv_q11_workflows_would_most_valuable",
        label: "Which workflows would be most valuable to improve first?",
        type: "checkbox",
        options: [
          "Enquiry understanding, qualification and follow-up",
          "Itinerary drafting and package comparison",
          "Supplier rate / availability extraction and checking",
          "Booking entry, confirmation and document preparation",
          "Disruption monitoring and traveller communication",
          "Customer support and refund case management",
          "Finance, commission and booking reconciliation",
          "Other"
        ]
      },
      {
        key: "trv_q11_ai_operating_model_acceptable",
        label: "Which AI operating model is acceptable?",
        type: "checkbox",
        options: [
          "Staff assistance with human review",
          "Recommendations requiring consultant approval",
          "Automation for low-risk document / admin tasks",
          "Customer-facing assistant with escalation to staff",
          "Restricted pilot using historical / test data",
          "Different approach by workflow risk",
          "Not yet decided",
          "Other"
        ]
      },
      {
        key: "trv_q11_safeguards_essential",
        label: "What safeguards are essential?",
        type: "checkbox",
        options: [
          "Protection of passport and identity information",
          "Secure payment and financial-data handling",
          "Accuracy checks for schedules, fares and availability",
          "Human review of visa / entry and travel advice",
          "Clear escalation for emergencies and disrupted trips",
          "Audit trails and supplier / booking confirmation",
          "Other"
        ]
      },
      {
        key: "trv_q11_preferred_implementation_timeframe",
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
        key: "trv_q11_budget_range_has_been",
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
        key: "trv_q11_will_sponsor_evaluate_approve",
        label: "Who will sponsor, evaluate and approve an AI / automation initiative?",
        type: "checkbox",
        options: [
          "Owner / CEO / business leadership",
          "Sales / travel consultant leadership",
          "Travel operations / fulfilment",
          "Technology / digital transformation",
          "Customer experience / support",
          "Finance / procurement",
          "Compliance / data protection",
          "Other"
        ]
      },
      {
        key: "trv_q11_measurable_result_would_like",
        label: "What measurable result would you like to achieve within six months?",
        type: "checkbox",
        options: [
          "Faster enquiry response and quotation",
          "Higher enquiry-to-booking conversion",
          "Less booking error and rework",
          "Reduced servicing time per booking",
          "Faster disruption handling and customer updates",
          "Improved gross margin / repeat bookings",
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
        key: "trv_q12_restrictions_dependencies_should_considered",
        label: "Which restrictions or dependencies should be considered?",
        type: "checkbox",
        options: [
          "Passenger / traveller privacy and consent",
          "Passport, visa and identity-data handling",
          "Payment security and financial controls",
          "Supplier API / GDS / platform dependencies",
          "Consumer protection, refund and cancellation obligations",
          "Destination, visa and travel-advisory accuracy",
          "Corporate client policies and contracts",
          "Other"
        ]
      },
      {
        key: "trv_q12_workflow_should_examined_first",
        label: "Which workflow should be examined first in a detailed process review?",
        type: "checkbox",
        options: [
          "Enquiry-to-personalised-quotation",
          "Itinerary-to-supplier availability confirmation",
          "Booking-to-voucher / document issuance",
          "Change / cancellation-to-refund completion",
          "Disruption alert-to-traveller assistance",
          "Supplier invoice-to-booking reconciliation",
          "Post-trip feedback-to-repeat booking",
          "Other"
        ]
      },
      {
        key: "trv_q12_please_describe_important_process",
        label: "Please describe any important process, exception or operating context not covered above.",
        type: "textarea"
      },
      {
        key: "trv_q12_should_validate_current_workflow",
        label: "Who should validate the current workflow and review proposed opportunities?",
        type: "textarea"
      },
      {
        key: "trv_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is an accurate high-level representation of our travel business and operating processes.",
        required: true
      }
    ]
  }
];
