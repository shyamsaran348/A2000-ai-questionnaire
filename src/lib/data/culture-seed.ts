import type { SectionDefinition } from "./hospital-seed";

/** Culture Industry - converted from A2000_Culture_Industry_Discovery_Questions. */
export const CULTURE_QUESTIONNAIRE_SECTIONS: SectionDefinition[] = [
  {
    number: 1,
    key: "company_profile",
    title: "1. Company Profile",
    defaultDepartment: "Owner / Managing Director",
    description: "",
    questions: [
      {
        key: "cu_q1_company_name",
        label: "Organisation name",
        type: "text",
        placeholder: "Full registered name of the organisation",
        required: true
      },
      {
        key: "cu_q1_contact_person",
        label: "Contact person & designation",
        type: "text",
        placeholder: "e.g., Priya Sharma, Chief Operating Officer",
        required: true
      },
      {
        key: "cu_q1_email",
        format: "email",
        label: "Email address",
        type: "text",
        placeholder: "name@company.com",
        required: true
      },
      {
        key: "cu_q1_phone",
        format: "phone",
        label: "Phone / mobile number",
        type: "text",
        placeholder: "e.g., +91 98765 43210",
        required: true
      },
      {
        key: "cu_q1_cultural_activities_best_describe",
        label: "Which cultural activities best describe your organisation?",
        type: "checkbox",
        options: [
          "Museum / gallery / exhibition space",
          "Heritage site / monument / cultural landscape",
          "Library / archive / documentation centre",
          "Performing arts / cultural centre",
          "Festival / cultural event organiser",
          "Arts council / foundation / funding body",
          "Community / indigenous cultural organisation",
          "Other"
        ]
      },
      {
        key: "cu_q1_organisation_s_primary_role",
        label: "What is your organisation's primary role?",
        type: "checkbox",
        options: [
          "Collecting, preserving and interpreting heritage",
          "Exhibiting and presenting art or culture",
          "Producing performances / cultural programmes",
          "Research, documentation and education",
          "Funding / supporting cultural practitioners",
          "Managing heritage sites or cultural assets",
          "Community participation and cultural development",
          "Other"
        ]
      },
      {
        key: "cu_q1_primary_audiences_stakeholders",
        label: "Who are your primary audiences or stakeholders?",
        type: "checkbox",
        options: [
          "General public / visitors",
          "Artists, performers and creators",
          "Researchers / academics / students",
          "Schools and educational institutions",
          "Local / indigenous communities and cultural custodians",
          "Tourists and international visitors",
          "Government, donors and sponsors",
          "Other"
        ]
      },
      {
        key: "cu_q1_organisation_funded",
        label: "How is the organisation funded?",
        type: "radio",
        options: [
          "Ticketing / admissions / visitor fees",
          "Government grants or public funding",
          "Donations / philanthropy / memberships",
          "Corporate sponsorship",
          "Programme, venue or service fees",
          "Retail, licensing or commercial activities",
          "Mixed funding sources",
          "Other"
        ]
      },
      {
        key: "cu_q1_approximate_scale_activity",
        label: "What is the approximate scale of your activity?",
        type: "radio",
        options: [
          "Single venue / site",
          "2–5 venues or sites",
          "6–20 locations",
          "More than 20 locations",
          "Primarily digital / online",
          "Seasonal programmes or travelling exhibitions",
          "Network / umbrella organisation",
          "Other"
        ]
      },
      {
        key: "cu_q1_large_team_including_regular",
        label: "How large is your team, including regular contractors and volunteers?",
        type: "radio",
        options: [
          "1–10",
          "11–30",
          "31–100",
          "101–300",
          "301–1,000",
          "More than 1,000",
          "Primarily volunteer / partner-led",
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
        key: "cu_q2_top_three_priorities_next",
        label: "What are your top three priorities for the next 6–12 months?",
        type: "rank",
        gridRows: [
          "Increase public access and audience participation",
          "Improve collection preservation and documentation",
          "Expand digital access and interpretation",
          "Improve visitor / participant experience",
          "Increase programme reach and cultural impact",
          "Improve funding sustainability and revenue",
          "Strengthen community relationships and partnerships",
          "Other"
        ],
        helpText: "Choose your 1st, 2nd and 3rd priority."
      },
      {
        key: "cu_q2_largest_operational_challenge_affecting",
        label: "What is the largest operational challenge affecting your organisation?",
        type: "radio",
        options: [
          "Fragmented collection / archive information",
          "Limited staff capacity for research and documentation",
          "Difficulty reaching or understanding audiences",
          "Complex programme and event coordination",
          "Funding, grant administration and reporting workload",
          "Preservation, facilities or conservation pressures",
          "Balancing access with cultural / rights restrictions",
          "Other"
        ]
      },
      {
        key: "cu_q2_estimated_financial_resource_impact",
        label: "What is the estimated financial or resource impact?",
        type: "radio",
        options: [
          "Less than ₹50,000 per month",
          "₹50,000–₹2 lakh per month",
          "₹2–₹5 lakh per month",
          "₹5–₹15 lakh per month",
          "More than ₹15 lakh per month",
          "Primarily staff time / delayed programmes",
          "Not yet quantified",
          "Other"
        ]
      },
      {
        key: "cu_q2_indicators_matter_most_leadership",
        label: "Which indicators matter most to leadership or funders?",
        type: "checkbox",
        options: [
          "Visitor / participant numbers",
          "Audience diversity, access and engagement",
          "Programme attendance and completion",
          "Collection documentation / digitisation progress",
          "Preservation condition and incident measures",
          "Funding utilisation and reporting timeliness",
          "Community / cultural impact measures",
          "Other"
        ]
      },
      {
        key: "cu_q2_measurable_improvement_would_meaningful",
        label: "What measurable improvement would be meaningful within six months?",
        type: "checkbox",
        options: [
          "5–10%",
          "11–20%",
          "21–30%",
          "31–40%",
          "More than 40%",
          "A defined access, preservation or participation target",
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
        key: "cu_q3_systems_currently_used",
        label: "Which systems are currently used?",
        type: "checkbox",
        options: [
          "Collection / museum management system",
          "Digital asset management / image repository",
          "Library / archive catalogue or repository",
          "Ticketing, visitor or membership system",
          "Event / programme management platform",
          "CRM, fundraising or donor management",
          "Finance, HR, website or learning platform",
          "Other"
        ]
      },
      {
        key: "cu_q3_where_collection_programme_institutional",
        label: "Where is collection, programme and institutional knowledge stored?",
        type: "checkbox",
        options: [
          "Central structured database / catalogue",
          "Digital asset management or archive platform",
          "Shared drives / cloud repositories",
          "Spreadsheets and office documents",
          "Paper registers, cards or physical files",
          "Staff / curator / community knowledge",
          "Across several disconnected sources",
          "Other"
        ]
      },
      {
        key: "cu_q3_systems_connected",
        label: "How are systems connected?",
        type: "radio",
        options: [
          "Integrated platform with shared records",
          "APIs / connected digital repositories",
          "Some integrations with manual handoffs",
          "Separate systems by team / site",
          "Spreadsheets and manual data entry",
          "Not sure",
          "Other"
        ]
      },
      {
        key: "cu_q3_complete_reliable_records_metadata",
        label: "How complete and reliable are records and metadata?",
        type: "radio",
        options: [
          "Standardised, reviewed and regularly updated",
          "Mostly complete with some gaps",
          "Different standards across collections / teams",
          "Incomplete, duplicated or inconsistent",
          "Large paper / legacy backlog",
          "Not measured",
          "Other"
        ]
      },
      {
        key: "cu_q3_types_digital_materials_held",
        label: "What types of digital materials are held?",
        type: "checkbox",
        options: [
          "Photographs / artworks / scanned documents",
          "Audio, music and oral histories",
          "Video / film / performance recordings",
          "3D scans, maps or spatial records",
          "Catalogues, research and publications",
          "Visitor / programme / learning records",
          "Sensitive or restricted community materials",
          "Other"
        ]
      },
      {
        key: "cu_q3_digital_access_rights_permissions",
        label: "How are digital access rights and permissions managed?",
        type: "checkbox",
        options: [
          "Role-based permissions and documented rights",
          "Rights metadata in collection / asset systems",
          "Approval by curator / rights owner",
          "Manual restrictions on folders or records",
          "Controls vary by material / partner",
          "Not sure",
          "Other"
        ]
      }
    ]
  },
  {
    number: 4,
    key: "collections_heritage_knowledge_management",
    title: "4. Collections, Heritage & Knowledge Management",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "cu_q4_assets_knowledge_manage",
        label: "What assets or knowledge do you manage?",
        type: "checkbox",
        options: [
          "Artworks / objects / artefacts",
          "Historic buildings, monuments or sites",
          "Manuscripts, books and archival records",
          "Photographs, films, sound and oral histories",
          "Intangible heritage, traditions and practices",
          "Archaeological / ethnographic collections",
          "Research, catalogues and institutional records",
          "Other"
        ]
      },
      {
        key: "cu_q4_new_acquisitions_donations_deposits",
        label: "How are new acquisitions, donations or deposits recorded?",
        type: "radio",
        options: [
          "Structured accession / acquisition workflow",
          "Collection management software",
          "Paper forms digitised later",
          "Email and spreadsheet tracking",
          "Community / donor agreements and records",
          "Varies by asset type",
          "Other"
        ]
      },
      {
        key: "cu_q4_collection_documentation_tasks_consume",
        label: "Which collection documentation tasks consume the most time?",
        type: "checkbox",
        options: [
          "Cataloguing and metadata entry",
          "Image / audio / video description",
          "Research, attribution and contextual notes",
          "Condition reports and conservation records",
          "Rights, provenance and ownership checks",
          "Cross-referencing related records",
          "Translation / transcription",
          "Other"
        ]
      },
      {
        key: "cu_q4_provenance_authenticity_ownership_information",
        label: "How are provenance, authenticity and ownership information verified?",
        type: "radio",
        options: [
          "Documented research and evidence review",
          "Specialist / curator assessment",
          "External expert or community consultation",
          "Legal / donor documentation review",
          "Records incomplete or under investigation",
          "Varies by collection",
          "Other"
        ]
      },
      {
        key: "cu_q4_condition_conservation_preservation_needs",
        label: "How are condition, conservation and preservation needs monitored?",
        type: "checkbox",
        options: [
          "Collection care / conservation management system",
          "Scheduled condition surveys",
          "Environmental sensors and facility monitoring",
          "Manual inspection and paper reports",
          "Specialist conservator assessment",
          "Reactive response to issues",
          "Other"
        ]
      },
      {
        key: "cu_q4_digitisation_priorities_backlogs_decided",
        label: "How are digitisation priorities and backlogs decided?",
        type: "checkbox",
        options: [
          "Preservation risk and material condition",
          "Research / public access demand",
          "Fragility and handling restrictions",
          "Funding / project availability",
          "Curatorial or community priorities",
          "Manual prioritisation",
          "Other"
        ]
      }
    ]
  },
  {
    number: 5,
    key: "research_interpretation_digital_access",
    title: "5. Research, Interpretation & Digital Access",
    defaultDepartment: "Product / Specialist teams",
    description: "",
    questions: [
      {
        key: "cu_q5_research_interpretation_content_developed",
        label: "How is research and interpretation content developed?",
        type: "checkbox",
        options: [
          "Curatorial / subject specialist research",
          "Community / cultural custodian knowledge",
          "Academic / partner research",
          "Artist / practitioner contributions",
          "Existing catalogues and publications",
          "External researchers / consultants",
          "Other"
        ]
      },
      {
        key: "cu_q5_content_preparation_activities_take",
        label: "Which content preparation activities take the most time?",
        type: "checkbox",
        options: [
          "Research synthesis and source checking",
          "Transcription of audio / oral histories",
          "Translation and multilingual adaptation",
          "Writing labels, guides and interpretation",
          "Creating accessible formats / captions",
          "Linking related objects, people and places",
          "Review and approval cycles",
          "Other"
        ]
      },
      {
        key: "cu_q5_digital_channels_make_cultural",
        label: "Which digital channels make cultural resources accessible?",
        type: "checkbox",
        options: [
          "Organisation website / online catalogue",
          "Digital exhibitions / virtual tours",
          "Mobile guide / visitor application",
          "Open data / research portal",
          "Digital learning platform",
          "Social media / video channels",
          "Partner or national repositories",
          "Other"
        ]
      },
      {
        key: "cu_q5_source_accuracy_cultural_context",
        label: "How are source accuracy and cultural context reviewed before publication?",
        type: "checkbox",
        options: [
          "Formal editorial / curatorial approval",
          "Community / cultural authority review",
          "Rights and legal review",
          "Specialist fact-checking",
          "Peer / academic review",
          "Informal staff review",
          "Other"
        ]
      },
      {
        key: "cu_q5_limits_wider_digital_access",
        label: "What limits wider digital access to collections or knowledge?",
        type: "checkbox",
        options: [
          "Copyright / licensing restrictions",
          "Privacy or personal / family information",
          "Sacred, ceremonial or culturally restricted knowledge",
          "Uncertain provenance or ownership",
          "Poor image / audio quality or missing metadata",
          "Limited digitisation resources",
          "Other"
        ]
      },
      {
        key: "cu_q5_public_enquiries_research_requests",
        label: "How are public enquiries and research requests handled?",
        type: "radio",
        options: [
          "Enquiry / reference management system",
          "Dedicated librarian / curator / researcher",
          "Email inbox and manual assignment",
          "Website forms / contact centre",
          "Community liaison / cultural custodian referral",
          "No consistent tracking",
          "Other"
        ]
      }
    ]
  },
  {
    number: 6,
    key: "exhibitions_programmes_events",
    title: "6. Exhibitions, Programmes & Events",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "cu_q6_programmes_regularly_organise",
        label: "What programmes do you regularly organise?",
        type: "checkbox",
        options: [
          "Temporary / permanent exhibitions",
          "Performances, concerts or screenings",
          "Workshops and educational activities",
          "Festivals, fairs and public celebrations",
          "Lectures, talks and research events",
          "Community-led cultural programmes",
          "Residencies / artist development programmes",
          "Other"
        ]
      },
      {
        key: "cu_q6_programme_themes_annual_calendars",
        label: "How are programme themes and annual calendars planned?",
        type: "checkbox",
        options: [
          "Strategic programme plan and calendar",
          "Curatorial / artistic committee process",
          "Audience research and demand analysis",
          "Community consultation",
          "Funding / partner commitments",
          "Ad hoc planning by teams",
          "Other"
        ]
      },
      {
        key: "cu_q6_event_exhibition_planning_tasks",
        label: "Which event and exhibition planning tasks are most complex?",
        type: "checkbox",
        options: [
          "Venue / space and date coordination",
          "Artist, speaker and partner contracting",
          "Object loans, transport and insurance",
          "Production, technical and equipment planning",
          "Staff / volunteer scheduling",
          "Marketing, registration and ticketing",
          "Accessibility, safety and visitor flow",
          "Other"
        ]
      },
      {
        key: "cu_q6_programme_budgets_resource_requirements",
        label: "How are programme budgets and resource requirements prepared?",
        type: "checkbox",
        options: [
          "Programme management / budgeting software",
          "Standard cost templates",
          "Finance team estimates",
          "Spreadsheet-based costing",
          "Supplier / artist quotations",
          "Grant or sponsor budget requirements",
          "Other"
        ]
      },
      {
        key: "cu_q6_event_attendance_engagement_outcomes",
        label: "How are event attendance, engagement and outcomes evaluated?",
        type: "checkbox",
        options: [
          "Ticketing / registration analytics",
          "Visitor counts and observation",
          "Post-event surveys / feedback",
          "Learning / participation outcomes",
          "Community partner evaluation",
          "Manual reports and narratives",
          "Other"
        ]
      },
      {
        key: "cu_q6_programme_changes_cancellations_participant",
        label: "How are programme changes, cancellations and participant communications managed?",
        type: "radio",
        options: [
          "Integrated event platform and automated updates",
          "Email / SMS / messaging lists",
          "Website and social media announcements",
          "Partner / venue coordination",
          "Manual phone calls and spreadsheets",
          "No standard process",
          "Other"
        ]
      }
    ]
  },
  {
    number: 7,
    key: "visitors_communities_participation",
    title: "7. Visitors, Communities & Participation",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "cu_q7_people_engage_organisation",
        label: "How do people engage with your organisation?",
        type: "checkbox",
        options: [
          "On-site visits / admission",
          "Membership / regular participation",
          "School / group visits",
          "Community consultation / co-creation",
          "Online access / digital participation",
          "Research / archive use",
          "Outreach at external venues",
          "Other"
        ]
      },
      {
        key: "cu_q7_visitor_participant_services_provided",
        label: "What visitor or participant services are provided?",
        type: "checkbox",
        options: [
          "Admissions, reservations and visitor information",
          "Guided tours / interpretation",
          "Education and learning programmes",
          "Accessibility and language support",
          "Membership / donor services",
          "Venue hire / event services",
          "Community liaison and participation",
          "Other"
        ]
      },
      {
        key: "cu_q7_visitor_community_enquiries_occur",
        label: "Which visitor or community enquiries occur most frequently?",
        type: "checkbox",
        options: [
          "Opening times, access and directions",
          "Programme / ticket / booking details",
          "Collection / research information",
          "Group and education visits",
          "Accessibility / language needs",
          "Membership, donation or volunteering",
          "Rights, cultural protocols or permissions",
          "Other"
        ]
      },
      {
        key: "cu_q7_audience_needs_participation_patterns",
        label: "How are audience needs and participation patterns understood?",
        type: "checkbox",
        options: [
          "Ticketing / membership analytics",
          "Visitor surveys and feedback",
          "Community consultation and listening",
          "Programme attendance / repeat participation",
          "Research and demographic studies",
          "Staff / volunteer observations",
          "Not measured consistently",
          "Other"
        ]
      },
      {
        key: "cu_q7_accessibility_inclusive_participation_requirements",
        label: "How are accessibility and inclusive participation requirements planned?",
        type: "checkbox",
        options: [
          "Accessibility standards and documented plans",
          "Dedicated access / inclusion team",
          "Community and user consultation",
          "Programme-level accommodation planning",
          "Manual arrangements when requested",
          "Not consistently addressed",
          "Other"
        ]
      },
      {
        key: "cu_q7_complaints_sensitive_feedback_cultural",
        label: "How are complaints, sensitive feedback or cultural concerns escalated?",
        type: "radio",
        options: [
          "Defined safeguarding / complaints procedure",
          "Senior curator / director review",
          "Community or cultural authority involvement",
          "Dedicated safeguarding / ethics lead",
          "Manual case-by-case handling",
          "No formal escalation route",
          "Other"
        ]
      }
    ]
  },
  {
    number: 8,
    key: "venues_facilities_loans_operations",
    title: "8. Venues, Facilities, Loans & Operations",
    defaultDepartment: "Operations",
    description: "",
    questions: [
      {
        key: "cu_q8_facilities_operational_assets_manage",
        label: "Which facilities or operational assets do you manage?",
        type: "checkbox",
        options: [
          "Museum / gallery / exhibition spaces",
          "Historic sites / outdoor heritage locations",
          "Theatres / auditoriums / performance venues",
          "Libraries / archives / storage facilities",
          "Workshops / conservation laboratories",
          "Event spaces / cultural campuses",
          "Travelling exhibitions / mobile facilities",
          "Other"
        ]
      },
      {
        key: "cu_q8_building_environmental_security_conditions",
        label: "How are building, environmental and security conditions monitored?",
        type: "checkbox",
        options: [
          "Building / facilities management system",
          "Environmental sensors and alerts",
          "Scheduled inspection and maintenance",
          "Security / access control systems",
          "Manual logs and staff observation",
          "External facilities provider reports",
          "Other"
        ]
      },
      {
        key: "cu_q8_object_loans_transport_movement",
        label: "How are object loans, transport and movement tracked?",
        type: "checkbox",
        options: [
          "Collection management loan workflow",
          "Condition reports and chain-of-custody records",
          "Specialist art / heritage logistics provider",
          "Insurance and courier documentation",
          "Spreadsheets / email approvals",
          "Manual registers",
          "Other"
        ]
      },
      {
        key: "cu_q8_storage_handling_access_collections",
        label: "How are storage, handling and access to collections controlled?",
        type: "checkbox",
        options: [
          "Documented collection handling procedures",
          "Role-based storage and access controls",
          "Environmental and security monitoring",
          "Staff / conservator authorisation",
          "Manual logs and keys",
          "Controls vary by site / collection",
          "Other"
        ]
      },
      {
        key: "cu_q8_staff_volunteers_contractors_scheduled",
        label: "How are staff, volunteers and contractors scheduled?",
        type: "checkbox",
        options: [
          "Workforce / volunteer management system",
          "Event / shift scheduling platform",
          "Shared calendars and spreadsheets",
          "Team leader allocation",
          "Partner / agency coordination",
          "Other"
        ]
      },
      {
        key: "cu_q8_incidents_damage_loss_emergency",
        label: "How are incidents, damage, loss or emergency situations recorded?",
        type: "checkbox",
        options: [
          "Digital incident / risk management system",
          "Facilities / security reporting workflow",
          "Insurance / authority reporting",
          "Paper logs and manual escalation",
          "Ad hoc communication",
          "Other"
        ]
      }
    ]
  },
  {
    number: 9,
    key: "funding_partnerships_cultural_rights",
    title: "9. Funding, Partnerships & Cultural Rights",
    defaultDepartment: "Quality, Risk & Compliance",
    description: "",
    questions: [
      {
        key: "cu_q9_funding_partnership_activities_require",
        label: "Which funding and partnership activities require the most work?",
        type: "checkbox",
        options: [
          "Grant discovery and application",
          "Grant budget and eligibility checks",
          "Progress and outcome reporting",
          "Donor / sponsor relationship management",
          "Artist / institution partnership agreements",
          "Community consultation and benefit-sharing",
          "Rights, licences and permissions",
          "Other"
        ]
      },
      {
        key: "cu_q9_grant_opportunities_deadlines_tracked",
        label: "How are grant opportunities and deadlines tracked?",
        type: "radio",
        options: [
          "Grant management platform",
          "Central funding calendar",
          "CRM / task management",
          "Shared spreadsheets and email",
          "Individual staff knowledge",
          "No central tracking",
          "Other"
        ]
      },
      {
        key: "cu_q9_cultural_rights_copyright_permissions",
        label: "How are cultural rights, copyright and permissions documented?",
        type: "checkbox",
        options: [
          "Rights management / licensing system",
          "Written contracts and consent records",
          "Collection-level rights metadata",
          "Community protocols / custodial agreements",
          "Manual review by legal / rights staff",
          "Records incomplete or inconsistent",
          "Other"
        ]
      },
      {
        key: "cu_q9_community_cultural_stakeholder_relationships",
        label: "How are community and cultural stakeholder relationships maintained?",
        type: "checkbox",
        options: [
          "Formal consultation / governance structures",
          "Community liaison roles",
          "Partner agreements and recurring meetings",
          "Project-specific engagement",
          "Informal relationships / staff knowledge",
          "Not consistently documented",
          "Other"
        ]
      },
      {
        key: "cu_q9_partners_artists_donors_suppliers",
        label: "How are partners, artists, donors and suppliers evaluated?",
        type: "radio",
        options: [
          "Formal performance / impact criteria",
          "Contract and deliverable reviews",
          "Community / participant feedback",
          "Financial and compliance checks",
          "Relationship-manager judgement",
          "No consistent process",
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
        key: "cu_q10_finance_activities_require_most",
        label: "Which finance activities require the most manual effort?",
        type: "checkbox",
        options: [
          "Ticketing, retail and programme reconciliation",
          "Grant expenditure and restricted-fund tracking",
          "Donations, memberships and sponsorship receipts",
          "Artist / supplier invoices and payments",
          "Project / exhibition budget tracking",
          "Venue hire and commercial income",
          "Other"
        ]
      },
      {
        key: "cu_q10_financial_performance_funding_utilisation",
        label: "How are financial performance and funding utilisation reviewed?",
        type: "checkbox",
        options: [
          "ERP / accounting dashboards",
          "Grant and project budget reports",
          "Programme / venue profitability analysis",
          "Spreadsheet-based budget tracking",
          "Periodic board / funder reporting",
          "Not reviewed consistently",
          "Other"
        ]
      },
      {
        key: "cu_q10_staff_volunteers_specialist_skills",
        label: "How are staff, volunteers and specialist skills managed?",
        type: "checkbox",
        options: [
          "HR / volunteer management platform",
          "Skills and training records",
          "Programme-based resource planning",
          "Manual rosters and spreadsheets",
          "Partner / freelancer databases",
          "Not centrally managed",
          "Other"
        ]
      },
      {
        key: "cu_q10_administrative_documents_processed_frequently",
        label: "Which administrative documents are processed frequently?",
        type: "checkbox",
        options: [
          "Grant applications and agreements",
          "Artist / performer contracts",
          "Loan, insurance and transport documents",
          "Rights, consent and licence records",
          "Purchase orders and invoices",
          "Visitor / participant forms",
          "Other"
        ]
      },
      {
        key: "cu_q10_management_reports_prepared_manually",
        label: "Which management reports are prepared manually?",
        type: "checkbox",
        options: [
          "Visitor and audience engagement",
          "Collection documentation and digitisation",
          "Programme delivery and outcomes",
          "Conservation / facilities condition",
          "Grant expenditure and impact",
          "Donor, membership and partnership activity",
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
        key: "cu_q11_current_level_ai_automation",
        label: "What is your current level of AI and automation adoption?",
        type: "radio",
        options: [
          "Mostly manual workflows",
          "Basic rule-based automation",
          "Digital catalogues / analytics",
          "Automated workflows in selected departments",
          "AI pilots for search, transcription or content support",
          "AI integrated into core operations",
          "Other"
        ]
      },
      {
        key: "cu_q11_workflows_would_most_valuable",
        label: "Which workflows would be most valuable to improve first?",
        type: "checkbox",
        options: [
          "Collection metadata and catalogue assistance",
          "Archive search, transcription and translation",
          "Research discovery and source organisation",
          "Exhibition / programme planning and administration",
          "Visitor enquiries and accessible interpretation",
          "Grant, donor and partnership administration",
          "Facilities, preservation and operational reporting",
          "Other"
        ]
      },
      {
        key: "cu_q11_ai_operating_model_acceptable",
        label: "Which AI operating model is acceptable?",
        type: "checkbox",
        options: [
          "Staff assistance with expert review",
          "Recommendations requiring curator / community approval",
          "Automation for low-risk administrative tasks",
          "Public-facing assistant limited to approved content",
          "Restricted pilot using non-sensitive sample data",
          "Different approach by collection / workflow",
          "Not yet decided",
          "Other"
        ]
      },
      {
        key: "cu_q11_safeguards_essential",
        label: "What safeguards are essential?",
        type: "checkbox",
        options: [
          "Cultural authority and community consent",
          "Copyright, licensing and provenance checks",
          "Privacy and restricted-knowledge protections",
          "Human review of interpretation and translations",
          "Source traceability and correction workflow",
          "Accessibility and bias testing",
          "Other"
        ]
      },
      {
        key: "cu_q11_preferred_implementation_timeframe",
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
        key: "cu_q11_budget_range_has_been",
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
        key: "cu_q11_will_sponsor_evaluate_approve",
        label: "Who will sponsor, evaluate and approve an AI / automation initiative?",
        type: "checkbox",
        options: [
          "Director / executive leadership",
          "Curatorial / collections leadership",
          "Archive / library / research leadership",
          "Community / cultural governance representatives",
          "Digital / IT / transformation team",
          "Finance / grants / procurement",
          "Legal / rights / ethics / safeguarding",
          "Other"
        ]
      },
      {
        key: "cu_q11_measurable_result_would_like",
        label: "What measurable result would you like to achieve within six months?",
        type: "checkbox",
        options: [
          "Faster collection / archive documentation",
          "More material made accessible with permission",
          "Reduced programme administration time",
          "Improved visitor / participant experience",
          "Faster grant and funder reporting",
          "Improved preservation / facilities visibility",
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
        key: "cu_q12_restrictions_dependencies_should_considered",
        label: "Which restrictions or dependencies should be considered?",
        type: "checkbox",
        options: [
          "Copyright and image / recording licences",
          "Community ownership, consent and cultural protocols",
          "Sacred, ceremonial or restricted knowledge",
          "Privacy and personal / donor / participant data",
          "Collection provenance and legal status",
          "Conservation, handling and site protection",
          "Grant, funder and public-sector requirements",
          "Other"
        ]
      },
      {
        key: "cu_q12_workflow_should_examined_first",
        label: "Which workflow should be examined first in a detailed process review?",
        type: "checkbox",
        options: [
          "Acquisition-to-catalogue publication",
          "Archive receipt-to-digitised searchable record",
          "Research-to-exhibition interpretation approval",
          "Programme proposal-to-event delivery",
          "Visitor enquiry-to-resolved response",
          "Grant award-to-outcome reporting",
          "Collection condition alert-to-conservation action",
          "Other"
        ]
      },
      {
        key: "cu_q12_please_describe_important_process",
        label: "Please describe any important process, exception or cultural context not covered above.",
        type: "textarea"
      },
      {
        key: "cu_q12_should_validate_workflow_where",
        label: "Who should validate the workflow and, where relevant, represent community or cultural authority in reviewing proposed opportunities?",
        type: "textarea"
      },
      {
        key: "cu_q12_filled_designation_date",
        label: "Filled by, designation & date",
        type: "text",
        helpText: "I confirm that the information provided is an accurate high-level representation of our organisation and that any sensitive cultural information shared is authorised for this purpose.",
        required: true
      }
    ]
  }
];
