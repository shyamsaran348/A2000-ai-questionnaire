import type { SectionDefinition } from "./hospital-seed";

/** Music Industry - converted from A2000_Music_Industry_Discovery_Questions. */
export const MUSIC_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "mu_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "mu_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "mu_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "mu_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "mu_q1_music_business_activities_describe",
        label: "Which music business activities describe your organisation?",
        type: "checkbox",
        options: [
          "Record label / label services",
          "Music publishing / rights administration",
          "Artist / talent management",
          "Recording / production studio",
          "Live music promoter / venue / festival",
          "Digital distribution / streaming service",
          "Licensing / sync / music supervision",
          "Other"
        ]
      },
      {
        key: "mu_q1_primary_business_model",
        label: "What is your primary business model?",
        type: "radio",
        options: [
          "Recorded music sales / streaming royalties",
          "Publishing / composition royalties",
          "Artist management commissions",
          "Live events / ticketing / sponsorship",
          "Studio / production services",
          "Licensing / sync fees",
          "Subscription / platform services",
          "Other"
        ]
      },
      {
        key: "mu_q1_genres_music_markets_primarily",
        label: "Which genres or music markets do you primarily serve?",
        type: "checkbox",
        options: [
          "Popular / mainstream",
          "Classical / orchestral",
          "Film / television / game music",
          "Independent / alternative",
          "Electronic / dance",
          "Regional / folk / traditional",
          "Multiple genres / markets",
          "Other"
        ]
      },
      {
        key: "mu_q1_many_artists_composers_performers",
        label: "How many artists, composers, performers or creators do you actively work with?",
        type: "radio",
        options: [
          "1–5",
          "6–20",
          "21–50",
          "51–200",
          "201–1,000",
          "More than 1,000",
          "Project-based / rotating roster",
          "Other"
        ]
      },
      {
        key: "mu_q1_territories_operate",
        label: "Which territories do you operate in?",
        type: "checkbox",
        options: [
          "One city / region",
          "Across one country",
          "Multiple countries",
          "Global digital distribution",
          "Local live-event operations",
          "International touring / licensing",
          "Other"
        ]
      },
      {
        key: "mu_q1_parts_music_lifecycle_manage",
        label: "Which parts of the music lifecycle do you manage directly?",
        type: "checkbox",
        options: [
          "Talent discovery and signing",
          "Composition / songwriting",
          "Recording and production",
          "Rights administration and royalties",
          "Distribution and promotion",
          "Live performance and touring",
          "Several / all lifecycle stages",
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
        key: "mu_q2_top_three_priorities_next",
        label: "What are your top three priorities for the next 6–12 months?",
        type: "rank",
        gridRows: [
          "Grow artist / catalogue revenue",
          "Discover and develop new talent",
          "Increase streaming and audience reach",
          "Improve rights and royalty accuracy",
          "Expand live events / touring revenue",
          "Reduce production and administration costs",
          "Improve fan engagement and retention",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "mu_q2_biggest_operational_challenge_today",
        label: "What is the biggest operational challenge today?",
        type: "radio",
        options: [
          "Fragmented rights, ownership and metadata",
          "Manual royalty statements and reconciliation",
          "Artist release planning and coordination",
          "Content production and asset management",
          "Marketing performance and audience discovery",
          "Tour / event logistics and settlement",
          "Licensing enquiries and approvals",
          "Other"
        ]
      },
      {
        key: "mu_q2_estimated_monthly_impact_this",
        label: "What is the estimated monthly impact of this challenge?",
        type: "radio",
        options: [
          "Under ₹50,000",
          "₹50,000–₹2 lakh",
          "₹2–₹5 lakh",
          "₹5–₹15 lakh",
          "More than ₹15 lakh",
          "Primarily staff time / missed revenue opportunities",
          "Not quantified",
          "Other"
        ]
      },
      {
        key: "mu_q2_performance_indicators_matter_most",
        label: "Which performance indicators matter most?",
        type: "checkbox",
        options: [
          "Streaming / sales revenue",
          "Audience growth and engagement",
          "Release performance and playlist reach",
          "Royalty collection and payment accuracy",
          "Artist roster growth and retention",
          "Ticket sales / event profitability",
          "Licensing revenue and catalogue usage",
          "Other"
        ]
      },
      {
        key: "mu_q2_improvement_would_meaningful_within",
        label: "What improvement would be meaningful within six months?",
        type: "checkbox",
        options: [
          "5–10%",
          "11–20%",
          "21–30%",
          "31–40%",
          "More than 40%",
          "A defined rights, quality or artist-service outcome",
          "Not yet defined",
          "Other"
        ]
      }
    ]
  },
  {
    number: 3,
    key: "technology_music_assets_rights_data",
    title: "3. Technology, Music Assets & Rights Data",
    defaultDepartment: "IT / Data team",
    description: "",
    questions: [
      {
        key: "mu_q3_platforms_currently_used",
        label: "Which platforms are currently used?",
        type: "checkbox",
        options: [
          "Label / artist management system",
          "Music distribution platform",
          "Publishing / royalty administration system",
          "Digital asset management / media library",
          "Studio recording / production tools",
          "CRM / fan engagement platform",
          "Ticketing / event management tools",
          "Other"
        ]
      },
      {
        key: "mu_q3_where_master_recordings_compositions",
        label: "Where are master recordings, compositions and promotional assets stored?",
        type: "checkbox",
        options: [
          "Central rights / asset management repository",
          "Cloud media library / DAM",
          "Studio storage / production servers",
          "Distributor or streaming partner portals",
          "Shared drives / cloud folders",
          "Local devices / physical archives",
          "Multiple disconnected sources",
          "Other"
        ]
      },
      {
        key: "mu_q3_business_systems_connected",
        label: "How are business systems connected?",
        type: "radio",
        options: [
          "Integrated systems and APIs",
          "Some platform integrations",
          "Distributor / society data imports",
          "Manual spreadsheets and file uploads",
          "Email-based handoffs",
          "Separate systems by department",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "mu_q3_master_composition_ownership_records",
        label: "How are master and composition ownership records maintained?",
        type: "radio",
        options: [
          "Rights management system with split-level data",
          "Publishing / label administration platform",
          "Contracts linked to catalogue records",
          "Spreadsheets and manual registers",
          "Email / scanned agreements",
          "Varies by artist / territory",
          "Not standardised",
          "Other"
        ]
      },
      {
        key: "mu_q3_reliable_music_metadata",
        label: "How reliable is music metadata?",
        type: "radio",
        options: [
          "Complete, standardised and validated",
          "Mostly complete with some gaps",
          "Inconsistent artist / title / contributor naming",
          "Missing identifiers, splits or territory data",
          "Legacy catalogue needs cleanup",
          "Not measured",
          "Other"
        ]
      },
      {
        key: "mu_q3_rules_govern_ai_tools",
        label: "What rules govern AI tools and use of music / artist data?",
        type: "radio",
        options: [
          "Approved enterprise tools and documented policy",
          "Only owned / licensed material may be used",
          "Explicit artist / performer consent required",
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
    key: "artist_repertoire_talent_discovery_development",
    title: "4. Artist & Repertoire, Talent Discovery & Development",
    defaultDepartment: "Product / Specialist teams",
    description: "",
    questions: [
      {
        key: "mu_q4_discover_new_artists_composers",
        label: "How do you discover new artists, composers or music projects?",
        type: "checkbox",
        options: [
          "Demo / submission portal",
          "Scouting and A&R networks",
          "Live showcases and performances",
          "Streaming / audience analytics",
          "Social media and creator platforms",
          "Producer / manager referrals",
          "Competitions and open calls",
          "Other"
        ]
      },
      {
        key: "mu_q4_r_activities_take_most",
        label: "Which A&R activities take the most time?",
        type: "checkbox",
        options: [
          "Reviewing demos and submissions",
          "Researching artist background and audience",
          "Assessing catalogue / release potential",
          "Coordinating auditions and meetings",
          "Tracking development plans",
          "Comparing market and genre trends",
          "Preparing internal pitch / signing materials",
          "Other"
        ]
      },
      {
        key: "mu_q4_artist_songwriter_collaborator_profiles",
        label: "How are artist, songwriter and collaborator profiles maintained?",
        type: "checkbox",
        options: [
          "Central artist / talent CRM",
          "Label / publishing database",
          "Project management platform",
          "Shared documents / spreadsheets",
          "Individual manager records",
          "Email and messaging history",
          "Other"
        ]
      },
      {
        key: "mu_q4_signing_collaboration_project_opportunities",
        label: "How are signing, collaboration and project opportunities evaluated?",
        type: "checkbox",
        options: [
          "Formal A&R review process",
          "Audience / streaming data analysis",
          "Creative and repertoire assessment",
          "Commercial / rights due diligence",
          "Management / label committee review",
          "Informal individual judgement",
          "Other"
        ]
      },
      {
        key: "mu_q4_artist_goals_release_plans",
        label: "How are artist goals, release plans and development activities tracked?",
        type: "checkbox",
        options: [
          "Artist management platform",
          "Shared release / project calendar",
          "Regular manager / artist reviews",
          "Task and milestone system",
          "Spreadsheets and email",
          "Informal communication",
          "Other"
        ]
      },
      {
        key: "mu_q4_makes_talent_discovery_artist",
        label: "What makes talent discovery or artist development difficult?",
        type: "checkbox",
        options: [
          "High volume of submissions",
          "Limited discovery across local / niche scenes",
          "Incomplete audience / market data",
          "Difficulty tracking rights and collaborators",
          "Fragmented communication and planning",
          "Limited time for individual artist support",
          "Other"
        ]
      }
    ]
  },
  {
    number: 5,
    key: "songwriting_recording_music_production",
    title: "5. Songwriting, Recording & Music Production",
    defaultDepartment: "Product / Specialist teams",
    description: "",
    questions: [
      {
        key: "mu_q5_production_workflows_manage",
        label: "Which production workflows do you manage?",
        type: "checkbox",
        options: [
          "Songwriting / composition sessions",
          "Pre-production and arrangement",
          "Studio recording and engineering",
          "Mixing and mastering",
          "Remote collaboration",
          "Film / TV / game scoring",
          "Live session / performance recording",
          "Other"
        ]
      },
      {
        key: "mu_q5_production_activities_consume_most",
        label: "Which production activities consume the most time?",
        type: "checkbox",
        options: [
          "Session scheduling and coordination",
          "Version and take management",
          "Track labelling and session notes",
          "Editing and audio cleanup",
          "Mix feedback and revision tracking",
          "Master delivery and technical checks",
          "Credits and contributor information",
          "Other"
        ]
      },
      {
        key: "mu_q5_recordings_stems_mixes_masters",
        label: "How are recordings, stems, mixes and masters organised?",
        type: "checkbox",
        options: [
          "Digital audio workstation / studio asset workflow",
          "Central media asset management",
          "Project folders with naming conventions",
          "Cloud collaboration workspace",
          "External engineer / studio delivery",
          "Manual file management",
          "Other"
        ]
      },
      {
        key: "mu_q5_creative_briefs_production_requirements",
        label: "How are creative briefs and production requirements communicated?",
        type: "checkbox",
        options: [
          "Standard project briefs",
          "Artist / producer collaboration platform",
          "Email and messaging",
          "Session notes and reference tracks",
          "Label / supervisor approval workflow",
          "Verbal or informal instructions",
          "Other"
        ]
      },
      {
        key: "mu_q5_creative_revisions_approvals_tracked",
        label: "How are creative revisions and approvals tracked?",
        type: "checkbox",
        options: [
          "Version-controlled review platform",
          "Time-coded feedback tools",
          "Project management workflow",
          "Email / messaging feedback",
          "Producer / artist approval",
          "Manual file naming and sign-off",
          "Other"
        ]
      },
      {
        key: "mu_q5_technical_delivery_checks_repeated",
        label: "Which technical or delivery checks are repeated manually?",
        type: "checkbox",
        options: [
          "Loudness / audio format specifications",
          "Sample rate, bit depth and file integrity",
          "Track sequencing and version checks",
          "Metadata, credits and explicit-content flags",
          "Stem / instrumental / clean-version completeness",
          "Territory / platform delivery requirements",
          "Other"
        ]
      }
    ]
  },
  {
    number: 6,
    key: "rights_licensing_contracts_royalties",
    title: "6. Rights, Licensing, Contracts & Royalties",
    defaultDepartment: "Quality, Risk & Compliance",
    description: "",
    questions: [
      {
        key: "mu_q6_rights_own_administer_represent",
        label: "Which rights do you own, administer, represent or license?",
        type: "checkbox",
        options: [
          "Sound recording / master rights",
          "Composition / publishing rights",
          "Neighbouring / performer rights",
          "Synchronisation rights",
          "Mechanical rights",
          "Public performance rights",
          "Name, image and likeness / brand rights",
          "Other"
        ]
      },
      {
        key: "mu_q6_ownership_splits_contributor_shares",
        label: "How are ownership splits and contributor shares recorded?",
        type: "checkbox",
        options: [
          "Rights / publishing administration platform",
          "Signed split sheets and contract records",
          "Distributor / collection society portals",
          "Spreadsheets",
          "Email confirmations",
          "Manual verification per release",
          "Other"
        ]
      },
      {
        key: "mu_q6_rights_administration_tasks_take",
        label: "Which rights administration tasks take the most time?",
        type: "checkbox",
        options: [
          "Registering works and recordings",
          "Matching usage reports to catalogue",
          "Resolving ownership / metadata conflicts",
          "Tracking territory and licence restrictions",
          "Preparing licensing quotes and approvals",
          "Managing contract renewals and expiry",
          "Handling rights-holder enquiries",
          "Other"
        ]
      },
      {
        key: "mu_q6_royalty_statements_received_processed",
        label: "How are royalty statements received and processed?",
        type: "checkbox",
        options: [
          "Automated distributor / society feeds",
          "Royalty accounting platform",
          "Standardised file imports",
          "Manual spreadsheet processing",
          "Email / portal downloads",
          "External royalty administrator",
          "Other"
        ]
      },
      {
        key: "mu_q6_royalty_processes_most_challenging",
        label: "Which royalty processes are most challenging?",
        type: "checkbox",
        options: [
          "Matching usage to correct recordings / works",
          "Applying splits and contractual rates",
          "Territory / platform rate differences",
          "Unmatched or held royalties",
          "Advances, recoupment and deductions",
          "Statement preparation and payment",
          "Audit queries and disputes",
          "Other"
        ]
      },
      {
        key: "mu_q6_licences_usage_permissions_approved",
        label: "How are licences and usage permissions approved?",
        type: "radio",
        options: [
          "Rights clearance / licensing workflow",
          "Contract and approval system",
          "Manual legal / rights-holder review",
          "Email approval records",
          "Territory / usage-specific checklist",
          "Varies by catalogue / rights owner",
          "Other"
        ]
      }
    ]
  },
  {
    number: 7,
    key: "distribution_release_management_catalogue_operations",
    title: "7. Distribution, Release Management & Catalogue Operations",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "mu_q7_where_music_distributed",
        label: "Where is music distributed?",
        type: "checkbox",
        options: [
          "Major streaming platforms",
          "Download / digital stores",
          "Physical distribution / retail",
          "Direct-to-fan platforms",
          "Broadcast / radio servicing",
          "Film / TV / game licensing channels",
          "Regional / specialist platforms",
          "Other"
        ]
      },
      {
        key: "mu_q7_release_management_tasks_most",
        label: "Which release management tasks are most repetitive?",
        type: "checkbox",
        options: [
          "Release calendar and milestone tracking",
          "Metadata and artwork collection",
          "Audio / video asset delivery",
          "Pre-save and promotional setup",
          "Platform delivery and status checks",
          "Release-day coordination",
          "Post-release reporting",
          "Other"
        ]
      },
      {
        key: "mu_q7_release_assets_metadata_validated",
        label: "How are release assets and metadata validated before delivery?",
        type: "checkbox",
        options: [
          "Distributor validation tools",
          "Internal release checklist",
          "Automated metadata / file checks",
          "Label operations review",
          "Manual spreadsheet tracking",
          "External distributor feedback",
          "Other"
        ]
      },
      {
        key: "mu_q7_catalogue_assets_identified_searched",
        label: "How are catalogue assets identified and searched?",
        type: "checkbox",
        options: [
          "ISRC / ISWC / UPC or other identifiers",
          "Catalogue / rights database",
          "DAM / media archive search",
          "Metadata and tag search",
          "Manual folder browsing",
          "Distributor / society portals",
          "Other"
        ]
      },
      {
        key: "mu_q7_takedowns_corrections_version_updates",
        label: "How are takedowns, corrections and version updates handled?",
        type: "checkbox",
        options: [
          "Distributor / rights platform workflow",
          "Formal catalogue change request",
          "Rights / legal approval",
          "Email to distribution partners",
          "Manual tracking across platforms",
          "Other"
        ]
      },
      {
        key: "mu_q7_monitor_distribution_performance_exceptions",
        label: "How do you monitor distribution performance and exceptions?",
        type: "checkbox",
        options: [
          "Automated delivery status dashboard",
          "Distributor reporting and alerts",
          "Streaming / sales analytics",
          "Manual platform checks",
          "Partner / aggregator reports",
          "Not monitored centrally",
          "Other"
        ]
      }
    ]
  },
  {
    number: 8,
    key: "marketing_promotion_fans_artist_communications",
    title: "8. Marketing, Promotion, Fans & Artist Communications",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "mu_q8_marketing_channels_most_important",
        label: "Which marketing channels are most important?",
        type: "checkbox",
        options: [
          "Social media and creator platforms",
          "Streaming platform campaigns",
          "Email / fan communities",
          "Radio / press / media relations",
          "Influencer / creator partnerships",
          "Live events and touring",
          "Paid digital advertising",
          "Other"
        ]
      },
      {
        key: "mu_q8_campaign_tasks_take_most",
        label: "Which campaign tasks take the most time?",
        type: "checkbox",
        options: [
          "Campaign planning and calendars",
          "Creative asset resizing / versioning",
          "Copywriting and content scheduling",
          "Press / influencer outreach",
          "Audience segmentation",
          "Campaign reporting and optimisation",
          "Artist / team approvals",
          "Other"
        ]
      },
      {
        key: "mu_q8_fan_audience_data_collected",
        label: "How are fan and audience data collected and managed?",
        type: "checkbox",
        options: [
          "Consent-based CRM / fan platform",
          "Ticketing and event data",
          "Newsletter / membership platform",
          "Streaming and social analytics",
          "Direct-to-fan commerce",
          "Platform-specific data only",
          "Spreadsheets / manual records",
          "Other"
        ]
      },
      {
        key: "mu_q8_fan_enquiries_artist_communications",
        label: "How are fan enquiries and artist communications handled?",
        type: "checkbox",
        options: [
          "Central CRM / ticketing system",
          "Artist management platform",
          "Social inbox / community platform",
          "Email and messaging",
          "Dedicated fan support team",
          "Individual artist / manager handling",
          "Other"
        ]
      },
      {
        key: "mu_q8_campaign_effectiveness_measured",
        label: "How is campaign effectiveness measured?",
        type: "checkbox",
        options: [
          "Reach, impressions and engagement",
          "Streams, saves and playlist additions",
          "Ticket sales and attendance",
          "Merchandise / direct sales",
          "Fan conversion and retention",
          "Campaign ROI / acquisition cost",
          "Not measured consistently",
          "Other"
        ]
      },
      {
        key: "mu_q8_artist_brand_image_promotional",
        label: "How are artist brand, image and promotional approvals managed?",
        type: "checkbox",
        options: [
          "Artist / management approval workflow",
          "Rights and release records",
          "Campaign asset review platform",
          "Email sign-off",
          "Contractual brand / usage guidelines",
          "Manual coordination",
          "Other"
        ]
      }
    ]
  },
  {
    number: 9,
    key: "live_music_touring_venues_events",
    title: "9. Live Music, Touring, Venues & Events",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "mu_q9_live_music_activities_operate",
        label: "Which live music activities do you operate?",
        type: "checkbox",
        options: [
          "Concert promotion",
          "Festival production",
          "Venue operations",
          "Artist touring / booking",
          "Music conferences / showcases",
          "Private / corporate events",
          "Ticketing / hospitality packages",
          "Other"
        ]
      },
      {
        key: "mu_q9_event_planning_activities_most",
        label: "Which event planning activities are most complex?",
        type: "checkbox",
        options: [
          "Artist booking and contract coordination",
          "Venue and date availability",
          "Production / technical riders",
          "Travel, accommodation and logistics",
          "Ticketing and audience communications",
          "Security, permits and event compliance",
          "Settlement and post-event reporting",
          "Other"
        ]
      },
      {
        key: "mu_q9_event_budgets_settlements_managed",
        label: "How are event budgets and settlements managed?",
        type: "checkbox",
        options: [
          "Event / promoter management platform",
          "Accounting and settlement system",
          "Ticketing / vendor reporting",
          "Spreadsheets and manual reconciliation",
          "Artist / venue contract statements",
          "External production / finance provider",
          "Other"
        ]
      },
      {
        key: "mu_q9_ticket_sales_audience_demand",
        label: "How are ticket sales and audience demand monitored?",
        type: "checkbox",
        options: [
          "Real-time ticketing dashboard",
          "Sales pace and capacity reports",
          "Campaign attribution analytics",
          "Venue / promoter updates",
          "Manual sales reports",
          "Not consistently tracked",
          "Other"
        ]
      },
      {
        key: "mu_q9_artist_riders_production_requirements",
        label: "How are artist riders, production requirements and schedules shared?",
        type: "checkbox",
        options: [
          "Production advance / event management system",
          "Shared event workspace",
          "Technical rider documents",
          "Email and phone coordination",
          "Venue / supplier portals",
          "Manual checklists",
          "Other"
        ]
      },
      {
        key: "mu_q9_live_event_risks_need",
        label: "Which live event risks need the most coordination?",
        type: "checkbox",
        options: [
          "Schedule changes / cancellations",
          "Travel and accommodation disruption",
          "Technical production failures",
          "Crowd safety and accessibility",
          "Weather / venue contingencies",
          "Artist / supplier contract changes",
          "Ticket refunds and customer support",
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
        key: "mu_q10_finance_activities_require_most",
        label: "Which finance activities require the most manual effort?",
        type: "checkbox",
        options: [
          "Royalty statement reconciliation",
          "Artist / contributor payment processing",
          "Recording and marketing budget tracking",
          "Tour / event settlement",
          "Licensing invoice and fee management",
          "Advances, recoupment and cost allocation",
          "Management and financial reporting",
          "Other"
        ]
      },
      {
        key: "mu_q10_artist_advances_expenses_recoupable",
        label: "How are artist advances, expenses and recoupable costs tracked?",
        type: "checkbox",
        options: [
          "Royalty / artist accounting platform",
          "Finance / ERP system",
          "Project-level cost ledger",
          "Spreadsheets and manual registers",
          "External accountant / administrator",
          "Not applicable",
          "Other"
        ]
      },
      {
        key: "mu_q10_hr_workforce_processes_most",
        label: "Which HR and workforce processes are most time-consuming?",
        type: "checkbox",
        options: [
          "Employee and freelancer onboarding",
          "Session musician / contributor records",
          "Touring crew scheduling",
          "Contract and insurance tracking",
          "Payroll, expenses and leave",
          "Training and safety administration",
          "Other"
        ]
      },
      {
        key: "mu_q10_legal_compliance_business_risks",
        label: "How are legal, compliance and business risks managed?",
        type: "checkbox",
        options: [
          "Dedicated legal / rights team",
          "Contract approval and obligation tracking",
          "Rights / royalty audit procedures",
          "Event safety and permit checklists",
          "Data protection and security policies",
          "External legal / compliance advisers",
          "Other"
        ]
      },
      {
        key: "mu_q10_administrative_documents_processed_frequently",
        label: "Which administrative documents are processed frequently?",
        type: "checkbox",
        options: [
          "Artist / producer agreements",
          "Split sheets and rights registrations",
          "Licensing and distribution contracts",
          "Studio / supplier purchase orders",
          "Touring / venue agreements",
          "Invoices, statements and settlement records",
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
        key: "mu_q11_current_level_ai_automation",
        label: "What is your current level of AI and automation adoption?",
        type: "radio",
        options: [
          "Mostly manual workflows",
          "Basic rule-based automation",
          "Automation in selected teams",
          "Analytics and reporting automation",
          "AI pilots with approved data",
          "AI integrated into approved workflows",
          "Other"
        ]
      },
      {
        key: "mu_q11_workflows_should_prioritised_initial",
        label: "Which workflows should be prioritised for an initial improvement?",
        type: "checkbox",
        options: [
          "A&R submission triage and artist research",
          "Studio transcription, logging and production admin",
          "Rights metadata validation and royalty reconciliation",
          "Release delivery and catalogue operations",
          "Marketing content operations and fan support",
          "Live event planning and settlement",
          "Licensing search and clearance workflow support",
          "Other"
        ]
      },
      {
        key: "mu_q11_ai_operating_model_acceptable",
        label: "What AI operating model is acceptable?",
        type: "checkbox",
        options: [
          "Creative / administrative assistance with human approval",
          "Automation for low-risk operational tasks",
          "Private / approved environment for rights-controlled assets",
          "Pilot using public or properly licensed data",
          "Explicit artist / performer consent before voice or likeness use",
          "Different rules by asset, contract and rights status",
          "Not yet decided",
          "Other"
        ]
      },
      {
        key: "mu_q11_safeguards_essential",
        label: "Which safeguards are essential?",
        type: "checkbox",
        options: [
          "Copyright and master / composition ownership protection",
          "Artist, performer and songwriter consent",
          "Voice, likeness and synthetic performance restrictions",
          "Accurate credits, splits and royalty attribution",
          "Training-data provenance and licence records",
          "Fan privacy and consent controls",
          "Human creative direction and approval",
          "Other"
        ]
      },
      {
        key: "mu_q11_preferred_implementation_timeframe",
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
        key: "mu_q11_budget_range_has_been",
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
        key: "mu_q11_will_sponsor_evaluate_approve",
        label: "Who will sponsor, evaluate and approve an AI / automation initiative?",
        type: "checkbox",
        options: [
          "Label / company leadership",
          "Artist management / A&R leadership",
          "Rights / publishing / royalty administration",
          "Studio / production leadership",
          "Marketing / audience development",
          "IT / data / information security",
          "Legal / business affairs / artist representatives",
          "Other"
        ]
      },
      {
        key: "mu_q11_measurable_result_would_like",
        label: "What measurable result would you like within six months?",
        type: "checkbox",
        options: [
          "Faster release and production operations",
          "Improved royalty accuracy and collection",
          "More catalogue / licensing revenue",
          "Higher fan engagement or conversion",
          "Improved event profitability",
          "Reduced administrative effort",
          "Better rights, consent and metadata controls",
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
        key: "mu_q12_restrictions_dependencies_must_considered",
        label: "Which restrictions or dependencies must be considered?",
        type: "checkbox",
        options: [
          "Master and composition licence terms",
          "Artist / performer consent and contracts",
          "Moral rights and attribution requirements",
          "Territory / platform usage restrictions",
          "Collective management / society rules",
          "Personal data and fan consent",
          "Voice / likeness and synthetic media rules",
          "Other"
        ]
      },
      {
        key: "mu_q12_workflow_should_examined_first",
        label: "Which workflow should be examined first in a detailed process review?",
        type: "checkbox",
        options: [
          "Demo submission-to-A&R review-to-signing",
          "Recording session-to-master delivery",
          "Rights registration-to-royalty statement-to-payment",
          "Release planning-to-distributor delivery",
          "Campaign brief-to-promotion-to-performance report",
          "Licensing enquiry-to-rights clearance-to-agreement",
          "Tour booking-to-event settlement",
          "Other"
        ]
      },
      {
        key: "mu_q12_please_describe_important_workflow",
        label: "Please describe any important workflow, contract condition, rights issue or operational exception not covered above. Do not include confidential artist, contract or unreleased project details.",
        type: "textarea"
      },
      {
        key: "mu_q12_should_validate_workflow_rights",
        label: "Who should validate the workflow, rights ownership, consent and data safeguards?",
        type: "textarea"
      },
      {
        key: "mu_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is an authorised, high-level description of our organisation's processes and does not disclose confidential artist, contract or unreleased project information.",
        required: true
      }
    ]
  }
];
