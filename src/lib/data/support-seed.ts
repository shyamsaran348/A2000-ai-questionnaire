import type { SectionDefinition } from "./hospital-seed";

/** Support Industry - converted from A2000_Support_Industry_Discovery_Questions. */
export const SUPPORT_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "su_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "su_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "su_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "su_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "su_q1_support_services_organisation_provide",
        label: "Which support services does your organisation provide?",
        type: "checkbox",
        options: [
          "Customer support / contact centre",
          "Technical support / IT helpdesk",
          "Product or application support",
          "Employee / internal shared-services support",
          "Field or on-site support",
          "Outsourced / managed support services",
          "Multi-channel service desk",
          "Other"
        ]
      },
      {
        key: "su_q1_primarily_receives_support",
        label: "Who primarily receives your support?",
        type: "radio",
        options: [
          "Consumers / end customers",
          "Business customers",
          "Employees / internal teams",
          "Partners / resellers",
          "Public-sector or institutional clients",
          "A mix of the above",
          "Other"
        ]
      },
      {
        key: "su_q1_support_function_organised",
        label: "How is the support function organised?",
        type: "checkbox",
        options: [
          "In-house team",
          "Outsourced service provider",
          "Hybrid in-house and outsourced",
          "Centralised shared-services centre",
          "Distributed teams by product / region",
          "Other"
        ]
      },
      {
        key: "su_q1_many_support_agents_staff",
        label: "How many support agents or staff are involved?",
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
        key: "su_q1_main_operating_locations_service",
        label: "What are your main operating locations and service hours?",
        type: "checkbox",
        options: [
          "Single location, business hours",
          "Single location, extended hours",
          "Multiple locations / shifts",
          "24×7 operation",
          "Follow-the-sun / global coverage",
          "Other"
        ]
      },
      {
        key: "su_q1_languages_support",
        label: "Which languages do you support?",
        type: "checkbox",
        options: [
          "One language",
          "Two languages",
          "3–5 languages",
          "More than 5 languages",
          "Regional / local languages",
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
        key: "su_q2_top_three_outcomes_want",
        label: "What are the top three outcomes you want to improve over the next 6–12 months?",
        type: "rank",
        gridRows: [
          "Reduce response and resolution time",
          "Improve customer / employee satisfaction",
          "Increase first-contact resolution",
          "Reduce cost per interaction",
          "Handle higher volumes without proportional hiring",
          "Improve service consistency and compliance",
          "Improve retention / renewals",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "su_q2_single_largest_operational_problem",
        label: "What is the single largest operational problem affecting support performance?",
        type: "radio",
        options: [
          "High incoming volume",
          "Long waiting / response times",
          "Repeat contacts / unresolved issues",
          "Inconsistent answers or service quality",
          "Staffing, scheduling or attrition",
          "Poor visibility / fragmented systems",
          "Knowledge gaps or outdated content",
          "Other"
        ]
      },
      {
        key: "su_q2_estimated_monthly_annual_impact",
        label: "What is the estimated monthly or annual impact of this problem?",
        type: "radio",
        options: [
          "Less than ₹50,000 per month",
          "₹50,000–₹2 lakh per month",
          "₹2–₹5 lakh per month",
          "₹5–₹15 lakh per month",
          "More than ₹15 lakh per month",
          "Measured in lost revenue / SLA penalties",
          "Not yet quantified",
          "Other"
        ]
      },
      {
        key: "su_q2_measures_most_important_leadership",
        label: "Which measures are most important to leadership?",
        type: "checkbox",
        options: [
          "Customer satisfaction (CSAT)",
          "Net Promoter Score (NPS)",
          "First-contact resolution",
          "Average handling / resolution time",
          "Service-level attainment",
          "Cost per contact / ticket",
          "Backlog and ageing",
          "Other"
        ]
      },
      {
        key: "su_q2_level_improvement_would_make",
        label: "What level of improvement would make a meaningful difference within six months?",
        type: "radio",
        options: [
          "5–10%",
          "11–20%",
          "21–30%",
          "31–40%",
          "More than 40%",
          "A specific SLA or quality target",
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
        key: "su_q3_systems_currently_used_manage",
        label: "Which systems are currently used to manage support?",
        type: "checkbox",
        options: [
          "CRM / customer service platform",
          "Ticketing / IT service management system",
          "Contact-centre / telephony platform",
          "Live chat / messaging platform",
          "Email / shared inbox",
          "Knowledge base / intranet",
          "Spreadsheets or manual trackers",
          "Other"
        ]
      },
      {
        key: "su_q3_communication_channels_handle",
        label: "Which communication channels do you handle?",
        type: "checkbox",
        options: [
          "Phone / IVR",
          "Email",
          "Website live chat",
          "WhatsApp / messaging apps",
          "Social media",
          "Customer / employee portal",
          "In-person or field requests",
          "Other"
        ]
      },
      {
        key: "su_q3_customer_employee_records_linked",
        label: "How are customer or employee records linked across channels?",
        type: "checkbox",
        options: [
          "Single unified record",
          "Integrated systems with some gaps",
          "Separate records by channel / team",
          "Mostly manual matching",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "su_q3_support_data_accessed_analysis",
        label: "What support data can be accessed for analysis?",
        type: "checkbox",
        options: [
          "Ticket / case history",
          "Call recordings and transcripts",
          "Chat and email conversations",
          "Knowledge articles and FAQs",
          "Customer feedback / survey results",
          "Agent activity and workforce data",
          "Limited or no historical data",
          "Other"
        ]
      },
      {
        key: "su_q3_reliable_complete_available_data",
        label: "How reliable and complete is the available data?",
        type: "radio",
        options: [
          "Consistent and regularly checked",
          "Mostly reliable with some gaps",
          "Different formats / duplicate records",
          "Incomplete or frequently outdated",
          "Data quality is unknown",
          "Other"
        ]
      },
      {
        key: "su_q3_long_useful_support_history",
        label: "How long is useful support history retained?",
        type: "radio",
        options: [
          "Less than 3 months",
          "3–6 months",
          "6–12 months",
          "1–3 years",
          "More than 3 years",
          "Varies by system / data type",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "su_q3_integrations_already_available",
        label: "Which integrations are already available?",
        type: "checkbox",
        options: [
          "CRM and ticketing are integrated",
          "Telephony and ticketing are integrated",
          "Knowledge base is linked to case workflows",
          "Billing / order / account systems are linked",
          "APIs or integration platform are available",
          "Mostly manual data transfer",
          "Not sure",
          "Other"
        ]
      }
    ]
  },
  {
    number: 4,
    key: "demand_channels_case_intake",
    title: "4. Demand, Channels & Case Intake",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "su_q4_approximately_many_support_interactions",
        label: "Approximately how many support interactions are received each month?",
        type: "radio",
        options: [
          "Under 1,000",
          "1,000–5,000",
          "5,001–20,000",
          "20,001–50,000",
          "50,001–100,000",
          "More than 100,000",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "su_q4_when_demand_usually_peak",
        label: "When does demand usually peak?",
        type: "radio",
        options: [
          "Start / end of business day",
          "Evenings or weekends",
          "Month-end / billing cycles",
          "Product launches or campaigns",
          "Seasonal periods",
          "Incidents or outages",
          "Demand is relatively steady",
          "Other"
        ]
      },
      {
        key: "su_q4_incoming_requests_identified_categorised",
        label: "How are incoming requests identified and categorised?",
        type: "checkbox",
        options: [
          "Automated forms / structured selections",
          "Agent-selected categories",
          "Rules based on keywords",
          "Manual review and assignment",
          "Different methods across channels",
          "Other"
        ]
      },
      {
        key: "su_q4_proportion_requests_arrive_incomplete",
        label: "What proportion of requests arrive with incomplete or incorrect information?",
        type: "radio",
        options: [
          "Under 5%",
          "5–10%",
          "11–20%",
          "21–35%",
          "More than 35%",
          "Not measured",
          "Other"
        ]
      },
      {
        key: "su_q4_urgent_vulnerable_customer_business",
        label: "How are urgent, vulnerable-customer or business-critical cases identified?",
        type: "radio",
        options: [
          "Automated priority rules",
          "Dedicated queues / escalation flags",
          "Agent judgement",
          "Supervisor review",
          "No consistent method",
          "Other"
        ]
      },
      {
        key: "su_q4_happens_requests_received_outside",
        label: "What happens to requests received outside staffed hours?",
        type: "checkbox",
        options: [
          "24×7 staffed coverage",
          "Automated acknowledgement and queueing",
          "On-call escalation",
          "Next-business-day handling",
          "Third-party coverage",
          "Other"
        ]
      }
    ]
  },
  {
    number: 5,
    key: "triage_routing_case_management",
    title: "5. Triage, Routing & Case Management",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "su_q5_requests_assigned_teams_agents",
        label: "How are requests assigned to teams or agents?",
        type: "checkbox",
        options: [
          "Skill / product-based routing",
          "Priority and SLA-based routing",
          "Customer tier / account-based routing",
          "Availability / workload balancing",
          "Manual supervisor assignment",
          "First-available agent",
          "Other"
        ]
      },
      {
        key: "su_q5_often_cases_transferred_between",
        label: "How often are cases transferred between teams or agents?",
        type: "radio",
        options: [
          "Rarely",
          "Occasionally",
          "Frequently",
          "Very frequently",
          "Not measured",
          "Other"
        ]
      },
      {
        key: "su_q5_main_reasons_transfers_reassignments",
        label: "What are the main reasons for transfers or reassignments?",
        type: "checkbox",
        options: [
          "Incorrect initial categorisation",
          "Missing agent skills or permissions",
          "Unclear ownership",
          "Dependency on another department",
          "Incomplete information",
          "System or workflow limitations",
          "Other"
        ]
      },
      {
        key: "su_q5_case_status_ownership_next",
        label: "How are case status, ownership and next actions tracked?",
        type: "checkbox",
        options: [
          "Automatically updated workflow",
          "Agent updates in ticketing system",
          "Shared spreadsheets / trackers",
          "Email or chat follow-ups",
          "Inconsistent across teams",
          "Other"
        ]
      },
      {
        key: "su_q5_tasks_consume_most_agent",
        label: "Which tasks consume the most agent time before a case can be worked on?",
        type: "checkbox",
        options: [
          "Reading long interaction histories",
          "Verifying identity / account details",
          "Collecting missing information",
          "Searching across multiple systems",
          "Classifying and prioritising cases",
          "Finding the correct team / owner",
          "Other"
        ]
      }
    ]
  },
  {
    number: 6,
    key: "resolution_knowledge_quality",
    title: "6. Resolution, Knowledge & Quality",
    defaultDepartment: "Quality, Risk & Compliance",
    description: "",
    questions: [
      {
        key: "su_q6_where_agents_find_approved",
        label: "Where do agents find approved answers and procedures?",
        type: "checkbox",
        options: [
          "Central knowledge base",
          "Product / technical documentation",
          "Internal wiki or intranet",
          "Shared folders / documents",
          "Senior colleagues or supervisors",
          "Personal notes / informal chat groups",
          "Other"
        ]
      },
      {
        key: "su_q6_often_support_knowledge_reviewed",
        label: "How often is support knowledge reviewed and updated?",
        type: "radio",
        options: [
          "Continuously / as changes occur",
          "Monthly",
          "Quarterly",
          "Annually",
          "Only when an issue is reported",
          "No formal review process",
          "Other"
        ]
      },
      {
        key: "su_q6_proportion_cases_typically_resolved",
        label: "What proportion of cases can typically be resolved at first contact?",
        type: "radio",
        options: [
          "Under 40%",
          "40–59%",
          "60–69%",
          "70–79%",
          "80–89%",
          "90% or higher",
          "Not measured",
          "Other"
        ]
      },
      {
        key: "su_q6_issue_types_generate_most",
        label: "Which issue types generate the most repeat contacts?",
        type: "checkbox",
        options: [
          "How-to / basic information",
          "Billing, payments or account issues",
          "Product defects or technical faults",
          "Order / delivery / service status",
          "Access, password or permissions",
          "Policy, eligibility or documentation",
          "Other"
        ]
      },
      {
        key: "su_q6_interaction_quality_assessed",
        label: "How is interaction quality assessed?",
        type: "radio",
        options: [
          "Quality team reviews samples",
          "Automated speech / text analytics",
          "Supervisor coaching and review",
          "Customer survey results",
          "Compliance checklist",
          "No consistent quality review",
          "Other"
        ]
      },
      {
        key: "su_q6_activities_require_specialist_human",
        label: "Which activities require specialist or human approval?",
        type: "checkbox",
        options: [
          "Refunds, credits or compensation",
          "Account access / security changes",
          "Technical changes or configuration",
          "Complaints and escalations",
          "Regulatory / policy exceptions",
          "Safety, legal or financial decisions",
          "Other"
        ]
      }
    ]
  },
  {
    number: 7,
    key: "escalations_complaints_service_commitments",
    title: "7. Escalations, Complaints & Service Commitments",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "su_q7_service_commitments_tracked",
        label: "Which service commitments are tracked?",
        type: "checkbox",
        options: [
          "First response time",
          "Resolution time",
          "Service-level agreement (SLA) attainment",
          "Priority-based response targets",
          "Availability / uptime commitments",
          "Complaint handling deadlines",
          "No formal targets",
          "Other"
        ]
      },
      {
        key: "su_q7_approaching_breached_slas_identified",
        label: "How are approaching or breached SLAs identified?",
        type: "checkbox",
        options: [
          "Automated alerts and dashboards",
          "Supervisor queue reviews",
          "Agent reminders",
          "Manual spreadsheet tracking",
          "After-the-fact reporting",
          "Not consistently tracked",
          "Other"
        ]
      },
      {
        key: "su_q7_most_common_causes_escalation",
        label: "What are the most common causes of escalation?",
        type: "checkbox",
        options: [
          "Repeated unsuccessful resolution",
          "High customer impact / urgency",
          "Policy exception or approval needed",
          "Technical complexity",
          "Complaint or dissatisfaction",
          "SLA risk or breach",
          "Other"
        ]
      },
      {
        key: "su_q7_complaints_documented_investigated_closed",
        label: "How are complaints documented, investigated and closed?",
        type: "radio",
        options: [
          "Structured complaint workflow",
          "Dedicated complaints team",
          "Ticket notes and email",
          "Manual logs / spreadsheets",
          "Varies by team",
          "Other"
        ]
      },
      {
        key: "su_q7_recurring_issues_reviewed_identify",
        label: "Are recurring issues reviewed to identify root causes?",
        type: "radio",
        options: [
          "Weekly operational reviews",
          "Monthly trend analysis",
          "Periodic problem-management reviews",
          "Only for major incidents",
          "Ad hoc / informal",
          "Not currently",
          "Other"
        ]
      }
    ]
  },
  {
    number: 8,
    key: "workforce_scheduling_performance",
    title: "8. Workforce, Scheduling & Performance",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "su_q8_staffing_levels_shifts_planned",
        label: "How are staffing levels and shifts planned?",
        type: "checkbox",
        options: [
          "Forecasting based on historical demand",
          "Workforce management software",
          "Fixed shift rosters",
          "Supervisor judgement",
          "Outsourced staffing model",
          "Manual spreadsheets",
          "Other"
        ]
      },
      {
        key: "su_q8_workforce_challenges_most_significant",
        label: "Which workforce challenges are most significant?",
        type: "checkbox",
        options: [
          "Understaffing during peaks",
          "Overstaffing during low demand",
          "Absenteeism / schedule adherence",
          "High attrition or training time",
          "Skill coverage across shifts",
          "Uneven workload distribution",
          "Other"
        ]
      },
      {
        key: "su_q8_long_it_typically_take",
        label: "How long does it typically take a new agent to become independently productive?",
        type: "radio",
        options: [
          "Under 2 weeks",
          "2–4 weeks",
          "1–2 months",
          "2–3 months",
          "More than 3 months",
          "Not measured",
          "Other"
        ]
      },
      {
        key: "su_q8_agent_performance_measures_used",
        label: "Which agent performance measures are used?",
        type: "checkbox",
        options: [
          "Cases / contacts handled",
          "Resolution and quality scores",
          "CSAT / customer feedback",
          "Adherence and availability",
          "Average handling time",
          "Backlog / productivity",
          "Balanced scorecard",
          "Other"
        ]
      },
      {
        key: "su_q8_coaching_training_needs_identified",
        label: "How are coaching and training needs identified?",
        type: "checkbox",
        options: [
          "Quality review trends",
          "Performance dashboards",
          "Supervisor observation",
          "Knowledge assessments",
          "Customer feedback",
          "Informal / inconsistent process",
          "Other"
        ]
      }
    ]
  },
  {
    number: 9,
    key: "customer_employee_experience_continuous_improvement",
    title: "9. Customer / Employee Experience & Continuous Improvement",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "su_q9_satisfaction_feedback_collected",
        label: "How is satisfaction feedback collected?",
        type: "radio",
        options: [
          "Post-interaction surveys",
          "Periodic relationship surveys",
          "Complaint and review analysis",
          "Customer success / account reviews",
          "Employee feedback for internal support",
          "No regular feedback process",
          "Other"
        ]
      },
      {
        key: "su_q9_experience_problems_reported_most",
        label: "Which experience problems are reported most often?",
        type: "checkbox",
        options: [
          "Long wait times",
          "Having to repeat information",
          "Multiple transfers",
          "Unclear or inconsistent answers",
          "Lack of status updates",
          "Difficulty reaching a human",
          "Other"
        ]
      },
      {
        key: "su_q9_proactive_updates_sent_during",
        label: "How are proactive updates sent during unresolved cases or incidents?",
        type: "radio",
        options: [
          "Automated status notifications",
          "Agent-managed updates",
          "Bulk email / SMS / messaging",
          "Customer portal status",
          "Only when customers ask",
          "No consistent updates",
          "Other"
        ]
      },
      {
        key: "su_q9_recurring_service_improvements_prioritised",
        label: "How are recurring service improvements prioritised?",
        type: "checkbox",
        options: [
          "Volume and frequency of issues",
          "Customer impact / dissatisfaction",
          "Cost and agent effort",
          "SLA or compliance risk",
          "Leadership review",
          "Ad hoc requests",
          "Other"
        ]
      },
      {
        key: "su_q9_support_customers_across_onboarding",
        label: "Do you support customers across onboarding, adoption, renewals or retention?",
        type: "checkbox",
        options: [
          "All stages",
          "Onboarding and ongoing support",
          "Support only after purchase / deployment",
          "Renewal / retention support",
          "Internal employee lifecycle support",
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
        key: "su_q10_support_cost_measured",
        label: "How is support cost measured?",
        type: "checkbox",
        options: [
          "Cost per interaction / ticket",
          "Cost per resolved case",
          "Cost per agent / team",
          "Outsourcing or vendor cost",
          "Cost by customer / contract",
          "Not measured consistently",
          "Other"
        ]
      },
      {
        key: "su_q10_administrative_tasks_take_most",
        label: "Which administrative tasks take the most time?",
        type: "checkbox",
        options: [
          "Timesheets and attendance",
          "Shift and leave management",
          "Performance reporting",
          "Invoice / contract verification",
          "Vendor and outsourcing coordination",
          "Training records and compliance logs",
          "Other"
        ]
      },
      {
        key: "su_q10_support_invoices_credits_chargeable",
        label: "How are support invoices, credits or chargeable services processed?",
        type: "checkbox",
        options: [
          "Integrated billing workflow",
          "CRM / finance system",
          "Manual review and approval",
          "Spreadsheets and email",
          "Not applicable",
          "Other"
        ]
      },
      {
        key: "su_q10_reports_prepared_manually",
        label: "Which reports are prepared manually?",
        type: "checkbox",
        options: [
          "Daily queue and SLA reports",
          "Weekly performance reports",
          "Monthly client / management packs",
          "Agent productivity reports",
          "Quality and compliance reports",
          "Forecasting and staffing reports",
          "Other"
        ]
      },
      {
        key: "su_q10_teams_external_providers_must",
        label: "Which teams or external providers must coordinate with support?",
        type: "checkbox",
        options: [
          "Sales / account management",
          "Product / engineering / IT",
          "Finance / billing",
          "Operations / fulfilment",
          "HR / training",
          "Third-party vendors / BPO partners",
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
        key: "su_q11_current_level_automation_support",
        label: "What is your current level of automation in support operations?",
        type: "radio",
        options: [
          "Mostly manual",
          "Basic templates and rules",
          "Several automated workflows",
          "AI tools used by selected teams",
          "AI integrated into core workflows",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "su_q11_support_activities_would_most",
        label: "Which support activities would be most valuable to streamline first?",
        type: "checkbox",
        options: [
          "Request classification and routing",
          "Agent knowledge search and response drafting",
          "Customer self-service / virtual assistant",
          "Call and conversation summaries",
          "Quality monitoring and coaching insights",
          "SLA alerts and case follow-up",
          "Reporting and root-cause analysis",
          "Other"
        ]
      },
      {
        key: "su_q11_level_automation_acceptable_customer",
        label: "What level of automation is acceptable for customer-facing responses?",
        type: "radio",
        options: [
          "Suggestions for agent approval only",
          "Automated replies for simple, approved FAQs",
          "Automated handling for selected low-risk cases",
          "Different levels by customer / case type",
          "Human approval for every response",
          "Not yet decided",
          "Other"
        ]
      },
      {
        key: "su_q11_safeguards_required_before_introducing",
        label: "What safeguards are required before introducing AI?",
        type: "checkbox",
        options: [
          "Human review for sensitive cases",
          "Approved knowledge sources only",
          "Privacy and access controls",
          "Audit trail and response traceability",
          "Accuracy testing and ongoing monitoring",
          "Customer disclosure / consent",
          "Other"
        ]
      },
      {
        key: "su_q11_preferred_implementation_timeframe",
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
        key: "su_q11_budget_range_has_been",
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
        key: "su_q11_will_sponsor_evaluate_approve",
        label: "Who will sponsor, evaluate and approve a support automation project?",
        type: "checkbox",
        options: [
          "Support / contact-centre head",
          "Operations leadership",
          "Customer experience leadership",
          "IT / digital transformation",
          "Finance / procurement",
          "Business owner / executive team",
          "Other"
        ]
      },
      {
        key: "su_q11_measurable_result_would_like",
        label: "What measurable result would you like to achieve within six months?",
        type: "checkbox",
        options: [
          "Lower average response / resolution time",
          "Higher first-contact resolution",
          "Improved CSAT / service quality",
          "Reduced cost per interaction",
          "Lower backlog / SLA breaches",
          "Reduced agent workload / attrition",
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
        key: "su_q12_there_restrictions_dependencies_that",
        label: "Are there any restrictions or dependencies that must be considered?",
        type: "radio",
        options: [
          "Customer data privacy / consent",
          "Industry or contractual compliance",
          "Security / access restrictions",
          "Legacy systems or limited integrations",
          "Union / workforce or outsourcing agreements",
          "Service continuity / uptime requirements",
          "No known restrictions",
          "Other"
        ]
      },
      {
        key: "su_q12_support_workflow_should_examined",
        label: "Which support workflow should be examined first in a detailed process review?",
        type: "checkbox",
        options: [
          "Inbound request to resolution",
          "Knowledge search and agent assistance",
          "Escalation and complaint handling",
          "Workforce planning and reporting",
          "Customer self-service",
          "Quality assurance and coaching",
          "Other"
        ]
      },
      {
        key: "su_q12_please_describe_important_process",
        label: "Please describe any important process, exception or business context not covered above.",
        type: "textarea"
      },
      {
        key: "su_q12_should_involved_validating_current",
        label: "Who should be involved in validating the current workflow and reviewing proposed opportunities?",
        type: "textarea"
      },
      {
        key: "su_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is an accurate high-level representation of our support operations.",
        required: true
      }
    ]
  }
];
