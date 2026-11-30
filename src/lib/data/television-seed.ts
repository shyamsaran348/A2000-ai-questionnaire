import type { SectionDefinition } from "./hospital-seed";

/** Television Industry - converted from A2000_Television_Industry_Discovery_Questions. */
export const TELEVISION_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "tv_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "tv_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "tv_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "tv_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "tv_q1_television_activities_describe_organisation",
        label: "Which television activities describe your organisation?",
        type: "checkbox",
        options: [
          "Free-to-air television broadcaster",
          "Pay-TV / subscription channel operator",
          "Cable / DTH / satellite distribution",
          "Television production house / studio",
          "News / sports / entertainment channel",
          "Broadcast transmission / playout services",
          "TV content syndication / distribution",
          "Other"
        ]
      },
      {
        key: "tv_q1_audience_customer_groups_primarily",
        label: "Which audience or customer groups do you primarily serve?",
        type: "checkbox",
        options: [
          "Mass-market viewers",
          "Regional / language audiences",
          "Premium / subscription households",
          "Advertisers and media agencies",
          "Cable / DTH / telecom operators",
          "OTT / streaming platforms",
          "Enterprise / institutional clients",
          "Other"
        ]
      },
      {
        key: "tv_q1_organisation_primarily_generate_revenue",
        label: "How does the organisation primarily generate revenue?",
        type: "radio",
        options: [
          "Advertising sales",
          "Subscription / carriage fees",
          "Content licensing / syndication",
          "Sponsorships and branded integrations",
          "Production / service fees",
          "Distribution / platform fees",
          "Combination of models",
          "Other"
        ]
      },
      {
        key: "tv_q1_many_channels_feeds_services",
        label: "How many channels, feeds or services do you operate?",
        type: "radio",
        options: [
          "1",
          "2–5",
          "6–10",
          "11–25",
          "26–50",
          "More than 50",
          "Varies by season / event",
          "Other"
        ]
      },
      {
        key: "tv_q1_approximate_size_organisation",
        label: "What is the approximate size of your organisation?",
        type: "radio",
        options: [
          "1–25 employees",
          "26–100",
          "101–500",
          "501–1,000",
          "1,001–5,000",
          "More than 5,000",
          "Large contractor / freelance network",
          "Other"
        ]
      },
      {
        key: "tv_q1_markets_serve",
        label: "Which markets do you serve?",
        type: "checkbox",
        options: [
          "Local / city",
          "Regional / state",
          "National",
          "Multiple countries",
          "Global",
          "Mixed language / regional markets",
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
        key: "tv_q2_top_three_priorities_next",
        label: "What are your top three priorities for the next 6–12 months?",
        type: "rank",
        gridRows: [
          "Grow audience reach / ratings",
          "Increase advertising and sponsorship revenue",
          "Grow subscriptions / reduce churn",
          "Improve content quality and production efficiency",
          "Reduce transmission / operating costs",
          "Expand digital and streaming distribution",
          "Improve compliance and rights management",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "tv_q2_largest_operational_commercial_challenge",
        label: "What is the largest operational or commercial challenge?",
        type: "radio",
        options: [
          "Audience fragmentation / declining reach",
          "Advertising yield or inventory pressure",
          "High content production / acquisition costs",
          "Scheduling and last-minute changes",
          "Rights restrictions and compliance workload",
          "Transmission reliability / distribution issues",
          "Limited visibility across audience and revenue data",
          "Other"
        ]
      },
      {
        key: "tv_q2_estimated_financial_impact_this",
        label: "What is the estimated financial impact of this challenge?",
        type: "radio",
        options: [
          "Less than ₹50,000 per month",
          "₹50,000–₹2 lakh per month",
          "₹2–₹5 lakh per month",
          "₹5–₹15 lakh per month",
          "More than ₹15 lakh per month",
          "Measured as lost advertising / subscription revenue",
          "Not yet quantified",
          "Other"
        ]
      },
      {
        key: "tv_q2_performance_indicators_most_important",
        label: "Which performance indicators are most important?",
        type: "checkbox",
        options: [
          "Audience reach / ratings / share",
          "Average viewing time / programme performance",
          "Advertising fill rate / yield",
          "Revenue per subscriber / churn",
          "Content cost per hour / programme margin",
          "Transmission uptime / signal quality",
          "Compliance incidents / corrections",
          "Other"
        ]
      },
      {
        key: "tv_q2_measurable_improvement_would_meaningful",
        label: "What measurable improvement would be meaningful within six months?",
        type: "checkbox",
        options: [
          "5–10%",
          "11–20%",
          "21–30%",
          "31–40%",
          "More than 40%",
          "Achieve a specific audience / revenue / uptime target",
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
        key: "tv_q3_core_systems_used",
        label: "Which core systems are used?",
        type: "checkbox",
        options: [
          "Media asset management (MAM)",
          "Broadcast automation / playout",
          "Traffic, scheduling and ad sales systems",
          "Newsroom computer system (NRCS)",
          "Production planning / post-production tools",
          "Audience measurement / analytics platforms",
          "Rights, finance or subscriber management systems",
          "Other"
        ]
      },
      {
        key: "tv_q3_distribution_delivery_channels_operate",
        label: "Which distribution and delivery channels do you operate?",
        type: "checkbox",
        options: [
          "Terrestrial broadcast",
          "Cable television",
          "DTH / satellite",
          "IPTV / managed broadband TV",
          "Connected TV / OTT / streaming",
          "Digital clips / social platforms",
          "Syndication / third-party channels",
          "Other"
        ]
      },
      {
        key: "tv_q3_data_sources_available_analysis",
        label: "Which data sources are available for analysis?",
        type: "checkbox",
        options: [
          "Audience ratings / panel data",
          "Set-top box / viewing return-path data",
          "Streaming and digital engagement analytics",
          "Ad bookings, delivery and campaign reports",
          "Programme metadata and content assets",
          "Transmission logs and signal monitoring",
          "Production budgets, schedules and rights records",
          "Other"
        ]
      },
      {
        key: "tv_q3_audience_content_advertising_operational",
        label: "How are audience, content, advertising and operational systems connected?",
        type: "checkbox",
        options: [
          "Integrated data platform / common identifiers",
          "Key systems connected through APIs",
          "Some integrations with manual handoffs",
          "Separate platforms by department / channel",
          "Spreadsheets and manual reconciliation",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "tv_q3_reliable_timely_data",
        label: "How reliable and timely is your data?",
        type: "radio",
        options: [
          "Near real-time and quality-controlled",
          "Regularly updated with known limitations",
          "Delayed / periodic reports",
          "Different formats and inconsistent identifiers",
          "Incomplete or difficult to reconcile",
          "Not measured",
          "Other"
        ]
      },
      {
        key: "tv_q3_access_rights_retention_managed",
        label: "How are access rights and retention managed for media assets and audience data?",
        type: "radio",
        options: [
          "Central role-based access and retention rules",
          "Permissions managed within each platform",
          "Manual approvals by content / data owners",
          "Broad access in some teams",
          "Varies by supplier / system",
          "Not sure",
          "Other"
        ]
      }
    ]
  },
  {
    number: 4,
    key: "content_strategy_acquisition_rights",
    title: "4. Content Strategy, Acquisition & Rights",
    defaultDepartment: "Quality, Risk & Compliance",
    description: "",
    questions: [
      {
        key: "tv_q4_content_slate_programme_portfolio",
        label: "How is the content slate or programme portfolio planned?",
        type: "radio",
        options: [
          "Annual / seasonal commissioning plan",
          "Audience and ratings analysis",
          "Editorial / creative leadership decisions",
          "Advertiser / sponsor demand",
          "Sports, news or event calendar",
          "Acquired content availability and rights windows",
          "Combination of methods",
          "Other"
        ]
      },
      {
        key: "tv_q4_types_content_commission_acquire",
        label: "What types of content do you commission, acquire or license?",
        type: "checkbox",
        options: [
          "News and current affairs",
          "Sports and live events",
          "Drama / series / films",
          "Reality / factual / documentary",
          "Children’s / educational",
          "Music / lifestyle / regional programming",
          "Promotional / branded content",
          "Other"
        ]
      },
      {
        key: "tv_q4_programme_proposals_content_acquisitions",
        label: "How are programme proposals and content acquisitions evaluated?",
        type: "checkbox",
        options: [
          "Audience potential and historical performance",
          "Budget and expected commercial return",
          "Creative / editorial review",
          "Rights availability and exclusivity",
          "Advertiser / sponsor fit",
          "Strategic or regulatory obligations",
          "Other"
        ]
      },
      {
        key: "tv_q4_content_rights_territories_platforms",
        label: "How are content rights, territories, platforms and expiry dates tracked?",
        type: "checkbox",
        options: [
          "Dedicated rights management system",
          "MAM / contract management platform",
          "Central rights database",
          "Spreadsheets and calendar reminders",
          "Contract documents reviewed manually",
          "Not consistently tracked",
          "Other"
        ]
      },
      {
        key: "tv_q4_causes_most_effort_risk",
        label: "What causes the most effort or risk in rights administration?",
        type: "checkbox",
        options: [
          "Territory / language restrictions",
          "Linear versus digital / catch-up rights",
          "Music, talent or third-party clearances",
          "Expiry and renewal monitoring",
          "Usage reporting and royalty calculations",
          "Contract interpretation / missing metadata",
          "Other"
        ]
      },
      {
        key: "tv_q4_programme_metadata_descriptions_genres",
        label: "How are programme metadata, descriptions, genres and content classifications created?",
        type: "checkbox",
        options: [
          "Structured metadata workflow",
          "MAM / editorial system templates",
          "Manual entry by programme teams",
          "Supplier-provided metadata",
          "Different processes by content type",
          "Other"
        ]
      }
    ]
  },
  {
    number: 5,
    key: "production_newsroom_post_production",
    title: "5. Production, Newsroom & Post-Production",
    defaultDepartment: "Product / Specialist teams",
    description: "",
    questions: [
      {
        key: "tv_q5_production_activities_performed_house",
        label: "Which production activities are performed in-house?",
        type: "checkbox",
        options: [
          "Studio / multi-camera production",
          "Field / location production",
          "News gathering and live reporting",
          "Sports / event coverage",
          "Editing, graphics and post-production",
          "Promos, trailers and advertising production",
          "Most production is outsourced",
          "Other"
        ]
      },
      {
        key: "tv_q5_production_schedules_crews_studios",
        label: "How are production schedules, crews, studios and equipment allocated?",
        type: "checkbox",
        options: [
          "Integrated production management system",
          "Studio / resource booking platform",
          "Production coordinator schedules",
          "Spreadsheets and shared calendars",
          "Email / calls / messaging",
          "Other"
        ]
      },
      {
        key: "tv_q5_production_stages_create_most",
        label: "Which production stages create the most delay or rework?",
        type: "checkbox",
        options: [
          "Briefing, scripting and approvals",
          "Crew / location coordination",
          "Footage ingest and media logging",
          "Editing, graphics and versioning",
          "Legal / editorial review",
          "Client / channel approval",
          "Other"
        ]
      },
      {
        key: "tv_q5_video_audio_scripts_transcripts",
        label: "How are video, audio, scripts, transcripts and production documents stored?",
        type: "checkbox",
        options: [
          "Central MAM / digital asset management",
          "Shared storage with metadata",
          "Cloud collaboration platform",
          "Local drives / removable media",
          "Separate repositories by department",
          "Other"
        ]
      },
      {
        key: "tv_q5_scripts_captions_subtitles_transcripts",
        label: "How are scripts, captions, subtitles and transcripts prepared?",
        type: "checkbox",
        options: [
          "Automated speech-to-text with review",
          "Dedicated transcription / captioning provider",
          "Manual preparation",
          "Vendor / production house delivery",
          "Different methods by language / programme",
          "Other"
        ]
      },
      {
        key: "tv_q5_editorial_accuracy_content_suitability",
        label: "How are editorial accuracy, content suitability and final programme approvals handled?",
        type: "radio",
        options: [
          "Formal editorial standards and approval workflow",
          "Producer / editor sign-off",
          "Legal / compliance review where required",
          "Channel head / commissioning approval",
          "Varies by content type",
          "Other"
        ]
      }
    ]
  },
  {
    number: 6,
    key: "scheduling_playout_broadcast_operations",
    title: "6. Scheduling, Playout & Broadcast Operations",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "tv_q6_channel_schedules_programme_rundowns",
        label: "How are channel schedules and programme rundowns prepared?",
        type: "checkbox",
        options: [
          "Broadcast traffic / scheduling system",
          "Newsroom / programme rundown system",
          "Manual schedule grids / spreadsheets",
          "Integrated content and ad scheduling",
          "Separate processes by channel",
          "Other"
        ]
      },
      {
        key: "tv_q6_frequently_schedules_change_after",
        label: "How frequently do schedules change after initial publication?",
        type: "radio",
        options: [
          "Rarely",
          "A few changes per week",
          "Daily changes",
          "Multiple changes each day",
          "Frequently during live events / breaking news",
          "Not measured",
          "Other"
        ]
      },
      {
        key: "tv_q6_schedule_changes_communicated_playout",
        label: "How are schedule changes communicated to playout, advertising and distribution teams?",
        type: "checkbox",
        options: [
          "Integrated system updates",
          "Automated alerts / workflow",
          "Operations coordinator communication",
          "Email / phone / messaging",
          "Manual reconciliation between systems",
          "Other"
        ]
      },
      {
        key: "tv_q6_playout_monitored_continuity_maintained",
        label: "How is playout monitored and continuity maintained?",
        type: "checkbox",
        options: [
          "Automated 24×7 monitoring and alerts",
          "Master control room monitoring",
          "Redundant playout / disaster recovery",
          "Vendor-managed monitoring",
          "Manual checks and logs",
          "Other"
        ]
      },
      {
        key: "tv_q6_broadcast_operations_issues_occur",
        label: "Which broadcast operations issues occur most frequently?",
        type: "checkbox",
        options: [
          "Incorrect / missing media assets",
          "Playlist or schedule errors",
          "Audio / video quality issues",
          "Caption / subtitle or metadata errors",
          "Ad insertion / timing mismatches",
          "Signal, encoder or transmission faults",
          "Other"
        ]
      },
      {
        key: "tv_q6_live_events_breaking_news",
        label: "How are live events and breaking-news coverage managed?",
        type: "radio",
        options: [
          "Dedicated live operations workflow",
          "Predefined contingency / backup plans",
          "Manual coordination across teams",
          "External production / transmission partners",
          "Varies by event / channel",
          "Other"
        ]
      }
    ]
  },
  {
    number: 7,
    key: "advertising_sponsorship_commercial_operations",
    title: "7. Advertising, Sponsorship & Commercial Operations",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "tv_q7_advertising_inventory_sold_managed",
        label: "How is advertising inventory sold and managed?",
        type: "radio",
        options: [
          "Direct sales to advertisers",
          "Media agency bookings",
          "Programmatic / automated ad sales",
          "Sponsorship and branded integrations",
          "Combination of direct and agency sales",
          "Not applicable",
          "Other"
        ]
      },
      {
        key: "tv_q7_commercial_breaks_ad_placements",
        label: "How are commercial breaks and ad placements planned?",
        type: "checkbox",
        options: [
          "Integrated traffic and scheduling system",
          "Campaign / order management platform",
          "Manual placement and reconciliation",
          "Channel-specific booking workflows",
          "Other"
        ]
      },
      {
        key: "tv_q7_advertising_activities_require_most",
        label: "Which advertising activities require the most manual effort?",
        type: "checkbox",
        options: [
          "Media plan and proposal preparation",
          "Inventory availability and pricing checks",
          "Campaign booking and order entry",
          "Creative asset receipt / validation",
          "Proof-of-play and delivery reports",
          "Billing, make-goods and discrepancy handling",
          "Other"
        ]
      },
      {
        key: "tv_q7_campaign_delivery_proof_play",
        label: "How is campaign delivery and proof-of-play verified?",
        type: "checkbox",
        options: [
          "Automated logs and reconciliation",
          "Ad server / playout reporting",
          "Manual spot checks",
          "Advertiser / agency confirmation",
          "Periodic reports and exception review",
          "Other"
        ]
      },
      {
        key: "tv_q7_audience_insights_used_sales",
        label: "How are audience insights used in sales proposals and pricing?",
        type: "checkbox",
        options: [
          "Audience segments and ratings dashboards",
          "Programme / time-band performance analysis",
          "Advertiser category and campaign history",
          "Sales team judgement",
          "External measurement reports",
          "Limited use of audience data",
          "Other"
        ]
      },
      {
        key: "tv_q7_sponsorship_obligations_branded_content",
        label: "How are sponsorship obligations and branded-content deliverables tracked?",
        type: "checkbox",
        options: [
          "Contract / campaign workflow",
          "Integrated schedule and delivery checklist",
          "Account manager tracking",
          "Spreadsheets and email",
          "Not consistently monitored",
          "Other"
        ]
      }
    ]
  },
  {
    number: 8,
    key: "audience_engagement_distribution_subscriber_operations",
    title: "8. Audience Engagement, Distribution & Subscriber Operations",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "tv_q8_viewers_engage_television_services",
        label: "How do viewers engage with your television services?",
        type: "checkbox",
        options: [
          "Linear viewing only",
          "Linear plus catch-up / on-demand",
          "TV apps / connected TV",
          "Mobile / web streaming",
          "Social media / digital clips",
          "Interactive voting / contests / messaging",
          "Other"
        ]
      },
      {
        key: "tv_q8_audience_feedback_sources_monitored",
        label: "Which audience feedback sources are monitored?",
        type: "checkbox",
        options: [
          "Ratings / audience measurement",
          "Viewer calls and complaints",
          "Social media and online comments",
          "Surveys / focus groups",
          "Streaming analytics and app reviews",
          "Advertiser / distributor feedback",
          "Other"
        ]
      },
      {
        key: "tv_q8_subscription_services_apply_subscriptions",
        label: "If subscription services apply, how are subscriptions and entitlements managed?",
        type: "checkbox",
        options: [
          "Integrated subscriber management / billing",
          "DTH / cable partner systems",
          "Telecom / IPTV partner platforms",
          "Manual account and reconciliation processes",
          "Not applicable",
          "Other"
        ]
      },
      {
        key: "tv_q8_viewer_service_issues_occur",
        label: "Which viewer service issues occur most often?",
        type: "checkbox",
        options: [
          "Signal / reception problems",
          "Set-top box / device or app issues",
          "Activation / entitlement errors",
          "Billing, recharge or subscription disputes",
          "Programme / schedule information requests",
          "Accessibility / language / caption issues",
          "Other"
        ]
      },
      {
        key: "tv_q8_audience_growth_retention_campaign",
        label: "How are audience growth, retention and campaign effectiveness measured?",
        type: "checkbox",
        options: [
          "Cohort / churn dashboards",
          "Campaign attribution and engagement analytics",
          "Programme-level audience trends",
          "Subscriber and partner reports",
          "Manual periodic analysis",
          "Not measured consistently",
          "Other"
        ]
      }
    ]
  },
  {
    number: 9,
    key: "transmission_distribution_partners_technical_infrastructure",
    title: "9. Transmission, Distribution Partners & Technical Infrastructure",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "tv_q9_technical_infrastructure_operate_rely",
        label: "Which technical infrastructure do you operate or rely on?",
        type: "checkbox",
        options: [
          "Broadcast studios and master control rooms",
          "Transmitters / terrestrial infrastructure",
          "Satellite uplink / downlink facilities",
          "Cable headends / fibre distribution",
          "Encoders, multiplexers and playout systems",
          "Cloud / IP broadcast and streaming infrastructure",
          "Third-party transmission facilities",
          "Other"
        ]
      },
      {
        key: "tv_q9_transmission_quality_service_availability",
        label: "How are transmission quality and service availability monitored?",
        type: "checkbox",
        options: [
          "Central network operations centre",
          "Automated signal / transport stream monitoring",
          "Partner / vendor SLA reports",
          "Manual engineering checks",
          "Customer complaint signals",
          "Other"
        ]
      },
      {
        key: "tv_q9_technical_faults_diagnosed_resolved",
        label: "How are technical faults diagnosed and resolved?",
        type: "checkbox",
        options: [
          "Automated alarms and incident tickets",
          "Engineering runbooks and knowledge base",
          "Vendor support escalation",
          "Field technician dispatch",
          "Manual logs and coordination",
          "Other"
        ]
      },
      {
        key: "tv_q9_distribution_partner_contracts_service",
        label: "How are distribution partner contracts and service levels managed?",
        type: "checkbox",
        options: [
          "Central partner / contract management platform",
          "Partner portals and SLA dashboards",
          "Monthly manual performance reviews",
          "Email and spreadsheet tracking",
          "Other"
        ]
      },
      {
        key: "tv_q9_most_often_affects_delivery",
        label: "What most often affects delivery reliability or cost?",
        type: "checkbox",
        options: [
          "Satellite / bandwidth capacity and cost",
          "Fibre / IP network availability",
          "Power, cooling or equipment failures",
          "Partner outages or service-level issues",
          "Redundancy and disaster recovery gaps",
          "Changing formats / standards / compatibility",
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
        key: "tv_q10_finance_processes_require_most",
        label: "Which finance processes require the most manual effort?",
        type: "checkbox",
        options: [
          "Programme / production cost tracking",
          "Content licence and royalty accounting",
          "Advertising billing and campaign reconciliation",
          "Subscription / distribution partner settlements",
          "Vendor and production house invoices",
          "Budget forecasting and profitability reports",
          "Other"
        ]
      },
      {
        key: "tv_q10_programme_production_budgets_monitored",
        label: "How are programme and production budgets monitored?",
        type: "checkbox",
        options: [
          "Project / production management system",
          "ERP / finance system",
          "Budget versus actual spreadsheets",
          "Periodic producer / finance review",
          "Only after production completion",
          "Other"
        ]
      },
      {
        key: "tv_q10_talent_crew_freelancers_production",
        label: "How are talent, crew, freelancers and production vendors managed?",
        type: "checkbox",
        options: [
          "Central HR / vendor management system",
          "Production-specific resource database",
          "Agency / contractor records",
          "Spreadsheets and email",
          "Informal coordinator-managed lists",
          "Other"
        ]
      },
      {
        key: "tv_q10_administrative_workflows_most_repetitive",
        label: "Which administrative workflows are most repetitive?",
        type: "checkbox",
        options: [
          "Purchase orders and vendor onboarding",
          "Talent / crew scheduling and documentation",
          "Travel, location and expense approvals",
          "Rights / contract renewal reminders",
          "Compliance and training records",
          "Internal IT / HR service requests",
          "Other"
        ]
      },
      {
        key: "tv_q10_management_reports_prepared_manually",
        label: "Which management reports are prepared manually?",
        type: "checkbox",
        options: [
          "Channel / programme performance",
          "Audience and advertising revenue",
          "Production budget and schedule status",
          "Rights expiry and content utilisation",
          "Transmission uptime / fault reports",
          "Subscriber / distribution partner performance",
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
        key: "tv_q11_current_level_ai_automation",
        label: "What is your current level of AI and automation adoption?",
        type: "radio",
        options: [
          "Mostly manual workflows",
          "Basic templates / rule-based automation",
          "Analytics tools used by selected teams",
          "AI pilots in editorial / production / support",
          "AI integrated into operational workflows",
          "AI-enabled services offered to viewers / clients",
          "Other"
        ]
      },
      {
        key: "tv_q11_workflows_would_most_valuable",
        label: "Which workflows would be most valuable to improve first?",
        type: "checkbox",
        options: [
          "Content metadata, transcription and search",
          "Production planning and post-production",
          "Schedule / playlist validation and change coordination",
          "Ad inventory, campaign and proof-of-play reporting",
          "Audience insight and churn analysis",
          "Rights tracking and compliance evidence",
          "Transmission monitoring and incident summaries",
          "Other"
        ]
      },
      {
        key: "tv_q11_ai_use_cases_acceptable",
        label: "Which AI use cases are acceptable for editorial and creative work?",
        type: "checkbox",
        options: [
          "Research / summarisation assistance with editor review",
          "Transcription, captioning and translation with review",
          "Metadata, tagging and content discovery",
          "Drafting promotional variants with approval",
          "Audience analysis and programming insights",
          "No AI-generated editorial content",
          "Not yet decided",
          "Other"
        ]
      },
      {
        key: "tv_q11_safeguards_required_before_introducing",
        label: "What safeguards are required before introducing AI?",
        type: "checkbox",
        options: [
          "Human editorial and legal approval",
          "Content rights and licensing verification",
          "Viewer / subscriber privacy controls",
          "Source traceability and factual verification",
          "Secure access to unreleased content",
          "Audit logs and output monitoring",
          "Other"
        ]
      },
      {
        key: "tv_q11_preferred_implementation_timeframe",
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
        key: "tv_q11_budget_range_has_been",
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
        key: "tv_q11_will_sponsor_evaluate_approve",
        label: "Who will sponsor, evaluate and approve an AI / automation initiative?",
        type: "checkbox",
        options: [
          "CEO / channel leadership",
          "Content / editorial leadership",
          "Broadcast / technology operations",
          "Sales / advertising leadership",
          "Digital / audience / subscriber teams",
          "Legal / compliance / information security",
          "Finance / procurement",
          "Other"
        ]
      },
      {
        key: "tv_q11_measurable_result_would_like",
        label: "What measurable result would you like to achieve within six months?",
        type: "checkbox",
        options: [
          "Lower production / post-production effort",
          "Improved audience engagement / retention",
          "Higher ad inventory utilisation / campaign accuracy",
          "Faster content discovery and rights clearance",
          "Reduced playout / transmission incidents",
          "Improved reporting and operational visibility",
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
        key: "tv_q12_restrictions_dependencies_should_considered",
        label: "Which restrictions or dependencies should be considered?",
        type: "checkbox",
        options: [
          "Content ownership / licensing / territorial rights",
          "Talent, music and third-party usage permissions",
          "Editorial independence and accuracy obligations",
          "Broadcast / advertising regulations",
          "Viewer privacy and subscriber data protection",
          "Unreleased programme / news confidentiality",
          "Critical transmission uptime and continuity",
          "Other"
        ]
      },
      {
        key: "tv_q12_workflow_should_examined_first",
        label: "Which workflow should be examined first in a detailed process review?",
        type: "checkbox",
        options: [
          "Content acquisition and rights management",
          "Production-to-post-production workflow",
          "Schedule-to-playout operations",
          "Advertising booking-to-proof-of-play",
          "Audience insight and viewer support",
          "Transmission monitoring and incident restoration",
          "Finance and content cost reconciliation",
          "Other"
        ]
      },
      {
        key: "tv_q12_please_describe_important_process",
        label: "Please describe any important process, exception or business context not covered above.",
        type: "textarea"
      },
      {
        key: "tv_q12_should_validate_current_workflow",
        label: "Who should validate the current workflow and review proposed opportunities?",
        type: "textarea"
      },
      {
        key: "tv_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is an accurate high-level representation of our television operations.",
        required: true
      }
    ]
  }
];
