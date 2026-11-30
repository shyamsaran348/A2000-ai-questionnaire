import type { SectionDefinition } from "./hospital-seed";

/** Technology Industry - converted from A2000_Technology_Industry_Discovery_Questions. */
export const TECHNOLOGY_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "tc_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "tc_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "tc_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "tc_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "tc_q1_technology_activities_best_describe",
        label: "Which technology activities best describe your organisation?",
        type: "checkbox",
        options: [
          "IT services / managed services",
          "Technology consulting / implementation",
          "Hardware, devices or components",
          "Cloud, hosting or data-centre services",
          "Platforms, applications or digital products",
          "Systems integration / networking / cybersecurity",
          "Research, development or emerging technology",
          "Other"
        ]
      },
      {
        key: "tc_q1_customer_groups_mainly_serve",
        label: "Which customer groups do you mainly serve?",
        type: "checkbox",
        options: [
          "Consumers / individuals",
          "Small and medium businesses",
          "Large enterprises",
          "Government / public sector",
          "Educational / healthcare institutions",
          "Technology companies / channel partners",
          "A mix of customer groups",
          "Other"
        ]
      },
      {
        key: "tc_q1_primary_revenue_model",
        label: "What is your primary revenue model?",
        type: "radio",
        options: [
          "Product sales / hardware margin",
          "Subscription / recurring licence",
          "Project-based implementation",
          "Managed services / support contracts",
          "Usage-based / transaction fees",
          "Consulting / professional services",
          "Combination of models",
          "Other"
        ]
      },
      {
        key: "tc_q1_many_employees_regular_contractors",
        label: "How many employees and regular contractors are involved?",
        type: "radio",
        options: [
          "1–10",
          "11–25",
          "26–50",
          "51–100",
          "101–250",
          "251–500",
          "More than 500",
          "Not sure"
        ]
      },
      {
        key: "tc_q1_operating_footprint_best_describes",
        label: "Which operating footprint best describes the business?",
        type: "radio",
        options: [
          "Single office / local market",
          "Multiple offices within one country",
          "Regional operations across countries",
          "Global delivery / customer base",
          "Remote-first / distributed teams",
          "Other"
        ]
      },
      {
        key: "tc_q1_technology_domains_most_important",
        label: "Which technology domains are most important to your business?",
        type: "checkbox",
        options: [
          "Enterprise IT / infrastructure",
          "Cloud / data / AI",
          "Software / SaaS / platforms",
          "Hardware / electronics / devices",
          "Cybersecurity / networking",
          "Telecommunications / connectivity",
          "Automation / IoT / industrial technology",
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
        key: "tc_q2_top_three_business_outcomes",
        label: "What are the top three business outcomes for the next 6–12 months?",
        type: "rank",
        gridRows: [
          "Increase revenue / market share",
          "Improve project delivery and margins",
          "Reduce service delivery cost",
          "Improve customer experience / retention",
          "Accelerate product development",
          "Improve reliability / security",
          "Scale operations without equivalent hiring",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "tc_q2_largest_operational_constraint_affecting",
        label: "What is the largest operational constraint affecting performance?",
        type: "radio",
        options: [
          "Project delays or scope changes",
          "Skills shortages / resource utilisation",
          "Manual service desk or support workload",
          "Fragmented tools and data",
          "System downtime / recurring incidents",
          "Slow sales, proposals or onboarding",
          "Compliance, security or quality overhead",
          "Other"
        ]
      },
      {
        key: "tc_q2_estimated_financial_operational_impact",
        label: "What is the estimated financial or operational impact?",
        type: "radio",
        options: [
          "Less than ₹50,000 per month",
          "₹50,000–₹2 lakh per month",
          "₹2–₹5 lakh per month",
          "₹5–₹15 lakh per month",
          "More than ₹15 lakh per month",
          "Measured mainly in lost revenue / SLA penalties",
          "Not yet quantified",
          "Other"
        ]
      },
      {
        key: "tc_q2_performance_measures_reviewed_leadership",
        label: "Which performance measures are reviewed by leadership?",
        type: "checkbox",
        options: [
          "Revenue / recurring revenue growth",
          "Gross margin / project profitability",
          "Project delivery on time and budget",
          "Customer satisfaction / retention",
          "Service-level attainment / uptime",
          "Incident resolution / backlog",
          "Product adoption / usage",
          "Other"
        ]
      },
      {
        key: "tc_q2_improvement_would_make_meaningful",
        label: "What improvement would make a meaningful difference within six months?",
        type: "checkbox",
        options: [
          "5–10%",
          "11–20%",
          "21–30%",
          "31–40%",
          "More than 40%",
          "Achieve a defined SLA / delivery target",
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
        key: "tc_q3_core_business_systems_used",
        label: "Which core business systems are used?",
        type: "checkbox",
        options: [
          "CRM / sales automation",
          "ERP / finance / procurement",
          "Project / professional services management",
          "ITSM / service desk / ticketing",
          "Source control / DevOps / CI-CD",
          "Monitoring / observability / security tools",
          "HRMS / workforce management",
          "Other"
        ]
      },
      {
        key: "tc_q3_systems_connected",
        label: "How are systems connected?",
        type: "radio",
        options: [
          "Integrated platform with shared records",
          "APIs / middleware connect key systems",
          "Some integrations, many manual handoffs",
          "Separate systems by department / product",
          "Spreadsheets, email or manual transfer",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "tc_q3_data_sources_available_analysis",
        label: "Which data sources are available for analysis?",
        type: "checkbox",
        options: [
          "CRM, sales and customer records",
          "Project plans, time and delivery records",
          "Tickets, incidents and service history",
          "Product telemetry, logs and usage data",
          "Code repositories, test and release data",
          "Financial, billing and procurement records",
          "Security, audit and compliance records",
          "Other"
        ]
      },
      {
        key: "tc_q3_reliable_consistent_data",
        label: "How reliable and consistent is the data?",
        type: "radio",
        options: [
          "Governed, standardised and regularly checked",
          "Mostly reliable with known gaps",
          "Different formats / duplicate records",
          "Incomplete or frequently outdated",
          "Ownership and quality are unclear",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "tc_q3_data_access_permissions_managed",
        label: "How are data access and permissions managed?",
        type: "radio",
        options: [
          "Central identity and role-based access",
          "Permissions managed within each platform",
          "Manual approval by system owners",
          "Shared accounts / broad access in some areas",
          "Varies significantly by team",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "tc_q3_reporting_analysis_still_prepared",
        label: "What reporting or analysis is still prepared manually?",
        type: "checkbox",
        options: [
          "Sales pipeline / forecast reports",
          "Project status, effort and margin reports",
          "Service desk / SLA reports",
          "Product usage / adoption reports",
          "Infrastructure / security reports",
          "Management dashboards and board packs",
          "Other"
        ]
      }
    ]
  },
  {
    number: 4,
    key: "product_platform_technology_development",
    title: "4. Product, Platform & Technology Development",
    defaultDepartment: "IT / Data team",
    description: "",
    questions: [
      {
        key: "tc_q4_build_configure_maintain",
        label: "What do you build, configure or maintain?",
        type: "checkbox",
        options: [
          "Proprietary software / SaaS products",
          "Customer-specific applications",
          "Hardware / devices / embedded systems",
          "Cloud platforms / infrastructure solutions",
          "Data / AI / analytics products",
          "Networks / IoT / automation solutions",
          "Integrated multi-vendor solutions",
          "Other"
        ]
      },
      {
        key: "tc_q4_product_solution_requirements_captured",
        label: "How are product or solution requirements captured?",
        type: "checkbox",
        options: [
          "Formal product requirements / backlog",
          "Customer discovery and workshops",
          "Statements of work / technical specifications",
          "Email, calls and informal notes",
          "A mix depending on project",
          "Other"
        ]
      },
      {
        key: "tc_q4_changes_product_scope_requirements",
        label: "How are changes to product scope and requirements controlled?",
        type: "checkbox",
        options: [
          "Formal change-control workflow",
          "Backlog review and approval",
          "Project manager / product owner approval",
          "Customer approval by email",
          "Informal or inconsistent process",
          "Not applicable",
          "Other"
        ]
      },
      {
        key: "tc_q4_development_configuration_tasks_consume",
        label: "Which development or configuration tasks consume the most effort?",
        type: "checkbox",
        options: [
          "Requirements analysis and documentation",
          "Architecture / design decisions",
          "Coding, configuration or integration",
          "Testing and defect resolution",
          "Technical documentation",
          "Deployment and release preparation",
          "Other"
        ]
      },
      {
        key: "tc_q4_product_defects_enhancement_requests",
        label: "How are product defects, enhancement requests and technical debt tracked?",
        type: "checkbox",
        options: [
          "Central product backlog / issue tracker",
          "Separate tools by team",
          "Customer tickets and support escalations",
          "Spreadsheets / documents",
          "Informal team communication",
          "Other"
        ]
      },
      {
        key: "tc_q4_product_documentation_maintained",
        label: "How is product documentation maintained?",
        type: "checkbox",
        options: [
          "Version-controlled documentation",
          "Central knowledge base / documentation portal",
          "Generated from source or configuration",
          "Shared files maintained manually",
          "Documentation is often incomplete or outdated",
          "Other"
        ]
      }
    ]
  },
  {
    number: 5,
    key: "projects_implementation_delivery",
    title: "5. Projects, Implementation & Delivery",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "tc_q5_types_delivery_work_undertake",
        label: "What types of delivery work do you undertake?",
        type: "checkbox",
        options: [
          "Software / platform implementation",
          "Cloud migration / infrastructure deployment",
          "Hardware / network installation",
          "Systems integration / data migration",
          "Cybersecurity implementation",
          "Consulting / transformation projects",
          "Ongoing managed services",
          "Other"
        ]
      },
      {
        key: "tc_q5_many_active_customer_projects",
        label: "How many active customer projects or major work orders are typically managed?",
        type: "radio",
        options: [
          "1–5",
          "6–15",
          "16–30",
          "31–50",
          "51–100",
          "More than 100",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "tc_q5_project_plans_milestones_dependencies",
        label: "How are project plans, milestones and dependencies managed?",
        type: "checkbox",
        options: [
          "Project management platform",
          "Agile / sprint planning tools",
          "Gantt plans / spreadsheets",
          "Customer-specific tools",
          "Email and meetings",
          "Other"
        ]
      },
      {
        key: "tc_q5_often_projects_miss_planned",
        label: "How often do projects miss planned milestones?",
        type: "radio",
        options: [
          "Rarely",
          "Less than 10% of projects",
          "10–20%",
          "21–35%",
          "More than 35%",
          "Not measured",
          "Other"
        ]
      },
      {
        key: "tc_q5_main_causes_delivery_delays",
        label: "What are the main causes of delivery delays or overruns?",
        type: "checkbox",
        options: [
          "Unclear requirements / scope changes",
          "Resource or specialist availability",
          "Customer approvals / dependencies",
          "Technical complexity / integration issues",
          "Defects, rework or testing delays",
          "Vendor / hardware / cloud dependencies",
          "Other"
        ]
      },
      {
        key: "tc_q5_project_effort_cost_profitability",
        label: "How are project effort, cost and profitability monitored?",
        type: "checkbox",
        options: [
          "Time and cost tracked against budget",
          "Project profitability dashboards",
          "Periodic manual reviews",
          "Only at project completion",
          "Inconsistent across projects",
          "Other"
        ]
      }
    ]
  },
  {
    number: 6,
    key: "infrastructure_cloud_networks_operations",
    title: "6. Infrastructure, Cloud, Networks & Operations",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "tc_q6_environments_operate_support",
        label: "Which environments do you operate or support?",
        type: "checkbox",
        options: [
          "On-premises data centres",
          "Public cloud platforms",
          "Private / hybrid cloud",
          "Customer-managed infrastructure",
          "Networks / telecom environments",
          "Edge / IoT / industrial environments",
          "Multiple environment types",
          "Other"
        ]
      },
      {
        key: "tc_q6_operational_monitoring_capabilities_place",
        label: "Which operational monitoring capabilities are in place?",
        type: "checkbox",
        options: [
          "Central monitoring and alerting",
          "Logs, metrics and traces / observability",
          "Network and endpoint monitoring",
          "Cloud cost / resource monitoring",
          "Security information and event monitoring",
          "Manual checks and customer reports",
          "Other"
        ]
      },
      {
        key: "tc_q6_incidents_detected_prioritised_assigned",
        label: "How are incidents detected, prioritised and assigned?",
        type: "checkbox",
        options: [
          "Automated alerts create incidents",
          "Service desk triage and routing",
          "NOC / SOC or operations team",
          "Customer-reported tickets",
          "Manual coordination across teams",
          "Other"
        ]
      },
      {
        key: "tc_q6_approximate_frequency_priority_incidents",
        label: "What is the approximate frequency of priority incidents?",
        type: "radio",
        options: [
          "Less than 1 per month",
          "1–5 per month",
          "6–20 per month",
          "21–50 per month",
          "More than 50 per month",
          "Not tracked consistently",
          "Other"
        ]
      },
      {
        key: "tc_q6_recurring_incidents_root_causes",
        label: "How are recurring incidents and root causes investigated?",
        type: "checkbox",
        options: [
          "Formal problem management",
          "Post-incident reviews / RCA",
          "Trend analysis of ticket and monitoring data",
          "Specialist-led investigation",
          "Ad hoc troubleshooting",
          "Other"
        ]
      },
      {
        key: "tc_q6_backup_recovery_business_continuity",
        label: "How are backup, recovery and business continuity tested?",
        type: "radio",
        options: [
          "Scheduled and documented tests",
          "Periodic tests with some gaps",
          "Customer / vendor-managed testing",
          "Only after a major change or incident",
          "No formal test process",
          "Not sure",
          "Other"
        ]
      }
    ]
  },
  {
    number: 7,
    key: "cybersecurity_risk_quality_compliance",
    title: "7. Cybersecurity, Risk, Quality & Compliance",
    defaultDepartment: "IT / Data team",
    description: "",
    questions: [
      {
        key: "tc_q7_security_assurance_frameworks_obligations",
        label: "Which security and assurance frameworks or obligations apply?",
        type: "checkbox",
        options: [
          "ISO 27001 / information security",
          "SOC 2 / customer assurance",
          "PCI DSS / payment data",
          "Privacy / data protection laws",
          "Sector-specific or government requirements",
          "Customer contractual security requirements",
          "No formal framework / not sure",
          "Other"
        ]
      },
      {
        key: "tc_q7_vulnerabilities_security_findings_managed",
        label: "How are vulnerabilities and security findings managed?",
        type: "checkbox",
        options: [
          "Central vulnerability management workflow",
          "Security tools create tracked tickets",
          "Periodic assessments / penetration tests",
          "Vendor or customer reports",
          "Manual tracking / spreadsheets",
          "Other"
        ]
      },
      {
        key: "tc_q7_security_tasks_require_most",
        label: "Which security tasks require the most manual effort?",
        type: "checkbox",
        options: [
          "Access reviews and user provisioning",
          "Alert triage and investigation",
          "Evidence collection for audits",
          "Policy / control documentation",
          "Vulnerability remediation tracking",
          "Third-party risk assessments",
          "Other"
        ]
      },
      {
        key: "tc_q7_software_solution_quality_validated",
        label: "How is software or solution quality validated before release?",
        type: "radio",
        options: [
          "Automated test suites and quality gates",
          "Peer review and formal approval",
          "Manual functional / acceptance testing",
          "Customer UAT / sign-off",
          "Varies by product or project",
          "Other"
        ]
      },
      {
        key: "tc_q7_actions_must_remain_subject",
        label: "Which actions must remain subject to authorised human approval?",
        type: "checkbox",
        options: [
          "Production deployments / rollback decisions",
          "Privileged access or security changes",
          "Incident containment affecting customer systems",
          "Data deletion / export / disclosure",
          "Compliance exceptions and audit sign-off",
          "Financial commitments / customer contract changes",
          "Other"
        ]
      }
    ]
  },
  {
    number: 8,
    key: "sales_procurement_partner_ecosystem",
    title: "8. Sales, Procurement & Partner Ecosystem",
    defaultDepartment: "Procurement / Supply Chain",
    description: "",
    questions: [
      {
        key: "tc_q8_new_opportunities_customer_requirements",
        label: "How are new opportunities and customer requirements captured?",
        type: "checkbox",
        options: [
          "CRM and structured discovery process",
          "RFP / tender management",
          "Partner / reseller referrals",
          "Website and inbound enquiries",
          "Account manager notes and email",
          "Spreadsheets / informal channels",
          "Other"
        ]
      },
      {
        key: "tc_q8_pre_sales_activities_consume",
        label: "Which pre-sales activities consume the most time?",
        type: "checkbox",
        options: [
          "Technical discovery and solution design",
          "Proposal / RFP response preparation",
          "Product and vendor comparisons",
          "Effort estimation and costing",
          "Demo / proof-of-concept preparation",
          "Security questionnaires and due diligence",
          "Other"
        ]
      },
      {
        key: "tc_q8_technology_vendors_cloud_providers",
        label: "How are technology vendors, cloud providers and licences managed?",
        type: "checkbox",
        options: [
          "Central vendor / asset management system",
          "Procurement or finance platform",
          "Separate team-owned records",
          "Spreadsheets and renewal reminders",
          "Managed by customer / partner",
          "Other"
        ]
      },
      {
        key: "tc_q8_supply_vendor_challenges_occur",
        label: "What supply or vendor challenges occur most often?",
        type: "checkbox",
        options: [
          "Price / licence changes",
          "Hardware or component lead times",
          "Cloud capacity / service availability",
          "Vendor support or SLA issues",
          "Compatibility / version changes",
          "Contract and renewal visibility",
          "Other"
        ]
      },
      {
        key: "tc_q8_customer_contracts_slas_renewals",
        label: "How are customer contracts, SLAs and renewals monitored?",
        type: "checkbox",
        options: [
          "Central contract lifecycle system",
          "CRM reminders and account workflows",
          "Project / service management platform",
          "Manual calendar / spreadsheet tracking",
          "Account manager follow-up",
          "Other"
        ]
      }
    ]
  },
  {
    number: 9,
    key: "customer_support_managed_services_adoption",
    title: "9. Customer Support, Managed Services & Adoption",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "tc_q9_post_sale_services_provide",
        label: "Which post-sale services do you provide?",
        type: "checkbox",
        options: [
          "Helpdesk / technical support",
          "Managed IT / infrastructure services",
          "Cloud operations / monitoring",
          "Software maintenance and upgrades",
          "Customer success / adoption",
          "Warranty / repair / field support",
          "No ongoing support services",
          "Other"
        ]
      },
      {
        key: "tc_q9_monthly_volume_customer_tickets",
        label: "What is the monthly volume of customer tickets or service requests?",
        type: "radio",
        options: [
          "Under 500",
          "500–2,000",
          "2,001–10,000",
          "10,001–25,000",
          "25,001–50,000",
          "More than 50,000",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "tc_q9_service_requests_classified_routed",
        label: "How are service requests classified and routed?",
        type: "checkbox",
        options: [
          "Automated category and priority rules",
          "Service catalogue / structured forms",
          "Agent or engineer triage",
          "Customer-specific queues",
          "Manual assignment",
          "Other"
        ]
      },
      {
        key: "tc_q9_support_activities_most_repetitive",
        label: "Which support activities are most repetitive?",
        type: "checkbox",
        options: [
          "Password / access guidance (without sharing credentials)",
          "Standard configuration / how-to questions",
          "Status updates and ticket summaries",
          "Log review and initial diagnosis",
          "Knowledge article / runbook search",
          "Routine service reports",
          "Other"
        ]
      },
      {
        key: "tc_q9_customer_service_levels_satisfaction",
        label: "How are customer service levels and satisfaction monitored?",
        type: "checkbox",
        options: [
          "SLA dashboards and alerts",
          "CSAT / NPS surveys",
          "Service review meetings",
          "Customer success health scores",
          "Manual reporting",
          "Not measured consistently",
          "Other"
        ]
      },
      {
        key: "tc_q9_product_adoption_renewals_customer",
        label: "How are product adoption, renewals and customer risks identified?",
        type: "checkbox",
        options: [
          "Usage analytics and customer health scoring",
          "CRM / account manager reviews",
          "Support ticket and complaint trends",
          "Renewal calendar and engagement signals",
          "Manual account reviews",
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
        key: "tc_q10_finance_commercial_activities_require",
        label: "Which finance and commercial activities require the most manual effort?",
        type: "checkbox",
        options: [
          "Project costing and margin analysis",
          "Recurring billing / usage reconciliation",
          "Timesheet and expense validation",
          "Vendor invoice and purchase-order matching",
          "Licence / subscription renewals",
          "Revenue recognition / contract reporting",
          "Other"
        ]
      },
      {
        key: "tc_q10_employee_skills_technical_certifications",
        label: "How are employee skills and technical certifications tracked?",
        type: "checkbox",
        options: [
          "Skills matrix / HR platform",
          "Learning management system",
          "Project staffing records",
          "Manager-maintained spreadsheets",
          "Informal knowledge of team leads",
          "Other"
        ]
      },
      {
        key: "tc_q10_people_assigned_projects_support",
        label: "How are people assigned to projects and support queues?",
        type: "checkbox",
        options: [
          "Skills and capacity planning tool",
          "Resource management platform",
          "Team lead / manager allocation",
          "Manual spreadsheets",
          "Customer or contract-specific assignment",
          "Other"
        ]
      },
      {
        key: "tc_q10_hr_administrative_workflows_most",
        label: "Which HR or administrative workflows are most repetitive?",
        type: "checkbox",
        options: [
          "Recruitment screening and interview coordination",
          "Employee onboarding / offboarding",
          "Training and certification reminders",
          "Timesheets, leave and attendance",
          "Policy acknowledgements and records",
          "Internal IT / HR service requests",
          "Other"
        ]
      },
      {
        key: "tc_q10_reports_prepared_manually_management",
        label: "Which reports are prepared manually for management?",
        type: "checkbox",
        options: [
          "Revenue, margin and cash-flow reports",
          "Project portfolio and utilisation reports",
          "Service performance / SLA reports",
          "Product / engineering delivery reports",
          "Security / compliance evidence packs",
          "Workforce and skills reports",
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
        key: "tc_q11_current_level_ai_automation",
        label: "What is your current level of AI and automation adoption?",
        type: "radio",
        options: [
          "No current use",
          "Individual productivity tools",
          "Pilots in selected teams",
          "Automated workflows using rules / APIs",
          "AI integrated into customer or internal processes",
          "AI is part of core products / services",
          "Other"
        ]
      },
      {
        key: "tc_q11_workflows_strongest_candidates_initial",
        label: "Which workflows are the strongest candidates for an initial improvement?",
        type: "checkbox",
        options: [
          "RFP, proposal and technical documentation",
          "Project planning, status and risk reporting",
          "Service desk triage and agent assistance",
          "Incident correlation and operational summaries",
          "Knowledge retrieval across approved documentation",
          "Quality, testing and release support",
          "Finance, procurement and workforce administration",
          "Other"
        ]
      },
      {
        key: "tc_q11_ai_deployment_approach_acceptable",
        label: "Which AI deployment approach is acceptable?",
        type: "checkbox",
        options: [
          "Internal assistant for employees",
          "AI embedded in existing business systems",
          "Customer-facing assistant for approved tasks",
          "Private / dedicated environment",
          "Cloud AI with approved data controls",
          "Case-by-case based on risk and data",
          "Not yet decided",
          "Other"
        ]
      },
      {
        key: "tc_q11_safeguards_required",
        label: "What safeguards are required?",
        type: "radio",
        options: [
          "Role-based access and least privilege",
          "No training on confidential customer data without approval",
          "Data residency / retention controls",
          "Audit logs and traceability",
          "Human approval for high-impact actions",
          "Security testing and ongoing monitoring",
          "Other"
        ]
      },
      {
        key: "tc_q11_preferred_initial_implementation_timeframe",
        label: "What is your preferred initial implementation timeframe?",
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
        key: "tc_q11_budget_range_has_been",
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
        key: "tc_q11_will_sponsor_evaluate_approve",
        label: "Who will sponsor, evaluate and approve an AI / automation initiative?",
        type: "checkbox",
        options: [
          "Business owner / executive leadership",
          "Technology / IT leadership",
          "Operations / delivery leadership",
          "Product / engineering leadership",
          "Security / risk / compliance",
          "Finance / procurement",
          "Other"
        ]
      },
      {
        key: "tc_q11_measurable_outcome_would_like",
        label: "What measurable outcome would you like to achieve within six months?",
        type: "checkbox",
        options: [
          "Lower project delivery effort / overruns",
          "Faster incident resolution / improved uptime",
          "Reduced support workload and cost",
          "Faster proposal / RFP turnaround",
          "Improved product quality / release cycle",
          "Better utilisation / profitability",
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
        key: "tc_q12_restrictions_dependencies_should_considered",
        label: "What restrictions or dependencies should be considered?",
        type: "radio",
        options: [
          "Customer confidentiality / contractual restrictions",
          "Privacy / regulated or sensitive data",
          "Security clearance / restricted environments",
          "Legacy platforms or limited APIs",
          "Vendor licensing / usage terms",
          "Critical uptime / change-control requirements",
          "No known restrictions",
          "Other"
        ]
      },
      {
        key: "tc_q12_workflow_should_examined_first",
        label: "Which workflow should be examined first in a detailed process review?",
        type: "checkbox",
        options: [
          "Pre-sales and proposal workflow",
          "Project delivery and resource planning",
          "IT operations / incident management",
          "Customer support / managed services",
          "Product engineering and quality",
          "Security / compliance evidence collection",
          "Other"
        ]
      },
      {
        key: "tc_q12_please_describe_important_process",
        label: "Please describe any important process, exception or technology context not covered above.",
        type: "textarea"
      },
      {
        key: "tc_q12_should_validate_current_workflow",
        label: "Who should validate the current workflow and review proposed opportunities?",
        type: "textarea"
      },
      {
        key: "tc_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is an accurate high-level representation of our organisation and technology operations.",
        required: true
      }
    ]
  }
];
