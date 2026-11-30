import type { SectionDefinition } from "./hospital-seed";

/** Advertising Industry Discovery Assessment - converted from A2000_Advertising-Industry-Discovery-Assessment_Printable. */
export const ADVERTISING_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Management",
    description: "Business model, services, clients and scale.",
    questions: [
      {
        key: "ad_q1_company_name",
        label: "Company Name",
        type: "text",
        placeholder: "Full registered name of the company",
        required: true
      },
      {
        key: "ad_q1_contact_person",
        label: "Contact Person & Designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "ad_q1_email",
        format: "email",
        label: "Email Address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "ad_q1_phone",
        format: "phone",
        label: "Phone / Mobile Number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "ad_q1_locations",
        label: "Head Office & Operational Location(s)",
        type: "text",
        placeholder: "e.g., Head office in Chennai; branches in Bengaluru and Pune"
      },
      {
        key: "ad_q1_type_business",
        label: "Type of Business",
        type: "checkbox",
        options: [
          "Full-service advertising agency",
          "Digital marketing agency",
          "Creative / Branding agency",
          "Media planning and buying agency",
          "Outdoor / OOH advertising company",
          "AdTech company",
          "Advertising production company",
          "Other"
        ]
      },
      {
        key: "ad_q1_number_employees",
        label: "Number of Employees",
        type: "radio",
        options: [
          "Under 50",
          "50-200",
          "201-500",
          "501-1000",
          "1000+"
        ]
      },
      {
        key: "ad_q1_annual_turnover",
        label: "Annual Turnover (approx.)",
        type: "radio",
        options: [
          "Under Rs. 10 Cr",
          "Rs. 10-50 Cr",
          "Above Rs. 50-250 Cr",
          "Above Rs. 250-1000 Cr",
          "Above Rs. 1000 Cr"
        ]
      },
      {
        key: "ad_q1_major_services_offered",
        label: "Major Services Offered",
        type: "checkbox",
        options: [
          "Advertising strategy",
          "Digital / Performance marketing",
          "Branding and creative design",
          "Content production",
          "Media planning and buying",
          "Outdoor / Print / Broadcast advertising",
          "Marketing analytics",
          "Other"
        ]
      },
      {
        key: "ad_q1_major_client_industries_served",
        label: "Major Client Industries Served",
        type: "checkbox",
        options: [
          "Retail / E-commerce",
          "FMCG",
          "Healthcare",
          "Finance",
          "Real estate",
          "Education",
          "Technology",
          "Other"
        ]
      },
      {
        key: "ad_q1_business_scale",
        label: "Business Scale (offices, active clients, monthly campaigns and markets served)",
        type: "textarea"
      }
    ]
  },
  {
    number: 2,
    key: "current_technology_data",
    title: "2. Current Technology & Data",
    defaultDepartment: "IT / Systems",
    description: "Software, data storage, connectivity and IT capabilities.",
    questions: [
      {
        key: "ad_q2_systems_currently_use",
        label: "Systems Currently in Use",
        type: "checkbox",
        options: [
          "CRM",
          "Project / Campaign management software",
          "Creative design tools",
          "Advertising / Media buying platforms",
          "Analytics / Reporting tools",
          "ERP / Accounting software",
          "Excel / Google Sheets / Paper records",
          "Other"
        ]
      },
      {
        key: "ad_q2_where_business_data_stored",
        label: "Where is Your Business Data Stored?",
        type: "checkbox",
        options: [
          "On-premise servers",
          "Cloud platforms",
          "Local computers",
          "Centralised databases",
          "Excel / Google Sheets",
          "Third-party advertising platforms",
          "Paper records",
          "Other"
        ]
      },
      {
        key: "ad_q2_different_departments_connected_through",
        label: "How are Different Departments Connected Through Technology?",
        type: "radio",
        options: [
          "Common integrated system",
          "Partially integrated systems",
          "Separate systems",
          "Information transferred manually",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "ad_q2_house_it_team",
        label: "In-House IT Team",
        type: "radio",
        options: [
          "None / Outsourced",
          "1-3 people",
          "4-10 people",
          "More than 10 people"
        ]
      },
      {
        key: "ad_q2_currently_using_ai_tools",
        label: "Are you currently using AI tools or automation solutions? If yes, mention tools and purpose.",
        type: "textarea"
      }
    ]
  },
  {
    number: 3,
    key: "client_acquisition_account_management",
    title: "3. Client Acquisition & Account Management",
    defaultDepartment: "Business Development",
    description: "Lead generation, commercial models, proposals and account management.",
    questions: [
      {
        key: "ad_q3_acquire_new_clients",
        label: "How do you Acquire New Clients?",
        type: "checkbox",
        options: [
          "Referrals",
          "Direct sales",
          "Website enquiries",
          "Social media",
          "Pitches / Tenders",
          "Networking",
          "Agency partnerships",
          "Other"
        ]
      },
      {
        key: "ad_q3_primary_revenue_models",
        label: "Primary Revenue Models",
        type: "checkbox",
        options: [
          "Monthly retainers",
          "Project fees",
          "Campaign fees",
          "Media buying commissions",
          "Performance-based fees",
          "Production charges",
          "Subscription / Platform fees",
          "Other"
        ]
      },
      {
        key: "ad_q3_major_client_acquisition_account",
        label: "Major Client Acquisition and Account Management Challenges",
        type: "checkbox",
        options: [
          "Lead generation",
          "Requirement gathering",
          "Proposal preparation",
          "Pricing / Quotations",
          "Client communication",
          "Client retention",
          "Managing multiple accounts",
          "Other"
        ]
      },
      {
        key: "ad_q3_client_enquiries_requirements_proposals",
        label: "How are client enquiries, requirements, proposals, contracts and account records managed?",
        type: "textarea"
      },
      {
        key: "ad_q3_track_client_acquisition_account",
        label: "How do you track client acquisition and account performance?",
        type: "textarea"
      }
    ]
  },
  {
    number: 4,
    key: "advertising_strategy_campaign_planning",
    title: "4. Advertising Strategy & Campaign Planning",
    defaultDepartment: "Strategy & Planning",
    description: "Research, audience analysis, strategy, budgets and schedules.",
    questions: [
      {
        key: "ad_q4_activities_involved_campaign_planning",
        label: "Activities Involved in Campaign Planning",
        type: "checkbox",
        options: [
          "Market research",
          "Competitor analysis",
          "Audience identification",
          "Strategy development",
          "Budgeting",
          "Channel selection",
          "Scheduling",
          "Other"
        ]
      },
      {
        key: "ad_q4_sources_used_market_audience",
        label: "Sources Used for Market and Audience Research",
        type: "checkbox",
        options: [
          "Historical campaign data",
          "Client information",
          "Social media insights",
          "Research reports",
          "Advertising platform analytics",
          "Customer surveys",
          "Competitor analysis tools",
          "Other"
        ]
      },
      {
        key: "ad_q4_major_campaign_planning_challenges",
        label: "Major Campaign Planning Challenges",
        type: "checkbox",
        options: [
          "Understanding client objectives",
          "Audience identification",
          "Research and data collection",
          "Budget allocation",
          "Strategy development",
          "Performance forecasting",
          "Planning and coordination",
          "Other"
        ]
      },
      {
        key: "ad_q4_campaign_briefs_research_findings",
        label: "How are campaign briefs, research findings, strategies, budgets and schedules prepared and maintained?",
        type: "textarea"
      }
    ]
  },
  {
    number: 5,
    key: "creative_design_content_production",
    title: "5. Creative Design & Content Production",
    defaultDepartment: "Creative & Production",
    description: "Creative development, production, revisions and approvals. Applicable to businesses providing these services.",
    questions: [
      {
        key: "ad_q5_creative_production_activities_handled",
        label: "Creative and Production Activities Handled",
        type: "checkbox",
        options: [
          "Graphic design",
          "Copywriting",
          "Video production",
          "Photography",
          "Brand identity",
          "Animation / Motion graphics",
          "Print / Outdoor design",
          "Other"
        ]
      },
      {
        key: "ad_q5_creative_production_activities_handled_2",
        label: "How are Creative and Production Activities Handled?",
        type: "checkbox",
        options: [
          "In-house team",
          "External agencies",
          "Freelancers",
          "AI-assisted tools",
          "Templates / Automated tools",
          "Other"
        ]
      },
      {
        key: "ad_q5_major_creative_production_challenges",
        label: "Major Creative and Production Challenges",
        type: "checkbox",
        options: [
          "Content ideation",
          "Production time",
          "Content volume",
          "Brand consistency",
          "Client revisions",
          "Multilingual content",
          "Resource availability / Costs",
          "Other"
        ]
      },
      {
        key: "ad_q5_creative_briefs_assets_content",
        label: "How are creative briefs, assets, content calendars, revisions and approvals managed?",
        type: "textarea"
      },
      {
        key: "ad_q5_operational_details",
        label: "Operational Details (creative team size, monthly creatives, video projects and production partners)",
        type: "textarea"
      }
    ]
  },
  {
    number: 6,
    key: "media_planning_buying_distribution",
    title: "6. Media Planning, Buying & Distribution",
    defaultDepartment: "Media Planning & Buying",
    description: "Advertising channels, placements, vendors and media expenditure. Applicable to media buying and placement businesses.",
    questions: [
      {
        key: "ad_q6_advertising_channels_handled",
        label: "Advertising Channels Handled",
        type: "checkbox",
        options: [
          "Social media",
          "Search engines",
          "Display / Programmatic",
          "Television / OTT",
          "Print",
          "Outdoor / Digital outdoor",
          "Radio / Audio",
          "Other"
        ]
      },
      {
        key: "ad_q6_advertising_placements_media_purchases",
        label: "How are Advertising Placements and Media Purchases Managed?",
        type: "checkbox",
        options: [
          "Direct platform purchases",
          "Media buying software",
          "Programmatic platforms",
          "Direct media owner negotiations",
          "External partners",
          "Manual bookings / Spreadsheets",
          "Other"
        ]
      },
      {
        key: "ad_q6_major_media_planning_buying",
        label: "Major Media Planning and Buying Challenges",
        type: "checkbox",
        options: [
          "Media cost fluctuations",
          "Budget allocation",
          "Audience targeting",
          "Placement availability",
          "Vendor coordination",
          "Delivery tracking",
          "Spend optimisation",
          "Other"
        ]
      },
      {
        key: "ad_q6_media_plans_bookings_vendor",
        label: "How are media plans, bookings, vendor agreements, placements and expenditure recorded and monitored?",
        type: "textarea"
      },
      {
        key: "ad_q6_operational_details",
        label: "Operational Details (monthly media expenditure, media partners and active placements)",
        type: "textarea"
      }
    ]
  },
  {
    number: 7,
    key: "campaign_execution_monitoring_analytics",
    title: "7. Campaign Execution, Monitoring & Analytics",
    defaultDepartment: "Campaign Operations & Analytics",
    description: "Campaign delivery, performance measurement, optimisation and reporting.",
    questions: [
      {
        key: "ad_q7_campaign_management_activities_performed",
        label: "Campaign Management Activities Performed",
        type: "checkbox",
        options: [
          "Campaign setup and launch",
          "Audience targeting",
          "Budget monitoring",
          "A/B testing",
          "Performance tracking",
          "Campaign optimisation",
          "Client reporting",
          "Other"
        ]
      },
      {
        key: "ad_q7_campaign_performance_metrics_monitored",
        label: "Campaign Performance Metrics Monitored",
        type: "checkbox",
        options: [
          "Reach / Impressions",
          "Click-through rate",
          "Engagement",
          "Leads / Conversions",
          "Cost per lead / Acquisition",
          "Return on advertising spend",
          "Brand awareness / Audience growth",
          "Other"
        ]
      },
      {
        key: "ad_q7_campaign_performance_monitored",
        label: "How is Campaign Performance Monitored?",
        type: "checkbox",
        options: [
          "Platform dashboards",
          "Centralised dashboards",
          "Third-party analytics",
          "Excel / Google Sheets",
          "Manual reports",
          "Automated reporting",
          "Other"
        ]
      },
      {
        key: "ad_q7_major_campaign_execution_monitoring",
        label: "Major Campaign Execution and Monitoring Challenges",
        type: "checkbox",
        options: [
          "Managing multiple platforms",
          "Performance monitoring",
          "Identifying underperforming campaigns",
          "Budget optimisation",
          "Data consolidation",
          "ROI / Attribution",
          "Manual reporting",
          "Other"
        ]
      },
      {
        key: "ad_q7_campaign_results_expenditure_conversion",
        label: "How are campaign results, expenditure and conversion data collected and analysed? What reports are prepared and how frequently?",
        type: "textarea"
      }
    ]
  },
  {
    number: 8,
    key: "client_service_relationships",
    title: "8. Client Service & Relationships",
    defaultDepartment: "Client Servicing",
    description: "Client communication, feedback, approvals and retention.",
    questions: [
      {
        key: "ad_q8_clients_interact_company",
        label: "How do Clients Interact With Your Company?",
        type: "checkbox",
        options: [
          "Phone",
          "Email",
          "WhatsApp / Messaging",
          "Online meetings",
          "Physical meetings",
          "Client portals",
          "Project management platforms",
          "Other"
        ]
      },
      {
        key: "ad_q8_approximate_client_enquiries_requests",
        label: "Approximate Client Enquiries / Requests Per Month",
        type: "textarea"
      },
      {
        key: "ad_q8_common_client_enquiry_types",
        label: "Common Client Enquiry Types",
        type: "checkbox",
        options: [
          "Campaign status",
          "Creative revisions",
          "Performance reports",
          "Budget / Billing",
          "New campaigns",
          "Placement updates",
          "Strategy improvement",
          "Other"
        ]
      },
      {
        key: "ad_q8_major_client_relationship_challenges",
        label: "Major Client Relationship Challenges",
        type: "checkbox",
        options: [
          "Delayed approvals",
          "Changing requirements",
          "Managing expectations",
          "Repeated status requests",
          "Department coordination",
          "Satisfaction monitoring",
          "Retention",
          "Other"
        ]
      },
      {
        key: "ad_q8_client_communications_feedback_approvals",
        label: "How are client communications, feedback, approvals, complaints and service requests recorded and managed?",
        type: "textarea"
      }
    ]
  },
  {
    number: 9,
    key: "finance_hr_administration",
    title: "9. Finance, HR & Administration",
    defaultDepartment: "Finance & Administration",
    description: "Financial operations, staffing and administrative workflows.",
    questions: [
      {
        key: "ad_q9_major_finance_related_activities",
        label: "Major Finance-Related Activities and Challenges",
        type: "checkbox",
        options: [
          "Client invoicing",
          "Campaign costing",
          "Media vendor payments",
          "Payment collection",
          "Profitability analysis",
          "Expenses",
          "Tax / Financial reporting",
          "Other"
        ]
      },
      {
        key: "ad_q9_major_hr_related_activities",
        label: "Major HR-Related Activities and Challenges",
        type: "checkbox",
        options: [
          "Recruitment",
          "Attendance / Leave",
          "Payroll",
          "Performance tracking",
          "Resource allocation",
          "Training",
          "Freelancer management",
          "Other"
        ]
      },
      {
        key: "ad_q9_major_administrative_activities_challenges",
        label: "Major Administrative Activities and Challenges",
        type: "checkbox",
        options: [
          "Document / Contract management",
          "Project scheduling",
          "Internal approvals",
          "Vendor coordination",
          "Copyright / Licensing",
          "Advertising compliance",
          "Internal reporting",
          "Other"
        ]
      },
      {
        key: "ad_q9_activities_across_finance_hr",
        label: "Which activities across finance, HR and administration involve the most manual work or consume the most employee time?",
        type: "textarea"
      }
    ]
  },
  {
    number: 10,
    key: "business_priorities",
    title: "10. Business Priorities",
    defaultDepartment: "Executive Leadership",
    description: "Priority ratings across key advertising business operations.",
    questions: [
      {
        key: "ad_q10_rate_importance_improving_each",
        label: "Rate the Importance of Improving Each Area (1 = Low, 5 = Critical)",
        type: "rating_grid",
        gridColumns: [
          "1 (Low)",
          "2",
          "3",
          "4",
          "5 (Critical)"
        ],
        gridRows: [
          "Client Acquisition",
          "Account Management",
          "Market Research",
          "Campaign Planning",
          "Creative Production",
          "Media Buying",
          "Campaign Execution",
          "Analytics & Reporting",
          "Client Service",
          "Finance & Accounting",
          "HR & Administration"
        ]
      },
      {
        key: "ad_q10_top_three_business_challenges",
        label: "What are the top three business challenges you would like to address?",
        type: "textarea"
      },
      {
        key: "ad_q10_company_s_major_business",
        label: "What are your company's major business goals for the next 1-3 years?",
        type: "textarea"
      }
    ]
  },
  {
    number: 11,
    key: "ai_readiness_expectations",
    title: "11. AI Readiness & Expectations",
    defaultDepartment: "Strategy & Technology",
    description: "Digital data maturity, preferred approach, budget, timeline and concerns.",
    questions: [
      {
        key: "ad_q11_much_historical_business_data",
        label: "How Much Historical Business Data is Available Digitally?",
        type: "radio",
        options: [
          "Less than 1 year",
          "1-3 years",
          "More than 3 years",
          "Not sure"
        ]
      },
      {
        key: "ad_q11_types_business_data_maintained",
        label: "What Types of Business Data are Maintained?",
        type: "checkbox",
        options: [
          "Client records",
          "Research / Audience data",
          "Campaign performance",
          "Creative assets",
          "Media expenditure / Vendor records",
          "Financial / Employee records",
          "Client feedback",
          "Other"
        ]
      },
      {
        key: "ad_q11_preferred_approach",
        label: "Preferred Approach",
        type: "checkbox",
        options: [
          "Ready-made AI tools",
          "AI added to existing systems",
          "Custom-built solution",
          "Workflow automation",
          "Staff AI training",
          "Open to recommendations",
          "Other"
        ]
      },
      {
        key: "ad_q11_indicative_budget_ai_initiatives",
        label: "Indicative Budget for AI Initiatives (first year)",
        type: "radio",
        options: [
          "Under Rs. 5 lakh",
          "Rs. 5-25 lakh",
          "Above Rs. 25 lakh-Rs. 1 crore",
          "Above Rs. 1 crore",
          "To be decided"
        ]
      },
      {
        key: "ad_q11_expected_timeline_start",
        label: "Expected Timeline to Start",
        type: "radio",
        options: [
          "Immediately",
          "Within 3 months",
          "3-6 months",
          "6-12 months",
          "Exploring only"
        ]
      },
      {
        key: "ad_q11_concerns_about_ai_adoption",
        label: "Concerns About AI Adoption",
        type: "checkbox",
        options: [
          "Cost / Unclear ROI",
          "Client data privacy and security",
          "Copyright / Intellectual property",
          "Creative quality / Brand identity",
          "Staff adoption",
          "System integration",
          "Accuracy / Reliability",
          "Other"
        ]
      },
      {
        key: "ad_q11_would_involved_evaluating_approving",
        label: "Who would be involved in evaluating or approving AI initiatives, and how would you measure success?",
        type: "textarea"
      }
    ]
  },
  {
    number: 12,
    key: "additional_notes_sign_off",
    title: "12. Additional Notes & Sign-Off",
    defaultDepartment: "Executive Leadership",
    description: "Additional information, follow-up availability and declaration.",
    questions: [
      {
        key: "ad_q12_there_other_important_information",
        label: "Is there any other important information about your business operations or challenges that we should know?",
        type: "textarea"
      },
      {
        key: "ad_q12_would_open_follow_up",
        label: "Would you be open to a follow-up discovery meeting?",
        type: "radio",
        options: [
          "Yes",
          "No",
          "To be discussed"
        ]
      },
      {
        key: "ad_q12_would_open_relevant_process",
        label: "Would you be open to a relevant process / operational walkthrough?",
        type: "radio",
        options: [
          "Yes",
          "No",
          "Depends on the process"
        ]
      },
      {
        key: "ad_q12_filled_designation",
        label: "Filled By & Designation",
        type: "text",
        required: true
      },
      {
        key: "ad_q12_date",
        label: "Date",
        type: "text",
        helpText: "I confirm that the information provided in this questionnaire is accurate to the best of my knowledge and may be used by A2000 to prepare the AI Enablement discovery assessment."
      }
    ]
  }
];
