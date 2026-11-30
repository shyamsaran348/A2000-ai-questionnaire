import type { SectionDefinition } from "./hospital-seed";

/** Service Industry - converted from A2000_Service_Industry_Discovery_Questions. */
export const SERVICE_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "sv_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "sv_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "sv_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "sv_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "sv_q1_type_service_business_best",
        label: "Which type of service business best describes your organisation?",
        type: "radio",
        options: [
          "Professional / consulting services",
          "Repair, maintenance or technical services",
          "Facilities / property management",
          "Field services / installation",
          "Personal / consumer services",
          "Outsourced / managed services",
          "Other"
        ]
      },
      {
        key: "sv_q1_main_services_service_lines",
        label: "What are your main services or service lines?",
        type: "textarea"
      },
      {
        key: "sv_q1_main_customer_groups",
        label: "Who are your main customer groups?",
        type: "checkbox",
        options: [
          "Individual consumers",
          "Small and medium businesses",
          "Large enterprises",
          "Government / public sector",
          "Institutions / non-profits",
          "A mix of customer types",
          "Other"
        ]
      },
      {
        key: "sv_q1_primarily_deliver_services",
        label: "How do you primarily deliver services?",
        type: "radio",
        options: [
          "At customer locations",
          "At our own premises / branches",
          "Remotely / online",
          "Through a combination of onsite and remote",
          "Through partner / subcontractor networks",
          "Recurring managed service contracts",
          "Other"
        ]
      },
      {
        key: "sv_q1_many_operating_locations_service",
        label: "How many operating locations or service regions do you cover?",
        type: "radio",
        options: [
          "One location / region",
          "2–5",
          "6–20",
          "21–50",
          "More than 50",
          "Nationwide / multi-country",
          "Not sure"
        ]
      },
      {
        key: "sv_q1_approximately_many_employees_regular",
        label: "Approximately how many employees and regular contractors deliver or support services?",
        type: "radio",
        options: [
          "Under 10",
          "10–50",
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
        key: "sv_q2_top_three_business_priorities",
        label: "What are your top three business priorities for the next 12 months?",
        type: "rank",
        gridRows: [
          "Increase revenue / win new customers",
          "Improve profit margins",
          "Improve service quality / consistency",
          "Reduce delivery and administration costs",
          "Increase staff productivity / capacity",
          "Expand locations, services or markets",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "sv_q2_operational_problem_currently_causes",
        label: "Which operational problem currently causes the greatest difficulty?",
        type: "checkbox",
        options: [
          "Too many enquiries or slow response",
          "Scheduling / resource utilisation",
          "Delays or missed service commitments",
          "Repeated manual administration",
          "Quality issues / rework",
          "Customer retention / collections",
          "Other"
        ]
      },
      {
        key: "sv_q2_estimated_monthly_financial_impact",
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
        key: "sv_q2_performance_indicators_regularly_review",
        label: "Which performance indicators do you regularly review?",
        type: "checkbox",
        options: [
          "Revenue / gross margin",
          "Enquiry-to-customer conversion",
          "On-time service completion",
          "Staff utilisation / billable hours",
          "First-time fix / rework rate",
          "Customer satisfaction / retention",
          "Other"
        ]
      },
      {
        key: "sv_q2_three_measurable_improvements_would",
        label: "What three measurable improvements would make the biggest difference within six months?",
        type: "checkbox",
        options: [
          "Faster response and turnaround",
          "More jobs / cases completed per employee",
          "Higher first-time resolution / lower rework",
          "Better staff and asset utilisation",
          "Lower operating cost",
          "Higher customer satisfaction / repeat business",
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
        key: "sv_q3_systems_tools_currently_used",
        label: "Which systems or tools are currently used?",
        type: "checkbox",
        options: [
          "CRM / customer management",
          "ERP / accounting / billing",
          "Service management / job management",
          "Scheduling / workforce management",
          "Helpdesk / ticketing / communication",
          "Spreadsheets / manual registers",
          "Other"
        ]
      },
      {
        key: "sv_q3_customer_service_job_contract",
        label: "How are customer, service, job and contract records maintained?",
        type: "radio",
        options: [
          "Central system with standard records",
          "Separate systems by team / location",
          "System plus spreadsheets",
          "Email and shared folders",
          "Mostly manual records",
          "Varies by service line",
          "Other"
        ]
      },
      {
        key: "sv_q3_reliable_complete_operational_records",
        label: "How reliable and complete are your operational records?",
        type: "radio",
        options: [
          "Very reliable and standardised",
          "Mostly reliable with some gaps",
          "Inconsistent across teams / locations",
          "Significant missing or duplicate records",
          "Mostly unstructured / manual",
          "Not assessed",
          "Not sure"
        ]
      },
      {
        key: "sv_q3_business_systems_exchange_information",
        label: "How do your business systems exchange information?",
        type: "checkbox",
        options: [
          "Most systems are integrated",
          "Some systems are integrated",
          "Scheduled imports / exports",
          "Spreadsheets and manual re-entry",
          "Systems are largely separate",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "sv_q3_historical_information_team_access",
        label: "What historical information can your team access?",
        type: "checkbox",
        options: [
          "Enquiries, leads and customer history",
          "Quotes, contracts and pricing",
          "Jobs, appointments and completion records",
          "Staff time, skills and availability",
          "Quality, complaints and rework",
          "Invoices, payments and costs",
          "Other"
        ]
      }
    ]
  },
  {
    number: 4,
    key: "sales_enquiries_customer_onboarding",
    title: "4. Sales, Enquiries & Customer Onboarding",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "sv_q4_new_enquiries_reach_organisation",
        label: "How do new enquiries reach your organisation?",
        type: "checkbox",
        options: [
          "Website forms / chat",
          "Phone calls",
          "Email",
          "Social media / messaging",
          "Referrals / partners",
          "Sales representatives / walk-ins",
          "Other"
        ]
      },
      {
        key: "sv_q4_enquiries_recorded_assigned_followed",
        label: "How are enquiries recorded, assigned and followed up?",
        type: "radio",
        options: [
          "CRM with automated assignment and reminders",
          "Shared helpdesk / sales platform",
          "Team inbox or messaging groups",
          "Spreadsheets",
          "Individual staff manage their own leads",
          "No consistent process",
          "Other"
        ]
      },
      {
        key: "sv_q4_service_requirements_assessed_before",
        label: "How are service requirements assessed before providing a quote or proposal?",
        type: "radio",
        options: [
          "Structured discovery form / checklist",
          "Site visit / technical assessment",
          "Customer discussion and staff judgement",
          "Standard packages / rate cards",
          "Review of documents, photos or specifications",
          "Varies by service",
          "Other"
        ]
      },
      {
        key: "sv_q4_quotations_proposals_service_estimates",
        label: "How are quotations, proposals and service estimates prepared?",
        type: "checkbox",
        options: [
          "Configured templates / quoting system",
          "ERP / CRM-generated quotes",
          "Manual documents and spreadsheets",
          "Staff calculate prices individually",
          "Approval required for most quotes",
          "Different processes by service line",
          "Other"
        ]
      },
      {
        key: "sv_q4_commonly_delays_conversion_enquiry",
        label: "What commonly delays conversion of an enquiry into a confirmed job or contract?",
        type: "checkbox",
        options: [
          "Slow response / follow-up",
          "Incomplete customer information",
          "Site visit / assessment scheduling",
          "Pricing / approval delays",
          "Proposal preparation",
          "Customer decision / procurement process",
          "Other"
        ]
      },
      {
        key: "sv_q4_customer_onboarding_setup_completed",
        label: "How is customer onboarding and setup completed?",
        type: "radio",
        options: [
          "Digital forms and workflow",
          "CRM / contract onboarding process",
          "Email and document collection",
          "Manual data entry across systems",
          "Paper forms / physical files",
          "Varies by customer",
          "Other"
        ]
      }
    ]
  },
  {
    number: 5,
    key: "service_planning_scheduling_resource_allocation",
    title: "5. Service Planning, Scheduling & Resource Allocation",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "sv_q5_appointments_jobs_service_requests",
        label: "How are appointments, jobs or service requests scheduled?",
        type: "checkbox",
        options: [
          "Automated scheduling system",
          "Central coordinator / dispatcher",
          "Team or branch managers",
          "Individual staff calendars",
          "Spreadsheets / messaging",
          "Customer self-booking",
          "Other"
        ]
      },
      {
        key: "sv_q5_employees_assigned_jobs_customer",
        label: "How are employees assigned to jobs or customer requests?",
        type: "checkbox",
        options: [
          "Skills, location and availability rules",
          "Central planner judgement",
          "Team leader allocation",
          "First-available staff member",
          "Customer / contract-specific assignment",
          "Informal / ad hoc allocation",
          "Other"
        ]
      },
      {
        key: "sv_q5_information_considered_when_planning",
        label: "What information is considered when planning work?",
        type: "checkbox",
        options: [
          "Staff skills / certifications",
          "Location and travel time",
          "Job priority / service-level agreement",
          "Parts, tools or equipment availability",
          "Estimated job duration",
          "Customer time preference",
          "Other"
        ]
      },
      {
        key: "sv_q5_often_schedules_change_after",
        label: "How often do schedules change after work has been assigned?",
        type: "radio",
        options: [
          "Rarely",
          "A few times per month",
          "A few times per week",
          "Daily",
          "Several times per day",
          "Not tracked",
          "Not sure"
        ]
      },
      {
        key: "sv_q5_main_causes_underutilisation_missed",
        label: "What are the main causes of underutilisation or missed appointments?",
        type: "checkbox",
        options: [
          "Unbalanced workload",
          "Absence / last-minute staff changes",
          "Travel and route inefficiency",
          "Incorrect job duration estimates",
          "Parts / equipment unavailable",
          "Customer cancellations / access issues",
          "Other"
        ]
      },
      {
        key: "sv_q5_monitor_staff_capacity_utilisation",
        label: "How do you monitor staff capacity and utilisation?",
        type: "checkbox",
        options: [
          "Live workforce dashboard",
          "Timesheets / job records",
          "Weekly management reports",
          "Supervisor estimates",
          "Spreadsheets",
          "Not measured consistently",
          "Other"
        ]
      }
    ]
  },
  {
    number: 6,
    key: "service_delivery_field_operations",
    title: "6. Service Delivery & Field Operations",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "sv_q6_staff_receive_job_instructions",
        label: "How do staff receive job instructions and customer details?",
        type: "radio",
        options: [
          "Mobile service application",
          "Central job management system",
          "Email / messaging",
          "Printed job sheets",
          "Phone calls from coordinator",
          "Varies by team",
          "Other"
        ]
      },
      {
        key: "sv_q6_work_progress_recorded_while",
        label: "How is work progress recorded while a service is being delivered?",
        type: "checkbox",
        options: [
          "Live status updates in system",
          "Mobile forms / checklists",
          "Photos and completion notes",
          "Phone / messaging updates",
          "Paper forms entered later",
          "Only after job completion",
          "Other"
        ]
      },
      {
        key: "sv_q6_job_completion_customer_acceptance",
        label: "How are job completion, customer acceptance and proof of service captured?",
        type: "radio",
        options: [
          "Digital customer sign-off",
          "Time-stamped photos / records",
          "Completion checklist in system",
          "Signed paper form",
          "Email / message confirmation",
          "No consistent evidence",
          "Other"
        ]
      },
      {
        key: "sv_q6_causes_most_repeat_visits",
        label: "What causes the most repeat visits, rework or incomplete jobs?",
        type: "checkbox",
        options: [
          "Incorrect initial diagnosis / scope",
          "Missing parts / tools / information",
          "Skill or training gaps",
          "Poor handover / instructions",
          "Unexpected site conditions",
          "Customer scope changes",
          "Other"
        ]
      },
      {
        key: "sv_q6_subcontractors_vendors_delivery_partners",
        label: "How are subcontractors, vendors or delivery partners coordinated?",
        type: "checkbox",
        options: [
          "Integrated partner portal / system",
          "Formal SLA and workflow",
          "Email / phone coordination",
          "Messaging groups",
          "Manual spreadsheets",
          "Not applicable",
          "Other"
        ]
      },
      {
        key: "sv_q6_service_delivery_measures_tracked",
        label: "Which service delivery measures are tracked?",
        type: "checkbox",
        options: [
          "Jobs completed per day / week",
          "On-time arrival / completion",
          "First-time completion rate",
          "Average job duration",
          "Rework / repeat visit rate",
          "SLA compliance",
          "Other"
        ]
      }
    ]
  },
  {
    number: 7,
    key: "quality_compliance_contracts_risk",
    title: "7. Quality, Compliance, Contracts & Risk",
    defaultDepartment: "Quality, Risk & Compliance",
    description: "",
    questions: [
      {
        key: "sv_q7_service_standards_operating_procedures",
        label: "How are service standards and operating procedures documented?",
        type: "radio",
        options: [
          "Central controlled procedures",
          "Digital checklists / work instructions",
          "Team-level documents",
          "Staff training and verbal guidance",
          "Varies by service",
          "No consistent documentation",
          "Other"
        ]
      },
      {
        key: "sv_q7_service_quality_checks_inspections",
        label: "How are service quality checks or inspections performed?",
        type: "checkbox",
        options: [
          "System-based checklists and approvals",
          "Supervisor review",
          "Customer feedback / acceptance",
          "Periodic audits",
          "Manual sampling",
          "Only after complaints",
          "Other"
        ]
      },
      {
        key: "sv_q7_complaints_incidents_corrective_actions",
        label: "How are complaints, incidents and corrective actions tracked?",
        type: "radio",
        options: [
          "Central ticket / quality system",
          "CRM / helpdesk workflow",
          "Incident forms and spreadsheets",
          "Email / messaging",
          "Manager-managed records",
          "No consistent tracking",
          "Other"
        ]
      },
      {
        key: "sv_q7_operate_under_contracts_service",
        label: "Do you operate under contracts, service-level agreements or regulated requirements?",
        type: "radio",
        options: [
          "Multiple customer SLAs",
          "Industry / statutory requirements",
          "Professional licences / certifications",
          "Internal quality standards",
          "Combination of these",
          "No specific requirements",
          "Other"
        ]
      },
      {
        key: "sv_q7_contract_commitments_renewals_sla",
        label: "How are contract commitments, renewals and SLA deadlines monitored?",
        type: "checkbox",
        options: [
          "Automated alerts and dashboards",
          "Contract management system",
          "Calendar reminders",
          "Manual spreadsheets",
          "Account managers track manually",
          "Not consistently monitored",
          "Other"
        ]
      },
      {
        key: "sv_q7_compliance_risk_tasks_require",
        label: "Which compliance or risk tasks require substantial manual effort?",
        type: "checkbox",
        options: [
          "Document collection / verification",
          "Audit evidence preparation",
          "Licence / certificate expiry tracking",
          "Incident reporting",
          "Customer / supplier due diligence",
          "Policy and procedure updates",
          "Other"
        ]
      }
    ]
  },
  {
    number: 8,
    key: "customer_support_retention_account_management",
    title: "8. Customer Support, Retention & Account Management",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "sv_q8_customers_request_support_after",
        label: "How do customers request support after service delivery?",
        type: "checkbox",
        options: [
          "Phone / call centre",
          "Email / helpdesk",
          "Website / customer portal",
          "Messaging / social media",
          "Account manager / relationship team",
          "Branch / walk-in",
          "Other"
        ]
      },
      {
        key: "sv_q8_support_requests_categorised_prioritised",
        label: "How are support requests categorised and prioritised?",
        type: "radio",
        options: [
          "Automated ticket categories and SLA rules",
          "Support team classification",
          "Customer priority / contract rules",
          "First-in, first-out",
          "Manager judgement",
          "No consistent prioritisation",
          "Other"
        ]
      },
      {
        key: "sv_q8_most_frequent_customer_issues",
        label: "What are the most frequent customer issues?",
        type: "checkbox",
        options: [
          "Status updates / follow-up",
          "Service quality / repeat problems",
          "Billing / payment queries",
          "Appointment changes",
          "Warranty / service coverage",
          "Contract or scope clarification",
          "Other"
        ]
      },
      {
        key: "sv_q8_measure_customer_satisfaction_retention",
        label: "How do you measure customer satisfaction and retention?",
        type: "checkbox",
        options: [
          "Customer satisfaction / NPS surveys",
          "Renewal and repeat-business rates",
          "Complaint and escalation trends",
          "Account reviews",
          "Informal feedback",
          "Not measured consistently",
          "Other"
        ]
      },
      {
        key: "sv_q8_renewals_repeat_service_additional",
        label: "How are renewals, repeat service and additional service opportunities identified?",
        type: "radio",
        options: [
          "CRM alerts / account plans",
          "Contract renewal calendar",
          "Account manager judgement",
          "Periodic customer outreach",
          "Automated usage / service triggers",
          "No formal process",
          "Other"
        ]
      }
    ]
  },
  {
    number: 9,
    key: "billing_payments_service_performance_reporting",
    title: "9. Billing, Payments & Service Performance Reporting",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "sv_q9_completed_jobs_service_milestones",
        label: "How are completed jobs or service milestones converted into invoices?",
        type: "radio",
        options: [
          "Automatically from job / contract system",
          "ERP / billing workflow",
          "Staff prepare invoices manually",
          "Timesheets / service sheets sent to finance",
          "Customer portal / milestone approval",
          "Varies by customer",
          "Other"
        ]
      },
      {
        key: "sv_q9_billable_hours_materials_travel",
        label: "How are billable hours, materials, travel and additional charges recorded?",
        type: "checkbox",
        options: [
          "Captured in job system",
          "Mobile timesheets / expense capture",
          "Staff submit spreadsheets",
          "Paper forms / receipts",
          "Supervisor estimates",
          "Not applicable",
          "Other"
        ]
      },
      {
        key: "sv_q9_outstanding_invoices_customer_collections",
        label: "How are outstanding invoices and customer collections monitored?",
        type: "checkbox",
        options: [
          "Automated ageing and reminders",
          "Accounting / ERP reports",
          "Dedicated collections team",
          "Account managers follow up",
          "Manual spreadsheets",
          "Not monitored consistently",
          "Other"
        ]
      },
      {
        key: "sv_q9_reports_take_most_time",
        label: "Which reports take the most time to prepare?",
        type: "checkbox",
        options: [
          "Revenue and profitability by service",
          "Jobs, SLA and turnaround performance",
          "Staff utilisation and productivity",
          "Customer complaints and satisfaction",
          "Contract and renewal status",
          "Costs, billing and collections",
          "Other"
        ]
      },
      {
        key: "sv_q9_frequently_operational_financial_performance",
        label: "How frequently are operational and financial performance reports prepared?",
        type: "radio",
        options: [
          "Real time / daily",
          "Weekly",
          "Monthly",
          "Quarterly",
          "Only when requested",
          "Not consistently",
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
        key: "sv_q10_finance_activities_require_most",
        label: "Which finance activities require the most manual effort?",
        type: "checkbox",
        options: [
          "Invoice preparation / processing",
          "Expense and travel claims",
          "Payment reconciliation",
          "Project / contract costing",
          "Payroll and timesheet reconciliation",
          "Month-end reporting",
          "Other"
        ]
      },
      {
        key: "sv_q10_staff_attendance_leave_payroll",
        label: "How are staff attendance, leave, payroll and employee records maintained?",
        type: "checkbox",
        options: [
          "Integrated HR system",
          "Separate HR / payroll software",
          "Biometric plus spreadsheets",
          "Manual registers",
          "Outsourced provider",
          "Other"
        ]
      },
      {
        key: "sv_q10_employee_skills_certifications_training",
        label: "How are employee skills, certifications and training records monitored?",
        type: "checkbox",
        options: [
          "Central skills / learning system",
          "HR records and reminders",
          "Team manager records",
          "Spreadsheets",
          "Paper certificates / files",
          "Not consistently tracked",
          "Other"
        ]
      },
      {
        key: "sv_q10_administrative_activities_involve_repeated",
        label: "Which administrative activities involve repeated data entry or document handling?",
        type: "checkbox",
        options: [
          "Customer and contract records",
          "Job sheets / service reports",
          "Invoices / purchase orders",
          "Staff onboarding / HR forms",
          "Compliance / audit documents",
          "Management reports and approvals",
          "Other"
        ]
      },
      {
        key: "sv_q10_much_staff_time_spent",
        label: "How much staff time is spent on repetitive administration each week?",
        type: "radio",
        options: [
          "Under 5 hours",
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
    number: 11,
    key: "ai_readiness_expectations",
    title: "11. AI Readiness & Expectations",
    defaultDepartment: "Leadership & IT",
    description: "",
    questions: [
      {
        key: "sv_q11_has_organisation_already_tested",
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
        key: "sv_q11_work_areas_should_assessed",
        label: "Which work areas should be assessed first for AI or automation opportunities?",
        type: "checkbox",
        options: [
          "Enquiry handling, proposals and onboarding",
          "Scheduling and resource allocation",
          "Job documentation and service reporting",
          "Customer support and account management",
          "Quality, compliance and contract monitoring",
          "Billing, finance and administration",
          "Other"
        ]
      },
      {
        key: "sv_q11_level_human_review_should",
        label: "What level of human review should apply to AI-generated outputs or actions?",
        type: "radio",
        options: [
          "AI drafts or recommends; staff approve all actions",
          "Routine low-risk tasks may be automated with monitoring",
          "Human approval for customer commitments and pricing",
          "Human approval for compliance / safety decisions",
          "Controlled pilot before wider automation",
          "To be determined",
          "Other"
        ]
      },
      {
        key: "sv_q11_expected_timeframe_starting_suitable",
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
        key: "sv_q11_budget_range_could_considered",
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
        key: "sv_q11_would_evaluate_approve_own",
        label: "Who would evaluate, approve and own an AI / automation project?",
        type: "checkbox",
        options: [
          "Business owner / leadership",
          "Service delivery / operations head",
          "Sales / customer experience head",
          "Finance head",
          "IT / digital team",
          "Joint cross-functional team",
          "Other"
        ]
      },
      {
        key: "sv_q11_would_successful_six_month",
        label: "What would a successful six-month outcome look like? Please include measurable targets where possible.",
        type: "checkbox",
        options: [
          "Faster enquiry response and quote turnaround",
          "More completed work per employee",
          "Higher on-time / SLA performance",
          "Lower rework and service cost",
          "Improved customer satisfaction / retention",
          "Reduced manual administration",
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
        key: "sv_q12_service_lines_teams_customer",
        label: "Which service lines, teams, customer types or locations should be included in an initial assessment?",
        type: "textarea"
      },
      {
        key: "sv_q12_there_client_confidentiality_data",
        label: "Are there any client confidentiality, data-sharing, contractual, regulatory or system-access restrictions we should understand?",
        type: "textarea"
      },
      {
        key: "sv_q12_please_describe_important_process",
        label: "Please describe an important process not covered above, including who performs it, how often it occurs and where delays arise.",
        type: "textarea"
      },
      {
        key: "sv_q12_should_participate_follow_up",
        label: "Who should participate in a follow-up process walkthrough?",
        type: "textarea"
      },
      {
        key: "sv_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is accurate to the best of my knowledge and may be used by A2000 to prepare the AI Enablement discovery assessment.",
        required: true
      }
    ]
  }
];
