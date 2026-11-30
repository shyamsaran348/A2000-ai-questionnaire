import type { SectionDefinition } from "./hospital-seed";

/** Sports Industry - converted from A2000_Sports_Industry_Discovery_Questions. */
export const SPORTS_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "sp_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "sp_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "sp_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "sp_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "sp_q1_sports_related_activities_describe",
        label: "Which sports-related activities describe your organisation?",
        type: "checkbox",
        options: [
          "Professional club / team",
          "League / competition organiser",
          "Governing body / federation",
          "Sports academy / coaching centre",
          "Venue / facility operator",
          "Sports event / tournament organiser",
          "Athlete management / representation",
          "Other"
        ]
      },
      {
        key: "sp_q1_primary_operating_model",
        label: "What is your primary operating model?",
        type: "radio",
        options: [
          "Professional / elite sport",
          "Amateur / community sport",
          "Youth development / academy",
          "Education / school / university sport",
          "Commercial sports services",
          "Sports media / technology",
          "Multi-sport organisation",
          "Other"
        ]
      },
      {
        key: "sp_q1_sports_disciplines_serve",
        label: "Which sports or disciplines do you serve?",
        type: "checkbox",
        options: [
          "Football / soccer",
          "Cricket",
          "Basketball / volleyball",
          "Athletics / endurance sports",
          "Racquet sports",
          "Combat / martial arts",
          "Motorsport / outdoor / adventure",
          "Other"
        ]
      },
      {
        key: "sp_q1_scale_organisation",
        label: "What is the scale of your organisation?",
        type: "checkbox",
        options: [
          "Single team / venue / academy",
          "2–5 teams / locations",
          "6–20 teams / locations",
          "21–50 teams / locations",
          "More than 50 teams / locations",
          "National / international network",
          "Event-based / seasonal operation",
          "Other"
        ]
      },
      {
        key: "sp_q1_groups_primarily_serve",
        label: "Which groups do you primarily serve?",
        type: "checkbox",
        options: [
          "Professional athletes",
          "Youth / junior athletes",
          "Amateur participants",
          "Coaches and technical staff",
          "Fans / members / supporters",
          "Sponsors and commercial partners",
          "Schools / communities",
          "Other"
        ]
      },
      {
        key: "sp_q1_revenue_streams_most_important",
        label: "Which revenue streams are most important?",
        type: "checkbox",
        options: [
          "Membership / participation fees",
          "Ticketing and matchday revenue",
          "Sponsorship and partnerships",
          "Broadcast / media rights",
          "Merchandise and licensing",
          "Academy / coaching services",
          "Grants / public funding",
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
        key: "sp_q2_top_three_priorities_next",
        label: "What are your top three priorities for the next 6–12 months?",
        type: "rank",
        gridRows: [
          "Improve athlete / team performance",
          "Increase participation and athlete development",
          "Improve competition / event operations",
          "Grow fan engagement and membership",
          "Increase sponsorship and commercial revenue",
          "Improve ticketing and venue utilisation",
          "Reduce administrative workload and cost",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "sp_q2_largest_operational_challenge_today",
        label: "What is the largest operational challenge today?",
        type: "radio",
        options: [
          "Fragmented athlete / performance information",
          "Manual scheduling and team coordination",
          "Injury prevention and athlete availability",
          "Scouting, recruitment and talent development",
          "Event / competition administration",
          "Fan engagement and commercial conversion",
          "Facilities, equipment and resource utilisation",
          "Other"
        ]
      },
      {
        key: "sp_q2_estimated_monthly_financial_resource",
        label: "What is the estimated monthly financial or resource impact?",
        type: "radio",
        options: [
          "Under ₹50,000",
          "₹50,000–₹2 lakh",
          "₹2–₹5 lakh",
          "₹5–₹15 lakh",
          "More than ₹15 lakh",
          "Primarily staff time / missed opportunities",
          "Not quantified",
          "Other"
        ]
      },
      {
        key: "sp_q2_performance_indicators_matter_most",
        label: "Which performance indicators matter most?",
        type: "checkbox",
        options: [
          "Win / loss and competition results",
          "Athlete development and progression",
          "Training attendance and availability",
          "Injury / return-to-play indicators",
          "Participation and membership retention",
          "Fan engagement and ticket sales",
          "Sponsorship / commercial revenue",
          "Other"
        ]
      },
      {
        key: "sp_q2_improvement_would_meaningful_within",
        label: "What improvement would be meaningful within six months?",
        type: "checkbox",
        options: [
          "5–10%",
          "11–20%",
          "21–30%",
          "31–40%",
          "More than 40%",
          "A defined athlete welfare / quality outcome",
          "Not yet defined",
          "Other"
        ]
      }
    ]
  },
  {
    number: 3,
    key: "technology_data_governance",
    title: "3. Technology, Data & Governance",
    defaultDepartment: "IT / Data team",
    description: "",
    questions: [
      {
        key: "sp_q3_systems_currently_used",
        label: "Which systems are currently used?",
        type: "checkbox",
        options: [
          "Athlete / player management platform",
          "Performance analysis / video tools",
          "Training and scheduling software",
          "Competition / league management system",
          "CRM / membership platform",
          "Ticketing / venue management system",
          "Finance / HR / ERP systems",
          "Other"
        ]
      },
      {
        key: "sp_q3_where_athlete_team_operational",
        label: "Where are athlete, team and operational records stored?",
        type: "checkbox",
        options: [
          "Central sports management platform",
          "Performance / medical system",
          "League / federation platform",
          "Cloud drives and shared workspaces",
          "Spreadsheets and local files",
          "Paper forms / manual registers",
          "Multiple disconnected repositories",
          "Other"
        ]
      },
      {
        key: "sp_q3_systems_data_sources_connected",
        label: "How are systems and data sources connected?",
        type: "checkbox",
        options: [
          "Integrated platforms and APIs",
          "Some system integrations",
          "Scheduled data imports / exports",
          "Manual spreadsheets and file uploads",
          "Email-based handoffs",
          "Separate systems by department",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "sp_q3_athlete_identities_team_records",
        label: "How are athlete identities, team records and competition data standardised?",
        type: "checkbox",
        options: [
          "Central unique athlete / team identifiers",
          "Federation / league registration identifiers",
          "Standardised data definitions",
          "Manual matching across systems",
          "Different formats by team / location",
          "Not consistently standardised",
          "Other"
        ]
      },
      {
        key: "sp_q3_reliable_complete_historical_data",
        label: "How reliable and complete is your historical data?",
        type: "radio",
        options: [
          "Complete, standardised and validated",
          "Mostly complete with some gaps",
          "Inconsistent across teams / seasons",
          "Missing records or incomplete history",
          "Paper / legacy records need digitisation",
          "Not measured",
          "Other"
        ]
      },
      {
        key: "sp_q3_privacy_data_governance_controls",
        label: "What privacy and data governance controls apply?",
        type: "checkbox",
        options: [
          "Role-based access and documented policy",
          "Athlete / parent consent and data-use notices",
          "Restricted access to health / performance records",
          "Approved cloud / analytics providers only",
          "Retention and deletion procedures",
          "Policies vary by team / programme",
          "Not sure",
          "Other"
        ]
      }
    ]
  },
  {
    number: 4,
    key: "athlete_team_talent_management",
    title: "4. Athlete, Team & Talent Management",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "sp_q4_athletes_registered_managed",
        label: "How are athletes registered and managed?",
        type: "checkbox",
        options: [
          "Athlete management platform",
          "League / federation registration system",
          "Academy / club database",
          "Spreadsheets and manual forms",
          "Coach / manager-maintained records",
          "Paper files",
          "Other"
        ]
      },
      {
        key: "sp_q4_athlete_management_activities_take",
        label: "Which athlete management activities take the most time?",
        type: "checkbox",
        options: [
          "Registration and eligibility checks",
          "Contract / scholarship administration",
          "Availability and selection tracking",
          "Training attendance and development plans",
          "Travel, accommodation and logistics",
          "Communication with athletes / families",
          "Progress and review reporting",
          "Other"
        ]
      },
      {
        key: "sp_q4_identify_assess_new_talent",
        label: "How do you identify and assess new talent?",
        type: "checkbox",
        options: [
          "Scouting network and live observation",
          "Trials / selection camps",
          "Performance statistics and rankings",
          "Video analysis",
          "Coach / academy referrals",
          "Community / school programmes",
          "Digital athlete profiles / submissions",
          "Other"
        ]
      },
      {
        key: "sp_q4_athlete_development_plans_created",
        label: "How are athlete development plans created and monitored?",
        type: "checkbox",
        options: [
          "Individual plans in athlete platform",
          "Coach-led periodic reviews",
          "Performance testing and assessments",
          "Training management software",
          "Spreadsheets and shared documents",
          "Informal coach-athlete discussions",
          "Other"
        ]
      },
      {
        key: "sp_q4_contracts_eligibility_registrations_renewals",
        label: "How are contracts, eligibility, registrations and renewals tracked?",
        type: "checkbox",
        options: [
          "Dedicated contract / compliance system",
          "League / federation portal",
          "Calendar reminders and task workflows",
          "Spreadsheets and document folders",
          "Agent / manager coordination",
          "Manual review",
          "Other"
        ]
      },
      {
        key: "sp_q4_makes_athlete_talent_management",
        label: "What makes athlete or talent management difficult?",
        type: "checkbox",
        options: [
          "Incomplete athlete histories",
          "Limited scouting coverage",
          "Inconsistent assessment methods",
          "Scheduling and availability changes",
          "Communication across coaches / families",
          "Retention and progression visibility",
          "Other"
        ]
      }
    ]
  },
  {
    number: 5,
    key: "coaching_training_performance_analysis",
    title: "5. Coaching, Training & Performance Analysis",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "sp_q5_coaching_performance_activities_manage",
        label: "Which coaching and performance activities do you manage?",
        type: "checkbox",
        options: [
          "Training plan design",
          "Technical / tactical analysis",
          "Strength and conditioning",
          "Skill development and assessment",
          "Match / event preparation",
          "Opponent analysis",
          "Post-match / competition review",
          "Other"
        ]
      },
      {
        key: "sp_q5_coaching_tasks_consume_most",
        label: "Which coaching tasks consume the most time?",
        type: "checkbox",
        options: [
          "Session planning and drill preparation",
          "Video tagging and match review",
          "Training attendance and workload records",
          "Performance report preparation",
          "Individual feedback and progress tracking",
          "Opponent / competitor research",
          "Coordinating coaches and support staff",
          "Other"
        ]
      },
      {
        key: "sp_q5_performance_data_sources_used",
        label: "Which performance data sources are used?",
        type: "checkbox",
        options: [
          "Wearables / GPS tracking",
          "Heart-rate and workload monitors",
          "Video / optical tracking",
          "Timing / scoring systems",
          "Strength and conditioning tests",
          "Coach observations and assessments",
          "Competition / match statistics",
          "Other"
        ]
      },
      {
        key: "sp_q5_training_loads_athlete_readiness",
        label: "How are training loads and athlete readiness monitored?",
        type: "checkbox",
        options: [
          "Integrated athlete monitoring platform",
          "Wearable / sensor dashboards",
          "Regular wellness questionnaires",
          "Coach and medical team review",
          "Spreadsheets / manual logs",
          "Informal observation",
          "Other"
        ]
      },
      {
        key: "sp_q5_video_performance_analysis_performed",
        label: "How is video and performance analysis performed?",
        type: "checkbox",
        options: [
          "Dedicated video analysis platform",
          "Automated tagging / tracking tools",
          "Manual analyst review",
          "Coach-led video sessions",
          "Broadcast / public footage",
          "Not used consistently",
          "Other"
        ]
      },
      {
        key: "sp_q5_coaching_decisions_performance_recommendations",
        label: "How are coaching decisions and performance recommendations approved?",
        type: "radio",
        options: [
          "Head coach / technical director",
          "Multi-disciplinary performance team",
          "Sport scientist / analyst review",
          "Medical / rehabilitation input where relevant",
          "Athlete discussion and agreement",
          "Varies by team / programme",
          "Other"
        ]
      }
    ]
  },
  {
    number: 6,
    key: "athlete_health_welfare_availability",
    title: "6. Athlete Health, Welfare & Availability",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "sp_q6_athlete_welfare_services_provided",
        label: "Which athlete welfare services are provided?",
        type: "checkbox",
        options: [
          "Sports medicine / medical support",
          "Physiotherapy and rehabilitation",
          "Strength and conditioning",
          "Nutrition support",
          "Mental health / wellbeing support",
          "Injury prevention programmes",
          "External specialist referrals",
          "Other"
        ]
      },
      {
        key: "sp_q6_injuries_rehabilitation_return_play",
        label: "How are injuries, rehabilitation and return-to-play records managed?",
        type: "checkbox",
        options: [
          "Restricted-access medical system",
          "Sports medicine / physiotherapy platform",
          "Club / academy athlete management system",
          "Approved clinician records",
          "Spreadsheets / manual logs",
          "External provider records",
          "Other"
        ]
      },
      {
        key: "sp_q6_health_availability_workflows_create",
        label: "Which health and availability workflows create the most administrative work?",
        type: "checkbox",
        options: [
          "Appointment and treatment scheduling",
          "Injury / rehabilitation progress updates",
          "Training and match availability reporting",
          "Medical clearance documentation",
          "Coordination between clinicians and coaches",
          "Consent and parent / guardian communication",
          "Other"
        ]
      },
      {
        key: "sp_q6_injury_risks_athlete_workload",
        label: "How are injury risks and athlete workload concerns reviewed?",
        type: "checkbox",
        options: [
          "Clinician-led assessment",
          "Multi-disciplinary case review",
          "Training load / wellness trend review",
          "Established sport-specific protocols",
          "Coach observation and athlete feedback",
          "Not consistently documented",
          "Other"
        ]
      },
      {
        key: "sp_q6_return_play_decisions_made",
        label: "How are return-to-play decisions made?",
        type: "checkbox",
        options: [
          "Authorised medical professional clearance",
          "Medical and performance team review",
          "Documented sport-specific protocols",
          "League / federation medical requirements",
          "Coach informed after clinical clearance",
          "Other"
        ]
      },
      {
        key: "sp_q6_safeguards_essential_athlete_welfare",
        label: "Which safeguards are essential for athlete welfare data?",
        type: "checkbox",
        options: [
          "Strict role-based access",
          "Explicit informed consent",
          "Parent / guardian controls for minors",
          "Secure transfer and storage",
          "Defined retention and deletion",
          "No automated diagnosis or unreviewed selection decisions",
          "Other"
        ]
      }
    ]
  },
  {
    number: 7,
    key: "competitions_events_venue_operations",
    title: "7. Competitions, Events & Venue Operations",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "sp_q7_competition_event_activities_organise",
        label: "Which competition or event activities do you organise?",
        type: "checkbox",
        options: [
          "League / season operations",
          "Tournaments and championships",
          "Single-day sporting events",
          "Training camps / trials",
          "Community participation events",
          "School / university competitions",
          "International fixtures / tours",
          "Other"
        ]
      },
      {
        key: "sp_q7_event_planning_tasks_most",
        label: "Which event planning tasks are most complex?",
        type: "checkbox",
        options: [
          "Fixture and schedule preparation",
          "Team / official registration and accreditation",
          "Venue and equipment allocation",
          "Travel and accommodation coordination",
          "Volunteer and workforce rostering",
          "Safety, medical and contingency planning",
          "Results and post-event reporting",
          "Other"
        ]
      },
      {
        key: "sp_q7_fixtures_schedules_participant_changes",
        label: "How are fixtures, schedules and participant changes managed?",
        type: "checkbox",
        options: [
          "Competition management platform",
          "League / federation system",
          "Shared calendar / team portal",
          "Spreadsheets and manual updates",
          "Email / messaging groups",
          "Manual notices and calls",
          "Other"
        ]
      },
      {
        key: "sp_q7_results_statistics_official_records",
        label: "How are results, statistics and official records captured?",
        type: "radio",
        options: [
          "Integrated scoring / timing system",
          "Official data provider",
          "Referee / scorer entry platform",
          "Video / sensor-based capture",
          "Manual score sheets",
          "Combination of methods",
          "Other"
        ]
      },
      {
        key: "sp_q7_venues_pitches_courts_equipment",
        label: "How are venues, pitches, courts and equipment maintained?",
        type: "checkbox",
        options: [
          "Facilities management system",
          "Planned maintenance schedule",
          "Inspection and issue reporting app",
          "Contractor / supplier workflow",
          "Spreadsheets and manual logs",
          "Informal checks",
          "Other"
        ]
      },
      {
        key: "sp_q7_event_risks_require_most",
        label: "Which event risks require the most coordination?",
        type: "checkbox",
        options: [
          "Weather / schedule disruption",
          "Crowd safety and access management",
          "Medical response and emergency planning",
          "Equipment / venue failure",
          "Travel and team logistics",
          "Ticketing / entry issues",
          "Officials / volunteer availability",
          "Other"
        ]
      }
    ]
  },
  {
    number: 8,
    key: "fans_members_marketing_sponsorship",
    title: "8. Fans, Members, Marketing & Sponsorship",
    defaultDepartment: "Sales & Customer teams",
    description: "",
    questions: [
      {
        key: "sp_q8_fan_member_channels_most",
        label: "Which fan and member channels are most important?",
        type: "checkbox",
        options: [
          "Mobile app / website",
          "Social media and creator platforms",
          "Email / messaging communities",
          "Membership / loyalty programme",
          "Matchday / venue experiences",
          "Merchandise and e-commerce",
          "Broadcast / media partners",
          "Other"
        ]
      },
      {
        key: "sp_q8_marketing_tasks_take_most",
        label: "Which marketing tasks take the most time?",
        type: "checkbox",
        options: [
          "Campaign planning and content calendars",
          "Creative asset production and adaptation",
          "Social media publishing and moderation",
          "Fan segmentation and outreach",
          "Sponsor activation coordination",
          "Campaign reporting and attribution",
          "Membership renewal communication",
          "Other"
        ]
      },
      {
        key: "sp_q8_fan_member_customer_records",
        label: "How are fan, member and customer records managed?",
        type: "checkbox",
        options: [
          "Central CRM / membership platform",
          "Ticketing and e-commerce systems",
          "Mobile app / digital accounts",
          "Email / newsletter platform",
          "Social platform analytics only",
          "Spreadsheets / manual lists",
          "Other"
        ]
      },
      {
        key: "sp_q8_sponsorship_agreements_deliverables_tracked",
        label: "How are sponsorship agreements and deliverables tracked?",
        type: "checkbox",
        options: [
          "Sponsorship / partnership management platform",
          "CRM and contract management",
          "Campaign / activation project tracker",
          "Manual delivery checklist",
          "Email and partner reports",
          "Not centrally tracked",
          "Other"
        ]
      },
      {
        key: "sp_q8_fan_engagement_commercial_performance",
        label: "How is fan engagement and commercial performance measured?",
        type: "checkbox",
        options: [
          "Attendance and ticket conversion",
          "Membership acquisition / renewal",
          "Digital reach and engagement",
          "Merchandise / e-commerce sales",
          "Sponsor exposure and deliverables",
          "Fan satisfaction and retention",
          "Revenue per fan / member",
          "Other"
        ]
      },
      {
        key: "sp_q8_fan_enquiries_complaints_community",
        label: "How are fan enquiries, complaints and community moderation handled?",
        type: "checkbox",
        options: [
          "Central customer service platform",
          "Social inbox / moderation tools",
          "Ticketing / membership support system",
          "Dedicated fan engagement team",
          "Email and messaging",
          "Individual team / venue handling",
          "Other"
        ]
      }
    ]
  },
  {
    number: 9,
    key: "commercial_partnerships_sports_media",
    title: "9. Commercial, Partnerships & Sports Media",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "sp_q9_commercial_activities_most_important",
        label: "Which commercial activities are most important?",
        type: "checkbox",
        options: [
          "Broadcast / media rights",
          "Sponsorship and brand partnerships",
          "Ticketing and hospitality",
          "Merchandise and licensing",
          "Athlete endorsements / appearances",
          "Sports content and media production",
          "Data / technology services",
          "Other"
        ]
      },
      {
        key: "sp_q9_commercial_processes_require_most",
        label: "Which commercial processes require the most manual effort?",
        type: "checkbox",
        options: [
          "Sponsorship prospect research",
          "Proposal and rights-package preparation",
          "Contract and deliverable tracking",
          "Media / content scheduling",
          "Ticketing and hospitality reconciliation",
          "Partner reporting and proof of performance",
          "Renewal and relationship management",
          "Other"
        ]
      },
      {
        key: "sp_q9_media_image_content_rights",
        label: "How are media, image and content rights managed?",
        type: "checkbox",
        options: [
          "Central rights / contract register",
          "League / federation rights platform",
          "Legal / commercial approval workflow",
          "Content asset management system",
          "Spreadsheets and manual records",
          "External rights agency",
          "Other"
        ]
      },
      {
        key: "sp_q9_sports_content_media_assets",
        label: "How are sports content and media assets produced or distributed?",
        type: "checkbox",
        options: [
          "In-house media production workflow",
          "Broadcast / media partner delivery",
          "Digital asset management platform",
          "Social / short-form content tools",
          "External production agency",
          "Manual file sharing",
          "Other"
        ]
      },
      {
        key: "sp_q9_athlete_image_likeness_endorsement",
        label: "How are athlete image, likeness and endorsement permissions recorded?",
        type: "checkbox",
        options: [
          "Explicit contract / consent register",
          "Agent / representative approval",
          "League / federation policy workflow",
          "Campaign-by-campaign approvals",
          "Email and manual documentation",
          "Not consistently recorded",
          "Other"
        ]
      },
      {
        key: "sp_q9_commercial_media_opportunities_difficult",
        label: "What commercial or media opportunities are difficult to capture?",
        type: "checkbox",
        options: [
          "Identifying sponsor prospects",
          "Measuring sponsor value and exposure",
          "Repurposing approved content",
          "Growing international / niche audiences",
          "Managing rights and usage restrictions",
          "Converting fan engagement into revenue",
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
        key: "sp_q10_finance_activities_require_most",
        label: "Which finance activities require the most manual effort?",
        type: "checkbox",
        options: [
          "Club / team budgeting and forecasting",
          "Player / coach payroll and compensation",
          "Travel and expense reconciliation",
          "Event and matchday settlement",
          "Membership / ticketing reconciliation",
          "Sponsor invoicing and collections",
          "Grant / funding reporting",
          "Other"
        ]
      },
      {
        key: "sp_q10_budgets_spending_monitored",
        label: "How are budgets and spending monitored?",
        type: "checkbox",
        options: [
          "ERP / accounting platform",
          "Department / team budget dashboards",
          "Event-level cost tracking",
          "Spreadsheets and manual reports",
          "Periodic finance reviews",
          "External accountant / finance provider",
          "Other"
        ]
      },
      {
        key: "sp_q10_workforce_activities_most_time",
        label: "Which workforce activities are most time-consuming?",
        type: "checkbox",
        options: [
          "Coach / staff recruitment and onboarding",
          "Volunteer and event workforce scheduling",
          "Credential and qualification tracking",
          "Payroll, attendance and leave",
          "Travel and accommodation coordination",
          "Training and safeguarding administration",
          "Other"
        ]
      },
      {
        key: "sp_q10_suppliers_equipment_purchasing_managed",
        label: "How are suppliers, equipment and purchasing managed?",
        type: "checkbox",
        options: [
          "Procurement / ERP system",
          "Inventory / asset management platform",
          "Approved supplier register",
          "Purchase request workflow",
          "Spreadsheets and manual orders",
          "Venue / team-specific records",
          "Other"
        ]
      },
      {
        key: "sp_q10_administrative_documents_processed_frequently",
        label: "Which administrative documents are processed frequently?",
        type: "checkbox",
        options: [
          "Athlete / staff contracts",
          "Registration and eligibility forms",
          "Medical / consent forms",
          "Travel and event documentation",
          "Sponsor / media agreements",
          "Invoices, claims and expense records",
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
        key: "sp_q11_current_level_ai_automation",
        label: "What is your current level of AI and automation adoption?",
        type: "radio",
        options: [
          "Mostly manual workflows",
          "Basic rule-based automation",
          "Automation in selected departments",
          "Analytics and reporting automation",
          "AI pilots with approved data",
          "AI integrated into governed workflows",
          "Other"
        ]
      },
      {
        key: "sp_q11_workflows_should_prioritised_initial",
        label: "Which workflows should be prioritised for an initial improvement?",
        type: "checkbox",
        options: [
          "Athlete / team administration and scheduling",
          "Training, video and performance reporting support",
          "Scouting and talent database research",
          "Competition, event and venue coordination",
          "Fan engagement and membership support",
          "Sponsorship and commercial reporting",
          "Finance, HR and document administration",
          "Other"
        ]
      },
      {
        key: "sp_q11_ai_operating_model_acceptable",
        label: "What AI operating model is acceptable?",
        type: "checkbox",
        options: [
          "Administrative assistance with staff approval",
          "Analysis of approved performance data",
          "Recommendations reviewed by coaches / specialists",
          "Private environment for sensitive athlete records",
          "Pilot using historical or synthetic data first",
          "Different controls by data sensitivity and athlete age",
          "Not yet decided",
          "Other"
        ]
      },
      {
        key: "sp_q11_safeguards_essential",
        label: "Which safeguards are essential?",
        type: "checkbox",
        options: [
          "Athlete privacy and informed consent",
          "Additional protections for minors",
          "Medical data restricted to authorised professionals",
          "No automated medical diagnosis or return-to-play clearance",
          "No sole reliance on AI for selection / recruitment",
          "Fairness, explainability and bias monitoring",
          "Competition integrity and anti-doping compliance",
          "Other"
        ]
      },
      {
        key: "sp_q11_preferred_implementation_timeframe",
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
        key: "sp_q11_budget_range_has_been",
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
        key: "sp_q11_will_sponsor_evaluate_approve",
        label: "Who will sponsor, evaluate and approve an AI / automation initiative?",
        type: "checkbox",
        options: [
          "Club / organisation leadership",
          "Sporting / technical director",
          "Coaching / performance leadership",
          "Medical / athlete welfare team",
          "League / federation administration",
          "IT / data protection / cybersecurity",
          "Commercial / finance leadership",
          "Other"
        ]
      },
      {
        key: "sp_q11_measurable_result_would_like",
        label: "What measurable result would you like within six months?",
        type: "checkbox",
        options: [
          "Reduced administrative workload",
          "Improved training / performance visibility",
          "Faster athlete / event coordination",
          "Higher fan engagement or membership retention",
          "Improved sponsorship reporting / revenue",
          "Better facility and resource utilisation",
          "Stronger privacy / governance controls",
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
        key: "sp_q12_restrictions_dependencies_must_considered",
        label: "Which restrictions or dependencies must be considered?",
        type: "checkbox",
        options: [
          "League / federation rules and competition regulations",
          "Athlete contracts and collective agreements",
          "Privacy, consent and health-data obligations",
          "Safeguarding and child-protection requirements",
          "Anti-doping and competition integrity rules",
          "Broadcast, image and intellectual property rights",
          "Venue safety and accessibility requirements",
          "Other"
        ]
      },
      {
        key: "sp_q12_workflow_should_examined_first",
        label: "Which workflow should be examined first in a detailed process review?",
        type: "checkbox",
        options: [
          "Athlete registration-to-availability reporting",
          "Training session-to-performance review",
          "Video capture-to-coach analysis report",
          "Injury report-to-clinical review and clearance",
          "Fixture planning-to-event delivery",
          "Fan interaction-to-membership renewal",
          "Sponsor agreement-to-activation evidence and report",
          "Other"
        ]
      },
      {
        key: "sp_q12_please_describe_important_workflow",
        label: "Please describe any important workflow, athlete welfare requirement, competition rule or operational exception not covered above. Do not include identifiable medical details or confidential athlete information.",
        type: "textarea"
      },
      {
        key: "sp_q12_should_validate_workflow_data",
        label: "Who should validate the workflow, data permissions, athlete welfare safeguards and operational controls?",
        type: "textarea"
      },
      {
        key: "sp_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is an authorised, high-level description of our organisation's processes and does not disclose identifiable medical or confidential athlete information.",
        required: true
      }
    ]
  }
];
