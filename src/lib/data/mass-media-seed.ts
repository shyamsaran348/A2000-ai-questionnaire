import type { SectionDefinition } from "./hospital-seed";

/** Mass Media Industry - converted from A2000_Mass_Media_Industry_Discovery_Questions. */
export const MASS_MEDIA_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "mm_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "mm_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "mm_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "mm_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "mm_q1_media_formats_business_activities",
        label: "Which media formats and business activities describe your organisation?",
        type: "checkbox",
        options: [
          "Newspapers / digital news",
          "Television / broadcast news",
          "Radio / audio / podcasts",
          "Magazines / periodicals",
          "Digital publishing / news platforms",
          "News agency / wire service",
          "Media production / content studio",
          "Other"
        ]
      },
      {
        key: "mm_q1_primary_operating_model",
        label: "What is your primary operating model?",
        type: "radio",
        options: [
          "Advertising-funded media",
          "Subscription / membership",
          "Public service / public broadcaster",
          "Syndication / licensing",
          "Production / content services",
          "Events / branded content",
          "Mixed revenue model",
          "Other"
        ]
      },
      {
        key: "mm_q1_audiences_markets_primarily_serve",
        label: "Which audiences or markets do you primarily serve?",
        type: "checkbox",
        options: [
          "Local / community",
          "Regional",
          "National",
          "International",
          "Business / professional niche",
          "Youth / specialist interest",
          "Multiple audience segments",
          "Other"
        ]
      },
      {
        key: "mm_q1_many_editorial_production_commercial",
        label: "How many editorial, production and commercial staff work in the organisation?",
        type: "radio",
        options: [
          "1–10",
          "11–50",
          "51–200",
          "201–500",
          "501–2,000",
          "More than 2,000",
          "Mostly freelancers / contributors",
          "Other"
        ]
      },
      {
        key: "mm_q1_many_brands_channels_publications",
        label: "How many brands, channels, publications or platforms do you operate?",
        type: "radio",
        options: [
          "One",
          "2–5",
          "6–15",
          "16–50",
          "More than 50",
          "Operate on behalf of other brands",
          "Not applicable",
          "Other"
        ]
      },
      {
        key: "mm_q1_languages_formats_publish",
        label: "Which languages and formats do you publish in?",
        type: "checkbox",
        options: [
          "One language",
          "2–3 languages",
          "4–10 languages",
          "More than 10 languages",
          "Text and still images",
          "Audio and video",
          "Multilingual, multi-format",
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
        key: "mm_q2_top_three_business_priorities",
        label: "What are your top three business priorities for the next 6–12 months?",
        type: "rank",
        gridRows: [
          "Grow audience reach and engagement",
          "Increase subscriptions / membership",
          "Improve advertising yield and sales",
          "Increase content output without reducing quality",
          "Reduce production and distribution costs",
          "Strengthen trust, accuracy and editorial standards",
          "Expand formats, languages or markets",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "mm_q2_biggest_operational_challenge_today",
        label: "What is the biggest operational challenge today?",
        type: "radio",
        options: [
          "Fast-moving news and deadline pressure",
          "Manual content production / repurposing",
          "Fragmented editorial and asset systems",
          "Audience discovery and retention",
          "Ad sales, campaign delivery or yield",
          "Rights, licensing and content reuse",
          "Measurement and performance reporting",
          "Other"
        ]
      },
      {
        key: "mm_q2_estimated_monthly_impact_this",
        label: "What is the estimated monthly impact of this challenge?",
        type: "radio",
        options: [
          "Under ₹50,000",
          "₹50,000–₹2 lakh",
          "₹2–₹5 lakh",
          "₹5–₹15 lakh",
          "More than ₹15 lakh",
          "Primarily staff time / missed publishing opportunities",
          "Not quantified",
          "Other"
        ]
      },
      {
        key: "mm_q2_performance_measures_matter_most",
        label: "Which performance measures matter most?",
        type: "checkbox",
        options: [
          "Unique users / reach",
          "Time spent, completion or engagement",
          "Subscription conversion and churn",
          "Advertising revenue / yield",
          "Content output and turnaround time",
          "Corrections, complaints and trust indicators",
          "Licensing / syndication revenue",
          "Other"
        ]
      },
      {
        key: "mm_q2_improvement_would_meaningful_within",
        label: "What improvement would be meaningful within six months?",
        type: "checkbox",
        options: [
          "5–10%",
          "11–20%",
          "21–30%",
          "31–40%",
          "More than 40%",
          "A defined quality, trust or audience outcome",
          "Not yet defined",
          "Other"
        ]
      }
    ]
  },
  {
    number: 3,
    key: "technology_content_data_rights",
    title: "3. Technology, Content Data & Rights",
    defaultDepartment: "IT / Data team",
    description: "",
    questions: [
      {
        key: "mm_q3_platforms_currently_used",
        label: "Which platforms are currently used?",
        type: "checkbox",
        options: [
          "Editorial / newsroom content management system",
          "Digital asset management (DAM)",
          "Broadcast / media asset management",
          "Ad serving and campaign management",
          "Subscription / paywall / CRM",
          "Audience analytics and data platform",
          "Social publishing / scheduling tools",
          "Other"
        ]
      },
      {
        key: "mm_q3_where_editorial_content_media",
        label: "Where are editorial content and media assets stored?",
        type: "checkbox",
        options: [
          "Central CMS / DAM",
          "Broadcast archive / media library",
          "Cloud storage and shared drives",
          "Production workstations / local storage",
          "Third-party platforms",
          "Physical archives / tapes",
          "Multiple disconnected repositories",
          "Other"
        ]
      },
      {
        key: "mm_q3_systems_connected",
        label: "How are systems connected?",
        type: "radio",
        options: [
          "Integrated workflows and APIs",
          "Some platform integrations",
          "Manual exports / imports",
          "Spreadsheets and email handoffs",
          "Separate systems by brand or department",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "mm_q3_content_rights_usage_permissions",
        label: "How are content rights and usage permissions recorded?",
        type: "checkbox",
        options: [
          "Rights management system with asset-level metadata",
          "Licensing contracts linked to assets",
          "CMS / DAM rights fields",
          "Spreadsheets or manual registers",
          "Email / contract folders",
          "Rights are checked case by case",
          "Not standardised",
          "Other"
        ]
      },
      {
        key: "mm_q3_well_content_metadata_maintained",
        label: "How well is content metadata maintained?",
        type: "radio",
        options: [
          "Consistent tags, dates, contributors and rights data",
          "Mostly complete with some gaps",
          "Different standards across desks / brands",
          "Limited metadata; manual searching",
          "Legacy archive is poorly indexed",
          "Not measured",
          "Other"
        ]
      },
      {
        key: "mm_q3_rules_govern_ai_tools",
        label: "What rules govern AI tools and content data?",
        type: "radio",
        options: [
          "Approved enterprise tools and documented policy",
          "Only public or licensed content may be used",
          "Client / contributor / rights-holder permission required",
          "Restricted secure environment only",
          "No AI use currently permitted",
          "Policy under development",
          "Not sure",
          "Other"
        ]
      }
    ]
  },
  {
    number: 4,
    key: "newsroom_planning_reporting_commissioning",
    title: "4. Newsroom Planning, Reporting & Commissioning",
    defaultDepartment: "Product / Specialist teams",
    description: "",
    questions: [
      {
        key: "mm_q4_story_ideas_assignments_planned",
        label: "How are story ideas and assignments planned?",
        type: "radio",
        options: [
          "Editorial planning / assignment desk system",
          "Newsroom meetings and planning calendars",
          "Desk editors assign through email / chat",
          "Reporter-generated pitches",
          "Audience trends and analytics",
          "Wire / partner feeds",
          "Mixed process",
          "Other"
        ]
      },
      {
        key: "mm_q4_planning_activities_take_most",
        label: "Which planning activities take the most time?",
        type: "checkbox",
        options: [
          "Monitoring news agendas and developments",
          "Prioritising and assigning stories",
          "Checking reporter availability and workload",
          "Coordinating across desks and locations",
          "Tracking story status and deadlines",
          "Commissioning freelancers / contributors",
          "Planning coverage across formats",
          "Other"
        ]
      },
      {
        key: "mm_q4_sources_interviewees_contacts_managed",
        label: "How are sources, interviewees and contacts managed?",
        type: "checkbox",
        options: [
          "Approved source / contact database",
          "CRM or newsroom system",
          "Beat-specific contact lists",
          "Individual reporter address books",
          "Email and messaging history",
          "Not centrally managed",
          "Other"
        ]
      },
      {
        key: "mm_q4_incoming_tips_press_releases",
        label: "How are incoming tips, press releases and public submissions handled?",
        type: "checkbox",
        options: [
          "Dedicated intake / tip management system",
          "Shared newsroom inbox",
          "Assignment desk review",
          "Direct reporter / editor handling",
          "Secure source submission channel",
          "Manual screening and routing",
          "Other"
        ]
      },
      {
        key: "mm_q4_editorial_priorities_story_approvals",
        label: "How are editorial priorities and story approvals recorded?",
        type: "radio",
        options: [
          "Documented editorial workflow",
          "CMS assignment and approval stages",
          "Editor / senior producer sign-off",
          "Newsroom meeting decisions",
          "Email / chat approvals",
          "Varies by desk or programme",
          "Other"
        ]
      },
      {
        key: "mm_q4_identify_developing_stories_relevant",
        label: "How do you identify developing stories and relevant updates?",
        type: "checkbox",
        options: [
          "News monitoring / alert platforms",
          "Wire services and official feeds",
          "Social listening tools",
          "Reporter and source networks",
          "Audience submissions",
          "Manual monitoring by desks",
          "Other"
        ]
      }
    ]
  },
  {
    number: 5,
    key: "content_creation_editing_verification",
    title: "5. Content Creation, Editing & Verification",
    defaultDepartment: "Product / Specialist teams",
    description: "",
    questions: [
      {
        key: "mm_q5_content_types_produced_most",
        label: "Which content types are produced most frequently?",
        type: "checkbox",
        options: [
          "Breaking news and updates",
          "Investigative / long-form journalism",
          "Features, interviews and analysis",
          "Explainers, newsletters and summaries",
          "Video packages / documentaries",
          "Radio segments / podcasts",
          "Graphics, data stories and photo essays",
          "Other"
        ]
      },
      {
        key: "mm_q5_production_tasks_consume_most",
        label: "Which production tasks consume the most staff time?",
        type: "checkbox",
        options: [
          "Transcription and interview notes",
          "Research and background preparation",
          "First-draft preparation",
          "Copy editing and proofreading",
          "Headline, caption and metadata writing",
          "Translation and localisation",
          "Format adaptation and content packaging",
          "Other"
        ]
      },
      {
        key: "mm_q5_facts_quotes_statistics_claims",
        label: "How are facts, quotes, statistics and claims verified?",
        type: "radio",
        options: [
          "Multi-source editorial verification protocol",
          "Primary document / official source checks",
          "Dedicated fact-checking team",
          "Editor review and reporter confirmation",
          "External specialist verification",
          "Varies by content type",
          "Other"
        ]
      },
      {
        key: "mm_q5_corrections_updates_retractions_managed",
        label: "How are corrections, updates and retractions managed?",
        type: "radio",
        options: [
          "Formal corrections policy and workflow",
          "CMS correction history / audit trail",
          "Editor-approved correction notices",
          "Manual updates across channels",
          "Audience complaint / tip escalation",
          "No centralised process",
          "Other"
        ]
      },
      {
        key: "mm_q5_editorial_tone_style_terminology",
        label: "How are editorial tone, style and terminology maintained?",
        type: "radio",
        options: [
          "Formal style guide and editorial standards",
          "CMS templates / controlled vocabularies",
          "Desk-specific editorial guidance",
          "Senior editor review",
          "Manual proofreading",
          "Varies across contributors",
          "Other"
        ]
      },
      {
        key: "mm_q5_content_quality_checks_repeated",
        label: "Which content quality checks are repeated manually?",
        type: "checkbox",
        options: [
          "Names, dates, locations and figures",
          "Attribution and quotation checks",
          "Headline / story consistency",
          "Copyright and image permissions",
          "Links, captions and metadata",
          "Sensitive content / legal risk review",
          "Accessibility and language checks",
          "Other"
        ]
      }
    ]
  },
  {
    number: 6,
    key: "photography_video_audio_production",
    title: "6. Photography, Video, Audio & Production",
    defaultDepartment: "Product / Specialist teams",
    description: "",
    questions: [
      {
        key: "mm_q6_production_workflows_most_important",
        label: "Which production workflows are most important?",
        type: "checkbox",
        options: [
          "Photo assignment, editing and captioning",
          "Video shooting, ingest and post-production",
          "Studio / live broadcast production",
          "Audio recording and podcast editing",
          "Graphics, animation and motion design",
          "Archive footage / asset retrieval",
          "Multi-platform clipping and packaging",
          "Other"
        ]
      },
      {
        key: "mm_q6_raw_finished_media_assets",
        label: "How are raw and finished media assets ingested and organised?",
        type: "checkbox",
        options: [
          "Media asset management system",
          "Production / broadcast workflow tools",
          "DAM with metadata and permissions",
          "Shared drives / cloud folders",
          "Manual file naming and spreadsheets",
          "External production partners",
          "Other"
        ]
      },
      {
        key: "mm_q6_post_production_tasks_take",
        label: "Which post-production tasks take the most time?",
        type: "checkbox",
        options: [
          "Transcription and logging",
          "Rough cuts and highlight selection",
          "Subtitles, captions and translations",
          "Audio cleanup and noise reduction",
          "Graphics and thumbnail creation",
          "Versioning for different platforms",
          "Quality control and export",
          "Other"
        ]
      },
      {
        key: "mm_q6_live_programmes_breaking_coverage",
        label: "How are live programmes and breaking coverage coordinated?",
        type: "checkbox",
        options: [
          "Broadcast automation / rundown system",
          "Producer and control-room workflows",
          "Shared scripts and communication channels",
          "Manual cue sheets and checklists",
          "Remote contributor coordination tools",
          "Other"
        ]
      },
      {
        key: "mm_q6_media_accessibility_requirements_handled",
        label: "How are media accessibility requirements handled?",
        type: "checkbox",
        options: [
          "Human-edited captions and transcripts",
          "Automated captions with human correction",
          "Audio description / accessible versions",
          "Language-specific accessibility workflows",
          "Platform-provided tools",
          "Not consistently addressed",
          "Other"
        ]
      },
      {
        key: "mm_q6_production_assets_cleared_reuse",
        label: "How are production assets cleared for reuse?",
        type: "radio",
        options: [
          "Asset-level rights and release records",
          "Contributor / talent release management",
          "Music, footage and stock licence tracking",
          "Manual producer / legal checks",
          "Client / partner approvals",
          "Rights review varies by project",
          "Other"
        ]
      }
    ]
  },
  {
    number: 7,
    key: "publishing_distribution_audience_engagement",
    title: "7. Publishing, Distribution & Audience Engagement",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "mm_q7_where_content_published_distributed",
        label: "Where is content published or distributed?",
        type: "checkbox",
        options: [
          "Owned websites and mobile apps",
          "Print editions",
          "TV / radio channels",
          "Social media platforms",
          "Email newsletters",
          "Podcast / audio platforms",
          "Syndication and partner platforms",
          "Other"
        ]
      },
      {
        key: "mm_q7_publishing_tasks_most_repetitive",
        label: "Which publishing tasks are most repetitive?",
        type: "checkbox",
        options: [
          "CMS entry and formatting",
          "Headline, summary and metadata variants",
          "Scheduling and channel coordination",
          "Image / video resizing and packaging",
          "Newsletter assembly",
          "Social copy and post scheduling",
          "Updating stories across channels",
          "Other"
        ]
      },
      {
        key: "mm_q7_content_versions_publishing_approvals",
        label: "How are content versions and publishing approvals controlled?",
        type: "radio",
        options: [
          "CMS workflow and role-based approvals",
          "Editorial sign-off by desk / channel",
          "Scheduled publishing permissions",
          "Manual checklists and email approvals",
          "Platform-specific controls",
          "Varies by brand",
          "Other"
        ]
      },
      {
        key: "mm_q7_audience_comments_messages_submissions",
        label: "How are audience comments, messages and submissions moderated?",
        type: "checkbox",
        options: [
          "Dedicated moderation platform",
          "Automated filtering with human review",
          "Community / audience team",
          "Social platform tools",
          "Manual review by editorial staff",
          "External moderation provider",
          "Other"
        ]
      },
      {
        key: "mm_q7_audience_questions_feedback_routed",
        label: "How are audience questions and feedback routed?",
        type: "radio",
        options: [
          "CRM / audience engagement platform",
          "Dedicated audience inbox",
          "Social listening and moderation tools",
          "Desk / reporter escalation",
          "Manual assignment",
          "No central process",
          "Other"
        ]
      },
      {
        key: "mm_q7_newsletters_alerts_personalised_content",
        label: "How are newsletters, alerts and personalised content selected?",
        type: "checkbox",
        options: [
          "Audience preference and consent data",
          "Editorially curated segments",
          "Rules-based recommendation tools",
          "Recommendation / personalisation engine",
          "Manual selection by editors",
          "Not currently personalised",
          "Other"
        ]
      }
    ]
  },
  {
    number: 8,
    key: "advertising_sponsorship_commercial_operations",
    title: "8. Advertising, Sponsorship & Commercial Operations",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "mm_q8_commercial_revenue_streams_operate",
        label: "Which commercial revenue streams do you operate?",
        type: "checkbox",
        options: [
          "Display / programmatic advertising",
          "Direct-sold advertising",
          "Sponsored content / branded partnerships",
          "Subscriptions / memberships",
          "Events and sponsorships",
          "Licensing / syndication",
          "Classifieds / commerce",
          "Other"
        ]
      },
      {
        key: "mm_q8_advertising_enquiries_proposals_managed",
        label: "How are advertising enquiries and proposals managed?",
        type: "checkbox",
        options: [
          "CRM and sales pipeline",
          "Ad sales / order management system",
          "Media kit and rate-card process",
          "Email and spreadsheets",
          "Agency / reseller workflow",
          "Manual account management",
          "Other"
        ]
      },
      {
        key: "mm_q8_advertising_operations_most_time",
        label: "Which advertising operations are most time-consuming?",
        type: "checkbox",
        options: [
          "Campaign briefing and proposal preparation",
          "Inventory and placement planning",
          "Creative receipt and compliance checks",
          "Campaign trafficking and tagging",
          "Delivery monitoring and optimisation",
          "Proof-of-performance reporting",
          "Invoice and reconciliation",
          "Other"
        ]
      },
      {
        key: "mm_q8_sponsored_content_editorial_separation",
        label: "How are sponsored content and editorial separation governed?",
        type: "radio",
        options: [
          "Formal branded-content policy and labelling",
          "Commercial and editorial approval separation",
          "Disclosure and client approval checklist",
          "Legal / compliance review",
          "Manual editor / sales coordination",
          "Policy varies by platform",
          "Other"
        ]
      },
      {
        key: "mm_q8_advertising_performance_inventory_monitored",
        label: "How are advertising performance and inventory monitored?",
        type: "checkbox",
        options: [
          "Ad server / programmatic dashboards",
          "Campaign management platform",
          "Audience analytics",
          "Manual reports and spreadsheets",
          "Agency / advertiser reporting",
          "Not measured consistently",
          "Other"
        ]
      },
      {
        key: "mm_q8_advertiser_sponsor_agency_relationships",
        label: "How are advertiser, sponsor and agency relationships maintained?",
        type: "checkbox",
        options: [
          "CRM with account history",
          "Contract / campaign management tools",
          "Sales team relationship records",
          "Email and spreadsheets",
          "Agency partner portal",
          "Other"
        ]
      }
    ]
  },
  {
    number: 9,
    key: "subscriptions_membership_analytics_content_monetisation",
    title: "9. Subscriptions, Membership, Analytics & Content Monetisation",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "mm_q9_audience_monetisation_models_used",
        label: "Which audience monetisation models are used?",
        type: "checkbox",
        options: [
          "Digital subscriptions",
          "Print subscriptions",
          "Membership / donations",
          "Metered or freemium access",
          "Bundles / partner distribution",
          "Events / premium content",
          "No direct audience monetisation",
          "Other"
        ]
      },
      {
        key: "mm_q9_subscription_operations_require_most",
        label: "Which subscription operations require the most effort?",
        type: "checkbox",
        options: [
          "Signup and payment issue handling",
          "Renewals and failed payment recovery",
          "Churn analysis and retention campaigns",
          "Subscriber service and account updates",
          "Entitlement / access troubleshooting",
          "Campaign and offer management",
          "Other"
        ]
      },
      {
        key: "mm_q9_audience_analytics_used_editorial",
        label: "Which audience analytics are used for editorial decisions?",
        type: "checkbox",
        options: [
          "Real-time content performance",
          "Search and discovery analytics",
          "Engagement / completion metrics",
          "Subscription conversion and retention",
          "Audience cohort / segment analysis",
          "Editorial dashboards and reports",
          "Limited analytics use",
          "Other"
        ]
      },
      {
        key: "mm_q9_content_performance_insights_shared",
        label: "How are content performance insights shared with teams?",
        type: "checkbox",
        options: [
          "Automated dashboards and alerts",
          "Daily / weekly editorial reports",
          "Audience development meetings",
          "CMS analytics visible to editors",
          "Manual analyst reports",
          "Informal sharing",
          "Other"
        ]
      },
      {
        key: "mm_q9_archives_back_catalogue_content",
        label: "How are archives and back-catalogue content monetised or reused?",
        type: "checkbox",
        options: [
          "Licensing / syndication workflows",
          "Archive search and repackaging",
          "Subscription archive access",
          "Documentary / special project reuse",
          "Educational / research licensing",
          "Limited archive monetisation",
          "Other"
        ]
      },
      {
        key: "mm_q9_evaluate_content_roi_production",
        label: "How do you evaluate content ROI and production cost?",
        type: "checkbox",
        options: [
          "Content-level cost and revenue reporting",
          "Campaign / programme performance analysis",
          "Subscription and retention attribution",
          "Manual editorial / finance review",
          "Audience value estimates",
          "Not consistently measured",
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
        key: "mm_q10_finance_activities_require_most",
        label: "Which finance activities require the most manual work?",
        type: "checkbox",
        options: [
          "Advertising billing and reconciliation",
          "Subscription revenue and refunds",
          "Freelancer / contributor payments",
          "Production budgets and cost tracking",
          "Licensing / royalty calculations",
          "Campaign and project profitability",
          "Statutory and management reporting",
          "Other"
        ]
      },
      {
        key: "mm_q10_freelance_contributors_rights_holder",
        label: "How are freelance contributors and rights-holder payments managed?",
        type: "checkbox",
        options: [
          "Contributor management / payment platform",
          "Contracts and rate-card records",
          "Timesheets / assignment approvals",
          "Invoice processing workflow",
          "Spreadsheets and email",
          "External payroll / accounts provider",
          "Other"
        ]
      },
      {
        key: "mm_q10_hr_workforce_processes_most",
        label: "Which HR and workforce processes are most time-consuming?",
        type: "checkbox",
        options: [
          "Recruitment and contributor onboarding",
          "Shift, roster and assignment planning",
          "Freelancer credential / contract tracking",
          "Training and editorial standards updates",
          "Leave and attendance administration",
          "Performance and workload reporting",
          "Other"
        ]
      },
      {
        key: "mm_q10_legal_regulatory_editorial_compliance",
        label: "How are legal, regulatory and editorial compliance obligations tracked?",
        type: "checkbox",
        options: [
          "Dedicated compliance / risk platform",
          "Editorial standards and policy checklists",
          "Legal review and approval workflow",
          "Broadcast / publication compliance registers",
          "Manual monitoring and reminders",
          "External legal / compliance support",
          "Other"
        ]
      },
      {
        key: "mm_q10_administrative_documents_processed_frequently",
        label: "Which administrative documents are processed frequently?",
        type: "checkbox",
        options: [
          "Contributor contracts and releases",
          "Advertising insertion orders and agreements",
          "Licences and rights clearances",
          "Production budgets and purchase orders",
          "Invoices and payment records",
          "Compliance and audit evidence",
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
        key: "mm_q11_current_level_ai_automation",
        label: "What is your current level of AI and automation adoption?",
        type: "radio",
        options: [
          "Mostly manual workflows",
          "Basic rule-based automation",
          "Automation in selected departments",
          "Analytics and reporting automation",
          "AI pilots with approved data",
          "AI embedded in approved workflows",
          "Other"
        ]
      },
      {
        key: "mm_q11_workflows_should_prioritised_initial",
        label: "Which workflows should be prioritised for an initial improvement?",
        type: "checkbox",
        options: [
          "News monitoring and assignment support",
          "Transcription, translation and content repurposing",
          "Research, fact-checking and source organisation",
          "Video / audio logging, clipping and captioning",
          "Publishing, metadata and channel adaptation",
          "Audience insights, moderation and personalisation",
          "Advertising operations and campaign reporting",
          "Other"
        ]
      },
      {
        key: "mm_q11_ai_operating_model_acceptable",
        label: "What AI operating model is acceptable?",
        type: "checkbox",
        options: [
          "AI assistance with editor / producer approval",
          "Automation for low-risk administrative tasks",
          "Private / approved environment for licensed content",
          "Pilot using public or properly licensed data",
          "Human review for all factual or editorial outputs",
          "Different rules by content type and rights status",
          "Not yet decided",
          "Other"
        ]
      },
      {
        key: "mm_q11_safeguards_essential",
        label: "Which safeguards are essential?",
        type: "checkbox",
        options: [
          "Editorial independence and human accountability",
          "Source protection and confidential tip handling",
          "Copyright, licence and contributor consent",
          "Fact-checking, citations and provenance",
          "Audience privacy and consent controls",
          "Disclosure of synthetic / AI-generated media",
          "Bias, manipulation and deepfake detection",
          "Other"
        ]
      },
      {
        key: "mm_q11_preferred_implementation_timeframe",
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
        key: "mm_q11_budget_range_has_been",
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
        key: "mm_q11_will_sponsor_evaluate_approve",
        label: "Who will sponsor, evaluate and approve an AI / automation initiative?",
        type: "checkbox",
        options: [
          "Publisher / CEO / management",
          "Editor-in-chief / newsroom leadership",
          "Head of production / broadcast operations",
          "Commercial / advertising leadership",
          "Technology / data / information security",
          "Legal / compliance / rights management",
          "Audience / subscription leadership",
          "Other"
        ]
      },
      {
        key: "mm_q11_measurable_outcome_would_like",
        label: "What measurable outcome would you like within six months?",
        type: "checkbox",
        options: [
          "Faster production and publishing turnaround",
          "More audience reach / engagement",
          "Improved subscription conversion / retention",
          "Lower content operations cost",
          "Higher ad campaign delivery / yield",
          "Improved correction, rights or compliance performance",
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
        key: "mm_q12_restrictions_dependencies_must_considered",
        label: "Which restrictions or dependencies must be considered?",
        type: "checkbox",
        options: [
          "Copyright and content licensing terms",
          "Source confidentiality and journalist safety",
          "Audience personal data and consent",
          "Editorial independence and impartiality",
          "Election / political advertising rules where applicable",
          "Broadcast / platform regulations",
          "Synthetic media disclosure and provenance",
          "Other"
        ]
      },
      {
        key: "mm_q12_workflow_should_examined_first",
        label: "Which workflow should be examined first in a detailed process review?",
        type: "checkbox",
        options: [
          "Story idea-to-assignment-to-published article",
          "Raw interview-to-verified edited content",
          "Video / audio ingest-to-edited multi-platform assets",
          "Content CMS-to-newsletter / social distribution",
          "Advertiser brief-to-campaign delivery and reporting",
          "Subscriber enquiry-to-resolution / retention",
          "Archive asset-to-rights-cleared reuse",
          "Other"
        ]
      },
      {
        key: "mm_q12_please_describe_important_workflow",
        label: "Please describe any important workflow, exception, audience requirement or editorial constraint not covered above. Do not include confidential source identities or unpublished sensitive material.",
        type: "textarea"
      },
      {
        key: "mm_q12_should_validate_workflow_editorial",
        label: "Who should validate the workflow, editorial standards, rights and data safeguards?",
        type: "textarea"
      },
      {
        key: "mm_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is an authorised, high-level description of our organisation's processes and does not disclose confidential source information or restricted unpublished content.",
        required: true
      }
    ]
  }
];
