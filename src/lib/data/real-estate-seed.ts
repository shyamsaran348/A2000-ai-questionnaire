import type { SectionDefinition } from "./hospital-seed";

/** Real Estate Industry - converted from A2000_Real_Estate_Industry_Discovery_Questions. */
export const REAL_ESTATE_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "re_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "re_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "re_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "re_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "re_q1_best_describes_real_estate",
        label: "Which best describes your real estate business?",
        type: "radio",
        options: [
          "Residential developer or builder",
          "Commercial or industrial developer",
          "Real estate agency or brokerage",
          "Property management company",
          "Real estate investment or asset management",
          "Facilities, leasing or property services",
          "Other"
        ]
      },
      {
        key: "re_q1_property_segments_primarily_handle",
        label: "Which property segments do you primarily handle?",
        type: "checkbox",
        options: [
          "Residential",
          "Commercial offices",
          "Retail and shopping centres",
          "Industrial, logistics or warehousing",
          "Land and plotted developments",
          "Mixed-use or multiple segments",
          "Other"
        ]
      },
      {
        key: "re_q1_stages_property_lifecycle_manage",
        label: "Which stages of the property lifecycle do you manage?",
        type: "checkbox",
        options: [
          "Land sourcing and acquisition",
          "Feasibility, planning and approvals",
          "Development and construction",
          "Sales, leasing and marketing",
          "Property and facilities management",
          "Investment, valuation or resale",
          "Other"
        ]
      },
      {
        key: "re_q1_many_active_properties_projects",
        label: "How many active properties, projects or listings do you manage?",
        type: "radio",
        options: [
          "1–10",
          "11–25",
          "26–100",
          "101–500",
          "More than 500",
          "Not sure"
        ]
      },
      {
        key: "re_q1_approximately_many_people_work",
        label: "Approximately how many people work across sales, projects, property management and administration?",
        type: "radio",
        options: [
          "1–5",
          "6–15",
          "16–30",
          "31–75",
          "More than 75",
          "Not sure"
        ]
      },
      {
        key: "re_q1_where_primarily_operate",
        label: "Where do you primarily operate?",
        type: "checkbox",
        options: [
          "One city or local market",
          "Multiple cities in one state",
          "Across multiple states",
          "National operations",
          "International markets",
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
        key: "re_q2_top_three_business_priorities",
        label: "What are the top three business priorities for the next 6–12 months?",
        type: "rank",
        gridRows: [
          "Increase property sales or leasing",
          "Improve lead conversion and sales velocity",
          "Launch or complete projects on schedule",
          "Improve occupancy and tenant retention",
          "Increase rental or asset yield",
          "Reduce operating costs and improve cash flow",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "re_q2_largest_operational_problem_affecting",
        label: "What is the largest operational problem affecting performance today?",
        type: "radio",
        options: [
          "Inconsistent or low-quality leads",
          "Slow follow-up and sales conversion",
          "Project delays or cost overruns",
          "Vacancy, tenant issues or rent collection",
          "Fragmented property and customer records",
          "Approval, documentation or compliance delays",
          "Other"
        ]
      },
      {
        key: "re_q2_estimated_financial_time_impact",
        label: "What is the estimated financial or time impact of this problem?",
        type: "radio",
        options: [
          "Under ₹50,000 per month",
          "₹50,000–₹2 lakh per month",
          "₹2–10 lakh per month",
          "Over ₹10 lakh per month",
          "Primarily lost time, delayed transactions or customer experience",
          "Not sure"
        ]
      },
      {
        key: "re_q2_performance_measures_most_important",
        label: "Which performance measures are most important to management?",
        type: "checkbox",
        options: [
          "Lead-to-visit and visit-to-sale conversion",
          "Sales velocity and booking value",
          "Project schedule and cost variance",
          "Occupancy and vacancy rate",
          "Rent collection and arrears",
          "Net operating income, yield or customer satisfaction",
          "Other"
        ]
      },
      {
        key: "re_q2_measurable_improvement_would_make",
        label: "What measurable improvement would make the biggest difference within six months?",
        type: "checkbox",
        options: [
          "More qualified enquiries and site visits",
          "Faster booking or leasing cycle",
          "Fewer project delays and cost overruns",
          "Higher occupancy and renewals",
          "Faster collections and fewer overdue payments",
          "Better property and portfolio visibility",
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
        key: "re_q3_systems_currently_use",
        label: "Which systems do you currently use?",
        type: "checkbox",
        options: [
          "CRM or lead management",
          "Property or real estate management system",
          "ERP, accounting or project management",
          "Construction planning or site reporting",
          "Listing portals and marketing platforms",
          "Facility, maintenance or tenant service tools",
          "Other"
        ]
      },
      {
        key: "re_q3_where_property_customer_project",
        label: "Where are property, customer, project and transaction records mainly stored?",
        type: "checkbox",
        options: [
          "Central property or ERP platform",
          "CRM and listing platforms",
          "Shared cloud folders",
          "Spreadsheets and email",
          "Paper files and physical registers",
          "Across several disconnected systems",
          "Other"
        ]
      },
      {
        key: "re_q3_connected_sales_project_finance",
        label: "How connected are sales, project, finance and property management systems?",
        type: "checkbox",
        options: [
          "Integrated across key functions",
          "Some key integrations",
          "Mostly separate systems",
          "Manual exports and re-entry are common",
          "Not sure"
        ]
      },
      {
        key: "re_q3_reliable_complete_property_customer",
        label: "How reliable and complete are property, customer and transaction records?",
        type: "radio",
        options: [
          "Consistent and regularly checked",
          "Generally reliable with some gaps",
          "Duplicate or conflicting records are common",
          "Significant missing or outdated information",
          "Not sure"
        ]
      },
      {
        key: "re_q3_management_property_performance_reports",
        label: "How are management and property performance reports prepared?",
        type: "checkbox",
        options: [
          "Automatically through dashboards",
          "System reports with manual adjustments",
          "Spreadsheets and manual consolidation",
          "Prepared separately by project or property",
          "Other"
        ]
      },
      {
        key: "re_q3_data_access_restrictions_apply",
        label: "What data or access restrictions apply?",
        type: "checkbox",
        options: [
          "Buyer, tenant or owner personal information",
          "Property ownership and title documents",
          "Financial, valuation or transaction confidentiality",
          "Regulatory and contractual requirements",
          "Role-based access and audit requirements",
          "Other"
        ]
      }
    ]
  },
  {
    number: 4,
    key: "land_acquisition_feasibility_approvals",
    title: "4. Land Acquisition, Feasibility & Approvals",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "re_q4_identify_evaluate_potential_land",
        label: "How do you identify and evaluate potential land or property acquisitions?",
        type: "radio",
        options: [
          "Broker and agent networks",
          "Direct owner enquiries",
          "Online listings and property portals",
          "Local market research and referrals",
          "Institutional or investor opportunities",
          "Combination of these",
          "Other"
        ]
      },
      {
        key: "re_q4_land_records_title_documents",
        label: "How are land records, title documents, encumbrances and ownership details reviewed?",
        type: "checkbox",
        options: [
          "Dedicated legal/title due diligence workflow",
          "External legal counsel with document checklists",
          "Internal team review and spreadsheets",
          "Manual review of physical documents",
          "Other"
        ]
      },
      {
        key: "re_q4_market_demand_comparable_prices",
        label: "How are market demand, comparable prices and location potential assessed?",
        type: "checkbox",
        options: [
          "Property market data and analytics tools",
          "Broker/consultant research",
          "Comparable transaction spreadsheets",
          "Local knowledge and site visits",
          "Other"
        ]
      },
      {
        key: "re_q4_feasibility_studies_project_costs",
        label: "How are feasibility studies, project costs and expected returns prepared?",
        type: "checkbox",
        options: [
          "Financial modelling and feasibility software",
          "Templates and spreadsheet models",
          "Consultant-prepared studies",
          "Manual estimates and management review",
          "Other"
        ]
      },
      {
        key: "re_q4_planning_permissions_building_approvals",
        label: "How are planning permissions, building approvals and other statutory requirements tracked?",
        type: "checkbox",
        options: [
          "Central approvals/compliance tracker",
          "Project management system",
          "Spreadsheets and reminders",
          "External consultant or legal tracking",
          "Manual follow-up",
          "Other"
        ]
      },
      {
        key: "re_q4_much_time_typically_spent",
        label: "How much time is typically spent collecting and checking documents for a new acquisition or project approval?",
        type: "radio",
        options: [
          "Under 1 day",
          "1–3 days",
          "4–10 days",
          "More than 10 days",
          "Not tracked"
        ]
      }
    ]
  },
  {
    number: 5,
    key: "development_construction_project_delivery",
    title: "5. Development, Construction & Project Delivery",
    defaultDepartment: "Product / Specialist teams",
    description: "",
    questions: [
      {
        key: "re_q5_development_activities_manage_directly",
        label: "Which development activities do you manage directly?",
        type: "checkbox",
        options: [
          "Design and engineering coordination",
          "Tendering and contractor appointment",
          "Procurement and material planning",
          "Construction and site execution",
          "Quality inspection and handover",
          "External project management",
          "Other"
        ]
      },
      {
        key: "re_q5_project_schedules_milestones_dependencies",
        label: "How are project schedules, milestones and dependencies monitored?",
        type: "checkbox",
        options: [
          "Construction/project management platform",
          "Integrated schedule and site reporting",
          "Spreadsheets and progress meetings",
          "Manual updates from contractors",
          "Other"
        ]
      },
      {
        key: "re_q5_site_progress_labour_materials",
        label: "How are site progress, labour, materials and daily activities recorded?",
        type: "checkbox",
        options: [
          "Mobile site reporting tools",
          "Project system with contractor updates",
          "Photos, messaging and spreadsheets",
          "Paper site diaries and registers",
          "Other"
        ]
      },
      {
        key: "re_q5_design_changes_rfis_drawings",
        label: "How are design changes, RFIs, drawings and approvals managed?",
        type: "checkbox",
        options: [
          "Document control and workflow platform",
          "Common data environment/project system",
          "Email and shared folders",
          "Printed drawings and manual registers",
          "Other"
        ]
      },
      {
        key: "re_q5_project_delays_cost_overruns",
        label: "How are project delays, cost overruns and resource constraints identified?",
        type: "checkbox",
        options: [
          "Live dashboards and variance alerts",
          "Weekly progress and cost reviews",
          "Manual spreadsheet tracking",
          "Issues escalated after milestones slip",
          "Other"
        ]
      },
      {
        key: "re_q5_construction_quality_issues_defects",
        label: "How are construction quality issues, defects and handover items tracked?",
        type: "checkbox",
        options: [
          "Digital inspection and snagging system",
          "Project management workflow",
          "Spreadsheets and photo records",
          "Paper checklists and site meetings",
          "Other"
        ]
      }
    ]
  },
  {
    number: 6,
    key: "property_sales_leasing_marketing",
    title: "6. Property Sales, Leasing & Marketing",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "re_q6_enquiries_prospective_buyers_tenants",
        label: "How are enquiries and prospective buyers or tenants generated?",
        type: "checkbox",
        options: [
          "Property portals and listing sites",
          "Website, social media and digital advertising",
          "Broker and channel partner network",
          "Walk-ins, calls and referrals",
          "Corporate or institutional relationships",
          "Other"
        ]
      },
      {
        key: "re_q6_enquiries_captured_qualified_assigned",
        label: "How are enquiries captured, qualified and assigned to sales staff or brokers?",
        type: "radio",
        options: [
          "CRM with automated routing",
          "Lead forms and integrated portals",
          "Manual assignment by sales managers",
          "Spreadsheets, email or messaging",
          "No consistent process",
          "Other"
        ]
      },
      {
        key: "re_q6_quickly_new_enquiries_usually",
        label: "How quickly are new enquiries usually followed up?",
        type: "radio",
        options: [
          "Within 5 minutes",
          "Within 1 hour",
          "Same business day",
          "Within 1–2 business days",
          "More than 2 business days",
          "Not tracked"
        ]
      },
      {
        key: "re_q6_site_visits_property_tours",
        label: "How are site visits, property tours, meetings and follow-ups scheduled?",
        type: "checkbox",
        options: [
          "CRM or booking system",
          "Shared calendars and reminders",
          "Salesperson-managed calls/messages",
          "Spreadsheets and manual coordination",
          "Other"
        ]
      },
      {
        key: "re_q6_pricing_offers_discounts_negotiation",
        label: "How are pricing, offers, discounts and negotiation approvals managed?",
        type: "checkbox",
        options: [
          "Defined pricing and approval workflow",
          "CRM/ERP with approval rules",
          "Management approval by email or message",
          "Manual negotiation and record keeping",
          "Other"
        ]
      },
      {
        key: "re_q6_listings_brochures_floor_plans",
        label: "How are listings, brochures, floor plans, images and property descriptions maintained across channels?",
        type: "checkbox",
        options: [
          "Central property content/asset system",
          "CRM or listing management platform",
          "Separate portal updates",
          "Shared folders and manual uploads",
          "Other"
        ]
      }
    ]
  },
  {
    number: 7,
    key: "property_operations_tenants_facilities",
    title: "7. Property Operations, Tenants & Facilities",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "re_q7_property_management_activities_perform",
        label: "Which property management activities do you perform?",
        type: "checkbox",
        options: [
          "Tenant onboarding and lease administration",
          "Rent, deposits and billing",
          "Maintenance and service requests",
          "Common area and facility management",
          "Security, housekeeping and vendor coordination",
          "Property inspections and compliance",
          "Other"
        ]
      },
      {
        key: "re_q7_tenant_requests_complaints_maintenance",
        label: "How are tenant requests, complaints and maintenance tickets received?",
        type: "checkbox",
        options: [
          "Tenant portal or property app",
          "Helpdesk or ticketing system",
          "Phone, email or messaging",
          "On-site staff and paper registers",
          "Other"
        ]
      },
      {
        key: "re_q7_maintenance_work_orders_assigned",
        label: "How are maintenance work orders assigned, prioritised and closed?",
        type: "checkbox",
        options: [
          "Computerised maintenance/work order system",
          "Property management platform",
          "Spreadsheets and manual allocation",
          "Phone calls and contractor coordination",
          "Other"
        ]
      },
      {
        key: "re_q7_rent_due_dates_arrears",
        label: "How are rent due dates, arrears, deposits and lease renewals monitored?",
        type: "checkbox",
        options: [
          "Automated property/finance system",
          "CRM and scheduled reminders",
          "Spreadsheets and manual follow-up",
          "Separate process by property",
          "Other"
        ]
      },
      {
        key: "re_q7_occupancy_vacancies_tenant_satisfaction",
        label: "How are occupancy, vacancies, tenant satisfaction and renewal risks monitored?",
        type: "checkbox",
        options: [
          "Portfolio dashboards and alerts",
          "Periodic property reports",
          "Manual reviews by property managers",
          "Informal knowledge",
          "Other"
        ]
      },
      {
        key: "re_q7_vendors_service_level_agreements",
        label: "How are vendors, service-level agreements and recurring facility costs managed?",
        type: "checkbox",
        options: [
          "Vendor/facility management platform",
          "ERP or contract tracker",
          "Spreadsheets and email",
          "Manual site-level records",
          "Other"
        ]
      }
    ]
  },
  {
    number: 8,
    key: "transactions_documentation_customer_service",
    title: "8. Transactions, Documentation & Customer Service",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "re_q8_transaction_documents_prepared_processed",
        label: "Which transaction documents are prepared or processed most frequently?",
        type: "checkbox",
        options: [
          "Booking forms and allotment letters",
          "Sale or lease agreements",
          "KYC and customer documentation",
          "Invoices, receipts and payment schedules",
          "Handover and possession documents",
          "Broker, vendor or service contracts",
          "Other"
        ]
      },
      {
        key: "re_q8_document_details_checked_approved",
        label: "How are document details checked, approved and stored?",
        type: "checkbox",
        options: [
          "Digital document management and approval workflow",
          "CRM/ERP document records",
          "Email and shared folders",
          "Physical files and manual checklists",
          "Other"
        ]
      },
      {
        key: "re_q8_customer_identity_kyc_transaction",
        label: "How are customer identity, KYC and transaction requirements verified?",
        type: "checkbox",
        options: [
          "Approved verification provider and workflow",
          "Internal checklist with human review",
          "Manual document review",
          "Different process by transaction type",
          "Other"
        ]
      },
      {
        key: "re_q8_transaction_status_outstanding_documents",
        label: "How are transaction status, outstanding documents and payment milestones tracked?",
        type: "checkbox",
        options: [
          "CRM/ERP workflow and automated reminders",
          "Project or transaction tracker",
          "Spreadsheets and email",
          "Manual follow-up by sales/admin teams",
          "Other"
        ]
      },
      {
        key: "re_q8_buyer_tenant_owner_investor",
        label: "How are buyer, tenant, owner and investor enquiries or complaints handled?",
        type: "checkbox",
        options: [
          "Central customer service/ticketing system",
          "CRM and account owner workflow",
          "Phone, email and messaging",
          "Separate teams with no shared record",
          "Other"
        ]
      },
      {
        key: "re_q8_quickly_routine_customer_tenant",
        label: "How quickly are routine customer or tenant requests usually resolved?",
        type: "radio",
        options: [
          "Within 4 business hours",
          "Same business day",
          "1–2 business days",
          "3–5 business days",
          "More than 5 business days",
          "Not tracked"
        ]
      }
    ]
  },
  {
    number: 9,
    key: "finance_hr_administration",
    title: "9. Finance, HR & Administration",
    defaultDepartment: "Finance, HR & Administration",
    description: "",
    questions: [
      {
        key: "re_q9_project_budgets_property_expenses",
        label: "How are project budgets, property expenses, cash flow and profitability tracked?",
        type: "checkbox",
        options: [
          "Integrated ERP and property finance systems",
          "Accounting software with spreadsheets",
          "Project-level manual reporting",
          "External accountant or consultant",
          "Other"
        ]
      },
      {
        key: "re_q9_customer_payments_rent_deposits",
        label: "How are customer payments, rent, deposits, commissions and vendor invoices reconciled?",
        type: "checkbox",
        options: [
          "Automated finance integration",
          "Accounting system with manual review",
          "Spreadsheets and bank statement matching",
          "Manual process with frequent delays",
          "Other"
        ]
      },
      {
        key: "re_q9_recurring_administrative_tasks_take",
        label: "Which recurring administrative tasks take the most staff time?",
        type: "checkbox",
        options: [
          "Proposal, quotation and agreement preparation",
          "Invoice and payment follow-up",
          "Broker commission calculations",
          "Vendor and contractor documentation",
          "Staff attendance, payroll and leave",
          "Management and investor reporting",
          "Other"
        ]
      },
      {
        key: "re_q9_staff_brokers_contractors_vendor",
        label: "How are staff, brokers, contractors and vendor credentials or licences tracked?",
        type: "checkbox",
        options: [
          "Central HR/vendor compliance system",
          "CRM or contract management system",
          "Spreadsheets and manual reminders",
          "Paper files and individual tracking",
          "Other"
        ]
      },
      {
        key: "re_q9_sales_targets_staff_productivity",
        label: "How are sales targets, staff productivity and project/property performance reviewed?",
        type: "checkbox",
        options: [
          "Live dashboards and regular reviews",
          "Monthly reports with spreadsheet analysis",
          "Manual manager reporting",
          "Inconsistent or informal review",
          "Other"
        ]
      }
    ]
  },
  {
    number: 10,
    key: "ai_readiness_expectations",
    title: "10. AI Readiness & Expectations",
    defaultDepartment: "Leadership & IT",
    description: "",
    questions: [
      {
        key: "re_q10_activities_would_benefit_most",
        label: "Which activities would benefit most from reducing manual effort or improving insight?",
        type: "checkbox",
        options: [
          "Lead qualification and follow-up",
          "Property matching, recommendations and pricing analysis",
          "Document extraction and transaction administration",
          "Project progress and delay reporting",
          "Tenant service and maintenance coordination",
          "Rent, finance and portfolio reporting",
          "Other"
        ]
      },
      {
        key: "re_q10_level_automation_would_organisation",
        label: "What level of automation would your organisation be comfortable adopting initially?",
        type: "radio",
        options: [
          "Search, summaries and document assistance",
          "Drafting and recommendations with staff approval",
          "Automating routine reminders and workflow steps",
          "Decision support using connected property data",
          "End-to-end automation for selected low-risk processes",
          "Not sure"
        ]
      },
      {
        key: "re_q10_decisions_actions_must_always",
        label: "Which decisions or actions must always remain under human review?",
        type: "checkbox",
        options: [
          "Title, ownership and legal due diligence",
          "Property valuation, pricing and investment decisions",
          "Customer eligibility, KYC and transaction approvals",
          "Contract execution and financial commitments",
          "Safety, building compliance and statutory approvals",
          "Other"
        ]
      },
      {
        key: "re_q10_main_concerns_about_using",
        label: "What are the main concerns about using AI in real estate operations?",
        type: "checkbox",
        options: [
          "Accuracy of property or legal information",
          "Customer and tenant privacy",
          "Fraud, identity and document manipulation",
          "Unfair or misleading property recommendations",
          "Data security and confidentiality",
          "Staff adoption and integration with existing systems",
          "Other"
        ]
      },
      {
        key: "re_q10_implementation_budget_range_could",
        label: "What implementation budget range could be considered for an initial project?",
        type: "radio",
        options: [
          "Under ₹1 lakh",
          "₹1–5 lakh",
          "₹5–15 lakh",
          "₹15–30 lakh",
          "Above ₹30 lakh",
          "Not yet decided"
        ]
      },
      {
        key: "re_q10_when_would_ideally_want",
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
        key: "re_q10_would_approve_own_ai",
        label: "Who would approve and own an AI/automation project?",
        type: "checkbox",
        options: [
          "Founder/CEO/Managing director",
          "Sales or leasing head",
          "Projects/development head",
          "Property/facilities management head",
          "IT/digital or operations lead",
          "Joint decision",
          "Other"
        ]
      }
    ]
  },
  {
    number: 11,
    key: "additional_notes_sign_off",
    title: "11. Additional Notes & Sign-Off",
    defaultDepartment: "Leadership team",
    description: "",
    questions: [
      {
        key: "re_q11_recurring_real_estate_task",
        label: "Which recurring real estate task do your teams believe should be simpler, faster or more reliable?",
        type: "textarea"
      },
      {
        key: "re_q11_there_property_specific_systems",
        label: "Are there property-specific systems, legal requirements, lender conditions, customer commitments or contracts a proposed solution must respect?",
        type: "textarea"
      },
      {
        key: "re_q11_would_successful_six_month",
        label: "What would a successful six-month outcome look like for your organisation?",
        type: "textarea"
      },
      {
        key: "re_q11_please_share_additional_process",
        label: "Please share any additional process details, constraints or examples that would help us understand your real estate operations.",
        type: "textarea"
      },
      {
        key: "re_q11_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is accurate to the best of my knowledge and that any information shared is authorised for this discovery exercise.",
        required: true
      }
    ]
  }
];
