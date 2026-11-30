import type { SectionDefinition } from "./hospital-seed";

/** Software Industry - converted from A2000_Software_Industry_Discovery_Questions. */
export const SOFTWARE_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "sw_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "sw_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "sw_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "sw_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "sw_q1_software_business_model_best",
        label: "Which software business model best describes your organisation?",
        type: "radio",
        options: [
          "SaaS / subscription software",
          "Packaged / licensed software product",
          "Custom software development",
          "IT / software consulting and services",
          "Platform / marketplace technology",
          "Software implementation / managed support",
          "Other"
        ]
      },
      {
        key: "sw_q1_types_software_build_sell",
        label: "Which types of software do you build, sell or support?",
        type: "checkbox",
        options: [
          "Web applications / portals",
          "Mobile applications",
          "Enterprise / ERP / CRM systems",
          "Data / analytics / AI products",
          "Developer tools / infrastructure software",
          "Embedded / industry-specific software",
          "Other"
        ]
      },
      {
        key: "sw_q1_main_customers",
        label: "Who are your main customers?",
        type: "checkbox",
        options: [
          "Consumers / individual users",
          "Small and medium businesses",
          "Large enterprises",
          "Government / public sector",
          "Technology partners / resellers",
          "Mixed customer base",
          "Other"
        ]
      },
      {
        key: "sw_q1_software_primarily_delivered",
        label: "How is your software primarily delivered?",
        type: "radio",
        options: [
          "Cloud-hosted SaaS",
          "Customer-managed cloud / private cloud",
          "On-premises installation",
          "Mobile / desktop application",
          "API / platform services",
          "Combination of delivery models",
          "Other"
        ]
      },
      {
        key: "sw_q1_approximately_many_employees_regular",
        label: "Approximately how many employees and regular contractors work in the organisation?",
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
      },
      {
        key: "sw_q1_many_active_products_applications",
        label: "How many active products, applications or major customer projects do you manage?",
        type: "radio",
        options: [
          "1",
          "2–5",
          "6–20",
          "21–50",
          "More than 50",
          "Varies by client / portfolio",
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
        key: "sw_q2_top_three_business_priorities",
        label: "What are your top three business priorities for the next 12 months?",
        type: "rank",
        gridRows: [
          "Increase recurring revenue / new sales",
          "Improve customer retention and expansion",
          "Accelerate product delivery / releases",
          "Improve software quality and reliability",
          "Reduce engineering / cloud operating costs",
          "Expand product capabilities / markets",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "sw_q2_operational_problem_currently_causes",
        label: "Which operational problem currently causes the greatest difficulty?",
        type: "checkbox",
        options: [
          "Slow development / delivery cycle",
          "Defects, incidents or production downtime",
          "Unclear requirements / scope changes",
          "Manual testing / deployment / support work",
          "Customer onboarding / adoption challenges",
          "Talent capacity / coordination",
          "Other"
        ]
      },
      {
        key: "sw_q2_estimated_monthly_financial_impact",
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
        key: "sw_q2_performance_indicators_regularly_review",
        label: "Which performance indicators do you regularly review?",
        type: "checkbox",
        options: [
          "Revenue / ARR / MRR / project margin",
          "Lead-to-customer conversion / churn",
          "Development lead time / release frequency",
          "Defect rate / escaped defects",
          "Availability / incident response / MTTR",
          "Support resolution / customer satisfaction",
          "Other"
        ]
      },
      {
        key: "sw_q2_three_measurable_improvements_would",
        label: "Which three measurable improvements would make the biggest difference within six months?",
        type: "checkbox",
        options: [
          "Faster feature delivery",
          "Fewer production defects / incidents",
          "Lower support and maintenance effort",
          "Improved customer adoption / retention",
          "Higher developer productivity",
          "Lower infrastructure / cloud cost",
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
        key: "sw_q3_tools_platforms_currently_used",
        label: "Which tools and platforms are currently used?",
        type: "checkbox",
        options: [
          "Source control / code hosting",
          "Project / issue tracking",
          "CI/CD and release automation",
          "Cloud / infrastructure management",
          "Testing / monitoring / observability",
          "CRM / support / finance systems",
          "Other"
        ]
      },
      {
        key: "sw_q3_product_requirements_architecture_decisions",
        label: "How are product requirements, architecture decisions and technical documentation maintained?",
        type: "checkbox",
        options: [
          "Central knowledge base with ownership",
          "Product / engineering management tools",
          "Repository documentation",
          "Shared documents / spreadsheets",
          "Team messages and individual files",
          "Inconsistent across projects",
          "Other"
        ]
      },
      {
        key: "sw_q3_reliable_complete_operational_product",
        label: "How reliable and complete are your operational and product data?",
        type: "radio",
        options: [
          "Well-defined and consistently maintained",
          "Mostly reliable with some gaps",
          "Data spread across multiple systems",
          "Significant missing / duplicate records",
          "Mostly unstructured / manual",
          "Not assessed",
          "Not sure"
        ]
      },
      {
        key: "sw_q3_development_customer_support_finance",
        label: "How are development, customer, support and finance systems connected?",
        type: "checkbox",
        options: [
          "Integrated platforms / APIs",
          "Some integrations",
          "Scheduled imports / exports",
          "Manual spreadsheet transfers",
          "Separate systems with manual re-entry",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "sw_q3_data_teams_access_analysis",
        label: "Which data can teams access for analysis?",
        type: "checkbox",
        options: [
          "Product usage / telemetry",
          "Code, build and deployment metrics",
          "Defects, incidents and test results",
          "Customer feedback / support tickets",
          "Sales, subscription and billing data",
          "Cloud usage / cost / performance",
          "Other"
        ]
      }
    ]
  },
  {
    number: 4,
    key: "product_strategy_requirements_design",
    title: "4. Product Strategy, Requirements & Design",
    defaultDepartment: "Product / Specialist teams",
    description: "",
    questions: [
      {
        key: "sw_q4_product_ideas_customer_requests",
        label: "How are product ideas, customer requests and feature priorities collected?",
        type: "checkbox",
        options: [
          "Central product management platform",
          "Customer feedback / research process",
          "Sales and account team requests",
          "Support ticket trends",
          "Leadership / roadmap discussions",
          "Spreadsheets / informal messages",
          "Other"
        ]
      },
      {
        key: "sw_q4_requirements_documented_approved_before",
        label: "How are requirements documented and approved before development?",
        type: "radio",
        options: [
          "Structured user stories / acceptance criteria",
          "Product requirement documents",
          "Customer specifications / statements of work",
          "Workshops and verbal discussions",
          "Team-level issue descriptions",
          "Varies by project",
          "Other"
        ]
      },
      {
        key: "sw_q4_product_roadmaps_dependencies_delivery",
        label: "How are product roadmaps, dependencies and delivery estimates maintained?",
        type: "radio",
        options: [
          "Integrated roadmap / planning platform",
          "Project management tools",
          "Product manager spreadsheets",
          "Engineering lead judgement",
          "Customer-specific plans",
          "No consistent roadmap",
          "Other"
        ]
      },
      {
        key: "sw_q4_frequently_requirements_priorities_change",
        label: "How frequently do requirements or priorities change after work begins?",
        type: "radio",
        options: [
          "Rarely",
          "A few times per quarter",
          "Monthly",
          "Weekly",
          "Several times per week",
          "Not tracked",
          "Not sure"
        ]
      },
      {
        key: "sw_q4_user_experience_interface_design",
        label: "How are user experience, interface design and accessibility reviewed?",
        type: "checkbox",
        options: [
          "Formal design system and usability testing",
          "Design reviews and prototypes",
          "Customer / stakeholder feedback",
          "Developer-led review",
          "Ad hoc review",
          "Not consistently reviewed",
          "Other"
        ]
      },
      {
        key: "sw_q4_causes_most_rework_before",
        label: "What causes the most rework before a feature or project is completed?",
        type: "checkbox",
        options: [
          "Unclear requirements / acceptance criteria",
          "Late scope changes",
          "Design / usability issues",
          "Technical dependencies / integration gaps",
          "Insufficient testing",
          "Customer review / approval delays",
          "Other"
        ]
      }
    ]
  },
  {
    number: 5,
    key: "software_development_engineering",
    title: "5. Software Development & Engineering",
    defaultDepartment: "Product / Specialist teams",
    description: "",
    questions: [
      {
        key: "sw_q5_development_methods_primarily_used",
        label: "Which development methods are primarily used?",
        type: "checkbox",
        options: [
          "Agile / Scrum",
          "Kanban",
          "DevOps / continuous delivery",
          "Waterfall / milestone-based",
          "Hybrid approach",
          "Varies by team / client",
          "Other"
        ]
      },
      {
        key: "sw_q5_engineering_work_assigned_progress",
        label: "How is engineering work assigned and progress monitored?",
        type: "radio",
        options: [
          "Issue / sprint management platform",
          "Engineering manager / team lead allocation",
          "Developer self-selection",
          "Customer project plans",
          "Spreadsheets / status meetings",
          "Varies across teams",
          "Other"
        ]
      },
      {
        key: "sw_q5_activities_consume_most_developer",
        label: "Which activities consume the most developer time outside feature development?",
        type: "checkbox",
        options: [
          "Code review / approvals",
          "Debugging / defect fixing",
          "Documentation",
          "Environment setup / configuration",
          "Dependency / integration work",
          "Meetings / status reporting",
          "Other"
        ]
      },
      {
        key: "sw_q5_coding_standards_architecture_patterns",
        label: "How are coding standards, architecture patterns and reusable components maintained?",
        type: "checkbox",
        options: [
          "Enforced standards and shared libraries",
          "Code review guidelines",
          "Architecture documentation",
          "Team conventions",
          "Individual developer practices",
          "Inconsistent across projects",
          "Other"
        ]
      },
      {
        key: "sw_q5_technical_debt_dependencies_legacy",
        label: "How are technical debt, dependencies and legacy code risks identified and prioritised?",
        type: "checkbox",
        options: [
          "Dedicated technical debt backlog",
          "Automated code / dependency scanning",
          "Architecture reviews",
          "Incident / defect-driven prioritisation",
          "Developer judgement",
          "Not tracked consistently",
          "Other"
        ]
      },
      {
        key: "sw_q5_much_engineering_effort_spent",
        label: "How much engineering effort is spent on repetitive or manual tasks each week?",
        type: "radio",
        options: [
          "Under 5 hours per team",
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
    number: 6,
    key: "testing_quality_assurance_release_management",
    title: "6. Testing, Quality Assurance & Release Management",
    defaultDepartment: "Quality, Risk & Compliance",
    description: "",
    questions: [
      {
        key: "sw_q6_testing_activities_performed",
        label: "Which testing activities are performed?",
        type: "checkbox",
        options: [
          "Unit testing",
          "Integration / API testing",
          "UI / end-to-end testing",
          "Performance / load testing",
          "Security testing",
          "User acceptance testing",
          "Other"
        ]
      },
      {
        key: "sw_q6_much_testing_automated",
        label: "How much of your testing is automated?",
        type: "radio",
        options: [
          "More than 80%",
          "51–80%",
          "21–50%",
          "1–20%",
          "Mostly manual",
          "Not measured",
          "Not sure"
        ]
      },
      {
        key: "sw_q6_test_cases_test_data",
        label: "How are test cases and test data created and maintained?",
        type: "checkbox",
        options: [
          "Central test management platform",
          "Automated test generation / fixtures",
          "Team-owned test suites",
          "Spreadsheets / documents",
          "Manual tester preparation",
          "Inconsistent across products",
          "Other"
        ]
      },
      {
        key: "sw_q6_defects_classified_assigned_tracked",
        label: "How are defects classified, assigned and tracked to closure?",
        type: "radio",
        options: [
          "Central defect management workflow",
          "Issue tracker with severity rules",
          "QA team triage",
          "Developer / team lead assignment",
          "Email / messaging",
          "No consistent process",
          "Other"
        ]
      },
      {
        key: "sw_q6_releases_approved_deployed",
        label: "How are releases approved and deployed?",
        type: "checkbox",
        options: [
          "Automated CI/CD with approval gates",
          "Scheduled release management process",
          "Manual deployment checklist",
          "Customer / change-board approval",
          "Team lead approval",
          "Different processes by product",
          "Other"
        ]
      },
      {
        key: "sw_q6_most_common_reasons_release",
        label: "What are the most common reasons for release delays or rollbacks?",
        type: "checkbox",
        options: [
          "Failed tests / quality issues",
          "Environment / configuration problems",
          "Dependency / integration failures",
          "Security / compliance review",
          "Customer acceptance / approval",
          "Capacity / coordination constraints",
          "Other"
        ]
      }
    ]
  },
  {
    number: 7,
    key: "cloud_infrastructure_security_reliability",
    title: "7. Cloud, Infrastructure, Security & Reliability",
    defaultDepartment: "Quality, Risk & Compliance",
    description: "",
    questions: [
      {
        key: "sw_q7_where_production_workloads_hosted",
        label: "Where are production workloads hosted?",
        type: "checkbox",
        options: [
          "Public cloud",
          "Private cloud",
          "On-premises data centre",
          "Hybrid / multi-cloud",
          "Customer-managed infrastructure",
          "Third-party managed hosting",
          "Other"
        ]
      },
      {
        key: "sw_q7_infrastructure_provisioning_configuration_scaling",
        label: "How are infrastructure provisioning, configuration and scaling managed?",
        type: "radio",
        options: [
          "Infrastructure as code / automation",
          "Cloud management platform",
          "Scripts and templates",
          "Manual operations",
          "Managed service provider",
          "Varies by environment",
          "Other"
        ]
      },
      {
        key: "sw_q7_application_availability_errors_performance",
        label: "How are application availability, errors and performance monitored?",
        type: "checkbox",
        options: [
          "Central observability platform with alerts",
          "APM / log aggregation tools",
          "Cloud-native monitoring",
          "Manual checks and customer reports",
          "Separate tools by team",
          "Not monitored consistently",
          "Other"
        ]
      },
      {
        key: "sw_q7_incidents_prioritised_escalated_resolved",
        label: "How are incidents prioritised, escalated and resolved?",
        type: "checkbox",
        options: [
          "Incident management workflow / on-call rotation",
          "Service desk / ticketing system",
          "Engineering team escalation",
          "Messaging / phone coordination",
          "Post-incident review process",
          "Informal / ad hoc response",
          "Other"
        ]
      },
      {
        key: "sw_q7_security_vulnerabilities_access_permissions",
        label: "How are security vulnerabilities, access permissions and software dependencies managed?",
        type: "checkbox",
        options: [
          "Formal security programme and automated scanning",
          "Regular audits / penetration tests",
          "Cloud / endpoint security tools",
          "Manual review by engineering",
          "External security provider",
          "Limited formal process",
          "Other"
        ]
      },
      {
        key: "sw_q7_backups_disaster_recovery_business",
        label: "How are backups, disaster recovery and business continuity tested?",
        type: "checkbox",
        options: [
          "Regular documented recovery tests",
          "Automated backups with periodic restore tests",
          "Backup monitoring only",
          "Manual / ad hoc testing",
          "Managed by hosting provider",
          "Not sure",
          "Other"
        ]
      }
    ]
  },
  {
    number: 8,
    key: "customer_onboarding_support_success",
    title: "8. Customer Onboarding, Support & Success",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "sw_q8_new_customers_users_onboarded",
        label: "How are new customers or users onboarded?",
        type: "radio",
        options: [
          "Automated signup / provisioning workflow",
          "Customer success / implementation team",
          "Guided onboarding sessions",
          "Manual account and configuration setup",
          "Partner-led onboarding",
          "Varies by customer size",
          "Other"
        ]
      },
      {
        key: "sw_q8_customer_support_requests_received",
        label: "How are customer support requests received and tracked?",
        type: "checkbox",
        options: [
          "Central helpdesk / ticketing platform",
          "In-app support / chat",
          "Email / phone",
          "Customer success / account managers",
          "Messaging / social channels",
          "Separate channels without central tracking",
          "Other"
        ]
      },
      {
        key: "sw_q8_support_issues_occur_most",
        label: "Which support issues occur most frequently?",
        type: "checkbox",
        options: [
          "How-to / product usage questions",
          "Access / login / configuration issues",
          "Bugs / performance problems",
          "Integration / API questions",
          "Billing / subscription questions",
          "Feature requests / change requests",
          "Other"
        ]
      },
      {
        key: "sw_q8_support_tickets_prioritised_routed",
        label: "How are support tickets prioritised and routed?",
        type: "radio",
        options: [
          "Automated classification and routing",
          "Severity / SLA-based queue",
          "Product or technical team assignment",
          "Manual support-agent triage",
          "Customer account priority",
          "No consistent rules",
          "Other"
        ]
      },
      {
        key: "sw_q8_measure_customer_adoption_satisfaction",
        label: "How do you measure customer adoption, satisfaction and retention?",
        type: "checkbox",
        options: [
          "Product usage / engagement analytics",
          "Customer health scores",
          "NPS / satisfaction surveys",
          "Renewal / churn reports",
          "Support volume and resolution trends",
          "Account manager feedback",
          "Other"
        ]
      },
      {
        key: "sw_q8_customer_feedback_recurring_support",
        label: "How are customer feedback and recurring support issues shared with product and engineering?",
        type: "checkbox",
        options: [
          "Integrated feedback / product workflow",
          "Regular product review meetings",
          "Issue tracker / roadmap updates",
          "Manual reports / spreadsheets",
          "Informal team messages",
          "Not consistently shared",
          "Other"
        ]
      }
    ]
  },
  {
    number: 9,
    key: "sales_implementation_subscription_partner_operations",
    title: "9. Sales, Implementation, Subscription & Partner Operations",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "sw_q9_leads_opportunities_sales_pipelines",
        label: "How are leads, opportunities and sales pipelines managed?",
        type: "checkbox",
        options: [
          "CRM with defined sales stages",
          "Sales engagement / pipeline platform",
          "Spreadsheets",
          "Account manager records",
          "Partner / reseller referrals",
          "Informal tracking",
          "Other"
        ]
      },
      {
        key: "sw_q9_proposals_statements_work_implementation",
        label: "How are proposals, statements of work and implementation estimates prepared?",
        type: "radio",
        options: [
          "Standard templates and pricing rules",
          "CPQ / quoting platform",
          "Project estimation tools",
          "Manual documents and spreadsheets",
          "Technical team estimates case by case",
          "Varies by customer",
          "Other"
        ]
      },
      {
        key: "sw_q9_subscription_products_plans_usage",
        label: "For subscription products, how are plans, usage, renewals and billing managed?",
        type: "checkbox",
        options: [
          "Integrated subscription billing platform",
          "ERP / finance system",
          "Payment provider plus spreadsheets",
          "Manual invoices and renewal reminders",
          "Customer-specific contracts",
          "Not applicable",
          "Other"
        ]
      },
      {
        key: "sw_q9_implementation_projects_integrations_customer",
        label: "How are implementation projects, integrations and customer migrations managed?",
        type: "radio",
        options: [
          "Project management platform and milestones",
          "Implementation playbooks",
          "Customer-specific project plans",
          "Technical team coordination",
          "Spreadsheets / email",
          "Varies by project",
          "Other"
        ]
      },
      {
        key: "sw_q9_channel_partners_resellers_technology",
        label: "How are channel partners, resellers and technology vendors managed?",
        type: "checkbox",
        options: [
          "Partner relationship management platform",
          "Formal partner portal and scorecards",
          "CRM / vendor management records",
          "Email and spreadsheets",
          "Individual relationship owners",
          "Not applicable",
          "Other"
        ]
      },
      {
        key: "sw_q9_commonly_causes_delays_customer",
        label: "What commonly causes delays in customer implementation or go-live?",
        type: "checkbox",
        options: [
          "Incomplete customer requirements / data",
          "Integration or migration complexity",
          "Environment / access readiness",
          "Customer testing / approvals",
          "Resource availability",
          "Scope changes / customisation",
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
        key: "sw_q10_finance_activities_require_most",
        label: "Which finance activities require the most manual effort?",
        type: "checkbox",
        options: [
          "Project costing / margin reporting",
          "Subscription billing / revenue reconciliation",
          "Vendor invoice processing",
          "Expense and payment reconciliation",
          "Collections / overdue account follow-up",
          "Month-end reporting",
          "Other"
        ]
      },
      {
        key: "sw_q10_employee_attendance_payroll_leave",
        label: "How are employee attendance, payroll, leave and performance records maintained?",
        type: "checkbox",
        options: [
          "Integrated HR system",
          "Separate HR / payroll software",
          "Biometric plus spreadsheets",
          "Manual records",
          "Outsourced provider",
          "Other"
        ]
      },
      {
        key: "sw_q10_employee_skills_certifications_training",
        label: "How are employee skills, certifications, training and project allocations tracked?",
        type: "checkbox",
        options: [
          "Skills / resource management platform",
          "HR or learning management system",
          "Project staffing tools",
          "Manager-maintained spreadsheets",
          "Individual records",
          "Not consistently tracked",
          "Other"
        ]
      },
      {
        key: "sw_q10_administrative_activities_involve_repeated",
        label: "Which administrative activities involve repeated data entry or document handling?",
        type: "checkbox",
        options: [
          "Contracts / statements of work",
          "Project status and timesheet reports",
          "Invoices / purchase orders",
          "Customer onboarding documents",
          "HR / recruitment records",
          "Compliance / audit evidence",
          "Other"
        ]
      },
      {
        key: "sw_q10_much_staff_time_spent",
        label: "How much staff time is spent preparing repetitive management reports each week?",
        type: "radio",
        options: [
          "Under 2 hours",
          "2–5 hours",
          "6–15 hours",
          "16–30 hours",
          "More than 30 hours",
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
        key: "sw_q11_has_organisation_already_tested",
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
        key: "sw_q11_work_areas_should_assessed",
        label: "Which work areas should be assessed first for AI / automation opportunities?",
        type: "checkbox",
        options: [
          "Requirements, product documentation and planning",
          "Software development and code review support",
          "Testing, QA and release workflows",
          "Cloud operations, monitoring and incident response",
          "Customer support, onboarding and success",
          "Sales, finance and internal administration",
          "Other"
        ]
      },
      {
        key: "sw_q11_level_human_review_should",
        label: "What level of human review should apply to AI-generated code, analysis or operational actions?",
        type: "radio",
        options: [
          "AI drafts / recommends; staff review all outputs",
          "AI may assist low-risk tasks with automated checks",
          "Human approval before code merge / production release",
          "Human approval for security, access and customer data changes",
          "Controlled pilot with defined evaluation criteria",
          "To be determined",
          "Other"
        ]
      },
      {
        key: "sw_q11_expected_timeframe_starting_suitable",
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
        key: "sw_q11_budget_range_could_considered",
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
        key: "sw_q11_would_evaluate_approve_own",
        label: "Who would evaluate, approve and own an AI / automation project?",
        type: "checkbox",
        options: [
          "Founder / business leadership",
          "CTO / engineering head",
          "Product / delivery head",
          "Customer success / operations head",
          "Finance / security / compliance leads",
          "Joint cross-functional team",
          "Other"
        ]
      },
      {
        key: "sw_q11_would_successful_six_month",
        label: "What would a successful six-month outcome look like? Please include measurable targets where possible.",
        type: "checkbox",
        options: [
          "Shorter development lead time",
          "Higher automated test coverage / fewer escaped defects",
          "Reduced incident resolution time",
          "Lower cloud / infrastructure cost",
          "Faster customer onboarding / support resolution",
          "Reduced repetitive engineering / admin hours",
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
        key: "sw_q12_products_engineering_teams_customer",
        label: "Which products, engineering teams, customer segments or business processes should be included in an initial assessment?",
        type: "textarea"
      },
      {
        key: "sw_q12_there_customer_confidentiality_intellectual",
        label: "Are there any customer confidentiality, intellectual property, data residency, security, regulatory or contractual restrictions we should understand?",
        type: "textarea"
      },
      {
        key: "sw_q12_please_describe_important_workflow",
        label: "Please describe an important workflow not covered above, including who performs it, how often it occurs and where delays or rework arise.",
        type: "textarea"
      },
      {
        key: "sw_q12_should_participate_follow_up",
        label: "Who should participate in a follow-up product, engineering or operations walkthrough?",
        type: "textarea"
      },
      {
        key: "sw_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is accurate to the best of my knowledge and may be used by A2000 to prepare the AI Enablement discovery assessment.",
        required: true
      }
    ]
  }
];
