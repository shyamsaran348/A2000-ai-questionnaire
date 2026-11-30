import type { SectionDefinition } from "./hospital-seed";

/** Marketing Industry - converted from A2000_Marketing_Industry_Discovery_Questions. */
export const MARKETING_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "mk_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "mk_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "mk_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "mk_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "mk_q1_best_describes_organisation",
        label: "Which best describes your organisation?",
        type: "radio",
        options: [
          "Marketing agency",
          "In-house marketing team",
          "Digital/performance marketing agency",
          "Brand/creative studio",
          "Public relations or communications firm",
          "Marketing technology/service provider",
          "Other"
        ]
      },
      {
        key: "mk_q1_markets_industries_primarily_serve",
        label: "Which markets or industries do you primarily serve?",
        type: "checkbox",
        options: [
          "B2B",
          "B2C",
          "B2B and B2C",
          "Public sector/non-profit",
          "Multiple industries",
          "Other"
        ]
      },
      {
        key: "mk_q1_services_provide",
        label: "Which services do you provide?",
        type: "checkbox",
        options: [
          "Strategy and planning",
          "Branding and creative",
          "Paid media and performance",
          "SEO and content",
          "Social media and community",
          "PR, events and communications",
          "Other"
        ]
      },
      {
        key: "mk_q1_many_active_clients_brands",
        label: "How many active clients, brands or business units do you support?",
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
        key: "mk_q1_approximately_many_people_work",
        label: "Approximately how many people work across marketing, account management, creative and operations?",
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
        key: "mk_q1_marketing_work_organised",
        label: "How is your marketing work organised?",
        type: "checkbox",
        options: [
          "By client/account",
          "By channel or specialist team",
          "By brand/product",
          "By campaign/project",
          "Central team supporting business units",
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
        key: "mk_q2_top_three_business_priorities",
        label: "What are the top three business priorities for the next 6–12 months?",
        type: "rank",
        gridRows: [
          "Win new clients or grow revenue",
          "Improve campaign performance/ROI",
          "Increase client retention and satisfaction",
          "Improve delivery speed and capacity",
          "Strengthen brand awareness or market position",
          "Reduce operating costs",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "mk_q2_single_largest_operational_problem",
        label: "What is the single largest operational problem affecting marketing delivery today?",
        type: "radio",
        options: [
          "Slow brief-to-launch process",
          "Manual reporting and analysis",
          "Content/creative production bottlenecks",
          "Poor lead quality or conversion",
          "Fragmented tools and data",
          "Client approvals and communication delays",
          "Other"
        ]
      },
      {
        key: "mk_q2_estimated_monthly_annual_impact",
        label: "What is the estimated monthly or annual impact of this problem?",
        type: "radio",
        options: [
          "Under ₹50,000 per month",
          "₹50,000–₹2 lakh per month",
          "₹2–₹10 lakh per month",
          "Over ₹10 lakh per month",
          "Primarily lost time or client satisfaction",
          "Not sure"
        ]
      },
      {
        key: "mk_q2_outcomes_most_important_measure",
        label: "Which outcomes are most important to measure?",
        type: "checkbox",
        options: [
          "Revenue or pipeline contribution",
          "Cost per lead/acquisition",
          "Conversion rate",
          "Return on ad spend (ROAS)/marketing ROI",
          "Reach, engagement or brand lift",
          "Client retention and delivery margin",
          "Other"
        ]
      },
      {
        key: "mk_q2_measurable_improvement_would_make",
        label: "What measurable improvement would make the biggest difference within six months?",
        type: "checkbox",
        options: [
          "More qualified leads",
          "Lower acquisition cost",
          "Faster campaign turnaround",
          "Higher content output",
          "More accurate reporting/forecasting",
          "Improved client retention",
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
        key: "mk_q3_systems_currently_use",
        label: "Which systems do you currently use?",
        type: "checkbox",
        options: [
          "CRM or marketing automation",
          "Ad platforms and analytics",
          "Social media management/listening",
          "Project or work management",
          "Email/SMS platforms",
          "CMS, SEO or content tools",
          "Other"
        ]
      },
      {
        key: "mk_q3_where_campaign_customer_data",
        label: "Where is campaign and customer data mainly stored?",
        type: "checkbox",
        options: [
          "CRM or marketing platform",
          "Ad/social platforms",
          "Spreadsheets",
          "Website/app analytics",
          "Data warehouse or BI platform",
          "Across multiple disconnected systems",
          "Other"
        ]
      },
      {
        key: "mk_q3_well_marketing_systems_connected",
        label: "How well are your marketing systems connected?",
        type: "radio",
        options: [
          "Mostly integrated",
          "Some key integrations",
          "Mostly separate systems",
          "Manual exports/imports are common",
          "Not sure"
        ]
      },
      {
        key: "mk_q3_reliable_complete_marketing_data",
        label: "How reliable and complete is your marketing data?",
        type: "radio",
        options: [
          "Consistent and regularly checked",
          "Generally reliable with some gaps",
          "Different systems show conflicting figures",
          "Significant missing or duplicate data",
          "Not sure"
        ]
      },
      {
        key: "mk_q3_reports_currently_prepared",
        label: "How are reports currently prepared?",
        type: "checkbox",
        options: [
          "Automatically through dashboards",
          "Templates with some manual work",
          "Manually in spreadsheets or slides",
          "Different process for each client/team",
          "Other"
        ]
      },
      {
        key: "mk_q3_data_access_governance_restrictions",
        label: "What data access or governance restrictions apply?",
        type: "radio",
        options: [
          "Client confidentiality or contractual restrictions",
          "Consent/privacy requirements",
          "Platform or regional data restrictions",
          "Role-based access requirements",
          "No known restrictions",
          "Not sure"
        ]
      }
    ]
  },
  {
    number: 4,
    key: "client_acquisition_marketing_strategy",
    title: "4. Client Acquisition & Marketing Strategy",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "mk_q4_identify_qualify_prospective_clients",
        label: "How do you identify and qualify prospective clients or target audiences?",
        type: "radio",
        options: [
          "Inbound enquiries",
          "Outbound prospecting",
          "Referrals and partnerships",
          "Audience/market research",
          "Lead lists and data providers",
          "A mix of these",
          "Other"
        ]
      },
      {
        key: "mk_q4_ideal_customer_profiles_personas",
        label: "How are ideal customer profiles, personas or audience segments developed?",
        type: "checkbox",
        options: [
          "Research and analytics",
          "Client-provided information",
          "Interviews and surveys",
          "Past campaign performance",
          "Team experience",
          "Not formally documented",
          "Other"
        ]
      },
      {
        key: "mk_q4_marketing_strategies_annual_quarterly",
        label: "How are marketing strategies and annual/quarterly plans created?",
        type: "checkbox",
        options: [
          "Standard documented process",
          "Templates adapted for each client/brand",
          "Ad hoc based on requests",
          "Data-led planning process",
          "Other"
        ]
      },
      {
        key: "mk_q4_much_time_typically_spent",
        label: "How much time is typically spent on research and strategy for a campaign or client?",
        type: "radio",
        options: [
          "Under 2 hours",
          "2–5 hours",
          "6–15 hours",
          "16–40 hours",
          "More than 40 hours",
          "Not tracked"
        ]
      },
      {
        key: "mk_q4_monitor_competitors_market_trends",
        label: "How do you monitor competitors, market trends and customer sentiment?",
        type: "checkbox",
        options: [
          "Dedicated monitoring tools",
          "Manual online research",
          "Social listening",
          "Industry reports/newsletters",
          "Client or sales-team feedback",
          "Not regularly monitored",
          "Other"
        ]
      },
      {
        key: "mk_q4_campaign_objectives_budgets_success",
        label: "How are campaign objectives, budgets and success measures approved?",
        type: "radio",
        options: [
          "Formal brief and approval workflow",
          "Client/leadership meetings",
          "Email or messaging approvals",
          "Marketing team decides within limits",
          "Varies by client or campaign",
          "Other"
        ]
      }
    ]
  },
  {
    number: 5,
    key: "campaign_planning_execution",
    title: "5. Campaign Planning & Execution",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "mk_q5_campaign_types_manage_most",
        label: "Which campaign types do you manage most often?",
        type: "checkbox",
        options: [
          "Paid search/social",
          "Email and lifecycle",
          "Organic social/content",
          "SEO and website campaigns",
          "Influencer/partnership",
          "Events, launches or integrated campaigns",
          "Other"
        ]
      },
      {
        key: "mk_q5_campaign_briefs_received_converted",
        label: "How are campaign briefs received and converted into tasks?",
        type: "checkbox",
        options: [
          "Structured form or brief template",
          "CRM/project management workflow",
          "Email or messaging",
          "Meetings and verbal instructions",
          "Different methods by client",
          "Other"
        ]
      },
      {
        key: "mk_q5_campaign_timelines_dependencies_team",
        label: "How are campaign timelines, dependencies and team capacity planned?",
        type: "checkbox",
        options: [
          "Project management software",
          "Shared calendars/spreadsheets",
          "Dedicated resource planner",
          "Manual coordination by managers",
          "Other"
        ]
      },
      {
        key: "mk_q5_campaign_setup_tasks_repeated",
        label: "Which campaign setup tasks are repeated most frequently?",
        type: "checkbox",
        options: [
          "Audience and keyword research",
          "Campaign/ad set creation",
          "Tracking and UTM setup",
          "Budget and bid configuration",
          "Landing page/form setup",
          "QA and launch checklists",
          "Other"
        ]
      },
      {
        key: "mk_q5_often_campaigns_miss_deadlines",
        label: "How often do campaigns miss deadlines or require substantial rework?",
        type: "radio",
        options: [
          "Rarely",
          "A few times per quarter",
          "Monthly",
          "Weekly",
          "Not measured"
        ]
      },
      {
        key: "mk_q5_live_campaigns_monitored_optimised",
        label: "How are live campaigns monitored and optimised?",
        type: "radio",
        options: [
          "Automated alerts and rules",
          "Daily manual checks",
          "Scheduled performance reviews",
          "Platform recommendations",
          "Combination of methods",
          "Other"
        ]
      }
    ]
  },
  {
    number: 6,
    key: "content_creative_brand_operations",
    title: "6. Content, Creative & Brand Operations",
    defaultDepartment: "Product / Specialist teams",
    description: "",
    questions: [
      {
        key: "mk_q6_content_formats_produce_regularly",
        label: "What content formats do you produce regularly?",
        type: "checkbox",
        options: [
          "Social posts and short videos",
          "Blogs, articles and SEO pages",
          "Email/newsletters",
          "Ads and landing pages",
          "Designs, presentations and brochures",
          "Video, audio or long-form assets",
          "Other"
        ]
      },
      {
        key: "mk_q6_content_ideas_editorial_calendars",
        label: "How are content ideas and editorial calendars developed?",
        type: "checkbox",
        options: [
          "Central content calendar",
          "Client/brand-specific planning",
          "Reactive requests and trends",
          "Research and performance data",
          "Other"
        ]
      },
      {
        key: "mk_q6_drafts_designs_creative_assets",
        label: "How are drafts, designs and creative assets reviewed and approved?",
        type: "radio",
        options: [
          "Formal workflow with version control",
          "Project management tool",
          "Email or messaging",
          "Meetings and verbal feedback",
          "Varies by client",
          "Other"
        ]
      },
      {
        key: "mk_q6_ensure_brand_voice_visual",
        label: "How do you ensure brand voice, visual identity and claims are consistent?",
        type: "radio",
        options: [
          "Brand guidelines and approved asset libraries",
          "Manual review by brand owners",
          "Templates and locked components",
          "Automated checks",
          "No consistent process",
          "Other"
        ]
      },
      {
        key: "mk_q6_much_time_spent_adapting",
        label: "How much time is spent adapting one asset for different channels, formats or languages?",
        type: "radio",
        options: [
          "Under 30 minutes",
          "30 minutes–2 hours",
          "2–5 hours",
          "More than 5 hours",
          "Not tracked"
        ]
      },
      {
        key: "mk_q6_where_approved_content_images",
        label: "Where are approved content, images, videos and usage rights recorded?",
        type: "checkbox",
        options: [
          "Digital asset management system",
          "Shared cloud folders",
          "Project tools",
          "Client-owned repositories",
          "Scattered across email/devices",
          "Other"
        ]
      }
    ]
  },
  {
    number: 7,
    key: "media_channels_performance",
    title: "7. Media, Channels & Performance",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "mk_q7_paid_media_channels_actively",
        label: "Which paid media channels do you actively manage?",
        type: "checkbox",
        options: [
          "Google/Bing search",
          "Meta platforms",
          "LinkedIn",
          "YouTube/TikTok",
          "Programmatic/display",
          "Other"
        ]
      },
      {
        key: "mk_q7_media_budgets_allocated_across",
        label: "How are media budgets allocated across campaigns and channels?",
        type: "checkbox",
        options: [
          "Performance-based models",
          "Planned budget by channel",
          "Client-approved fixed allocations",
          "Manual decisions by specialists",
          "Other"
        ]
      },
      {
        key: "mk_q7_track_leads_conversions_revenue",
        label: "How do you track leads, conversions and revenue back to campaigns?",
        type: "checkbox",
        options: [
          "CRM and analytics integrations",
          "Platform conversion tracking",
          "UTM and spreadsheet reconciliation",
          "Call/form tracking tools",
          "Limited or inconsistent attribution",
          "Other"
        ]
      },
      {
        key: "mk_q7_assess_attribution_when_multiple",
        label: "How do you assess attribution when multiple channels influence a conversion?",
        type: "checkbox",
        options: [
          "Multi-touch attribution model",
          "Platform-reported attribution",
          "Last-click or first-click",
          "Manual analysis",
          "Not currently assessed",
          "Other"
        ]
      },
      {
        key: "mk_q7_anomalies_such_as_spend",
        label: "How are anomalies such as spend spikes, tracking failures or conversion drops detected?",
        type: "radio",
        options: [
          "Automated alerts",
          "Dashboard checks",
          "Manual platform reviews",
          "Client reports issues",
          "No defined monitoring",
          "Other"
        ]
      },
      {
        key: "mk_q7_frequently_channel_performance_budget",
        label: "How frequently are channel performance and budget decisions reviewed?",
        type: "radio",
        options: [
          "Daily",
          "Weekly",
          "Fortnightly",
          "Monthly",
          "At campaign milestones",
          "Other"
        ]
      }
    ]
  },
  {
    number: 8,
    key: "leads_crm_customer_lifecycle",
    title: "8. Leads, CRM & Customer Lifecycle",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "mk_q8_marketing_leads_captured_routed",
        label: "How are marketing leads captured and routed?",
        type: "checkbox",
        options: [
          "Website forms/chat",
          "Ad platform lead forms",
          "Events and webinars",
          "Email/phone enquiries",
          "Partner/referral channels",
          "Multiple sources",
          "Other"
        ]
      },
      {
        key: "mk_q8_leads_scored_qualified_assigned",
        label: "How are leads scored, qualified and assigned to sales or client teams?",
        type: "radio",
        options: [
          "Automated scoring and routing",
          "CRM rules",
          "Manual review and assignment",
          "Spreadsheet or email handoff",
          "No consistent process",
          "Other"
        ]
      },
      {
        key: "mk_q8_quickly_new_leads_usually",
        label: "How quickly are new leads usually followed up?",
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
        key: "mk_q8_manage_email_sms_nurture",
        label: "How do you manage email, SMS, nurture and retention journeys?",
        type: "checkbox",
        options: [
          "Automated lifecycle workflows",
          "Pre-built campaign sequences",
          "Manual campaign sends",
          "Managed by another team/provider",
          "Not currently managed",
          "Other"
        ]
      },
      {
        key: "mk_q8_lead_quality_sales_acceptance",
        label: "How are lead quality, sales acceptance and conversion feedback shared with marketing?",
        type: "radio",
        options: [
          "Integrated CRM reporting",
          "Regular sales/marketing reviews",
          "Manual updates or spreadsheets",
          "Informal feedback",
          "No consistent feedback loop",
          "Other"
        ]
      },
      {
        key: "mk_q8_unsubscribe_requests_consent_communication",
        label: "How are unsubscribe requests, consent and communication preferences maintained?",
        type: "checkbox",
        options: [
          "Central consent/preference system",
          "CRM or platform records",
          "Manual suppression lists",
          "Different processes by channel",
          "Not sure"
        ]
      }
    ]
  },
  {
    number: 9,
    key: "client_service_reporting_delivery",
    title: "9. Client Service, Reporting & Delivery",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "mk_q9_clients_internal_stakeholders_request",
        label: "How do clients or internal stakeholders request work and receive updates?",
        type: "checkbox",
        options: [
          "Client portal or ticketing system",
          "Project management platform",
          "Email",
          "Messaging apps",
          "Meetings and calls",
          "Other"
        ]
      },
      {
        key: "mk_q9_campaign_results_recommendations_presented",
        label: "How are campaign results and recommendations presented?",
        type: "checkbox",
        options: [
          "Live dashboards",
          "Standard monthly/weekly reports",
          "Custom slide decks",
          "Platform exports and spreadsheets",
          "Meetings and verbal updates",
          "Other"
        ]
      },
      {
        key: "mk_q9_much_time_typical_performance",
        label: "How much time does a typical performance report take to prepare per client or brand?",
        type: "radio",
        options: [
          "Under 1 hour",
          "1–3 hours",
          "4–8 hours",
          "9–16 hours",
          "More than 16 hours",
          "Not tracked"
        ]
      },
      {
        key: "mk_q9_reporting_tasks_require_most",
        label: "Which reporting tasks require the most manual effort?",
        type: "checkbox",
        options: [
          "Collecting data from platforms",
          "Cleaning and reconciling metrics",
          "Creating charts and slides",
          "Explaining performance changes",
          "Writing recommendations",
          "Client-specific formatting",
          "Other"
        ]
      },
      {
        key: "mk_q9_client_questions_complaints_urgent",
        label: "How are client questions, complaints and urgent campaign issues tracked and resolved?",
        type: "radio",
        options: [
          "Ticketing and escalation workflow",
          "Account manager ownership",
          "Email or messaging threads",
          "Shared issue tracker",
          "No consistent tracking",
          "Other"
        ]
      },
      {
        key: "mk_q9_measure_client_satisfaction_retention",
        label: "How do you measure client satisfaction, retention and account profitability?",
        type: "checkbox",
        options: [
          "Regular surveys/reviews and account metrics",
          "Renewal and churn reporting",
          "Account-level margin analysis",
          "Informal relationship feedback",
          "Not measured consistently",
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
        key: "mk_q10_project_budgets_retainers_media",
        label: "How are project budgets, retainers, media spend and pass-through costs tracked?",
        type: "checkbox",
        options: [
          "Integrated finance/project systems",
          "Client or project spreadsheets",
          "Accounting software",
          "Manual reconciliation",
          "Other"
        ]
      },
      {
        key: "mk_q10_timesheets_resource_utilisation_project",
        label: "How are timesheets, resource utilisation and project profitability monitored?",
        type: "checkbox",
        options: [
          "Integrated time and project tracking",
          "Timesheets with periodic review",
          "Manual manager estimates",
          "Not routinely measured",
          "Other"
        ]
      },
      {
        key: "mk_q10_administrative_tasks_take_most",
        label: "Which administrative tasks take the most recurring staff time?",
        type: "checkbox",
        options: [
          "Proposals and statements of work",
          "Invoicing and payment follow-up",
          "Purchase orders and vendor bills",
          "Timesheets and leave",
          "Hiring and onboarding",
          "Internal status reports",
          "Other"
        ]
      },
      {
        key: "mk_q10_invoices_client_approvals_supplier",
        label: "How are invoices, client approvals and supplier payments processed?",
        type: "checkbox",
        options: [
          "Automated workflow",
          "Accounting system with manual approvals",
          "Email and spreadsheets",
          "Outsourced finance team",
          "Other"
        ]
      },
      {
        key: "mk_q10_staff_skills_availability_training",
        label: "How are staff skills, availability and training needs recorded?",
        type: "checkbox",
        options: [
          "HR/resource management system",
          "Skills matrix or spreadsheet",
          "Manager knowledge",
          "Not centrally recorded",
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
        key: "mk_q11_activities_would_benefit_most",
        label: "Which activities would benefit most from reducing manual effort?",
        type: "checkbox",
        options: [
          "Research and insight gathering",
          "Campaign setup and optimisation support",
          "Content adaptation and production",
          "Reporting and performance analysis",
          "Lead qualification and follow-up",
          "Client service and administration",
          "Other"
        ]
      },
      {
        key: "mk_q11_level_automation_would_organisation",
        label: "What level of automation would your organisation be comfortable adopting initially?",
        type: "radio",
        options: [
          "Assistance with drafts, summaries and analysis",
          "Recommendations requiring staff approval",
          "Automation of routine low-risk tasks",
          "End-to-end automation for selected workflows",
          "Not sure"
        ]
      },
      {
        key: "mk_q11_must_always_remain_under",
        label: "What must always remain under human review?",
        type: "checkbox",
        options: [
          "Budget changes and media commitments",
          "External claims and published content",
          "Client communications and recommendations",
          "Personal data and sensitive decisions",
          "All high-impact decisions",
          "Other"
        ]
      },
      {
        key: "mk_q11_main_concerns_about_using",
        label: "What are the main concerns about using AI in marketing operations?",
        type: "checkbox",
        options: [
          "Accuracy or misleading outputs",
          "Brand safety and reputation",
          "Customer privacy and consent",
          "Copyright, licensing or usage rights",
          "Data security and client confidentiality",
          "Staff adoption and workflow disruption",
          "Other"
        ]
      },
      {
        key: "mk_q11_implementation_budget_range_could",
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
        key: "mk_q11_when_would_ideally_want",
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
        key: "mk_q11_would_approve_own_ai",
        label: "Who would approve and own an AI/automation project?",
        type: "checkbox",
        options: [
          "Founder/CEO",
          "Marketing director/head",
          "Operations/project lead",
          "IT/data/security lead",
          "Finance/procurement",
          "Joint decision",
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
        key: "mk_q12_one_recurring_marketing_task",
        label: "What is one recurring marketing task that your team believes should be simpler or faster?",
        type: "textarea"
      },
      {
        key: "mk_q12_there_current_tools_contracts",
        label: "Are there any current tools, contracts, policies or client requirements that a proposed solution must work with?",
        type: "textarea"
      },
      {
        key: "mk_q12_would_successful_six_month",
        label: "What would a successful six-month outcome look like for your organisation?",
        type: "textarea"
      },
      {
        key: "mk_q12_please_share_other_process",
        label: "Please share any other process details, constraints or examples that would help us understand your operations.",
        type: "textarea"
      },
      {
        key: "mk_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is accurate to the best of my knowledge and that any information shared is authorised for this discovery exercise.",
        required: true
      }
    ]
  }
];
